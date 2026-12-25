export function read(key: string) {
  try {
    return localStorage.getItem('okxx.' + key)
  } catch {
    return null
  }
}
export function save(key: string, value: string) {
  try {
    localStorage.setItem('okxx.' + key, value)
  } catch {
    /* Storage may be disabled. */
  }
}
export const zh = read('lang') === 'zh'
export const t = (pair: string[]) => pair[zh ? 1 : 0]
export const $ = <T extends HTMLElement = HTMLElement>(selector: string) =>
  document.querySelector<T>(selector)!
export const all = (selector: string) => document.querySelectorAll<HTMLElement>(selector)
const icons = {
  right: 'M4 12h16m-7-7 7 7-7 7',
  left: 'M20 12H4m7-7-7 7 7 7',
  upRight: 'M5 19 19 5M6 5h13v13',
  down: 'M12 3v17m-7-7 7 7 7-7',
  terminal: 'm4 6 6 6-6 6m9 0h7',
  close: 'M5 5l14 14M5 19 19 5',
  menu: 'M2 8h20M2 16h20',
}
export const icon = (key: keyof typeof icons) =>
  `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[key]}"/></svg>`
export const gitIcon = `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .7A11.6 11.6 0 0 0 8.33 23.3c.58.1.79-.25.79-.56v-2.16c-3.22.7-3.9-1.37-3.9-1.37-.53-1.35-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.2 1.77 1.2 1.04 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.57-.29-5.28-1.29-5.28-5.73 0-1.27.46-2.3 1.2-3.11-.12-.3-.52-1.48.12-3.07 0 0 .98-.31 3.19 1.19a11.06 11.06 0 0 1 5.8 0c2.21-1.5 3.18-1.19 3.18-1.19.64 1.59.24 2.77.12 3.07.75.81 1.2 1.84 1.2 3.11 0 4.45-2.72 5.43-5.3 5.72.42.36.79 1.07.79 2.16v3.18c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z"/></svg>`
export const mark = `<svg aria-hidden="true" viewBox="0 0 66 36" fill="currentColor" width="54"><path d="M0 0h12l10 12L32 0h12L28 18l16 18H32L22 24 12 36H0l16-18Z"/><path d="M34 18 50 0h12L46 18l16 18H50Z"/></svg>`
export const wordPath =
  'M58 0C20 0 0 16 0 50s20 50 58 50 58-16 58-50S96 0 58 0ZM58 20C80 20 90 29 90 50S80 80 58 80 26 71 26 50 36 20 58 20ZM124 2h25v40l45-40h33l-51 45 53 51h-34l-37-36-9 8v28h-25ZM222 2h31l26 31 26-31h30l-41 47 43 49h-32l-27-32-27 32h-30l42-49ZM330 2h31l26 31 26-31h30l-41 47 43 49h-32l-27-32-27 32h-30l42-49Z'
export const wordmark = `<svg role="img" aria-label="OKXX" viewBox="0 0 445 100" width="445"><defs><linearGradient id="metal" x2="0" y2="1"><stop stop-color="white"/><stop offset=".55" stop-color="#f1f5ff"/><stop offset="1" stop-color="#b7c4d8"/></linearGradient></defs><path fill="url(#metal)" fill-rule="evenodd" d="${wordPath}"/></svg>`
