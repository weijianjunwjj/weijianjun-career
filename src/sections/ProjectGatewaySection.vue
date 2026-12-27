<script setup lang="ts">
import { computed, ref } from 'vue'
import AppIcon from '../components/AppIcon.vue'
import LazyImg from '../components/LazyImg.vue'
import type { LightboxItem } from '../components/MediaLightbox.vue'
import { links } from '../data/links.ts'
import { aiChat, aiCompanions, gatewayProjects, novaWing, type GatewayProject } from '../data/projects.ts'

const emit = defineEmits<{
  openMedia: [payload: { items: LightboxItem[]; startIndex: number; trigger: HTMLElement | null }]
}>()

type ProjectFilter = 'all' | 'enterprise' | 'ai'

const activeFilter = ref<ProjectFilter>('all')
const showEnterprise = computed(
  () => activeFilter.value === 'all' || activeFilter.value === 'enterprise',
)
const showAi = computed(() => activeFilter.value === 'all' || activeFilter.value === 'ai')

const analytics = gatewayProjects.find((p) => p.id === 'analytics') ?? gatewayProjects[0]
const courier = gatewayProjects.find((p) => p.id === 'courier') ?? gatewayProjects[1]
const lowcode = gatewayProjects.find((p) => p.id === 'lowcode') ?? gatewayProjects[2]
const liveshop = gatewayProjects.find((p) => p.id === 'liveshop') ?? gatewayProjects[3]

const analyticsExtraMetrics = computed(() =>
  (analytics.extraMetrics ?? []).filter((slot) => slot.value.trim().length > 0),
)

const activeNodeIndex = ref(0)
const activeEvidenceIndex = ref(0)
const activeNode = computed(() => novaWing.flow[activeNodeIndex.value] ?? novaWing.flow[0])
const activeEvidence = computed(
  () => novaWing.evidence[activeEvidenceIndex.value] ?? novaWing.evidence[0],
)
const aiVideoRef = ref<HTMLVideoElement | null>(null)
const activeAiChapter = ref(0)

function inspectProject(project: GatewayProject, event: MouseEvent, startIndex = 0) {
  const items: LightboxItem[] = [
    {
      kind: 'image',
      src: project.primaryImage,
      title: project.title,
      caption: project.keyProof,
      provenance: project.provenance,
      alt: project.primaryAlt,
    },
  ]
  if (project.appPreviews && project.appPreviews.length > 0) {
    for (const preview of project.appPreviews) {
      items.push({
        kind: 'image',
        src: preview.src,
        title: `${project.title} · App ${preview.label}`,
        caption: preview.alt,
        provenance: preview.provenance,
        alt: preview.alt,
      })
    }
  } else if (project.secondaryImage) {
    items.push({
      kind: 'image',
      src: project.secondaryImage,
      title: `${project.title} · 补充实拍视图`,
      caption: project.metricsOrDecision[0],
      provenance: project.provenance,
      alt: project.secondaryAlt || project.primaryAlt,
    })
  }
  emit('openMedia', {
    items,
    startIndex: startIndex >= 0 && startIndex < items.length ? startIndex : 0,
    trigger: event.currentTarget as HTMLElement | null,
  })
}

function openEvidenceLightbox(event: MouseEvent, startIndex: number) {
  const items: LightboxItem[] = novaWing.evidence.map((ev) => ({
    kind: 'image',
    src: ev.image,
    title: `${novaWing.title} · ${ev.label}`,
    caption: `${ev.title} ${ev.text}`,
    provenance: 'NovaWing 真实运行日志截屏',
    alt: ev.alt,
  }))
  emit('openMedia', {
    items,
    startIndex,
    trigger: event.currentTarget as HTMLElement | null,
  })
}

function openDemoVideo(event: MouseEvent, useFull = false) {
  emit('openMedia', {
    items: [
      {
        kind: 'video',
        src: useFull ? novaWing.demo.fullSrc : novaWing.demo.src,
        fullSrc: novaWing.demo.fullSrc,
        poster: novaWing.demo.poster,
        title: useFull
          ? `${novaWing.fullName} · 完整审计录像（${novaWing.demo.originalDuration}）`
          : `${novaWing.fullName} · 核心速览（${novaWing.demo.duration}）`,
        caption: useFull ? novaWing.demo.fullDescription : novaWing.demo.description,
        provenance: useFull ? '原始完整录屏 · 按需请求' : '核心速览视频 · 按需请求',
        previewSrc: novaWing.demo.src,
        previewLabel: novaWing.demo.switchPreviewLabel,
        fullLabel: novaWing.demo.switchFullLabel,
        bilibiliUrl: novaWing.demo.bilibiliUrl,
      },
    ],
    startIndex: 0,
    trigger: event.currentTarget as HTMLElement | null,
  })
}

function jumpAiChapter(index: number, seconds: number) {
  activeAiChapter.value = index
  const video = aiVideoRef.value
  if (!video) return
  const seekAndPlay = () => {
    video.currentTime = seconds
    void video.play().catch(() => {})
  }
  if (video.readyState >= 1) {
    seekAndPlay()
  } else {
    video.addEventListener('loadedmetadata', seekAndPlay, { once: true })
    video.load()
  }
}

function openAiVideoLightbox(event: MouseEvent) {
  aiVideoRef.value?.pause()
  emit('openMedia', {
    items: [
      {
        kind: 'video',
        src: aiChat.demo.src,
        poster: aiChat.demo.poster,
        title: `${aiChat.demo.title}（${aiChat.demo.duration}）`,
        caption: aiChat.demo.description,
        provenance: aiChat.demo.provenance,
        chapters: aiChat.demo.chapters,
      },
    ],
    startIndex: 0,
    trigger: event.currentTarget as HTMLElement | null,
  })
}

