<script setup lang="ts">
import { computed, ref } from 'vue'
import AppIcon from '../components/AppIcon.vue'
import ResumeLink from '../components/ResumeLink.vue'
import type { LightboxItem } from '../components/MediaLightbox.vue'
import { profile } from '../data/profile.ts'
import { heroStageItems } from '../data/projects.ts'

const emit = defineEmits<{
  openMedia: [payload: { items: LightboxItem[]; startIndex: number; trigger: HTMLElement | null }]
}>()

const activeId = ref(heroStageItems[0].id)
const activeItem = computed(
  () => heroStageItems.find((item) => item.id === activeId.value) ?? heroStageItems[0],
)

function openStageLightbox(event: MouseEvent, startSecondary = false) {
  const item = activeItem.value
  const list: LightboxItem[] = [
    {
      kind: 'image',
      src: item.image,
      title: item.title,
      caption: item.highlight,
      provenance: item.provenance,
      alt: item.alt,
    },
  ]
  if (item.secondaryImage) {
    list.push({
      kind: 'image',
      src: item.secondaryImage,
      title: item.secondaryTitle || `${item.title} · 移动端视图`,
      caption: item.subtitle,
      provenance: item.provenance,
      alt: item.secondaryAlt || item.alt,
    })
  }
  emit('openMedia', {
    items: list,
    startIndex: startSecondary && list.length > 1 ? 1 : 0,
    trigger: event.currentTarget as HTMLElement | null,
  })
}
</script>

<template>
  <section id="top" class="hero-section">
    <div class="container hero-grid">
      <!-- Left Editorial Pitch -->
      <div class="hero-copy">
        <div class="hero-eyebrow-row">
          <span class="badge badge-cyan">
            <span class="eyebrow-dot" />
            <span>{{ profile.positioning }}</span>
          </span>
          <span class="mono hero-exp-tag">{{ profile.location }}</span>
        </div>

        <h1 class="hero-title">
          <span class="hero-title-line">{{ profile.headlineTop }}</span>
          <span class="hero-title-accent">{{ profile.headlineBottom }}</span>
        </h1>

        <p class="hero-intro">{{ profile.intro }}</p>

        <!-- 3-Second Recruiter Decision Bar -->
        <p class="decision-bar" aria-label="3 秒决策硬指标">
          <span class="decision-dot" aria-hidden="true" />
          <span>{{ profile.decisionBar }}</span>
        </p>

        <div class="hero-cta-row">
          <ResumeLink
            mode="preview"
            label="在线看简历"
            variant="primary"
            class="hero-primary-cta"
          />
          <ResumeLink mode="download" label="下载 PDF 简历" variant="portal" />
          <a href="#aichat" class="btn btn-ghost">
            <span>先看 AIChat</span>
            <AppIcon name="arrow-right" :size="15" />
          </a>
        </div>

        <div class="hero-facts" aria-label="核心履历事实概览">
          <article v-for="fact in profile.heroFacts" :key="fact.label" class="fact-tile">
            <p class="mono fact-value">{{ fact.value }}</p>
            <p class="fact-label">{{ fact.label }}</p>
            <p class="fact-detail">{{ fact.detail }}</p>
          </article>
        </div>
      </div>

      <!-- Right Interactive Real Evidence Stage -->
      <div class="hero-stage glass-panel" aria-label="AIChat 与企业项目快速预览台">
        <div class="stage-top">
          <div class="stage-heading">
            <span class="eyebrow">REAL EVIDENCE DECK · AICHAT FIRST</span>
            <span class="stage-provenance">{{ activeItem.provenance }}</span>
          </div>
          <div class="stage-tabs" role="tablist" aria-label="切换 AIChat 与四个企业项目预览">
            <button
              v-for="item in heroStageItems"
              :key="item.id"
              type="button"
              role="tab"
              :aria-selected="activeId === item.id"
              class="stage-tab"
              :class="{ 'is-active': activeId === item.id }"
              @click="activeId = item.id"
            >
              {{ item.tabLabel }}
            </button>
          </div>
        </div>

        <div class="stage-viewport">
          <div v-if="activeItem.layout === 'dual'" class="dual-showcase">
            <div class="optical-frame dual-desktop">
              <div class="optical-frame-bar">
                <span class="optical-dots"><span /><span /><span /></span>
                <span class="optical-bar-label">{{ activeItem.desktopLabel || activeItem.badge }}</span>
              </div>
              <button
                type="button"
                class="optical-media-btn"
                :aria-label="`放大查看 ${activeItem.title} 桌面端截图`"
                @click="openStageLightbox($event, false)"
              >
                <img
                  :src="activeItem.thumb || activeItem.image"
                  :alt="activeItem.alt"
                  width="1320"
                  height="820"
                  fetchpriority="high"
                  decoding="async"
                />
                <span class="optical-zoom-hint">
                  <AppIcon name="expand" :size="12" />
                  <span>放大查验</span>
                </span>
              </button>
            </div>

            <div class="phone-bezel dual-phone">
              <button
                type="button"
                class="phone-bezel-screen"
                :aria-label="`放大查看 ${activeItem.secondaryTitle || activeItem.title}`"
                @click="openStageLightbox($event, true)"
              >
                <img
                  :src="activeItem.secondaryThumb || activeItem.secondaryImage"
                  :alt="activeItem.secondaryAlt || activeItem.alt"
                  width="420"
                  height="910"
                  fetchpriority="high"
                  decoding="async"
                />
              </button>
            </div>
          </div>

          <div v-else class="optical-frame single-showcase">
            <div class="optical-frame-bar">
              <span class="optical-dots"><span /><span /><span /></span>
              <span class="optical-bar-label">{{ activeItem.badge }}</span>
            </div>
            <button
              type="button"
              class="optical-media-btn"
              :aria-label="`放大查看 ${activeItem.title} 截图`"
              @click="openStageLightbox($event, false)"
            >
              <img
                :src="activeItem.thumb || activeItem.image"
                :alt="activeItem.alt"
                width="1320"
                height="880"
                fetchpriority="high"
                decoding="async"
              />
              <span class="optical-zoom-hint">
                <AppIcon name="expand" :size="12" />
                <span>点击放大</span>
              </span>
            </button>
          </div>
        </div>

        <div class="stage-footer">
          <div class="stage-meta">
            <p class="stage-item-title">{{ activeItem.title }}</p>
            <p class="stage-item-highlight">{{ activeItem.highlight }}</p>
          </div>
          <a :href="activeItem.actionHref" class="btn btn-portal btn-sm stage-action">
            <span>{{ activeItem.actionLabel }}</span>
            <AppIcon name="arrow-up-right" :size="14" />
          </a>
        </div>
      </div>
    </div>

    <!-- Compact Recruiter Career Snapshot Bar (Year-Stage Only) -->
    <div class="container">
      <div class="career-ribbon" aria-label="7 年工程交付阶段速览">
        <div class="career-ribbon-label">
          <span class="eyebrow">
            <span class="eyebrow-dot" />
            <span>工程交付阶段</span>
          </span>
        </div>
        <div class="career-ribbon-items">
          <a
            v-for="item in profile.careerSnapshot"
            :key="item.company"
            href="#credentials"
            class="career-chip"
          >
            <span class="career-chip-top">
              <strong>{{ item.company }}</strong>
              <span class="mono career-chip-period">{{ item.period }}</span>
            </span>
            <span class="career-chip-focus">{{ item.focus }}</span>
          </a>
        </div>
        <a href="#credentials" class="btn btn-link btn-sm career-ribbon-more">
          <span>工程履历与开源</span>
          <AppIcon name="arrow-right" :size="14" />
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  padding-top: clamp(28px, 4vw, 50px);
  padding-bottom: clamp(28px, 3.6vw, 46px);
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.04fr) minmax(0, 1.06fr);
  gap: clamp(24px, 3.4vw, 44px);
  align-items: center;
}

