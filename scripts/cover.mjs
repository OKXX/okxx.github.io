import { createCanvas, Path2D, loadImage } from '@napi-rs/canvas'
import { writeFileSync } from 'node:fs'
import { wordPath } from '../src/brand.ts'
const card = createCanvas(1200, 630),
  ctx = card.getContext('2d')
ctx.fillStyle = '#050911'
ctx.fillRect(0, 0, 1200, 630)
ctx.globalCompositeOperation = 'screen'
ctx.drawImage(await loadImage('public/dust.webp'), 0, -285, 1200, 1200)
ctx.drawImage(await loadImage('public/form-0.webp'), 516, -35, 700, 700)
ctx.translate(66, 222)
ctx.fillStyle = '#f2f6ff'
ctx.fill(new Path2D(wordPath), 'evenodd')
ctx.fillStyle = '#abd4ff'
ctx.font = '26px sans-serif'
ctx.fillText('B E Y O N D   T H E   C O D E', 0, 164)
writeFileSync('public/cover.jpg', card.toBuffer('image/jpeg', 94))