function openAiShot(event: MouseEvent, startIndex: number) {
  emit('openMedia', {
    items: aiChat.shots.map((shot) => ({
      kind: 'image' as const,
      src: shot.image,
      title: `${aiChat.title} · ${shot.label}`,
      caption: `${shot.title} ${shot.text}`,
      provenance: 'AIChat 本机真实运行截图',
      alt: shot.alt,
    })),
    startIndex,
    trigger: event.currentTarget as HTMLElement | null,
  })
}

function cardSrc(thumb: string | undefined, image: string | undefined) {
  return thumb || image || ''
}
</script>

<template>
  <section id="projects" class="section-block">
    <div class="container">
      <header class="section-header section-header-split" data-reveal>
        <div class="header-copy">
          <span class="eyebrow">
            <span class="eyebrow-dot" />
            <span>REPRESENTATIVE WORKS · AICHAT LEADS</span>
          </span>
          <h2 class="section-title">代表作品：AIChat 放在最前</h2>
          <p class="section-lead">
            首推独立设计与落地的本地多模型研判应用 AIChat，其后是上市公司数据平台、NovaWing 以及快递、低代码与海外电商项目。完整架构与高清实机截图见
            <strong class="highlight-domain">work.weijianjun.me</strong>。
          </p>
        </div>

        <div class="header-controls">
          <div class="filter-tabs" role="tablist" aria-label="按岗位方向筛选代表作品">
            <button
              type="button"
              role="tab"
              :aria-selected="activeFilter === 'all'"
              class="filter-tab"
              :class="{ 'is-active': activeFilter === 'all' }"
              @click="activeFilter = 'all'"
            >
              全部代表作
            </button>
            <button
              type="button"
              role="tab"
              :aria-selected="activeFilter === 'enterprise'"
              class="filter-tab"
              :class="{ 'is-active': activeFilter === 'enterprise' }"
              @click="activeFilter = 'enterprise'"
            >
              企业级前端架构
            </button>
            <button
              type="button"
              role="tab"
              :aria-selected="activeFilter === 'ai'"
              class="filter-tab"
              :class="{ 'is-active': activeFilter === 'ai' }"
              @click="activeFilter = 'ai'"
            >
              AI Agent 与全栈
            </button>
          </div>

          <a :href="links.work" class="btn btn-portal btn-sm">
            <span>项目体验索引台</span>
            <AppIcon name="arrow-up-right" :size="14" />
          </a>
        </div>
      </header>

      <div class="gateway-grid">
        <article v-if="showAi" id="aichat" class="glass-panel aichat-workbench" data-reveal>
          <div class="nova-head">
            <div class="nova-title-group">
              <div class="nova-badges">
                <span class="badge badge-violet">{{ aiChat.category }}</span>
                <span class="mono nova-period">{{ aiChat.period }} · {{ aiChat.role }}</span>
              </div>
              <h3 class="nova-title">{{ aiChat.fullName }}</h3>
              <p class="nova-headline">“{{ aiChat.quote }}” — {{ aiChat.headline }}</p>
              <p class="nova-desc">{{ aiChat.description }}</p>
            </div>
            <div class="nova-links">
              <a :href="aiChat.workHref" class="btn btn-primary btn-sm">
                <span>{{ aiChat.ctaLabel }}</span>
                <AppIcon name="arrow-up-right" :size="14" />
              </a>
            </div>
          </div>

          <div class="aichat-pillars">
            <article v-for="pillar in aiChat.pillars" :key="pillar.kicker" class="aichat-pillar">
              <span class="mono aichat-pillar-kicker">{{ pillar.kicker }}</span>
              <p class="aichat-pillar-text">{{ pillar.text }}</p>
            </article>
          </div>

          <div class="aichat-stage">
            <div class="optical-frame aichat-video-frame">
              <div class="optical-frame-bar aichat-video-bar">
                <span class="optical-dots"><span /><span /><span /></span>
                <span class="optical-bar-label">
                  实机演示录屏 · {{ aiChat.demo.duration }} · {{ aiChat.demo.provenance }}
                </span>
                <button
                  type="button"
                  class="aichat-video-expand"
                  aria-label="放大播放 AIChat 实机演示视频"
                  @click="openAiVideoLightbox($event)"
                >
                  <AppIcon name="expand" :size="12" />
                  <span>放大 / 分章播放</span>
                </button>
              </div>
              <video
                ref="aiVideoRef"
                class="aichat-video"
                controls
                preload="none"
                playsinline
                :poster="aiChat.demo.poster"
                :src="aiChat.demo.src"
              />
            </div>

            <div class="aichat-chapters" role="group" aria-label="AIChat 演示视频章节跳转">
              <button
                v-for="(chapter, idx) in aiChat.demo.chapters"
                :key="chapter.timeText"
                type="button"
                class="evidence-tab"
                :class="{ 'is-active': activeAiChapter === idx }"
                @click="jumpAiChapter(idx, chapter.seconds)"
              >
                <span class="mono">{{ chapter.timeText }}</span>
                <span>{{ chapter.label }}</span>
              </button>
            </div>

            <div class="aichat-shots-block">
              <div class="aichat-shots-head">
                <span class="mono aichat-shots-kicker">SUPPORTING SCREENS · 5 张 2000px 辅助截图（点击放大核对细节）</span>
              </div>
              <div class="aichat-thumb-strip">
                <button
                  v-for="(shot, idx) in aiChat.shots"
                  :key="shot.id"
                  type="button"
                  class="aichat-thumb-card"
                  :aria-label="`放大查看 AIChat ${shot.label} 高清截图`"
                  @click="openAiShot($event, idx)"
                >
                  <LazyImg
                    :src="shot.image"
                    :alt="shot.alt"
                    :width="320"
                    :height="160"
                  />
                  <span class="aichat-thumb-meta">
                    <span class="mono aichat-thumb-tag">{{ shot.label }}</span>
                    <span class="aichat-thumb-title">{{ shot.title }}</span>
                  </span>
                </button>
              </div>
            </div>
          </div>

          <div class="tag-row">
            <span v-for="tech in aiChat.stack" :key="tech" class="tech-chip">{{ tech }}</span>
          </div>
        </article>

        <!-- 02 Enterprise Engineering: FriendTimes EBI -->
        <article
          v-if="showEnterprise"
          id="analytics"
          class="glass-panel glass-panel-interactive feature-row feature-violet"
          data-reveal
        >
          <div class="feature-copy">
            <div class="card-meta-row">
              <span class="badge badge-violet">{{ analytics.number }} · {{ analytics.tier }}</span>
              <span class="mono card-period">{{ analytics.company }} · {{ analytics.period }}</span>
            </div>
            <h3 class="card-title">{{ analytics.title }}</h3>
            <p class="card-summary">{{ analytics.summary }}</p>

            <!-- Structured metric highlight strip (plus optional TODO slots from siteConfig.ts) -->
            <div class="metric-strip" aria-label="项目核心工程指标">
              <div class="metric-pill">
                <span class="mono metric-val">300s → 30s</span>
                <span class="metric-key">Webpack 5 二次构建</span>
              </div>
              <div class="metric-pill">
                <span class="mono metric-val">3 npm 包</span>
                <span class="metric-key">页面级 Store 开源沉淀</span>
              </div>
              <div
                v-for="slot in analyticsExtraMetrics"
                :key="slot.label"
                class="metric-pill"
              >
                <span class="mono metric-val">{{ slot.value }}</span>
                <span class="metric-key">{{ slot.label }}</span>
              </div>
            </div>

            <ul class="decision-list">
              <li v-for="point in analytics.metricsOrDecision" :key="point">{{ point }}</li>
            </ul>

            <div class="tag-row">
              <span v-for="tech in analytics.stack" :key="tech" class="tech-chip">{{ tech }}</span>
            </div>

            <div class="card-actions">
              <a :href="analytics.workHref" class="btn btn-primary btn-sm">
                <span>{{ analytics.ctaLabel }}</span>
                <AppIcon name="arrow-up-right" :size="14" />
              </a>
              <a
                v-for="sub in analytics.subLinks"
                :key="sub.href"
                :href="sub.href"
                class="btn btn-link btn-sm"
              >
                <span>{{ sub.label }}</span>
                <AppIcon name="arrow-right" :size="13" />
              </a>
            </div>
          </div>

          <div class="analytics-visuals">
            <div class="analytics-screens">
              <div class="optical-frame">
                <div class="optical-frame-bar">
                  <span class="optical-dots"><span /><span /><span /></span>
                  <span class="optical-bar-label">SDK 实时异常监控</span>
                </div>
                <button
                  type="button"
                  class="optical-media-btn"
                  aria-label="放大查看友谊时光 SDK 异常监控复现截图"
                  @click="inspectProject(analytics, $event, 0)"
                >
                  <LazyImg
                    :src="cardSrc(analytics.primaryThumb, analytics.primaryImage)"
                    :alt="analytics.primaryAlt"
                    :width="1320"
                    :height="920"
                  />
                  <span class="optical-zoom-hint">
                    <AppIcon name="expand" :size="12" />
                    <span>原图</span>
                  </span>
                </button>
              </div>
              <div class="optical-frame">
                <div class="optical-frame-bar">
                  <span class="optical-dots"><span /><span /><span /></span>
                  <span class="optical-bar-label">单用户 7 模块局部状态</span>
                </div>
                <button
                  type="button"
                  class="optical-media-btn"
                  aria-label="放大查看单用户行为查询 7 模块复现截图"
                  @click="inspectProject(analytics, $event, 1)"
                >
                  <LazyImg
                    :src="cardSrc(analytics.secondaryThumb, analytics.secondaryImage)"
                    :alt="analytics.secondaryAlt || analytics.primaryAlt"
                    :width="1320"
                    :height="880"
                  />
                  <span class="optical-zoom-hint">
                    <AppIcon name="expand" :size="12" />
                    <span>原图</span>
                  </span>
                </button>
              </div>
            </div>
            <p class="visual-caption">{{ analytics.keyProof }}</p>
          </div>
        </article>

        <!-- 02 AI Agent Engineering: NovaWing (Ranked #2, low-friction 60s verification first) -->
        <article
          v-if="showAi"
          id="novawing"
          class="glass-panel nova-workbench"
          data-reveal
        >
          <div class="nova-head">
            <div class="nova-title-group">
              <div class="nova-badges">
                <span class="badge badge-violet">{{ novaWing.category }}</span>
                <span class="mono nova-period">{{ novaWing.period }} · {{ novaWing.role }}</span>
              </div>
              <h3 class="nova-title">{{ novaWing.fullName }}</h3>
              <p class="nova-headline">“{{ novaWing.quote }}” — {{ novaWing.headline }}</p>
              <p class="nova-desc">{{ novaWing.description }}</p>
            </div>

            <div class="nova-links">
              <a
                :href="novaWing.links.showcase"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-primary btn-sm"
              >
                <AppIcon name="github" :size="14" />
                <span>高层设计与协议文档</span>
                <AppIcon name="arrow-up-right" :size="13" />
              </a>
              <a
                :href="novaWing.links.project"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-portal btn-sm"
              >
                <span>公开展示站</span>
                <AppIcon name="arrow-up-right" :size="14" />
              </a>
              <a
                :href="novaWing.links.repo"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-ghost btn-sm"
              >
                <AppIcon name="github" :size="14" />
                <span>主仓库入口</span>
              </a>
            </div>
          </div>

          <!-- Top 60s Quick Overview & 3-Step Real Interception Comparison -->
          <div class="nova-quick-overview">
            <div class="quick-overview-head">
              <span class="eyebrow">
                <span class="eyebrow-dot" />
                <span>60 秒核心速览 &amp; 真实拦截案例</span>
              </span>
              <span class="quick-overview-note">高层协议与真实审计日志全公开，60 秒完成核心机制验真</span>
            </div>

            <div class="quick-compare-grid">
              <div
                v-for="item in novaWing.quickComparison"
                :key="item.step"
                class="quick-compare-card"
              >
                <div class="quick-step-top">
                  <span class="mono quick-step-num">{{ item.step }}</span>
                  <span class="mono quick-step-tag">{{ item.tag }}</span>
                </div>
                <p class="quick-step-title">{{ item.title }}</p>
                <p class="quick-step-detail">{{ item.detail }}</p>
              </div>
            </div>
          </div>

          <!-- Real Evidence & On-Demand Video Split -->
          <div class="nova-media-grid">
            <div class="nova-evidence-box">
              <div class="evidence-tabs" role="tablist" aria-label="切换 NovaWing 真实日志截屏">
                <button
                  v-for="(ev, idx) in novaWing.evidence"
                  :key="ev.id"
                  type="button"
                  role="tab"
                  :aria-selected="activeEvidenceIndex === idx"
                  class="evidence-tab"
                  :class="{ 'is-active': activeEvidenceIndex === idx }"
                  @click="activeEvidenceIndex = idx"
                >
                  {{ ev.label }}
                </button>
              </div>

              <div class="optical-frame">
                <div class="optical-frame-bar">
                  <span class="optical-dots"><span /><span /><span /></span>
                  <span class="optical-bar-label">真实执行证据 · {{ activeEvidence.label }}</span>
                </div>
                <button
                  type="button"
                  class="optical-media-btn"
                  :aria-label="`放大查看 ${activeEvidence.label} 真实截屏`"
                  @click="openEvidenceLightbox($event, activeEvidenceIndex)"
                >
                  <LazyImg
                    :src="activeEvidence.thumb"
                    :alt="activeEvidence.alt"
                    :width="activeEvidence.width"
                    :height="activeEvidence.height"
                  />
                  <span class="optical-zoom-hint">
                    <AppIcon name="expand" :size="12" />
                    <span>查看高清原图</span>
                  </span>
                </button>
              </div>

              <div class="evidence-caption-box">
                <p class="evidence-caption-title">{{ activeEvidence.title }}</p>
                <p class="evidence-caption-text">{{ activeEvidence.text }}</p>
              </div>
            </div>

            <div class="nova-demo-box">
              <div class="demo-poster-card">
                <div class="demo-poster-wrap">
                  <LazyImg
                    :src="novaWing.demo.poster"
                    alt="NovaWing 精华速览视频封面"
                    :width="640"
                    :height="360"
                  />
                  <span class="mono demo-duration">{{ novaWing.demo.duration }}</span>
                </div>
                <div class="demo-poster-footer">
                  <div>
                    <p class="demo-title">
                      {{ novaWing.demo.hasCustom60sPreview ? '60 秒核心精剪预览' : '精华速览视频（支持替换 60s 精剪）' }}
                    </p>
                    <p class="demo-note">按需加载零首屏带宽，快速验证拦截与恢复链路</p>
                  </div>
                  <button
                    type="button"
                    class="btn btn-primary btn-sm"
                    @click="openDemoVideo($event, false)"
                  >
                    <AppIcon name="play" :size="14" />
                    <span>播放核心速览</span>
                  </button>
                </div>
              </div>

              <!-- Demoted 13-minute full recording in collapsible secondary disclosure -->
              <details class="full-audit-details">
                <summary class="full-audit-summary">
                  <span>{{ novaWing.demo.switchFullLabel }}（{{ novaWing.demo.originalDuration }}）</span>
                  <span class="mono full-audit-badge">次级按需</span>
                </summary>
                <div class="full-audit-body">
                  <p class="full-audit-desc">
                    完整无剪辑原始运行录屏，适合技术面试官深度复核多轮拦截、人工审批与断点恢复细节。
                  </p>
                  <button
                    type="button"
                    class="btn btn-ghost btn-sm"
                    @click="openDemoVideo($event, true)"
                  >
                    <AppIcon name="play" :size="13" />
                    <span>打开 13 分钟完整审计录像</span>
                  </button>
                </div>
              </details>
            </div>
          </div>

          <!-- Compact Interactive 6-Stage Guarded Pipeline -->
          <div class="pipeline-panel">
            <div class="pipeline-header">
              <span class="mono pipeline-kicker">GUARDED EXECUTION PIPELINE · 点击节点查看职责边界</span>
            </div>
            <div class="pipeline-nodes" role="tablist" aria-label="NovaWing 六阶段守护流程">
              <button
                v-for="(node, idx) in novaWing.flow"
                :key="node.id"
                type="button"
                role="tab"
                :aria-selected="activeNodeIndex === idx"
                class="pipeline-node"
                :class="{ 'is-active': activeNodeIndex === idx }"
                @click="activeNodeIndex = idx"
              >
                <span class="mono node-step">0{{ idx + 1 }}</span>
                <span class="node-en mono">{{ node.english }}</span>
                <span class="node-cn">{{ node.label }}</span>
              </button>
            </div>
            <div class="pipeline-detail" role="tabpanel">
              <span class="badge badge-cyan">{{ activeNode.english }} · {{ activeNode.label }}</span>
              <p class="pipeline-boundary">{{ activeNode.boundary }}</p>
            </div>
          </div>
        </article>

        <!-- 03 Full-Stack AI Product: OfferFlow (Ranked #3) + Enterprise AI Streaming Fix -->
        <div v-if="showAi" class="companions-row" data-reveal>
          <article
            v-for="item in aiCompanions"
            :id="item.id"
            :key="item.id"
            class="glass-panel glass-panel-interactive companion-card"
            :class="{ 'companion-featured': item.id === 'offerflow' }"
          >
            <span class="badge" :class="item.id === 'offerflow' ? 'badge-emerald' : 'badge-cyan'">
              {{ item.badge }}
            </span>
            <h3 class="companion-title">{{ item.title }}</h3>
            <p class="companion-summary">{{ item.summary }}</p>
            <ul class="companion-list">
              <li v-for="decision in item.decisions" :key="decision">{{ decision }}</li>
            </ul>
            <div class="companion-footer">
              <div class="tag-row">
                <span v-for="tech in item.stack" :key="tech" class="tech-chip">{{ tech }}</span>
              </div>
              <a
                v-if="item.href"
                :href="item.href"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-portal btn-sm"
              >
                <AppIcon name="github" :size="14" />
                <span>{{ item.actionLabel }}</span>
                <AppIcon name="arrow-up-right" :size="13" />
              </a>
            </div>
          </article>
        </div>

        <!-- Additional Commercial Enterprise Evidence: Courier, Low-Code, LiveShop -->
        <article
          v-if="showEnterprise"
          id="courier"
          class="glass-panel glass-panel-interactive feature-row feature-cyan"
          data-reveal
        >
          <div class="feature-copy">
            <div class="card-meta-row">
              <span class="badge badge-cyan">{{ courier.number }} · {{ courier.tier }}</span>
              <span class="mono card-period">{{ courier.company }} · {{ courier.period }}</span>
            </div>
            <h3 class="card-title">{{ courier.title }}</h3>
            <p class="card-summary">{{ courier.summary }}</p>

            <ul class="decision-list">
              <li v-for="point in courier.metricsOrDecision" :key="point">{{ point }}</li>
            </ul>

            <div class="tag-row">
              <span v-for="tech in courier.stack" :key="tech" class="tech-chip">{{ tech }}</span>
            </div>

            <div class="card-actions">
              <a :href="courier.workHref" class="btn btn-portal btn-sm">
                <span>{{ courier.ctaLabel }}</span>
                <AppIcon name="arrow-up-right" :size="14" />
              </a>
              <a
                v-for="sub in courier.subLinks"
                :key="sub.href"
                :href="sub.href"
                class="btn btn-link btn-sm"
              >
                <span>{{ sub.label }}</span>
                <AppIcon name="arrow-up-right" :size="13" />
              </a>
            </div>
          </div>

          <div class="courier-visuals">
            <div class="optical-frame courier-admin-frame">
              <div class="optical-frame-bar">
                <span class="optical-dots"><span /><span /><span /></span>
                <span class="optical-bar-label">运营管理后台 · 订单检索 / 双 CSV 对账</span>
              </div>
              <button
                type="button"
                class="optical-media-btn"
                aria-label="放大查看逍遥邮运营后台订单管理截图"
                @click="inspectProject(courier, $event, 0)"
              >
                <LazyImg
                  :src="cardSrc(courier.primaryThumb, courier.primaryImage)"
                  :alt="courier.primaryAlt"
                  :width="1320"
                  :height="820"
                />
                <span class="optical-zoom-hint">
                  <AppIcon name="expand" :size="12" />
                  <span>查看原图</span>
                </span>
              </button>
            </div>

            <div class="phone-bezel courier-mini-frame">
              <button
                type="button"
                class="phone-bezel-screen"
                aria-label="放大查看逍遥邮微信小程序先享后付成功截图"
                @click="inspectProject(courier, $event, 1)"
              >
                <LazyImg
                  :src="cardSrc(courier.secondaryThumb, courier.secondaryImage)"
                  :alt="courier.secondaryAlt || courier.primaryAlt"
                  :width="420"
                  :height="910"
                />
              </button>
            </div>

            <p class="visual-caption">{{ courier.keyProof }}</p>
          </div>
        </article>

        <article
          v-if="showEnterprise"
          id="lowcode"
          class="glass-panel glass-panel-interactive case-card case-half"
          data-reveal
        >
          <div class="card-meta-row">
            <span class="badge badge-emerald">{{ lowcode.number }} · {{ lowcode.tier }}</span>
            <span class="mono card-period">{{ lowcode.period }}</span>
          </div>
          <h3 class="card-title">{{ lowcode.title }}</h3>
          <p class="card-summary">{{ lowcode.summary }}</p>

          <div class="optical-frame half-visual-frame">
            <div class="optical-frame-bar">
              <span class="optical-dots"><span /><span /><span /></span>
              <span class="optical-bar-label">低代码交互沙盒 · 配置编译 / O(n) 透视 / 轮询</span>
            </div>
            <button
              type="button"
              class="optical-media-btn"
              aria-label="放大查看企业级低代码平台交互沙盒运行截图"
              @click="inspectProject(lowcode, $event, 0)"
            >
              <LazyImg
                :src="cardSrc(lowcode.primaryThumb, lowcode.primaryImage)"
                :alt="lowcode.primaryAlt"
                :width="1320"
                :height="920"
              />
              <span class="optical-zoom-hint">
                <AppIcon name="expand" :size="12" />
                <span>查看原图</span>
              </span>
            </button>
          </div>

          <ul class="decision-list">
            <li v-for="point in lowcode.metricsOrDecision" :key="point">{{ point }}</li>
          </ul>

          <div class="card-bottom">
            <div class="tag-row">
              <span v-for="tech in lowcode.stack" :key="tech" class="tech-chip">{{ tech }}</span>
            </div>
            <div class="card-actions">
              <a :href="lowcode.workHref" class="btn btn-portal btn-sm">
                <span>{{ lowcode.ctaLabel }}</span>
                <AppIcon name="arrow-up-right" :size="14" />
              </a>
              <a
                v-for="sub in lowcode.subLinks"
                :key="sub.href"
                :href="sub.href"
                class="btn btn-link btn-sm"
              >
                <span>{{ sub.label }}</span>
                <AppIcon name="arrow-up-right" :size="13" />
              </a>
            </div>
          </div>
        </article>

        <article
          v-if="showEnterprise"
          id="liveshop"
          class="glass-panel glass-panel-interactive case-card case-half"
          data-reveal
        >
          <div class="card-meta-row">
            <span class="badge badge-cyan">{{ liveshop.number }} · {{ liveshop.tier }}</span>
            <span class="mono card-period">{{ liveshop.period }}</span>
          </div>
          <h3 class="card-title">{{ liveshop.title }}</h3>
          <p class="card-summary">{{ liveshop.summary }}</p>

          <div class="liveshop-visuals">
            <div class="optical-frame half-visual-frame">
              <div class="optical-frame-bar">
                <span class="optical-dots"><span /><span /><span /></span>
                <span class="optical-bar-label">运营后台 · 订单与 109 API 权限</span>
              </div>
              <button
                type="button"
                class="optical-media-btn"
                aria-label="放大查看 LiveShop 管理后台商品订单截图"
                @click="inspectProject(liveshop, $event, 0)"
              >
                <LazyImg
                  :src="cardSrc(liveshop.primaryThumb, liveshop.primaryImage)"
                  :alt="liveshop.primaryAlt"
                  :width="1320"
                  :height="920"
                />
                <span class="optical-zoom-hint">
                  <AppIcon name="expand" :size="12" />
                  <span>后台</span>
                </span>
              </button>
            </div>

            <div class="phone-bezel liveshop-phone-frame">
              <button
                type="button"
                class="phone-bezel-screen"
                aria-label="放大查看 LiveShop App 7 屏界面预览"
                @click="inspectProject(liveshop, $event, 1)"
              >
                <LazyImg
                  :src="cardSrc(liveshop.secondaryThumb, liveshop.secondaryImage)"
                  :alt="liveshop.secondaryAlt || liveshop.primaryAlt"
                  :width="390"
                  :height="844"
                />
              </button>
            </div>
          </div>

          <ul class="decision-list">
            <li v-for="point in liveshop.metricsOrDecision" :key="point">{{ point }}</li>
          </ul>

          <div class="card-bottom">
            <div class="tag-row">
              <span v-for="tech in liveshop.stack" :key="tech" class="tech-chip">{{ tech }}</span>
            </div>
            <div class="card-actions">
              <a :href="liveshop.workHref" class="btn btn-portal btn-sm">
                <span>{{ liveshop.ctaLabel }}</span>
                <AppIcon name="arrow-up-right" :size="14" />
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.header-copy {
  display: grid;
  gap: 10px;
}

.header-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.filter-tabs {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 4px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--line-subtle);
  background: rgba(6, 11, 24, 0.85);
}

.filter-tab {
  padding: 7px 13px;
  border: 1px solid transparent;
  border-radius: 7px;
  background: transparent;
  color: var(--ink-secondary);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition:
    background-color 0.2s var(--ease-out),
    color 0.2s var(--ease-out),
    border-color 0.2s var(--ease-out);
}

.filter-tab:hover {
  color: var(--ink-primary);
}

.filter-tab.is-active {
  border-color: rgba(56, 232, 255, 0.44);
  background: linear-gradient(135deg, rgba(56, 232, 255, 0.18), rgba(79, 124, 255, 0.22));
  color: #ffffff;
  font-weight: 600;
}

.highlight-domain {
  color: var(--cyan);
  font-family: var(--font-mono);
  font-weight: 600;
}

.gateway-grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 20px;
}

