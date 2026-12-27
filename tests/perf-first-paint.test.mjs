import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile, readdir, stat } from 'node:fs/promises'
import { gzipSync } from 'node:zlib'
import { profile } from '../src/data/profile.ts'
import { LAZY_ROOT_MARGIN, observeLazyLoad } from '../src/utils/lazySrc.ts'
import { gatewayProjects, heroStageItems, novaWing } from '../src/data/projects.ts'

test('lazy observer uses 100px rootMargin and does not fire before intersect', () => {
  assert.equal(LAZY_ROOT_MARGIN, '100px 0px')
  let visible = false
  let savedCb
  let savedOpts
  class FakeIO {
    constructor(cb, opts) {
      savedCb = cb
      savedOpts = opts
    }
    observe() {}
    disconnect() {}
    unobserve() {}
    takeRecords() {
      return []
    }
  }
  const stop = observeLazyLoad({ id: 'el' }, () => {
    visible = true
  }, FakeIO)
  assert.equal(savedOpts.rootMargin, '100px 0px')
  assert.equal(visible, false)
  savedCb([{ isIntersecting: false }])
  assert.equal(visible, false)
  savedCb([{ isIntersecting: true }])
  assert.equal(visible, true)
  stop()
})

test('lazy observer degrades immediately without IntersectionObserver', () => {
  let visible = false
  const stop = observeLazyLoad({ id: 'el' }, () => {
    visible = true
  }, undefined)
  assert.equal(visible, true)
  stop()
})

test('gateway and nova cards use thumbs while lightbox keeps HD sources', () => {
  const courier = gatewayProjects.find((p) => p.id === 'courier')
  assert.ok(courier)
  assert.match(courier.primaryImage, /\.webp$/)
  assert.match(courier.primaryThumb, /\/evidence\/courier\/admin-orders\.webp$/)
  assert.equal(courier.primaryThumb, courier.primaryImage)
  for (const project of gatewayProjects.filter((p) => p.id !== 'courier')) {
    assert.match(project.primaryImage, /\.webp$/)
    assert.ok(project.primaryThumb)
    assert.notEqual(project.primaryThumb, project.primaryImage)
  }
  assert.match(heroStageItems[0].image, /\/projects\/aichat\/sources\.webp$/)
  assert.match(heroStageItems[0].thumb, /\/projects\/aichat\/sources-1440\.webp$/)
  assert.notEqual(heroStageItems[0].thumb, heroStageItems[0].image)
  assert.equal(novaWing.demo.src.includes('demo-preview.mp4'), true)
  assert.equal(novaWing.demo.fullSrc.includes('demo.mp4'), true)
  assert.equal(typeof novaWing.demo.bilibiliUrl, 'string')
})

test('built index.html is prerendered with whitepaper overview and poster preload', async () => {
  const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')
  assert.match(html, /<div id="app">[\s\S]+id="top"/)
  assert.ok(html.includes('资深全栈与 AI 工程化技术白皮书'))
  assert.ok(html.includes('5,249条自动化用例'))
  assert.match(
    html,
    /<link[^>]+rel="preload"[^>]+as="image"[^>]+href="\/projects\/aichat\/aichat-poster\.webp"/,
  )
  assert.match(html, /fetchpriority="high"/)
  assert.doesNotMatch(html, /lowcode-workbench\.jpg|sdk-monitor\.jpg|liveshop-orders\.jpg/)
})

test('main entry JS is sentry-free while Sentry lives in a delayed async chunk', async () => {
  const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')
  const entryMatch = html.match(/<script type="module"[^>]+src="(\/assets\/[^"]+\.js)"/)
  assert.ok(entryMatch, 'missing module entry script')
  const entryPath = new URL(`../dist${entryMatch[1]}`, import.meta.url)
  const entryCode = await readFile(entryPath, 'utf8')
  assert.doesNotMatch(entryCode, /@sentry\/vue/)
  assert.doesNotMatch(entryCode, /ingest\.us\.sentry\.io/)

  const assetsDir = new URL('../dist/assets/', import.meta.url)
  const names = await readdir(assetsDir)
  const sentryChunks = []
  for (const name of names.filter((n) => n.endsWith('.js'))) {
    const code = await readFile(new URL(name, assetsDir), 'utf8')
    if (code.includes('ingest.us.sentry.io') || code.includes('@sentry/vue')) {
      sentryChunks.push(name)
    }
  }
  assert.ok(sentryChunks.length >= 1, 'Sentry should be in a delayed async chunk')
  assert.ok(!sentryChunks.includes(entryMatch[1].replace('/assets/', '')))

  const raw = await readFile(entryPath)
  const gz = gzipSync(raw, { level: 9 }).length
  assert.ok(gz >= 30 * 1024, `main entry gzip ${gz} bytes is unexpectedly tiny`)
  assert.ok(gz <= 65 * 1024, `main entry gzip ${gz} bytes exceeds 65KB target`)
})

test('built index.html ships a single stylesheet with whitepaper layout CSS', async () => {
  const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')
  const sheets = [...html.matchAll(/<link[^>]+rel="stylesheet"[^>]*>/g)].map((m) => m[0])
  assert.equal(sheets.length, 1, `expected 1 stylesheet, got ${sheets.length}`)
  const href = sheets[0].match(/href="([^"]+\.css)"/)?.[1]
  assert.ok(href, 'missing stylesheet href')
  const css = await readFile(new URL(`../dist${href}`, import.meta.url), 'utf8')
  assert.match(css, /\.doc-shell/)
  assert.match(css, /\.adr-card/)
  assert.match(css, /\.closing-card/)
})

test('Sentry stays off the critical path until window load completes', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8')
  assert.match(main, /document\.readyState === 'complete'/)
  assert.match(main, /addEventListener\('load'/)
  assert.match(main, /timeout:\s*3000/)
  assert.match(main, /setTimeout\(load,\s*2000\)/)
  assert.match(main, /#sentry-test/)
})

test('prerendered html does not eagerly load below-fold images or autoplay video', async () => {
  const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')
  const appHtml = html.match(/<div id="app">([\s\S]*)<\/div>\s*<noscript>/)?.[1] ?? html
  assert.match(appHtml, /poster="\/projects\/aichat\/aichat-poster\.webp"/)
  assert.match(appHtml, /poster="\/projects\/nova-wing\/novawing-poster\.webp"/)
  assert.match(appHtml, /poster="\/projects\/offerflow\/offerflow-poster\.webp"/)
  assert.doesNotMatch(appHtml, /\bautoplay\b/)
})

test('three subtitled whitepaper videos exist and stay under 8MB each', async () => {
  for (const rel of [
    '../public/projects/aichat/aichat.mp4',
    '../public/projects/nova-wing/novawing.mp4',
    '../public/projects/offerflow/offerflow.mp4',
  ]) {
    const info = await stat(new URL(rel, import.meta.url))
    assert.ok(info.size > 500 * 1024, `${rel} too small`)
    assert.ok(info.size < 8 * 1024 * 1024, `${rel} exceeds 8MB`)
  }
})

test('prerendered html does not put wechat qr on the first-paint critical path', async () => {
  const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')
  const workHtml = await readFile(new URL('../dist-work/index.html', import.meta.url), 'utf8')
  assert.doesNotMatch(html, /wechat-qr\.(webp|jpg)/)
  assert.doesNotMatch(workHtml, /wechat-qr\.(webp|jpg)/)
})
