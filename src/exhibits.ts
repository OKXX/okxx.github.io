import { sections, works, tech, edges, interests, text } from './content'
import { copy, profile } from './config'
import { $, all, gitIcon, icon, mark, t } from './ui'
import { cover, lab } from './lab'
import { activity } from './activity'
import './exhibits.css'

function gallery() {
  let index = 0
  function display(step: number) {
    index = (index + works.length + step) % works.length
    const work = works[index]
    $('#art').innerHTML = index
      ? '<canvas width="960" height="600"></canvas>'
      : '<img loading="lazy" src="/form-0.webp" alt="">'
    if (index) cover(index, $('#art canvas'))
    $('#work').innerHTML =
      `<span class="label">0${index + 1} / 0${works.length} &nbsp; ${t(index ? text.study : text.kind)}</span><h3>${work.name}</h3><p>${t(work.desc)}</p>
 <small>${work.stack}</small>
 <div class="links"><a href="${work.url}">${t(text.visit)} ${icon('upRight')}</a><a href="${work.source}" target="_blank" rel="noopener">${gitIcon}${t(text.source)}</a></div>`
  }
  $('#work-next').onclick = () => display(1)
  $('#work-prev').onclick = () => display(-1)
  display(0)
}
function network() {
  $('#map').innerHTML =
    `<svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none"><g stroke="#86baff42" stroke-width=".09" fill="none" transform="rotate(-19 50 50)"><ellipse cx="50" cy="50" rx="49" ry="31"/><ellipse cx="50" cy="50" rx="46" ry="27"/><ellipse cx="50" cy="50" rx="42" ry="41" stroke-dasharray=".5 1"/></g>${edges.map(([i, j]) => `<line x1="${tech[i].x}" y1="${tech[i].y}" x2="${tech[j].x}" y2="${tech[j].y}"/>`).join('')}</svg>` +
    tech.map((n) => `<button style="top:${n.y}%;left:${n.x}%">${n.name}</button>`).join('')
  const nodes = all('#map button')
  function select(i: number) {
    const neighbors: number[] = []
    all('#map line').forEach((el, k) => {
      const [a, b] = edges[k],
        hit = a === i || b === i
      if (hit) neighbors.push(a === i ? b : a)
      el.classList.toggle('lit', hit)
    })
    nodes.forEach((node, k) => {
      node.setAttribute('aria-pressed', String(i === k))
      node.classList.toggle('lit', neighbors.includes(k))
    })
    $('#node').innerHTML =
      `<h3>${tech[i].name}</h3><p>${t(tech[i].desc)}</p><small class="label">${t(text.related)}</small><p>${neighbors.map((j) => tech[j].name).join(' · ')}</p>`
  }
  nodes.forEach((node, i) => (node.onmouseenter = node.onfocus = node.onclick = () => select(i)))
  select(1)
}
function illustration(i: number) {
  const paths = Array.from({ length: 42 }, (_, n) => {
    const a = n / 42,
      b = a * Math.PI * 2
    if (i === 0)
      return `<path d="M0 240 Q100 ${240 + a * 40} 160 240 C260 ${240 - 420 * a} 280 ${240 + 400 * a} 380 240 S540 240 600 240" />`
    if (i === 1)
      return `<ellipse cx="300" cy="240" rx="185" ry="${30 + 115 * a}" transform="rotate(${60 * a - 45} 300 240)"/>`
    if (i === 2) {
      const x = 300 + 180 * Math.sin(b),
        y = 240 + 165 * Math.cos(b)
      return `<circle cx="${x}" cy="${y}" r="3" fill="currentColor"/><path d="M${x} ${y} Q${300 + 240 * Math.sin(6 * b)} 240 ${300 + 180 * Math.sin(4 * b)} ${240 + 165 * Math.cos(4 * b)}"/>`
    }
    return `<rect x="${300 - 150 * a}" y="${240 - 150 * a}" width="${300 * a}" height="${300 * a}" transform="rotate(${a * 90} 300 240)"/>`
  }).join('')
  return `<svg aria-hidden="true" viewBox="0 0 600 480" stroke="currentColor" fill="none" stroke-width="1.3">${paths}</svg>`
}
function beyond() {
  $('#interests').innerHTML = interests
    .map(
      (o) =>
        `<button><span>${o.name}</span><small class="label">/ ${o.idea}</small><p>${t(o.desc)}</p></button>`,
    )
    .join('')
  const buttons = all('#interests button')
  function activate(i: number) {
    buttons.forEach((btn, k) => btn.setAttribute('aria-pressed', String(i === k)))
    $('#light').innerHTML = illustration(i)
  }
  buttons.forEach((btn, i) => (btn.onclick = btn.onfocus = btn.onmouseenter = () => activate(i)))
  activate(0)
}
export function exhibits() {
  const layouts = {
    about: `<div class="essay"><p>${t(text.lead)}</p><p>${t(text.detail)}</p></div>`,
    works: `<div class="spread gallery"><div id="art"></div><div><div id="work" aria-live="polite"></div>
 <div class="arrows"><button id="work-prev" class="circle" aria-label="${t(text.prev)}">${icon('left')}</button>
 <button id="work-next" class="circle" aria-label="${t(text.next)}">${icon('right')}</button></div></div></div>`,
    tech: '<div class="spread"><div id="map"></div><div id="node" aria-live="polite"></div></div>',
    lab: '<div id="studies"></div>',
    beyond: '<div class="spread"><div id="light"></div><div id="interests"></div></div>',
    activity: `<div class="spread"><div><p id="stats"></p><a href="${profile.github}" class="pill" target="_blank" rel="noopener">${gitIcon} OKXX ${icon('upRight')}</a></div><div id="repositories"></div></div>`,
  }
  const keys = Object.keys(sections) as (keyof typeof sections)[]
  $('#exhibits').innerHTML =
    keys
      .map(
        (key, i) =>
          `<section id="${key}"><div class="heading"><span class="label">0${i + 1}</span><h2>${t(sections[key])}</h2></div>${layouts[key]}</section>`,
      )
      .join('') +
    `<footer><a href="#home" aria-label="OKXX">${mark}</a><span class="label">OKXX — ${profile.title}</span><button id="terminal">${icon('terminal')} ${t(copy.terminal)}</button><a href="#home">${t(text.top)} ${icon('upRight')}</a></footer>`
  gallery()
  network()
  lab()
  beyond()
  activity()
}