.feature-row {
  grid-column: span 12;
  padding: clamp(20px, 2.6vw, 30px);
  display: grid;
  grid-template-columns: minmax(0, 1.02fr) minmax(0, 1.08fr);
  gap: clamp(22px, 3vw, 36px);
  align-items: center;
}

.feature-cyan {
  border-color: rgba(56, 232, 255, 0.24);
  background:
    radial-gradient(60% 90% at 100% 0%, rgba(56, 232, 255, 0.08), transparent 65%),
    var(--bg-glass);
}

.feature-violet {
  border-color: rgba(139, 92, 246, 0.3);
  background:
    radial-gradient(60% 90% at 100% 0%, rgba(139, 92, 246, 0.1), transparent 65%),
    var(--bg-glass);
}

.feature-copy {
  display: grid;
  gap: 13px;
}

.metric-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.metric-pill {
  padding: 8px 12px;
  border-radius: var(--radius-sm);
  border: 1px solid rgba(56, 232, 255, 0.24);
  background: rgba(7, 13, 27, 0.78);
  display: grid;
  gap: 2px;
}

.metric-val {
  font-size: 14.5px;
  font-weight: 700;
  color: var(--cyan);
}

.metric-key {
  font-size: 11.5px;
  color: var(--ink-muted);
}