.hero-copy {
  display: grid;
  gap: 14px;
}

.hero-eyebrow-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.hero-exp-tag {
  font-size: 12px;
  color: var(--emerald);
}

.hero-title {
  margin: 0;
  display: grid;
  gap: 6px;
  letter-spacing: -0.03em;
  font-weight: 800;
}

.hero-title-line {
  font-size: clamp(34px, 4.2vw, 52px);
  line-height: 1.1;
  color: var(--ink-primary);
}

.hero-title-accent {
  font-size: clamp(24px, 2.7vw, 34px);
  line-height: 1.18;
  font-weight: 700;
  background: linear-gradient(96deg, #cceeff 0%, #5ceeff 50%, #92a6ff 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-intro {
  margin: 0;
  font-size: clamp(15px, 1.4vw, 17px);
  font-weight: 500;
  color: #dce8ff;
  line-height: 1.5;
}

/* 3-Second Recruiter Decision Bar */
.decision-bar {
  margin: 0;
  display: flex;
  align-items: flex-start;
  gap: 9px;
  padding: 10px 13px;
  border-radius: var(--radius-sm);
  border: 1px solid rgba(56, 232, 255, 0.28);
  background: linear-gradient(135deg, rgba(56, 232, 255, 0.09), rgba(11, 19, 38, 0.84));
  font-size: 13px;
  font-weight: 500;
  line-height: 1.55;
  color: #e4f7ff;
}

.decision-dot {
  width: 7px;
  height: 7px;
  margin-top: 6px;
  border-radius: 50%;
  background: var(--emerald);
  box-shadow: 0 0 10px var(--emerald);
  flex-shrink: 0;
}

.hero-cta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 11px;
  padding-top: 2px;
}

