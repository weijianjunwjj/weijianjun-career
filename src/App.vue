<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import ProjectArchDiagram from './components/ProjectArchDiagram.vue'
import VideoChapterPlayer from './components/VideoChapterPlayer.vue'
import { articles, openSource } from './data/articles.ts'
import { education, languageSkill } from './data/experience.ts'
import { links } from './data/links.ts'
import { profile } from './data/profile.ts'
import {
  IS_WECHAT_ID_PLACEHOLDER,
  RECRUITER_CONFIG,
  RESUME_FILENAME,
} from './data/siteConfig.ts'
import {
  closingDemoNote,
  commercialTimeline,
  comparisonRows,
  crossProjectPractices,
  liveDemoItems,
  lockedFailureClasses,
  overviewKpis,
  overviewPositioning,
  testPyramidRows,
  tocItems,
  whitepaperProjects,
} from './data/whitepaperData.ts'
import { publicAsset } from './utils/publicAsset.ts'

const activeSection = ref<string>('overview')
const mobileMenuOpen = ref(false)
const themeMode = ref<'auto' | 'light' | 'dark'>('auto')

const copiedKey = ref<string | null>(null)
const toastMessage = ref('')
let toastTimer: number | null = null

const qrDialogRef = ref<HTMLDialogElement | null>(null)
const qrOpen = ref(false)
const qrTrigger = ref<HTMLElement | null>(null)

function applyTheme(mode: 'auto' | 'light' | 'dark') {
  themeMode.value = mode
  if (typeof document === 'undefined') return
  const root = document.documentElement
  if (mode === 'auto') {
    root.removeAttribute('data-theme')
  } else {
    root.setAttribute('data-theme', mode)
  }
  try {
    window.localStorage.setItem('wjj-wp-theme', mode)
  } catch {
    // ignore storage failures
  }
}

function cycleTheme() {
  const next = themeMode.value === 'auto' ? 'dark' : themeMode.value === 'dark' ? 'light' : 'auto'
  applyTheme(next)
}

function themeLabel() {
  if (themeMode.value === 'dark') return '深色'
  if (themeMode.value === 'light') return '浅色'
  return '跟随系统'
}

function showToast(msg: string) {
  toastMessage.value = msg
  if (typeof window === 'undefined') return
  if (toastTimer !== null) window.clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => {
    toastMessage.value = ''
  }, 2400)
}

async function copyValue(key: string, value: string, label: string) {
  if (typeof navigator === 'undefined') return
  try {
    await navigator.clipboard.writeText(value)
    copiedKey.value = key
    showToast(`已复制${label}：${value}`)
    window.setTimeout(() => {
      if (copiedKey.value === key) copiedKey.value = null
    }, 2200)
  } catch {
    showToast(`请手动复制${label}：${value}`)
  }
}

async function openWechatAction(event: MouseEvent) {
  if (!IS_WECHAT_ID_PLACEHOLDER) {
    await copyValue('wechat', RECRUITER_CONFIG.wechatId, '微信号')
    return
  }
  qrTrigger.value = event.currentTarget as HTMLElement | null
  qrOpen.value = true
  await nextTick()
  if (qrDialogRef.value && !qrDialogRef.value.open) {
    qrDialogRef.value.showModal()
  }
}

function closeQrModal() {
  if (qrDialogRef.value?.open) {
    qrDialogRef.value.close()
  }
  qrOpen.value = false
  qrTrigger.value?.focus()
}

function handleQrBackdrop(event: MouseEvent) {
  if (event.target === qrDialogRef.value) {
    closeQrModal()
  }
}

function handleTocClick(id: string) {
  activeSection.value = id
  mobileMenuOpen.value = false
}

let sectionObserver: IntersectionObserver | null = null

onMounted(() => {
  try {
    const saved = window.localStorage.getItem('wjj-wp-theme')
    if (saved === 'light' || saved === 'dark' || saved === 'auto') {
      applyTheme(saved)
    }
  } catch {
    // ignore
  }

  if (typeof IntersectionObserver === 'undefined') return
  const sections = tocItems
    .map((item) => document.getElementById(item.id))
    .filter((el): el is HTMLElement => Boolean(el))
  if (!sections.length) return

  sectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (visible[0]?.target.id) {
        activeSection.value = visible[0].target.id
      }
    },
    { rootMargin: '-12% 0px -65% 0px', threshold: 0 },
  )
  sections.forEach((sec) => sectionObserver?.observe(sec))
})

onBeforeUnmount(() => {
  sectionObserver?.disconnect()
})

const wechatQrWebp = publicAsset('contact/wechat-qr.webp')
const wechatQrJpg = publicAsset('contact/wechat-qr.jpg')
</script>