.courier-visuals {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 132px;
  gap: 12px;
  align-items: end;
}

.courier-admin-frame img {
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: top left;
}

.courier-mini-frame img {
  aspect-ratio: 9 / 19;
  object-fit: cover;
  object-position: top;
}

.analytics-visuals {
  display: grid;
  gap: 10px;
}

.analytics-screens {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.analytics-screens img {
  aspect-ratio: 16 / 11;
  object-fit: cover;
  object-position: top left;
}

.visual-caption {
  grid-column: 1 / -1;
  margin: 0;
  font-size: 12px;
  color: var(--ink-muted);
}

/* NovaWing Workbench inside Unified Showcase */
.nova-workbench {
  grid-column: span 12;
  padding: clamp(20px, 2.8vw, 30px);
  display: grid;
  gap: 18px;
  border-color: rgba(139, 92, 246, 0.34);
  background:
    radial-gradient(55% 65% at 0% 0%, rgba(139, 92, 246, 0.12), transparent 65%),
    radial-gradient(45% 55% at 100% 100%, rgba(56, 232, 255, 0.08), transparent 65%),
    var(--bg-glass);
}

.nova-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.nova-title-group {
  display: grid;
  gap: 7px;
  max-width: 72ch;
}

.nova-badges {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.nova-period {
  font-size: 12px;
  color: var(--ink-muted);
}

.nova-title {
  margin: 0;
  font-size: clamp(20px, 2.2vw, 26px);
  line-height: 1.22;
  color: var(--ink-primary);
}

.nova-headline {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: #a6f4ff;
}

.nova-desc {
  margin: 0;
  font-size: 13.8px;
  color: var(--ink-secondary);
}

.nova-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

/* 60s Quick Overview & 3-Step Interception Cards */
.nova-quick-overview {
  padding: 15px 16px;
  border-radius: var(--radius-md);
  border: 1px solid rgba(56, 232, 255, 0.24);
  background: rgba(5, 10, 22, 0.8);
  display: grid;
  gap: 12px;
}

.quick-overview-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.quick-overview-note {
  font-size: 12px;
  color: var(--ink-muted);
}

.quick-compare-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.quick-compare-card {
  padding: 13px 14px;
  border-radius: var(--radius-sm);
  border: 1px solid rgba(148, 179, 255, 0.14);
  background: rgba(11, 19, 38, 0.72);
  display: grid;
  gap: 5px;
  align-content: start;
}

.quick-step-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.quick-step-num {
  font-size: 14px;
  font-weight: 700;
  color: var(--cyan);
}

.quick-step-tag {
  font-size: 10.5px;
  color: #c4b5fd;
  letter-spacing: 0.06em;
}

.quick-step-title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: var(--ink-primary);
}

.quick-step-detail {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--ink-secondary);
}

