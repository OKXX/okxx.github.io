import { snapshot, text } from './content'
import { profile } from './config'
import { $, t, icon, read, save } from './ui'
type Repo = (typeof snapshot)[number]
export function validRepos(value: unknown): value is Repo[] {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.every(
      (r) =>
        r &&
        typeof r.name === 'string' &&
        /^[\w.-]+$/.test(r.name) &&
        typeof r.fork === 'boolean' &&
        Number.isInteger(r.stargazers_count),
    )
  )
}
function show(repos: Repo[], label: string[]) {
  const stars = repos.reduce((sum, r) => sum + r.stargazers_count, 0)
  $('#stats').textContent = t(label) + ' · ' + repos.length + ' / ' + stars + ' ' + t(text.stars)
  $('#repositories').innerHTML = repos
    .slice(0, 5)
    .map(
      (r) =>
        `<a href="${profile.github}/${r.name}" target="_blank" rel="noopener"><span>${r.name}</span><small class="label">${r.fork ? 'Fork' : ''}</small>${icon('upRight')}</a>`,
    )
    .join('')
}
async function refresh() {
  let saved = false
  try {
    const cached = JSON.parse(read('repos') || 'null')
    if (validRepos(cached?.data)) {
      show(cached.data, text.cached)
      saved = true
      if (Date.now() - cached.at < 1800000) return
    }
  } catch {
    /* Ignore malformed caches. */
  }
  if (!saved) show(snapshot, text.snapshot)
  if (Date.now() < Number(read('retry')) || !navigator.onLine) return
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 5500)
  try {
    const response = await fetch('https://api.github.com/users/okxx/repos?per_page=100&sort=pushed', {
      signal: controller.signal,
    })
    if (!response.ok) {
      const reset = Number(response.headers.get('x-ratelimit-reset')) * 1000
      const delay = Number(response.headers.get('retry-after')) * 1000 || 600000
      save('retry', String(Math.max(Date.now() + delay, reset)))
      return
    }
    const repos: unknown = await response.json()
    if (validRepos(repos)) {
      const data = repos.map(({ name, fork, stargazers_count }) => ({ name, fork, stargazers_count }))
      save('repos', JSON.stringify({ at: Date.now(), data }))
      show(data, text.live)
    }
  } catch {
    /* Leave cached or bundled data visible. */
  } finally {
    clearTimeout(timeout)
  }
}
export function activity() {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect()
        void refresh()
      }
    },
    { rootMargin: '500px' },
  )
  observer.observe($('#activity'))
}
