import test from 'node:test'
import assert from 'node:assert/strict'
import { access, readFile, readdir, stat } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import {
  MAIN_SITE_URL,
  POSITIONING,
  RESUME_FILENAME,
  RESUME_LEGACY_FILENAME,
  RESUME_SHA256,
  WORK_SITE_URL,
} from '../src/data/siteConfig.ts'
import { links, navigation } from '../src/data/links.ts'
import { aiChat, aiCompanions, gatewayProjects, heroStageItems, novaWing } from '../src/data/projects.ts'
import { articles, openSource } from '../src/data/articles.ts'
import { stackDomains } from '../src/data/skills.ts'
import { education, experience } from '../src/data/experience.ts'
import { profile } from '../src/data/profile.ts'
import { socialTags } from '../scripts/site-meta.ts'
import {
  aichatCase,
  analyticsCase,
  courierCase,
  liveshopCase,
  lowcodeCase,
  workIndexCards,
} from '../src/work/workData.ts'
import {
  commercialTimeline,
  comparisonRows,
  overviewKpis,
  testPyramidRows,
  tocItems,
  whitepaperProjects,
} from '../src/data/whitepaperData.ts'
import workRoutes from '../src/work/routes.json' with { type: 'json' }

const sha256 = (buf) => createHash('sha256').update(buf).digest('hex')

test('unified career positioning, whitepaper factual baseline, timeline alignment and zero forbidden words', () => {
  assert.equal(POSITIONING, 'AI 应用全栈工程师 · 7 年商业前端架构')
  assert.equal(profile.positioning, POSITIONING)
  assert.equal(profile.email, '2661043132@qq.com')
  assert.equal(profile.phone, '18352517082')
  assert.equal(tocItems.length, 6)
  assert.equal(overviewKpis.length, 4)
  assert.equal(comparisonRows.length, 3)
  assert.equal(testPyramidRows.length, 3)
  assert.deepEqual(
    whitepaperProjects.map((p) => [p.id, p.period]),
    [
      ['aichat', '2026.11–2026.12'],
      ['novawing', '2026.07–2026.10'],
      ['offerflow', '2026.06–2026.08'],
    ],
  )
  assert.equal(commercialTimeline[0].period, '2025.08–2026.05')
  for (const p of whitepaperProjects) {
    assert.ok(p.video.chapters.length >= 4 && p.video.chapters.length <= 6)
    assert.ok(p.adrs.length >= 2 && p.adrs.length <= 3)
    assert.ok(p.contractCode.length > 50)
  }
  assert.equal(profile.careerSnapshot.length, 2)
  assert.equal(experience.length, 2)
  assert.deepEqual(
    experience.map((e) => e.company),
    [
      '友谊时光科技股份有限公司',
      '文思海辉智科科技有限公司无锡分公司',
    ],
  )
  assert.deepEqual(
    experience.map((e) => e.period),
    ['2025 — 2026', '2019 — 2025'],
  )
  assert.equal(education.length, 2)
  assert.equal(education[0].school, '南京邮电大学')
  assert.equal(education[0].degree, '非全日制本科')
  assert.equal(education[0].period, '2023 — 2026')
  assert.equal(stackDomains.length, 6)
  assert.ok(stackDomains.every((d) => d.items.length === 4))
  assert.equal(articles[0].title, '页面级 Scope：复杂页面的状态边界')
  assert.equal(openSource.length, 4)

  const expectedEnterpriseOrder = ['analytics', 'courier', 'lowcode', 'liveshop']
  const expectedHeroOrder = ['aichat', ...expectedEnterpriseOrder]
  const expectedWorkOrder = ['aichat', 'courier', 'analytics', 'lowcode', 'liveshop']
  assert.deepEqual(
    heroStageItems.map((p) => p.id),
    expectedHeroOrder,
  )
  assert.deepEqual(
    gatewayProjects.map((p) => p.id),
    expectedEnterpriseOrder,
  )
  assert.deepEqual(
    workIndexCards.map((p) => p.id),
    expectedWorkOrder,
  )
  assert.equal(workIndexCards[0].id, 'aichat')
  assert.equal(aiChat.number, '01')
  assert.equal(aiChat.shots.length, 5)
  assert.equal(links.workAichat, 'https://work.weijianjun.me/projects/aichat/')
  assert.equal(aichatCase.number, '01')
  assert.equal(aichatCase.evidence.length, 5)
  assert.equal(aichatCase.decisions.length, 3)
  assert.equal(courierCase.number, '02')
  assert.equal(analyticsCase.number, '03')
  assert.equal(lowcodeCase.number, '04')
  assert.equal(liveshopCase.number, '05')
  for (const c of [aichatCase, courierCase, analyticsCase, lowcodeCase, liveshopCase]) {
    assert.ok(c.valueTrio.whatIDid.length > 10)
    assert.ok(c.valueTrio.hardProblem.length > 10)
    assert.ok(c.valueTrio.whyItMatters.length > 10)
  }

  assert.equal(novaWing.flow.length, 6)
  assert.equal(novaWing.evidence.length, 3)
  assert.equal(novaWing.links.repo, 'https://github.com/weijianjunwjj/nova-wing')
  assert.equal(aiCompanions.length, 2)
  assert.equal(liveshopCase.appEvidence.length, 7)
  assert.equal(liveshopCase.crossEndFlow.length, 4)
  assert.ok(liveshopCase.ownership.collabItems.some((item) => item.includes('网易云信 IM')))
  assert.ok(liveshopCase.appEvidence.every((shot) => shot.provenance.includes('Mock')))

  const serialized = JSON.stringify({
    profile,
    whitepaperProjects,
    comparisonRows,
    testPyramidRows,
    commercialTimeline,
    gatewayProjects,
    heroStageItems,
    workIndexCards,
    aiChat,
    aichatCase,
    novaWing,
    aiCompanions,
    stackDomains,
    experience,
    education,
    articles,
    openSource,
    courierCase,
    lowcodeCase,
    analyticsCase,
    liveshopCase,
  })
  assert.doesNotMatch(serialized, /fly[- ]?weave|速众|suconnect|su-ui|递吾件融/i)
  assert.doesNotMatch(serialized, /\u51bb\u7ed3/)
})

