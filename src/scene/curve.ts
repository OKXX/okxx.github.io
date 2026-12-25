// Object coordinates, with positive Y up. Each strand follows the same path at a different phase.
const { sin, cos } = Math
export function curve(form: number, u: number, v: number, r: number) {
  const a = cos(u),
    b = sin(u)
  if (form === 1) {
    const f = v + u * 2
    return [u * 0.23 + r * 0.1 * cos(f), 0.27 * sin(1.6 * u) + r * 0.28 * sin(f), 0.35 * r * cos(f)]
  }
  if (form === 2) {
    const incl = 0.42 * sin(v) + 0.21 * r
    return [
      0.68 * a,
      0.68 * b * cos(incl) - 0.21 * r * sin(v + u * 3),
      0.68 * b * sin(incl) + 0.15 * r * cos(v + u * 3),
    ]
  }
  const f = v + u + 0.42 * sin(2 * u + v) + 0.13 * sin(3 * u - v)
  const radius = 0.56 + 0.025 * sin(3 * u + 0.5) + r * (0.215 * cos(f) + 0.046 * sin(3 * f + u))
  const x = radius * a,
    y = radius * b,
    z = 0.085 * sin(2 * u + 1.8) + 0.24 * r * sin(f)
  return [x, 0.65 * y + 0.76 * z, 0.828 * y - 0.56 * z]
}
export const tilt = 0.61
