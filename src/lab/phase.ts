// A detuned pair of oscillators slowly separates adjacent traces.
export function phase(ctx: CanvasRenderingContext2D, value: number) {
  ctx.clearRect(0, 0, 960, 600)
  ctx.lineWidth = 1.1
  ctx.globalCompositeOperation = 'lighter'
  for (let j = 0; j < 70; j++) {
    ctx.beginPath()
    ctx.strokeStyle = `hsla(${193 + j},95%,70%,.46)`
    for (let i = 0; i <= 900; i++) {
      const a = (i / 900) * Math.PI * 2
      ctx.lineTo(
        480 + (370 - j * 1.1) * Math.sin(3 * a + 0.009 * j + value * 0.03),
        300 + (166 + j * 0.96) * Math.cos(2 * a - 0.012 * j),
      )
    }
    ctx.stroke()
  }
}