.nova-media-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.85fr);
  gap: 18px;
  align-items: start;
}

.nova-evidence-box {
  display: grid;
  gap: 11px;
}

.evidence-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.evidence-tab {
  padding: 7px 13px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--line-subtle);
  background: rgba(8, 14, 29, 0.8);
  color: var(--ink-secondary);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  transition: border-color 0.2s var(--ease-out), color 0.2s var(--ease-out);
}

.evidence-tab.is-active {
  border-color: var(--cyan);
  background: var(--cyan-soft);
  color: #ffffff;
}

.nova-evidence-box img {
  max-height: 270px;
  width: 100%;
  object-fit: contain;
  background: #0b101b;
}

.evidence-caption-box {
  display: grid;
  gap: 3px;
}

.evidence-caption-title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: var(--ink-primary);
}

.evidence-caption-text {
  margin: 0;
  font-size: 12.8px;
  color: var(--ink-secondary);
}

.nova-demo-box {
  display: grid;
  gap: 12px;
}

.demo-poster-card {
  border-radius: var(--radius-md);
  border: 1px solid rgba(56, 232, 255, 0.28);
  background: rgba(6, 11, 24, 0.88);
  overflow: hidden;
}

.demo-poster-wrap {
  position: relative;
}

.demo-poster-wrap img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}