test('all external links use HTTPS and bidirectional site URLs are configured', () => {
  assert.equal(MAIN_SITE_URL, 'https://weijianjun.me/')
  assert.equal(WORK_SITE_URL, 'https://work.weijianjun.me/')
  assert.equal(navigation.length, 4)
  assert.ok(navigation.every((item) => item.href.startsWith('#')))

  const externalUrls = [
    ...Object.values(links).filter((href) => href !== links.resume),
    ...articles.map((a) => a.href),
    ...openSource.map((a) => a.href),
    ...aiCompanions.map((c) => c.href).filter(Boolean),
  ]
  for (const href of externalUrls) {
    assert.equal(new URL(href).protocol, 'https:', `Expected HTTPS URL: ${href}`)
  }
})

test('resume PDF uses exact unified filename and identical SHA-256 across both sites', async () => {
  assert.equal(RESUME_FILENAME, '魏建军-资深7年前端-18352517082.pdf')
  const paths = [
    `../public/resume/${RESUME_FILENAME}`,
    `../public/resume/${RESUME_LEGACY_FILENAME}`,
    `../work/public/resume/${RESUME_FILENAME}`,
    `../work/public/resume/${RESUME_LEGACY_FILENAME}`,
    `../dist/resume/${RESUME_FILENAME}`,
    `../dist/resume/${RESUME_LEGACY_FILENAME}`,
    `../dist-work/resume/${RESUME_FILENAME}`,
    `../dist-work/resume/${RESUME_LEGACY_FILENAME}`,
  ]
  for (const rel of paths) {
    const data = await readFile(new URL(rel, import.meta.url))
    assert.equal(data.subarray(0, 5).toString(), '%PDF-', `${rel} must be a valid PDF`)
    assert.equal(sha256(data), RESUME_SHA256, `${rel} SHA-256 mismatch`)
  }
})

test('social metadata uses confirmed production origin and rejects unsafe URLs', () => {
  const tags = socialTags({})
  assert.equal(tags.find((t) => t.tag === 'title').children, profile.meta.title)
  assert.equal(
    tags.find((t) => t.attrs?.property === 'og:image').attrs.content,
    'https://weijianjun.me/og.png',
  )
  assert.equal(tags.find((t) => t.tag === 'link').attrs.href, 'https://weijianjun.me/')
  for (const bad of [
    'http://career.example',
    'https://user:pass@career.example',
    'https://career.example/?token=value',
  ]) {
    assert.throws(() => socialTags({ VITE_SITE_URL: bad }))
  }
})