.hero-primary-cta {
  padding: 12px 22px;
  font-size: 14.5px;
}

.hero-facts {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  padding-top: 4px;
}

.fact-tile {
  padding: 12px 13px;
  border-radius: var(--radius-md);
  border: 1px solid var(--line-subtle);
  background: rgba(9, 16, 33, 0.72);
  display: grid;
  gap: 4px;
  align-content: start;
}

.fact-value {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  color: var(--cyan);
  letter-spacing: -0.02em;
  white-space: nowrap;
}

.fact-label {
  margin: 0;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ink-primary);
}

.fact-detail {
  margin: 0;
  font-size: 11.5px;
  line-height: 1.45;
  color: var(--ink-muted);
}

/* Interactive Evidence Stage */
.hero-stage {
  padding: 18px;
  display: grid;
  gap: 14px;
  position: relative;
}

.stage-top {
  display: grid;
  gap: 10px;
}

.stage-heading {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.stage-provenance {
  font-size: 11.5px;
  color: var(--ink-muted);
}

.stage-tabs {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 6px;
  padding: 4px;
  border-radius: var(--radius-sm);
  background: rgba(4, 8, 19, 0.8);
  border: 1px solid rgba(148, 179, 255, 0.12);
}

.stage-tab {
  padding: 8px 6px;
  border: 1px solid transparent;
  border-radius: 7px;
  background: transparent;
  color: var(--ink-secondary);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition:
    background-color 0.2s var(--ease-out),
    color 0.2s var(--ease-out),
    border-color 0.2s var(--ease-out);
}

.stage-tab:hover {
  color: var(--ink-primary);
}

.stage-tab.is-active {
  background: linear-gradient(135deg, rgba(56, 232, 255, 0.18), rgba(79, 124, 255, 0.22));
  border-color: rgba(56, 232, 255, 0.44);
  color: #ffffff;
  font-weight: 600;
}

.stage-viewport {
  min-height: 290px;
  display: grid;
  align-items: center;
}

.dual-showcase {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 144px;
  gap: 12px;
  align-items: end;
}

.dual-desktop img {
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: top left;
}

.dual-phone {
  width: 100%;
}

.dual-phone img {
  aspect-ratio: 9 / 19;
  object-fit: cover;
  object-position: top;
}

.single-showcase img {
  max-height: 310px;
  width: 100%;
  object-fit: cover;
  object-position: top center;
}

.stage-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--line-subtle);
}

.stage-meta {
  display: grid;
  gap: 3px;
  min-width: 0;
  flex: 1 1 240px;
}

.stage-item-title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: var(--ink-primary);
}

.stage-item-highlight {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--ink-secondary);
}

.stage-action {
  flex-shrink: 0;
}

/* Compact Career Snapshot Ribbon */
.career-ribbon {
  margin-top: clamp(20px, 2.8vw, 32px);
  padding: 12px 16px;
  border-radius: var(--radius-md);
  border: 1px solid var(--line-subtle);
  background: rgba(7, 13, 27, 0.72);
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 14px 18px;
}

.career-ribbon-label {
  flex-shrink: 0;
}

.career-ribbon-items {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.career-chip {
  padding: 8px 12px;
  border-radius: var(--radius-sm);
  border: 1px solid rgba(148, 179, 255, 0.1);
  background: rgba(11, 19, 38, 0.56);
  display: grid;
  gap: 3px;
  transition: border-color 0.2s var(--ease-out), background-color 0.2s var(--ease-out);
}

.career-chip:hover {
  border-color: rgba(56, 232, 255, 0.34);
  background: rgba(16, 27, 51, 0.78);
}

.career-chip-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  font-size: 12.5px;
  color: var(--ink-primary);
}

.career-chip-period {
  font-size: 11px;
  color: var(--cyan);
  white-space: nowrap;
}

.career-chip-focus {
  font-size: 11.5px;
  color: var(--ink-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.career-ribbon-more {
  white-space: nowrap;
  flex-shrink: 0;
}

@media (max-width: 1080px) {
  .hero-grid {
    grid-template-columns: 1fr;
  }

  .career-ribbon {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .career-ribbon-items {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 680px) {
  .hero-facts {
    grid-template-columns: 1fr;
  }

  .stage-tabs {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .dual-showcase {
    grid-template-columns: minmax(0, 1fr) 104px;
    gap: 8px;
  }

  .stage-viewport {
    min-height: 220px;
  }

  .stage-action {
    width: 100%;
  }
}
</style>
