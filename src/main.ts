import '@fontsource-variable/manrope/index.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import './style.css'
import { copy as c, forms, navigation, profile as p } from './config'
import { $, all, gitIcon, icon, mark, save, t, wordmark, zh } from './ui'

import { sculpture } from './scene'
import { exhibits } from './exhibits'
import './interaction.css'
import { motion } from './motion'
import { sound } from './sound'
import { terminal } from './terminal'

document.documentElement.lang = zh ? 'zh-CN' : 'en'
$('#app').innerHTML = `
<header><a class="brand" href="#home" aria-label="OKXX">${mark}</a>
<nav id="navigation">${navigation.map((key) => `<a href="#${key}">${t(c[key])}</a>`).join('')}</nav>
<div class="tools">
<button id="audio" aria-pressed="false"><span class="bars" aria-hidden="true">${'<i></i>'.repeat(7)}</span><span>${t(c.sound)} <b>${t(c.off)}</b></span></button>
<button id="language" aria-label="${zh ? 'English' : '简体中文'}">${zh ? 'EN' : '中'}</button>
<button id="menu" aria-label="${t(c.menu)}" aria-controls="navigation" aria-expanded="false">${icon('menu')}</button>
</div></header>
<main>
<section id="home">
<div id="space" aria-hidden="true"></div>
<div class="intro">
<h1>${wordmark}<span>${p.title}</span></h1>
<p>${p.tagline}</p>
<div class="actions">
<a class="pill bright" href="#works">${t(c.explore)} ${icon('down')}</a>
<a class="pill" href="${p.github}" target="_blank" rel="noopener">${gitIcon} GitHub ${icon('upRight')}</a>
</div>
</div>
<div class="rail">
<a href="#about" class="scroll label"><span>${icon('down')}</span>${t(c.scroll)}</a>
<button id="skip" hidden>${t(c.skip)}</button>
<div class="forms"><span class="label" id="form" aria-live="polite">${t(forms[0])}</span><span class="count">01</span><span class="line"></span>03
<button class="circle" id="prev" aria-label="${t(c.previous)}">${icon('left')}</button>
<button class="circle" id="next" aria-label="${t(c.next)}">${icon('right')}</button></div>
</div></section>
<div id="exhibits"></div>
</main>`
$('#language').onclick = () => {
  const next = zh ? 'en' : 'zh'
  save('lang', next)
  const url = new URL(location.href)
  url.searchParams.set('lang', next)
  location.replace(url.href)
}
const menu = $('#menu')
function setMenu(open: boolean) {
  menu.setAttribute('aria-expanded', String(open))
  menu.innerHTML = icon(open ? 'close' : 'menu')
  $('header').classList.toggle('open', open)
}
menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true')
all('header a').forEach((a) => (a.onclick = () => setMenu(false)))
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setMenu(false)
})
sculpture()
exhibits()
motion()
sound()
terminal()