<template>
  <div id="top" class="wp-root">
    <a href="#main" class="skip-link">跳至正文内容</a>

    <!-- Mobile Sticky Header -->
    <header class="mobile-topbar">
      <a href="#overview" class="brand-name" @click="handleTocClick('overview')">
        魏建军 · <span class="mono brand-domain">weijianjun.me</span>
      </a>
      <div class="mobile-topbar-actions">
        <a
          :href="links.resume"
          :download="RESUME_FILENAME"
          class="wp-btn wp-btn-primary wp-btn-sm"
        >
          下载简历
        </a>
        <button type="button" class="theme-toggle" @click="cycleTheme">
          {{ themeLabel() }}
        </button>
        <button
          type="button"
          class="wp-btn wp-btn-sm"
          :aria-expanded="mobileMenuOpen"
          aria-controls="mobile-toc-drawer"
          @click="mobileMenuOpen = !mobileMenuOpen"
          @keydown.esc="mobileMenuOpen = false"
        >
          {{ mobileMenuOpen ? '收起' : '目录' }}
        </button>
      </div>
    </header>

    <div
      v-if="mobileMenuOpen"
      id="mobile-toc-drawer"
      class="mobile-drawer"
      @keydown.esc="mobileMenuOpen = false"
    >
      <nav class="toc-nav" aria-label="移动端章节目录">
        <a
          v-for="item in tocItems"
          :key="item.id"
          :href="`#${item.id}`"
          class="toc-link"
          :class="{ 'is-active': activeSection === item.id }"
          @click="handleTocClick(item.id)"
        >
          <span class="mono toc-num">{{ item.num }}</span>
          <span>{{ item.label }}</span>
        </a>
      </nav>
      <div class="sidebar-actions">
        <div class="sidebar-action-row">
          <button
            type="button"
            class="wp-btn wp-btn-sm"
            @click="copyValue('email', profile.email, '邮箱')"
          >
            {{ copiedKey === 'email' ? '已复制邮箱' : '复制邮箱' }}
          </button>
          <button type="button" class="wp-btn wp-btn-sm" @click="openWechatAction($event)">
            微信联系
          </button>
        </div>
        <div class="sidebar-action-row">
          <a :href="links.github" target="_blank" rel="noopener noreferrer" class="wp-btn wp-btn-ghost wp-btn-sm">
            GitHub ↗
          </a>
          <a :href="links.resume" target="_blank" rel="noopener noreferrer" class="wp-btn wp-btn-ghost wp-btn-sm">
            在线预览简历
          </a>
        </div>
      </div>
    </div>

    <div class="doc-shell">
      <!-- Desktop Fixed Left Sidebar -->
      <aside class="doc-sidebar" aria-label="技术白皮书目录与快捷联系">
        <div>
          <div class="sidebar-brand">
            <div class="brand-top">
              <span class="brand-name">魏建军</span>
              <button type="button" class="theme-toggle" @click="cycleTheme">
                {{ themeLabel() }}
              </button>
            </div>
            <span class="mono brand-domain">weijianjun.me · 技术白皮书</span>
            <p class="brand-sub">AI 应用全栈工程师 · 7 年商业前端架构</p>
            <span class="status-chip">
              <span class="status-dot" aria-hidden="true" />
              京沪优先 · 随时到岗
            </span>
          </div>

          <nav class="toc-nav" aria-label="文档目录">
            <p class="toc-heading">Whitepaper Index</p>
            <a
              v-for="item in tocItems"
              :key="item.id"
              :href="`#${item.id}`"
              class="toc-link"
              :class="{ 'is-active': activeSection === item.id }"
              @click="handleTocClick(item.id)"
            >
              <span class="mono toc-num">{{ item.num }}</span>
              <span>{{ item.label }}</span>
            </a>
          </nav>
        </div>

        <div class="sidebar-actions">
          <a
            :href="links.resume"
            :download="RESUME_FILENAME"
            class="wp-btn wp-btn-primary"
          >
            下载 PDF 简历
          </a>
          <div class="sidebar-action-row">
            <a
              :href="links.resume"
              target="_blank"
              rel="noopener noreferrer"
              class="wp-btn wp-btn-sm"
            >
              在线看简历
            </a>
            <a
              :href="links.github"
              target="_blank"
              rel="noopener noreferrer"
              class="wp-btn wp-btn-sm"
            >
              GitHub ↗
            </a>
          </div>
          <div class="sidebar-action-row">
            <button
              type="button"
              class="wp-btn wp-btn-sm"
              @click="copyValue('email', profile.email, '邮箱')"
            >
              {{ copiedKey === 'email' ? '✓ 已复制邮箱' : '复制邮箱' }}
            </button>
            <button
              type="button"
              class="wp-btn wp-btn-sm"
              @click="openWechatAction($event)"
            >
              微信联系
            </button>
          </div>
          <button
            type="button"
            class="wp-btn wp-btn-ghost wp-btn-sm mono"
            @click="copyValue('phone', profile.phone, '电话 / 微信同号')"
          >
            {{ copiedKey === 'phone' ? '✓ 已复制 ' + profile.phone : '复制电话 ' + profile.phone }}
          </button>
        </div>
      </aside>

      <!-- Main Single-Column Whitepaper Flow -->
      <main id="main" class="doc-main">
        <div class="doc-content">
          <!-- 00 Engineering Overview -->
          <section id="overview" class="doc-section">
            <span class="mono section-kicker">00 · ENGINEERING OVERVIEW</span>
            <h1 class="section-title">资深全栈与 AI 工程化技术白皮书</h1>
            <p class="hero-lead">{{ overviewPositioning }}</p>

            <div class="kpi-grid">
              <div v-for="kpi in overviewKpis" :key="kpi.value" class="kpi-card">
                <div class="mono kpi-value">{{ kpi.value }}</div>
                <div class="kpi-sub"><strong>{{ kpi.label }}</strong> · {{ kpi.detail }}</div>
              </div>
            </div>

            <div class="table-wrap">
              <table class="wp-table">
                <thead>
                  <tr>
                    <th>项目（点击直达）</th>
                    <th>周期</th>
                    <th>产品形态</th>
                    <th>核心治理问题</th>
                    <th>技术栈</th>
                    <th>测试规模</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="row in comparisonRows" :key="row.name">
                    <td>
                      <a :href="row.anchor" class="anchor-link">{{ row.name }} ↓</a>
                    </td>
                    <td class="mono">{{ row.period }}</td>
                    <td>{{ row.form }}</td>
                    <td>{{ row.reliabilityFocus }}</td>
                    <td class="mono">{{ row.stack }}</td>
                    <td class="mono"><strong>{{ row.tests }}</strong></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <!-- 01 AIChat / 02 NovaWing / 03 OfferFlow (Unified 5-Part Whitepaper Spec) -->
          <section
            v-for="proj in whitepaperProjects"
            :id="proj.id"
            :key="proj.id"
            class="doc-section"
          >
            <!-- Part 1: Metadata Header -->
            <div class="project-header">
              <div class="project-header-top">
                <span class="mono section-kicker">{{ proj.sectionNum }} · {{ proj.name.toUpperCase() }}</span>
                <div class="project-badges">
                  <span class="mono badge-period">{{ proj.period }}</span>
                  <span class="badge-delivery">{{ proj.deliveryBadge }}</span>
                  <span class="mono badge-tests">{{ proj.testBadge }}</span>
                  <a
                    :href="proj.repoUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="wp-btn wp-btn-ghost wp-btn-sm"
                  >
                    GitHub 源码 ↗
                  </a>
                  <a
                    v-if="proj.extraLink"
                    :href="proj.extraLink.href"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="wp-btn wp-btn-ghost wp-btn-sm"
                  >
                    {{ proj.extraLink.label }} ↗
                  </a>
                </div>
              </div>

              <h2 class="section-title">{{ proj.name }} · {{ proj.subtitle }}</h2>
              <p class="hero-lead">{{ proj.positioning }}</p>

              <div class="stack-row">
                <span v-for="tag in proj.stack" :key="tag" class="mono stack-tag">{{ tag }}</span>
              </div>
            </div>

            <!-- Part 2: Native Video Player + Clickable Chapter Pills -->
            <VideoChapterPlayer
              :title="proj.video.title"
              :src="proj.video.src"
              :poster="proj.video.poster"
              :duration-text="proj.video.durationText"
              :size-text="proj.video.sizeText"
              :chapters="proj.video.chapters"
            />

            <!-- Part 3: Real Source-Grounded Vector SVG Architecture Diagram -->
            <ProjectArchDiagram :project-id="proj.id" :caption="proj.archCaption" />

            <!-- Part 4: 3 ADR Engineering Tradeoff Cards -->
            <h3 class="sub-heading">关键工程取舍（Architecture Decision Records）</h3>
            <div class="adr-list">
              <article v-for="adr in proj.adrs" :key="adr.id" class="adr-card">
                <header class="adr-head">
                  <h4 class="adr-title">{{ adr.title }}</h4>
                  <span class="mono adr-id">{{ adr.id }}</span>
                </header>
                <div class="adr-grid">
                  <div class="adr-cell">
                    <span class="mono adr-label">01 遇到的问题</span>
                    <p class="adr-text">{{ adr.problem }}</p>
                  </div>
                  <div class="adr-cell">
                    <span class="mono adr-label">02 方案权衡</span>
                    <p class="adr-text">{{ adr.tradeoff }}</p>
                  </div>
                  <div class="adr-cell">
                    <span class="mono adr-label">03 工程实现</span>
                    <p class="adr-text">{{ adr.implementation }}</p>
                  </div>
                  <div class="adr-cell">
                    <span class="mono adr-label is-result">04 验证结果</span>
                    <p class="adr-text">{{ adr.verification }}</p>
                  </div>
                </div>
              </article>
            </div>

            <!-- Part 5: Default-Collapsed Module Directory & Desensitized TS Contract -->
            <details class="code-details">
              <summary>
                <span>{{ proj.moduleTreeTitle }} &amp; {{ proj.contractTitle }}</span>
              </summary>
              <div class="code-details-body">
                <div>
                  <div class="code-block-head">
                    <strong>模块分层结构</strong>
                    <span class="mono">{{ proj.id }}/</span>
                  </div>
                  <pre class="wp-pre"><code>{{ proj.moduleTree }}</code></pre>
                </div>
                <div>
                  <div class="code-block-head">
                    <strong>{{ proj.contractTitle }}</strong>
                    <span class="mono">{{ proj.contractPath }}</span>
                  </div>
                  <pre class="wp-pre"><code>{{ proj.contractCode }}</code></pre>
                </div>
              </div>
            </details>
          </section>

          <!-- 04 Horizontal Engineering Foundation -->
          <section id="foundation" class="doc-section">
            <span class="mono section-kicker">04 · ENGINEERING FOUNDATION</span>
            <h2 class="section-title">横向工程能力基座：5,249 条测试金字塔与跨项目沉淀</h2>
            <p class="hero-lead">
              三款项目累计沉淀 <strong>5,249 条自动化用例（446 个测试文件）</strong>。用例建设目标不是追求常规路径覆盖率数字，而是把大模型应用在线上最容易翻车的四类边界故障锁死在回归防线内。
            </p>

            <div class="table-wrap">
              <table class="wp-table">
                <thead>
                  <tr>
                    <th>项目</th>
                    <th>文件 / 用例数</th>
                    <th>Unit 边界（纯领域 / 状态机）</th>
                    <th>Integration 边界（真实 SQLite / HTTP / 进程）</th>
                    <th>E2E / 离线基准验证</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="row in testPyramidRows" :key="row.project">
                    <td><strong>{{ row.project }}</strong></td>
                    <td class="mono"><strong>{{ row.totalTests }}</strong><br />{{ row.files }}</td>
                    <td>{{ row.unitScope }}</td>
                    <td>{{ row.integrationScope }}</td>
                    <td>{{ row.e2eScope }}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="kpi-grid">
              <div v-for="fc in lockedFailureClasses" :key="fc.title" class="kpi-card">
                <div class="kpi-sub"><strong>{{ fc.title }}</strong></div>
                <div class="kpi-sub">{{ fc.detail }}</div>
              </div>
            </div>

            <h3 class="sub-heading">跨项目 AI 工程化实践沉淀与开源复用</h3>
            <div class="practice-grid">
              <article v-for="item in crossProjectPractices" :key="item.num" class="practice-card">
                <span class="mono adr-id">PRACTICE {{ item.num }}</span>
                <h3>{{ item.title }}</h3>
                <p>{{ item.summary }}</p>
                <p class="mono" style="font-size: 11.5px">{{ item.evidence }}</p>
              </article>
            </div>

            <div class="stack-row">
              <a
                v-for="pkg in openSource"
                :key="pkg.title"
                :href="pkg.href"
                target="_blank"
                rel="noopener noreferrer"
                class="wp-btn wp-btn-ghost wp-btn-sm mono"
              >
                {{ pkg.title }} ↗
              </a>
              <a
                v-for="art in articles"
                :key="art.title"
                :href="art.href"
                target="_blank"
                rel="noopener noreferrer"
                class="wp-btn wp-btn-ghost wp-btn-sm"
              >
                掘金专栏：{{ art.title }} ↗
              </a>
            </div>
          </section>

          <!-- 05 Commercial Experience Anchor & Closing CTA -->
          <section id="experience" class="doc-section">
            <span class="mono section-kicker">05 · COMMERCIAL TRACK RECORD &amp; LIVE DEMO</span>
            <h2 class="section-title">7 年商业前端履历锚点与面试现场实操收口</h2>

            <div class="timeline-list">
              <article v-for="exp in commercialTimeline" :key="exp.company" class="timeline-item">
                <div class="timeline-head">
                  <div>
                    <h3 class="timeline-company">{{ exp.company }}</h3>
                    <span class="timeline-role">{{ exp.role }} · {{ exp.scope }}</span>
                  </div>
                  <span class="mono badge-period">{{ exp.period }}</span>
                </div>
                <ul class="timeline-bullets">
                  <li v-for="bullet in exp.bullets" :key="bullet">{{ bullet }}</li>
                </ul>
              </article>
            </div>

            <div class="timeline-item">
              <div class="timeline-head">
                <h3 class="timeline-company">教育背景与商业复现归档</h3>
                <a
                  :href="links.work"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="wp-btn wp-btn-ghost wp-btn-sm"
                >
                  商业项目证据中心（work.weijianjun.me）↗
                </a>
              </div>
              <p class="adr-text">
                {{ education[0].school }} · {{ education[0].major }}（{{ education[0].degree }}，2024–2026）｜
                {{ education[1].school }} · {{ education[1].major }}（{{ education[1].degree }}，2016–2019）｜
                {{ languageSkill }}
              </p>
            </div>

            <!-- Closing localhost live demo CTA -->
            <div class="closing-card">
              <span class="mono section-kicker">LIVE VERIFICATION READY</span>
              <h3>支持视频面试现场共享屏幕 <span class="mono">localhost</span> 实操演示与源码走读</h3>
              <p>{{ closingDemoNote }}</p>
              <ul class="closing-list">
                <li v-for="item in liveDemoItems" :key="item">{{ item }}</li>
              </ul>
              <div class="closing-actions">
                <a
                  :href="links.resume"
                  :download="RESUME_FILENAME"
                  class="wp-btn wp-btn-primary"
                >
                  下载 PDF 简历
                </a>
                <a
                  :href="links.resume"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="wp-btn"
                >
                  在线查看简历
                </a>
                <button
                  type="button"
                  class="wp-btn"
                  @click="copyValue('email', profile.email, '邮箱')"
                >
                  {{ copiedKey === 'email' ? '✓ 已复制邮箱' : '一键复制邮箱 ' + profile.email }}
                </button>
                <button type="button" class="wp-btn" @click="openWechatAction($event)">
                  微信扫码联系
                </button>
                <a
                  :href="links.github"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="wp-btn wp-btn-ghost"
                >
                  GitHub ↗
                </a>
              </div>
            </div>

            <footer class="doc-footer">
              <span>© 2026 魏建军 · 资深全栈与 AI 工程化技术白皮书（weijianjun.me）</span>
              <span class="mono">RESUME: {{ RESUME_FILENAME }}</span>
            </footer>
          </section>
        </div>
      </main>
    </div>

    <!-- Floating copy toast -->
    <div v-if="toastMessage" class="wp-toast" role="status" aria-live="polite">
      {{ toastMessage }}
    </div>

    <!-- Lazy-loaded WeChat QR modal (off first-paint critical path) -->
    <dialog
      ref="qrDialogRef"
      class="wp-dialog"
      aria-modal="true"
      aria-label="微信扫码联系魏建军"
      @cancel.prevent="closeQrModal"
      @click="handleQrBackdrop"
    >
      <div class="wp-dialog-head">
        <strong>微信扫码联系约面</strong>
        <button type="button" class="wp-btn wp-btn-sm" @click="closeQrModal">关闭</button>
      </div>
      <div class="wp-dialog-body">
        <div class="qr-frame">
          <picture v-if="qrOpen">
            <source :srcset="wechatQrWebp" type="image/webp" />
            <img :src="wechatQrJpg" alt="魏建军微信联系二维码" width="210" height="267" decoding="async" />
          </picture>
        </div>
        <p class="adr-text">
          微信扫一扫添加好友，欢迎备注「公司 + 岗位」快速沟通；也可直接复制电话 / 邮箱联系。
        </p>
        <div class="closing-actions">
          <button
            type="button"
            class="wp-btn wp-btn-primary wp-btn-sm"
            @click="copyValue('phone', profile.phone, '电话')"
          >
            {{ copiedKey === 'phone' ? '✓ 已复制电话' : '复制电话 ' + profile.phone }}
          </button>
          <button
            type="button"
            class="wp-btn wp-btn-sm"
            @click="copyValue('email', profile.email, '邮箱')"
          >
            {{ copiedKey === 'email' ? '✓ 已复制邮箱' : '复制邮箱' }}
          </button>
        </div>
      </div>
    </dialog>
  </div>
</template>
