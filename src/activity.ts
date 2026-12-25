import { loadRepos, type Repo } from './repositories'
import { snapshot, text } from './content'
import { profile } from './config'
import { $, t, icon, read, save } from './ui'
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
export function activity() {
  show(snapshot, text.snapshot)
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect()
        void loadRepos({ read, save }, profile.api, navigator.onLine, (repos, origin) =>
          show(repos, text[origin]),
        )
      }
    },
    { rootMargin: '500px' },
  )
  observer.observe($('#activity'))
}