.demo-duration {
  position: absolute;
  right: 10px;
  bottom: 10px;
  padding: 3px 8px;
  border-radius: var(--radius-xs);
  background: rgba(4, 7, 17, 0.86);
  border: 1px solid rgba(56, 232, 255, 0.45);
  color: var(--cyan);
  font-size: 11.5px;
}

.demo-poster-footer {
  padding: 13px 15px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.demo-title {
  margin: 0;
  font-size: 13.8px;
  font-weight: 600;
  color: var(--ink-primary);
}

.demo-note {
  margin: 2px 0 0;
  font-size: 12px;
  color: var(--ink-muted);
}

/* Demoted 13-min full audit recording disclosure */
.full-audit-details {
  border-radius: var(--radius-sm);
  border: 1px solid var(--line-subtle);
  background: rgba(6, 11, 24, 0.68);
  padding: 11px 14px;
}

.full-audit-summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 13px;
  font-weight: 500;
  color: var(--ink-secondary);
  cursor: pointer;
  list-style: none;
}

.full-audit-summary::-webkit-details-marker {
  display: none;
}

.full-audit-summary:hover {
  color: var(--ink-primary);
}

.full-audit-badge {
  font-size: 11px;
  color: var(--ink-muted);
}

.full-audit-body {
  padding-top: 10px;
  margin-top: 10px;
  border-top: 1px solid var(--line-subtle);
  display: grid;
  gap: 10px;
  justify-items: start;
}

