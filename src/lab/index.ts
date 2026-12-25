import { phase } from './phase'
import { field } from './field'
import { works, text } from '../content'
import { $, all, t, icon } from '../ui'
const studies = [
  { id: 'phase', label: text.phase, min: 0, max: 100, step: 1, value: 21, draw: phase },
  { id: 'field', label: text.k, min: 1, max: 15, step: 2, value: 3, draw: field },
]
export function lab() {
  $('#studies').innerHTML =
    studies
      .map(({ id, label, min, max, step, value }, i) => {
        const work = works[i + 1]
        return `<article id="${id}"><canvas width="960" height="600" aria-label="${work.name}"></canvas>
 <div><small class="label">${work.stack}</small><h3>${work.name}</h3><p>${t(work.desc)}</p>
 <label>${t(label)} <output>${value}</output><input type="range" aria-label="${t(label)}" min="${min}" max="${max}" value="${value}" step="${step}"></label>
 ${id === 'field' ? `<button class="reseed">${t(text.shift)} ${icon('right')}</button>` : ''}</div></article>`
      })
      .join('') + `<a class="lab-link" href="#home">WebGL / ${t(text.open)} ${icon('upRight')}</a>`
  all('#studies article').forEach((article, i) => {
    const input = article.querySelector('input')!,
      ctx = article.querySelector('canvas')!.getContext('2d')!
    let seed = 0
    function draw() {
      article.querySelector('output')!.value = input.value
      studies[i].draw(ctx, input.valueAsNumber, seed)
    }
    input.oninput = draw
    const button = article.querySelector('button')
    if (button)
      button.onclick = () => {
        seed++
        draw()
      }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          draw()
          observer.disconnect()
        }
      },
      { rootMargin: '300px' },
    )
    observer.observe(article)
  })
}
export function cover(i: number, canvas: HTMLCanvasElement) {
  const study = studies[i - 1]
  study.draw(canvas.getContext('2d')!, study.value, 0)
}
