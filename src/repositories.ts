export type Repo = { name: string; fork: boolean; stargazers_count: number }
type StorageIO = { read: (key: string) => string | null; save: (key: string, value: string) => void }
export function validRepos(value: unknown): value is Repo[] {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.every(
      (r) =>
        r &&
        typeof r.name === 'string' &&
        /^[\w.-]+$/.test(r.name) &&
        r.name !== '.' &&
        r.name !== '..' &&
        typeof r.fork === 'boolean' &&
        Number.isSafeInteger(r.stargazers_count) &&
        r.stargazers_count >= 0,
    )
  )
}
export async function loadRepos(
  { read, save }: StorageIO,
  endpoint: string,
  online: boolean,
  show: (repos: Repo[], origin: 'live' | 'cached') => void,
  request = fetch,
) {
  const now = Date.now()
  try {
    const cached = JSON.parse(read('repos') || 'null')
    if (validRepos(cached?.data)) {
      show(cached.data, 'cached')
      if (Number.isFinite(cached.at) && now - cached.at >= 0 && now - cached.at < 1800000) return
    }
  } catch {
    /* Ignore malformed caches. */
  }
  if (now < Number(read('retry')) || !online) return
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 5500)
  try {
    const response = await request(endpoint, { signal: controller.signal })
    if (!response.ok) {
      const reset = Number(response.headers.get('x-ratelimit-reset')) * 1000 || 0
      const delay = Number(response.headers.get('retry-after')) * 1000 || 600000
      save('retry', String(Math.max(Date.now() + delay, reset)))
      return
    }
    const repos: unknown = await response.json()
    if (validRepos(repos)) {
      const data = repos.map(({ name, fork, stargazers_count }) => ({ name, fork, stargazers_count }))
      save('repos', JSON.stringify({ at: Date.now(), data }))
      show(data, 'live')
    }
  } catch {
    /* Leave cached or bundled data visible. */
  } finally {
    clearTimeout(timeout)
  }
}
