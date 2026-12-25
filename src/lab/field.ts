export function field(ctx: CanvasRenderingContext2D, k: number, seed = 0) {
  const colors = ['#72e6ff', '#bd93ff']
  const samples = Array.from({ length: 25 }, (_, i) => ({
    x: 80 + 800 * (0.5 + 0.5 * Math.sin(i * 813.13 + seed)),
    y: 60 + 480 * (0.5 + 0.5 * Math.cos(i * 315.8 + seed)),
    label: i % 2,
  }))
  ctx.clearRect(0, 0, 960, 600)
  const indices = samples.map((_, i) => i)
  for (let y = 8; y < 600; y += 14)
    for (let x = 8; x < 960; x += 14) {
      const distances = samples.map((s) => (s.x - x) ** 2 + (s.y - y) ** 2)
      indices.sort((a, b) => distances[a] - distances[b])
      const votes = indices.slice(0, k).reduce((sum, i) => sum + samples[i].label, 0)
      ctx.fillStyle = colors[Number(votes > k / 2)]
      ctx.globalAlpha = 0.23 + 0.5 * Math.abs((2 * votes) / k - 1)
      ctx.beginPath()
      ctx.arc(x, y, 3, 0, Math.PI * 2)
      ctx.fill()
    }
  ctx.globalAlpha = 1
  for (const s of samples) {
    ctx.beginPath()
    ctx.arc(s.x, s.y, 10, 0, 2 * Math.PI)
    ctx.fillStyle = colors[s.label]
    ctx.fill()
    ctx.strokeStyle = 'white'
    ctx.lineWidth = 3
    ctx.stroke()
  }
}