.full-audit-desc {
  margin: 0;
  font-size: 12.5px;
  color: var(--ink-muted);
}

/* Guarded pipeline */
.pipeline-panel {
  padding: 14px 15px;
  border-radius: var(--radius-md);
  border: 1px solid rgba(148, 179, 255, 0.16);
  background: rgba(4, 8, 19, 0.78);
  display: grid;
  gap: 11px;
}

.pipeline-kicker {
  font-size: 11px;
  color: var(--ink-muted);
  letter-spacing: 0.06em;
}

.pipeline-nodes {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 8px;
}

.pipeline-node {
  display: grid;
  gap: 3px;
  padding: 9px 10px;
  border-radius: var(--radius-sm);
  border: 1px solid rgba(148, 179, 255, 0.14);
  background: rgba(11, 19, 38, 0.8);
  text-align: left;
  cursor: pointer;
  transition:
    border-color 0.2s var(--ease-out),
    background-color 0.2s var(--ease-out);
}

.pipeline-node:hover {
  border-color: rgba(56, 232, 255, 0.36);
}

.pipeline-node.is-active {
  border-color: var(--cyan);
  background: linear-gradient(145deg, rgba(56, 232, 255, 0.18), rgba(139, 92, 246, 0.18));
}

.node-step {
  font-size: 10.5px;
  color: var(--ink-muted);
}

.node-en {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--cyan);
}

.node-cn {
  font-size: 12px;
  color: var(--ink-primary);
  font-weight: 500;
}