test('main site production dist contains whitepaper metadata, 3 subtitled videos (<8MB), version.json and zero source maps', async () => {
  const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')
  assert.ok(html.includes(profile.meta.title))
  assert.ok(html.includes('https://work.weijianjun.me/'))
  assert.ok(html.includes(RESUME_FILENAME))
  assert.doesNotMatch(html, /Vite \+ Vue|src="https?:\/\//)
  assert.doesNotMatch(html, /\u51bb\u7ed3/)

  for (const asset of [
    '/og.png',
    '/favicon.svg',
    '/projects/aichat/aichat.mp4',
    '/projects/aichat/aichat-poster.webp',
    '/projects/nova-wing/novawing.mp4',
    '/projects/nova-wing/novawing-poster.webp',
    '/projects/offerflow/offerflow.mp4',
    '/projects/offerflow/offerflow-poster.webp',
  ]) {
    await access(new URL(`../dist${asset}`, import.meta.url))
  }

  for (const mp4 of [
    '../dist/projects/aichat/aichat.mp4',
    '../dist/projects/nova-wing/novawing.mp4',
    '../dist/projects/offerflow/offerflow.mp4',
  ]) {
    const st = await stat(new URL(mp4, import.meta.url))
    assert.ok(st.size > 500 * 1024, `${mp4} should be > 500KB`)
    assert.ok(st.size < 8 * 1024 * 1024, `${mp4} should be < 8MB`)
  }

  const version = JSON.parse(await readFile(new URL('../dist/version.json', import.meta.url), 'utf8'))
  assert.match(version.sha, /^([0-9a-f]{40}|local)$/)

  const assetsDir = new URL('../dist/assets/', import.meta.url)
  const names = await readdir(assetsDir)
  assert.deepEqual(
    names.filter((n) => n.endsWith('.map')),
    [],
  )
  for (const js of names.filter((n) => n.endsWith('.js'))) {
    const code = await readFile(new URL(js, assetsDir), 'utf8')
    assert.doesNotMatch(code, /sourceMappingURL=/)
  }
})

test('work subsite dist-work emits all static routes with distinct titles, CNAME and evidence assets', async () => {
  const html = await readFile(new URL('../dist-work/index.html', import.meta.url), 'utf8')
  assert.ok(html.includes(POSITIONING))
  assert.ok(html.includes('https://weijianjun.me/'))
  assert.ok(html.includes(RESUME_FILENAME))
  assert.doesNotMatch(html, /src="https?:\/\//)

  const cname = (await readFile(new URL('../dist-work/CNAME', import.meta.url), 'utf8')).trim()
  assert.equal(cname, 'work.weijianjun.me')
  await access(new URL('../dist-work/.nojekyll', import.meta.url))
  await access(new URL('../dist-work/version.json', import.meta.url))

  const seenTitles = new Set()
  for (const route of Object.values(workRoutes)) {
    const entry = route === '/' ? '../dist-work/index.html' : `../dist-work${route}/index.html`
    const routeHtml = await readFile(new URL(entry, import.meta.url), 'utf8')
    const titleMatch = routeHtml.match(/<title>([^<]+)<\/title>/)
    assert.ok(titleMatch, `${route} should contain a <title>`)
    seenTitles.add(titleMatch[1])
  }
  assert.equal(seenTitles.size, Object.values(workRoutes).length, 'Each static route should have a distinct <title>')

  for (const media of [
    '/evidence/courier/mini-demo.mp4',
    '/evidence/courier/admin-demo.mp4',
    '/evidence/courier/mini-qr.png',
    '/evidence/courier/mini-booking.webp',
    '/evidence/courier/mini-pay-score.webp',
    '/evidence/courier/mini-success.webp',
    '/evidence/courier/mini-detail.webp',
    '/evidence/courier/mini-settlement.webp',
    '/evidence/courier/admin-orders.webp',
    '/evidence/courier/admin-compare.webp',
    '/evidence/courier/admin-billing.webp',
    '/evidence/courier/admin-roles.webp',
    '/evidence/portfolio/sdk-monitor.webp',
    '/evidence/portfolio/sdk-monitor-720.webp',
    '/evidence/portfolio/ebi-user-query.webp',
    '/evidence/portfolio/ebi-user-query-720.webp',
    '/evidence/portfolio/crm-activities.webp',
    '/evidence/portfolio/crm-activities-720.webp',
    '/evidence/portfolio/liveshop-orders.webp',
    '/evidence/portfolio/liveshop-orders-720.webp',
    '/evidence/liveshop/app-home.webp',
    '/evidence/liveshop/app-person.webp',
    '/evidence/liveshop/app-login.webp',
    '/evidence/liveshop/app-shop.webp',
    '/evidence/liveshop/app-detail.webp',
    '/evidence/liveshop/app-order.webp',
    '/evidence/liveshop/app-community.webp',
    '/projects/aichat/aichat.mp4',
    '/projects/aichat/aichat-poster.webp',
    '/projects/aichat/desk.webp',
    '/projects/aichat/grant.webp',
    '/projects/aichat/sources.webp',
    '/projects/aichat/sources-1440.webp',
    '/projects/aichat/minds.webp',
    '/projects/aichat/synthesis.webp',
  ]) {
    const info = await stat(new URL(`../dist-work${media}`, import.meta.url))
    assert.ok(info.size > 1000, `${media} should be non-empty`)
  }
})

test('accessible interaction hooks, Escape dialog close, reduced motion and zero autoplay are enforced', async () => {
  const app = await readFile(new URL('../src/App.vue', import.meta.url), 'utf8')
  assert.match(app, /<main id="main"/)
  assert.match(app, /aria-expanded/)
  assert.ok(app.includes('@keydown.esc'))
  assert.doesNotMatch(app, /\bautoplay\b/)
  const player = await readFile(new URL('../src/components/VideoChapterPlayer.vue', import.meta.url), 'utf8')
  assert.doesNotMatch(player, /\bautoplay\b/)
  const workApp = await readFile(new URL('../src/work/WorkApp.vue', import.meta.url), 'utf8')
  assert.match(workApp, /<main id="work-main">/)
  assert.match(workApp, /v-if="activeCase === 'all'"/)
  const style = await readFile(new URL('../src/style.css', import.meta.url), 'utf8')
  assert.match(style, /prefers-reduced-motion/)
  assert.match(style, /focus-visible/)
  const tokens = await readFile(new URL('../src/shared/tokens.css', import.meta.url), 'utf8')
  assert.match(tokens, /prefers-reduced-motion/)
  assert.match(tokens, /focus-visible/)
})
