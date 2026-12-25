import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { loadRepos, validRepos } from '../src/repositories.ts'
import { curve } from '../src/scene/curve.ts'
import { createCanvas } from '@napi-rs/canvas'
import { phase } from '../src/lab/phase.ts'
import { field } from '../src/lab/field.ts'
const repo = { name: 'okxx.github.io', fork: false, stargazers_count: 0 }
function fixture() {
  const store = new Map(),
    events = []
  const storage = { read: (k) => store.get(k), save: (k, v) => store.set(k, v) }
  function run(request, online = true) {
    return loadRepos(
      storage,
      'https://api.github.com/users/okxx/repos',
      online,
      (data, origin) => events.push({ data, origin }),
      request,
    )
  }
  return { events, store, run }
}
test('cache only display fields and skip a second request', async () => {
  const { events, run } = fixture()
  let calls = 0
  const request = async () => {
    calls++
    return Response.json([{ ...repo, unneeded: 'x' }])
  }
  await run(request)
  await run(request)
  assert.equal(calls, 1)
  assert.deepEqual(events, [
    { data: [repo], origin: 'live' },
    { data: [repo], origin: 'cached' },
  ])
})
test('respect rate limits and expired cache on network failures', async () => {
  const { store, events, run } = fixture()
  store.set('repos', JSON.stringify({ at: 1, data: [repo] }))
  let calls = 0
  await run(async () => {
    calls++
    return new Response(null, { status: 429, headers: { 'Retry-After': '1200' } })
  })
  assert.ok(Number(store.get('retry')) - Date.now() > 1199000)
  const fail = async () => {
    calls++
    throw Error('offline')
  }
  await run(fail)
  store.delete('retry')
  await run(fail, false)
  await run(fail)
  assert.equal(calls, 2)
  assert.deepEqual(
    events.map((e) => e.origin),
    Array(4).fill('cached'),
  )
})
test('malformed storage and unexpected response leave the snapshot intact', async () => {
  const { store, events, run } = fixture()
  store.set('repos', '{')
  await run(async () => Response.json({ message: 'limit' }))
  assert.deepEqual(events, [])
  for (const name of ['..', 'a/b', 'bad" onclick=', '<script>'])
    assert.equal(validRepos([{ ...repo, name }]), false)
})
test('all forms have finite points and fallback assets', () => {
  for (let f = 0; f < 3; f++) {
    assert.ok(existsSync('public/form-' + f + '.webp'))
    for (let u = -3; u < 3; u += 0.01) assert.ok(curve(f, u, 2 * u, 0.96).every(Number.isFinite))
  }
  for (const file of ['cover.jpg', 'dust.webp', 'favicon.svg']) assert.ok(existsSync('public/' + file))
})
test('each lab responds to its controls', () => {
  for (const draw of [field, phase]) {
    const canvas = createCanvas(960, 600),
      ctx = canvas.getContext('2d')
    draw(ctx, 1)
    const before = canvas.toBuffer('image/png')
    draw(ctx, 13)
    assert.notDeepEqual(before, canvas.toBuffer('image/png'))
  }
})
