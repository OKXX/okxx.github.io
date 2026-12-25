import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { $, all } from './ui'
import { cue } from './sound'

export function motion() {
  const links = Array.from(all('nav a')) as HTMLAnchorElement[]
  let active = ''
  function update() {
    const current =
      links.findLast((a) => $(a.hash).getBoundingClientRect().top <= innerHeight * 0.35)?.hash || '#home'
    $('header').classList.toggle('past', scrollY > 55)
    if (active === current) return
    if (active) cue('sweep')
    active = current
    for (const a of links) {
      a.classList.toggle('active', a.hash === current)
      if (a.hash === current) a.setAttribute('aria-current', 'location')
      else a.removeAttribute('aria-current')
    }
  }
  addEventListener('scroll', update, { passive: true })
  update()
  gsap.registerPlugin(ScrollTrigger)
  const mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const lenis = new Lenis({ lerp: 0.105, anchors: true, autoRaf: true })
    lenis.on('scroll', ScrollTrigger.update)
    for (const heading of all('.heading h2,.essay p')) {
      gsap.from(heading, {
        y: 30,
        clipPath: 'inset(0 0 100% 0)',
        duration: 1.05,
        ease: 'power3.out',
        scrollTrigger: { trigger: heading, start: 'top 95%', once: true },
      })
    }
    gsap.to('.intro', {
      yPercent: -16,
      opacity: 0.12,
      ease: 'none',
      scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom 30%', scrub: 0.4 },
    })
    gsap.fromTo(
      '#art',
      { y: -14 },
      { y: 22, scrollTrigger: { trigger: '#art', scrub: 0.6, start: 'top bottom', end: 'bottom top' } },
    )
    return () => lenis.destroy()
  })
  mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
    const events = new AbortController()
    const options = { signal: events.signal }
    const ring = document.createElement('div')
    ring.className = 'cursor'
    document.body.append(ring)
    const xTo = gsap.quickTo(ring, 'x', { duration: 0.18 }),
      yTo = gsap.quickTo(ring, 'y', { duration: 0.18 })
    document.addEventListener(
      'pointermove',
      (e) => {
        xTo(e.clientX)
        yTo(e.clientY)
        ring.classList.toggle('show', !!(e.target as Element).closest('.pill,.circle,#art'))
      },
      options,
    )
    document.documentElement.addEventListener(
      'pointerleave',
      () => ring.classList.remove('show'),
      options,
    )
    for (const el of all('.pill,.circle,#art')) {
      const isArt = el.id === 'art'
      const mx = gsap.quickTo(el, isArt ? 'rotationY' : 'x', { duration: 0.45 })
      const my = gsap.quickTo(el, isArt ? 'rotationX' : 'y', { duration: 0.45 })
      el.addEventListener(
        'pointermove',
        (e) => {
          const r = el.getBoundingClientRect()
          mx(((e.clientX - r.left) / r.width - 0.5) * 10)
          my(((e.clientY - r.top) / r.height - 0.5) * (isArt ? -8 : 10))
        },
        options,
      )
      el.addEventListener(
        'pointerleave',
        () => {
          mx(0)
          my(0)
        },
        options,
      )
    }
    return () => {
      events.abort()
      ring.remove()
    }
  })
  document.addEventListener('visibilitychange', () => gsap.globalTimeline.paused(document.hidden))
}
