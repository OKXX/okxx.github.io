import { $, t, read, save } from '../ui'
import { forms } from '../config'
import './scene.css'
export const reduce = matchMedia('(prefers-reduced-motion: reduce)')
export function sculpture() {
  const space = $('#space'),
    home = $('#home'),
    skip = $('#skip')
  space.innerHTML = '<div class="object"><div class="plates"></div><canvas></canvas></div>'
  const object = $('.object'),
    plates = $('.plates'),
    canvas = $<HTMLCanvasElement>('.object canvas')
  const layers = forms.map((_, i) => {
    const layer = document.createElement('div')
    layer.className = 'layer'
    plates.append(layer)
    if (!i) layer.style.backgroundImage = 'url(/form-0.webp)'
    return layer
  })
  let gpu: ReturnType<typeof import('./gpu').particles> | undefined
  let visible = false,
    frame = 0,
    previous = 0,
    clock = 0,
    x = 0,
    y = 0,
    targetX = 0,
    targetY = 0,
    scroll = 0
  let from = 0,
    to = 0,
    morph = 1
  let opening = read('seen') || reduce.matches || location.hash ? 1 : 0
  const start = performance.now()
  function finish() {
    opening = 1
    skip.hidden = true
    document.body.classList.remove('entering')
    save('seen', '1')
  }
  if (!opening) {
    document.addEventListener('pointerdown', finish, { once: true })
    skip.hidden = false
    document.body.classList.add('entering')
    skip.onclick = finish
    document.addEventListener('keydown', (e) => {
      if (opening < 1 && (e.key === 'Escape' || e.key === 'Tab')) finish()
    })
    window.setTimeout(finish, 2450)
  }
  function change(delta: number) {
    finish()
    from = to
    to = (to + delta + forms.length) % forms.length
    morph = reduce.matches ? 1 : 0
    layers[to].style.backgroundImage = 'url(/form-' + to + '.webp)'
    layers.forEach((el, i) => (el.style.opacity = i === to ? '1' : '0'))
    $('#form').textContent = t(forms[to])
    $('.count').textContent = '0' + (to + 1)
    $('.line').style.setProperty('--progress', ((to + 1) / forms.length) * 100 + '%')
  }
  $('#next').onclick = () => change(1)
  $('#prev').onclick = () => change(-1)
  home.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || reduce.matches) return
    const rect = object.getBoundingClientRect()
    targetX = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1))
    targetY = Math.max(-1, Math.min(1, 1 - ((e.clientY - rect.top) / rect.height) * 2))
  })
  home.onpointerleave = () => {
    targetX = targetY = 0
  }
  function tick(now: number) {
    const dt = Math.min(0.05, (now - previous) * 0.001)
    previous = now
    clock += dt
    if (opening < 1) {
      opening = Math.min(1, (now - start) / 2250)
      if (opening >= 1) finish()
    }
    x += (targetX - x) * dt * 4
    y += (targetY - y) * dt * 4
    scroll += (Math.min(1, Math.max(0, scrollY / home.offsetHeight)) - scroll) * dt * 9
    morph = Math.min(1, morph + dt * 0.89)
    object.style.transform = `translate(calc(-50% + ${x * 15}px),calc(-50% + ${y * -16 + scroll * 95}px)) scale(${0.88 + opening * 0.12 + scroll * 0.14})`
    plates.style.opacity = String(Math.max(0, (opening - 0.58) / 0.42) * (1 - scroll * 0.7))
    plates.style.transform = 'rotate(' + Math.sin(clock * 0.21) * 2.4 + 'deg)'
    gpu?.draw(clock, opening, scroll, x, y, from, to, morph * morph * (3 - 2 * morph))
    frame = requestAnimationFrame(tick)
  }
  function sync() {
    cancelAnimationFrame(frame)
    if (reduce.matches) {
      finish()
      plates.removeAttribute('style')
      object.removeAttribute('style')
      canvas.hidden = true
    } else if (visible && !document.hidden) {
      canvas.hidden = false
      previous = performance.now()
      frame = requestAnimationFrame(tick)
    }
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  }).observe(home)
  document.addEventListener('visibilitychange', sync)
  reduce.addEventListener('change', sync)
  const context = !reduce.matches && canvas.getContext('webgl2', { alpha: true, antialias: false })
  if (context)
    import('./gpu')
      .then(({ particles }) => {
        gpu = particles(canvas, context, matchMedia('(max-width: 760px), (pointer:coarse)').matches)
        canvas.addEventListener('webglcontextlost', () => {
          gpu?.dispose()
          gpu = undefined
          canvas.hidden = true
        })
      })
      .catch(() => {
        finish()
      })
  else finish()
}
