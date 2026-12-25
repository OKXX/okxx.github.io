import { $, read, save, t } from './ui'
import { copy } from './config'

let context: AudioContext | undefined,
  noise: AudioBuffer,
  enabled = read('sound') === 'on'
// All effects use filtered noise. No media requests or recorded samples.
function init() {
  if (context) return context
  const ctx = new AudioContext()
  context = ctx
  noise = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate)
  const samples = noise.getChannelData(0)
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
  const bed = ctx.createBufferSource()
  bed.buffer = noise
  bed.loop = true
  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 105
  const level = ctx.createGain()
  level.gain.value = 0.18
  bed.connect(filter).connect(level).connect(ctx.destination)
  bed.start()
  return ctx
}
export function cue(effect: 'sweep' | 'click' | 'key') {
  if (!enabled || !context || context.state !== 'running') return
  const ctx = context,
    now = ctx.currentTime
  const sweep = effect === 'sweep'
  const duration = sweep ? 0.82 : effect === 'key' ? 0.024 : 0.065
  const source = ctx.createBufferSource(),
    filter = ctx.createBiquadFilter(),
    amp = ctx.createGain()
  source.buffer = noise
  filter.type = 'bandpass'
  filter.frequency.setValueAtTime(sweep ? 130 : effect === 'key' ? 2300 : 1100, now)
  filter.frequency.exponentialRampToValueAtTime(sweep ? 1250 : 430, now + duration)
  amp.gain.setValueAtTime(0.0001, now)
  amp.gain.exponentialRampToValueAtTime(sweep ? 0.105 : 0.064, now + duration * 0.21)
  amp.gain.exponentialRampToValueAtTime(0.0001, now + duration)
  source.connect(filter).connect(amp).connect(ctx.destination)
  source.start(now, Math.random())
  source.stop(now + duration)
}
export function sound() {
  const button = $<HTMLButtonElement>('#audio')
  const render = () => {
    button.setAttribute('aria-pressed', String(enabled))
    $('#audio b').textContent = t(enabled ? copy.on : copy.off)
  }
  if (!window.AudioContext) {
    button.disabled = true
    return
  }
  async function sync() {
    try {
      if (enabled && !document.hidden) await init().resume()
      else await context?.suspend()
    } catch {
      enabled = false
      render()
    }
  }
  button.onclick = async () => {
    enabled = !enabled
    save('sound', enabled ? 'on' : 'off')
    render()
    await sync()
    cue('sweep')
  }
  function unlock() {
    if (enabled) void sync().then(() => cue('sweep'))
    removeEventListener('pointerdown', unlock)
    removeEventListener('keydown', unlock)
  }
  if (enabled) {
    addEventListener('pointerdown', unlock)
    addEventListener('keydown', unlock)
  }
  document.addEventListener('visibilitychange', () => {
    if (context) void sync()
  })
  document.addEventListener('click', (e) => {
    const el = (e.target as Element).closest('button,a')
    if (el && el !== button) cue(el.matches('.circle,#skip') ? 'sweep' : 'click')
  })
  render()
}
