import {
  WebGLRenderer,
  PerspectiveCamera,
  BufferGeometry,
  BufferAttribute,
  ShaderMaterial,
  Scene,
  Points,
  AdditiveBlending,
  Vector2,
} from 'three'
import vertexShader from './flow.vert?raw'
import fragmentShader from './flow.frag?raw'
import { wordPath } from '../brand'

function sampleLogo() {
  const ctx = document.createElement('canvas').getContext('2d')!
  ctx.canvas.width = 473
  ctx.canvas.height = 100
  ctx.fill(new Path2D(wordPath), 'evenodd')
  const pixels = ctx.getImageData(0, 0, 473, 100).data
  const points: number[] = []
  for (let k = 3; k < pixels.length; k += 4) if (pixels[k]) points.push(k >> 2)
  return points
}
export function particles(canvas: HTMLCanvasElement, context: WebGL2RenderingContext, mobile: boolean) {
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: false })
  const camera = new PerspectiveCamera((2 * Math.atan(1 / 6) * 180) / Math.PI, 1, 0.1, 20)
  camera.position.z = 6
  const scene = new Scene()
  const count = mobile ? 17500 : 68000
  const geometry = new BufferGeometry()
  const seed = new Float32Array(count * 3),
    logo = new Float32Array(count * 2)
  const samples = sampleLogo()
  for (let i = 0; i < count; i++) {
    seed[i * 3] = Math.random() * Math.PI * 2
    seed[i * 3 + 1] = Math.random()
    seed[i * 3 + 2] = Math.random()
    const p = samples[Math.floor(Math.random() * samples.length)]
    logo[2 * i] = ((p % 473) - 236) / 340
    logo[2 * i + 1] = (50 - Math.floor(p / 473)) / 340
  }
  geometry.setAttribute('position', new BufferAttribute(seed, 3))
  geometry.setAttribute('seed', geometry.getAttribute('position'))
  geometry.setAttribute('logo', new BufferAttribute(logo, 2))
  const uniforms = {
    time: { value: 0 },
    opening: { value: 1 },
    approach: { value: 0 },
    pointer: { value: new Vector2() },
    density: { value: 1 },
    morph: { value: 1 },
    fromShape: { value: 0 },
    toShape: { value: 0 },
  }
  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  })
  const mesh = new Points(geometry, material)
  mesh.frustumCulled = false
  scene.add(mesh)
  function resize() {
    const compact = mobile || innerWidth <= 760
    geometry.setDrawRange(0, compact ? 17500 : count)
    const dpr = Math.min(devicePixelRatio, compact ? 1.2 : 1.6)
    const size = Math.min(1650, canvas.clientWidth * dpr)
    renderer.setSize(size, size, false)
    uniforms.density.value = Math.max(0.82, size / 960)
  }
  resize()
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  return {
    draw(
      time: number,
      opening: number,
      approach: number,
      x: number,
      y: number,
      from: number,
      to: number,
      morph: number,
    ) {
      uniforms.time.value = time
      uniforms.opening.value = opening
      uniforms.approach.value = approach
      uniforms.pointer.value.set(x, y)
      uniforms.fromShape.value = from
      uniforms.toShape.value = to
      uniforms.morph.value = morph
      mesh.rotation.set(-0.06 * y, 0.07 * x, Math.sin(time * 0.21) * -0.042)
      renderer.render(scene, camera)
    },
    dispose() {
      observer.disconnect()
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    },
  }
}