.pipeline-detail {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  padding-top: 10px;
  border-top: 1px solid rgba(148, 179, 255, 0.12);
}

.pipeline-boundary {
  margin: 0;
  font-size: 13px;
  color: #dce9ff;
}

/* OfferFlow & AI Companion Row */
.companions-row {
  grid-column: span 12;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.companion-card {
  padding: clamp(18px, 2.2vw, 24px);
  display: flex;
  flex-direction: column;
  gap: 11px;
  align-items: flex-start;
}

.companion-featured {
  border-color: rgba(34, 211, 168, 0.3);
  background:
    radial-gradient(60% 80% at 100% 0%, rgba(34, 211, 168, 0.08), transparent 65%),
    var(--bg-glass);
}

.companion-title {
  margin: 0;
  font-size: 18.5px;
  color: var(--ink-primary);
}

.companion-summary {
  margin: 0;
  font-size: 13.5px;
  color: var(--ink-secondary);
}

.companion-list {
  margin: 0;
  padding-left: 18px;
  display: grid;
  gap: 5px;
  font-size: 13px;
  color: #cad7ef;
}

.companion-list li::marker {
  color: var(--cyan);
}

.companion-footer {
  width: 100%;
  margin-top: auto;
  padding-top: 8px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.case-card {
  padding: clamp(20px, 2.4vw, 26px);
  display: flex;
  flex-direction: column;
  gap: 13px;
}

.case-half {
  grid-column: span 6;
}

.card-meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.card-period {
  font-size: 12px;
  color: var(--ink-muted);
}

.card-title {
  margin: 0;
  font-size: clamp(18.5px, 1.9vw, 22px);
  line-height: 1.28;
  font-weight: 700;
  color: var(--ink-primary);
}

.card-summary {
  margin: 0;
  font-size: 13.8px;
  color: var(--ink-secondary);
}

.half-visual-frame img {
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: top left;
}

.liveshop-visuals {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 114px;
  gap: 10px;
  align-items: end;
}

.liveshop-phone-frame img {
  aspect-ratio: 9 / 19;
  object-fit: cover;
  object-position: top;
}

.decision-list {
  margin: 0;
  padding-left: 18px;
  display: grid;
  gap: 6px;
  font-size: 13.5px;
  color: #cad7ef;
}

.decision-list li::marker {
  color: var(--cyan);
}

.card-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 14px;
  padding-top: 2px;
}

.card-bottom {
  margin-top: auto;
  display: grid;
  gap: 12px;
  padding-top: 6px;
}

.aichat-workbench {
  grid-column: span 12;
  padding: clamp(20px, 2.8vw, 30px);
  display: grid;
  gap: 18px;
  border-color: rgba(240, 147, 92, 0.38);
  background:
    radial-gradient(50% 70% at 0% 0%, rgba(240, 147, 92, 0.14), transparent 62%),
    radial-gradient(42% 55% at 100% 100%, rgba(139, 92, 246, 0.12), transparent 64%),
    var(--bg-glass);
}

.aichat-pillars {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.aichat-pillar {
  padding: 14px 15px;
  border-radius: var(--radius-sm);
  border: 1px solid rgba(240, 147, 92, 0.28);
  background: rgba(6, 11, 24, 0.72);
  display: grid;
  gap: 6px;
}

.aichat-pillar-kicker {
  font-size: 12px;
  letter-spacing: 0.04em;
  color: #ffd0a8;
}

.aichat-pillar-text {
  margin: 0;
  font-size: 13.2px;
  color: var(--ink-secondary);
}

.aichat-stage {
  display: grid;
  gap: 14px;
}

.aichat-video-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.aichat-video-expand {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: var(--radius-pill);
  border: 1px solid rgba(240, 147, 92, 0.42);
  background: rgba(240, 147, 92, 0.12);
  color: #ffd0a8;
  font-size: 11.5px;
  cursor: pointer;
}

.aichat-video {
  width: 100%;
  aspect-ratio: 16 / 10;
  display: block;
  background: #070d1c;
}

.aichat-chapters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.aichat-chapters .evidence-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.aichat-shots-block {
  display: grid;
  gap: 10px;
  padding-top: 4px;
}

.aichat-shots-kicker {
  font-size: 11.5px;
  color: var(--ink-muted);
}

.aichat-thumb-strip {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 10px;
}

.aichat-thumb-card {
  display: grid;
  gap: 7px;
  padding: 7px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--line-subtle);
  background: rgba(5, 10, 22, 0.78);
  text-align: left;
  cursor: pointer;
  align-content: start;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.aichat-thumb-card:hover,
.aichat-thumb-card:focus-visible {
  border-color: rgba(240, 147, 92, 0.68);
  background: rgba(240, 147, 92, 0.1);
}

.aichat-thumb-card img {
  width: 100%;
  aspect-ratio: 2 / 1;
  height: auto;
  display: block;
  object-fit: cover;
  object-position: top center;
  border-radius: 5px;
  background: #070d1c;
}

.aichat-thumb-meta {
  display: grid;
  gap: 3px;
}

.aichat-thumb-tag {
  font-size: 10.5px;
  color: #ffd0a8;
}

.aichat-thumb-title {
  font-size: 12px;
  line-height: 1.35;
  color: var(--ink-secondary);
}

@media (max-width: 1024px) {
  .feature-row,
  .nova-media-grid,
  .companions-row,
  .aichat-pillars {
    grid-template-columns: 1fr;
  }

  .aichat-thumb-strip {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .quick-compare-grid {
    grid-template-columns: 1fr;
  }

  .pipeline-nodes {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .case-half {
    grid-column: span 12;
  }
}

@media (max-width: 640px) {
  .courier-visuals,
  .liveshop-visuals {
    grid-template-columns: minmax(0, 1fr) 92px;
    gap: 8px;
  }

  .analytics-screens {
    grid-template-columns: 1fr;
  }

  .pipeline-nodes {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
