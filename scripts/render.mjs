// Bake subpixel filaments and optical scatter once, off the critical path.
import { createCanvas, ImageData } from '@napi-rs/canvas'
import { writeFileSync, mkdirSync } from 'node:fs'
import { curve, tilt } from '../src/scene/curve.ts'
mkdirSync('.local', { recursive: true })
let seed = 32
const rand = () => (seed = Math.imul(seed, 16807) >>> 0) / 4294967296
const { sin, cos, exp, log, sqrt, PI } = Math
const gaussian = () => sqrt(-2 * log(rand())) * cos(6.283 * rand())
const N = 1800
const out = createCanvas(N, N),
  ctx = out.getContext('2d')
const film = new Float32Array(N * N)
function dot(x, y, a) {
  const i = x | 0,
    j = y | 0,
    k = j * N + i,
    dx = x - i,
    dy = y - j
  if (i <= 0 || i >= N - 1 || j <= 0 || j >= N - 1) return
  film[k] += a * (1 - dx) * (1 - dy)
  film[k + 1] += a * dx * (1 - dy)
  film[k + N] += a * (1 - dx) * dy
  film[k + N + 1] += a * dx * dy
}
function scatter(radius, weight) {
  const src = new Float32Array(film),
    temp = new Float32Array(src.length)
  const blend = 1 - exp(-1 / radius)
  for (const axis of [1, N]) {
    for (let j = 0; j < N; j++) {
      let start = axis === 1 ? j * N : j,
        left = 0,
        right = 0
      for (let i = 0; i < N; i++) {
        const k = start + i * axis,
          m = start + (N - 1 - i) * axis
        left += (src[k] - left) * blend
        right += (src[m] - right) * blend
        temp[k] += left * 0.5
        temp[m] += right * 0.5
      }
    }
    src.set(temp)
    temp.fill(0)
  }
  for (let k = 0; k < film.length; k++) film[k] += weight * src[k]
}
function develop(name) {
  scatter(2, 0.45)
  scatter(9, 0.35)
  scatter(45, 0.43)
  scatter(125, 0.45)
  const pixels = new Uint8ClampedArray(N * N * 4)
  for (let i = 0; i < film.length; i++) {
    const f = film[i],
      violet = 0.5 + 0.5 * sin(((i % N) / N) * 8 + (i / (N * N)) * 4)
    const density = Math.pow(f * 1.45, 0.98)
    const edge = Math.min(1, 6 * (1 - (Math.hypot((i % N) - N / 2, Math.floor(i / N) - N / 2) * 2) / N))
    const light = Math.max(0, edge) * 255
    pixels[4 * i] = light * (1 - exp(-density * (0.52 + 0.22 * violet)))
    pixels[4 * i + 1] = light * (1 - exp(-density * (1.11 - 0.27 * violet)))
    pixels[4 * i + 2] = light * (1 - exp(-density * 1.82))
    pixels[4 * i + 3] = 255
  }
  ctx.putImageData(new ImageData(pixels, N, N), 0, 0)
  writeFileSync('public/' + name + '.webp', out.toBuffer('image/webp', 93))
  const small = createCanvas(740, 740)
  small.getContext('2d').drawImage(out, 0, 0, 740, 740)
  writeFileSync('.local/' + name + '.png', small.toBuffer('image/png'))
  film.fill(0)
}
for (let form = 0; form < 3; form++) {
  for (let strand = 0; strand < 1450; strand++) {
    const v = rand() < 0.78 ? (strand % 3) * 2.094 + gaussian() * 0.075 : 6.28 * rand(),
      r = 0.9 + 0.045 * gaussian(),
      width = 0.00025 + rand() ** 5 * 0.024
    const intensity = (0.012 + rand() ** 10 * 0.22) * (1 + 0.6 * cos(3 * v)),
      phase = rand() * 6.28
    const count = strand < 25 ? 15000 : 2050
    for (let i = 0; i < count; i++) {
      const u = (i / count - 0.5) * PI * 2
      const dust = rand() < 0.065
      const g = dust ? 0.13 * rand() : width
      const [x, y, z] = curve(form, u, v, r)
      const X = x * cos(tilt) - y * sin(tilt),
        Y = x * sin(tilt) + y * cos(tilt)
      const focus = 1 + 0.05 * z
      const hot = (0.25 + (0.5 + 0.5 * cos(2 * u + phase)) ** 3) * (1.1 + 0.65 * cos(2 * u - 0.6))
      const energy = (dust ? 0.3 * rand() ** 5 : intensity) * hot * (1.1 + z) * (form === 1 ? 0.75 : 1)
      dot(((1 + X * focus + gaussian() * g) * N) / 2, ((1 - Y * focus + gaussian() * g) * N) / 2, energy)
    }
  }
  for (let line = 0; line < 23; line++) {
    const v = rand() * 6.28,
      radius = 0.54 + rand() * 0.44,
      phase = rand() * 6.28
    for (let j = 0; j < 18000; j++) {
      const u = (j / 18000) * 6.28
      const x = radius * cos(u),
        y = radius * 0.47 * sin(u) + 0.14 * cos(u * 2 + v)
      dot(
        ((1 + x * cos(tilt) - y * sin(tilt) + 0.0003 * gaussian()) * N) / 2,
        ((1 - x * sin(tilt) - y * cos(tilt) + 0.0003 * gaussian()) * N) / 2,
        0.16 * (0.5 + 0.5 * cos(u + phase)) ** 5,
      )
    }
  }
  for (let i = 0; i < 15500; i++) {
    const u = rand() * 6.28 - PI
    const [x, y] = curve(form, u, 6.28 * rand(), 0.75 + 0.55 * gaussian())
    const X = ((1 + x * cos(tilt) - y * sin(tilt) + gaussian() * 0.1) * N) / 2,
      Y = ((1 - x * sin(tilt) - y * cos(tilt) + gaussian() * 0.1) * N) / 2
    const size = 0.28 + rand() ** 12 * 1.36,
      power = 0.06 + rand() ** 5 * 4.2
    for (let j = 0; j < size * size * 6; j++)
      dot(X + size * gaussian() * 0.6, Y + size * gaussian() * 0.6, power)
  }
  develop('form-' + form)
}
for (let i = 0; i < 2800; i++) {
  const x = rand() * N,
    y = rand() * N
  const size = 0.27 + rand() ** 8 * 1.31,
    power = 0.08 + rand() ** 5 * 1.7
  for (let j = 0; j < size * size * 5; j++)
    dot(x + size * gaussian() * 0.65, y + size * gaussian() * 0.65, power)
}
develop('dust')
