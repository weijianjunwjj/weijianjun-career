<script setup lang="ts">
import { computed, ref } from 'vue'
import AppIcon from '../../components/AppIcon.vue'
import LazyImg from '../../components/LazyImg.vue'
import type { LightboxItem } from '../../components/MediaLightbox.vue'
import CaseValueStrip from './CaseValueStrip.vue'
import DecisionAccordion from './DecisionAccordion.vue'
import { aichatCase } from '../workData.ts'

const emit = defineEmits<{
  openMedia: [payload: { items: LightboxItem[]; startIndex: number; trigger: HTMLElement | null }]
}>()

const activeIdx = ref(0)
const activeShot = computed(() => aichatCase.evidence[activeIdx.value] ?? aichatCase.evidence[0])

function openGallery(startIndex: number, event: MouseEvent) {
  emit('openMedia', {
    items: aichatCase.evidence.map((item) => ({
      kind: 'image',
      src: item.src,
      title: `${item.tag} · ${item.title}`,
      caption: item.caption,
      provenance: item.provenance,
      alt: item.alt,
    })),
    startIndex,
    trigger: event.currentTarget as HTMLElement | null,
  })
}
</script>

<template>
  <section id="case-aichat" class="case-section">
    <div class="container case-stack">
      <header class="case-header glass-panel">
        <div class="case-badges">
          <span class="badge badge-violet">{{ aichatCase.number }} · {{ aichatCase.tier }}</span>
          <span class="mono case-period">{{ aichatCase.company }} · {{ aichatCase.period }}</span>
        </div>
        <h1 class="case-title">{{ aichatCase.title }}</h1>
        <p class="case-subtitle">{{ aichatCase.subtitle }}</p>
        <CaseValueStrip :trio="aichatCase.valueTrio" accent="violet" />
        <div class="tag-row">
          <span v-for="tech in aichatCase.stack" :key="tech" class="tech-chip">{{ tech }}</span>
        </div>
        <div class="pillar-strip">
          <article v-for="pillar in aichatCase.pillars" :key="pillar.kicker" class="pillar">
            <span class="mono pillar-kicker">{{ pillar.kicker }}</span>
            <p class="pillar-text">{{ pillar.text }}</p>
          </article>
        </div>
      </header>

      <div id="aichat-shots" class="glass-panel replay-workbench">
        <div class="replay-top">
          <div>
            <span class="eyebrow">REAL RUNNING UI · 5 HD SCREENS</span>
            <h2 class="replay-title">高清运行截图 · 工作台、授权、来源、独立思考与综合留分歧</h2>
          </div>
          <div class="replay-tabs" role="tablist" aria-label="切换 AIChat 真实运行截图">
            <button
              v-for="(shot, idx) in aichatCase.evidence"
              :key="shot.id"
              type="button"
              role="tab"
              :aria-selected="activeIdx === idx"
              class="replay-tab"
              :class="{ 'is-active': activeIdx === idx }"
              @click="activeIdx = idx"
            >
              {{ shot.tag }}
            </button>
          </div>
        </div>

        <div class="replay-main">
          <div class="optical-frame replay-primary">
            <div class="optical-frame-bar">
              <span class="optical-dots"><span /><span /><span /></span>
              <span class="optical-bar-label">{{ activeShot.tag }} · {{ activeShot.provenance }}</span>
            </div>
            <button
              type="button"
              class="optical-media-btn"
              :aria-label="`放大查看 ${activeShot.tag}`"
              @click="openGallery(activeIdx, $event)"
            >
              <LazyImg :src="activeShot.src" :alt="activeShot.alt" :width="2000" :height="990" />
              <span class="optical-zoom-hint">
                <AppIcon name="expand" :size="12" />
                <span>高清放大查验</span>
              </span>
            </button>
          </div>

          <aside class="replay-sidebar">
            <div class="active-shot-info">
              <span class="badge badge-violet">{{ activeShot.provenance }}</span>
              <h3 class="shot-heading">{{ activeShot.title }}</h3>
              <p class="shot-desc">{{ activeShot.caption }}</p>
            </div>
            <div class="thumb-list">
              <button
                v-for="(shot, idx) in aichatCase.evidence"
                :key="shot.id"
                type="button"
                class="thumb-item"
                :class="{ 'is-active': activeIdx === idx }"
                @click="activeIdx = idx"
              >
                <LazyImg :src="shot.src" :alt="shot.title" :width="88" :height="56" />
                <span class="thumb-meta">
                  <span class="mono thumb-tag">{{ shot.tag }}</span>
                  <span class="thumb-title">{{ shot.title }}</span>
                </span>
              </button>
            </div>
            <p class="provenance-note">{{ aichatCase.evidenceNote }}</p>
          </aside>
        </div>
      </div>

      <div id="aichat-architecture" class="glass-panel arch-panel">
        <span class="eyebrow">ARCHITECTURE · WHAT IS ACTUALLY SEPARATED</span>
        <h2 class="arch-title">架构只拆真实存在的边界</h2>
        <ol class="arch-list">
          <li>
            <strong>工作台</strong>
            React 与 TypeScript 负责对话、回合和来源栏。空状态、授权弹窗和综合页共用同一套光路，不另起视觉。
          </li>
          <li>
            <strong>回合</strong>
            多模型先独立产出，再进入互相检验。综合只摘录原文里写明的改口和未决分歧。
          </li>
          <li>
            <strong>记忆</strong>
            NestJS 从本机已审核档案检索。命中个人资料时先停在授权层，按模型记在本轮，服务端再复核一次。
          </li>
          <li>
            <strong>引用</strong>
            每条依据带回文件、标题和行号，可以停用或纠正。没有用到记忆或网络时，回答里写明。
          </li>
        </ol>
      </div>

      <DecisionAccordion
        :decisions="aichatCase.decisions"
        :default-open-count="3"
        accent="violet"
        section-id="aichat-decisions"
      />
    </div>
  </section>
</template>

<style scoped>
.case-section {
  padding-top: 16px;
  padding-bottom: clamp(24px, 3.2vw, 40px);
}

.case-stack {
  display: grid;
  gap: 18px;
}

.case-header {
  padding: clamp(20px, 2.8vw, 30px);
  display: grid;
  gap: 15px;
  border-color: rgba(240, 147, 92, 0.36);
  background:
    radial-gradient(50% 80% at 100% 0%, rgba(240, 147, 92, 0.12), transparent 65%),
    var(--bg-glass);
}

.case-badges {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.case-period {
  font-size: 12px;
  color: var(--ink-muted);
}

.case-title {
  margin: 0;
  font-size: clamp(22px, 2.8vw, 32px);
  line-height: 1.22;
  color: var(--ink-primary);
}

.case-subtitle {
  margin: 0;
  font-size: 14px;
  color: var(--ink-secondary);
  max-width: 78ch;
}

.pillar-strip {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.pillar {
  padding: 13px 15px;
  border-radius: var(--radius-sm);
  border: 1px solid rgba(240, 147, 92, 0.28);
  background: rgba(6, 11, 24, 0.78);
  display: grid;
  gap: 4px;
}

.pillar-kicker {
  font-size: 12px;
  color: #ffd0a8;
}

.pillar-text {
  margin: 0;
  font-size: 12.6px;
  color: var(--ink-secondary);
}

.replay-workbench,
.arch-panel {
  padding: clamp(18px, 2.4vw, 28px);
  display: grid;
  gap: 16px;
}

.replay-top {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 14px;
}

.replay-title,
.arch-title {
  margin: 4px 0 0;
  font-size: clamp(17.5px, 2vw, 21px);
  color: var(--ink-primary);
}

.replay-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.replay-tab {
  padding: 7px 12px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--line-subtle);
  background: rgba(5, 10, 22, 0.8);
  color: var(--ink-secondary);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
}

.replay-tab.is-active {
  border-color: rgba(240, 147, 92, 0.7);
  background: rgba(240, 147, 92, 0.16);
  color: #ffffff;
}

.replay-main {
  display: grid;
  grid-template-columns: minmax(0, 1.45fr) minmax(280px, 0.7fr);
  gap: 18px;
  align-items: start;
}

.replay-primary img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: contain;
  object-position: center top;
  background: #070d1c;
}

.replay-sidebar,
.active-shot-info,
.thumb-meta {
  display: grid;
  gap: 8px;
}

.active-shot-info {
  justify-items: start;
}

.shot-heading {
  margin: 0;
  font-size: 16px;
  color: var(--ink-primary);
}

.shot-desc,
.provenance-note,
.arch-list {
  margin: 0;
  font-size: 13px;
  color: var(--ink-secondary);
}

.thumb-list {
  display: grid;
  gap: 8px;
}

.thumb-item {
  display: grid;
  grid-template-columns: 88px minmax(0, 1fr);
  gap: 10px;
  padding: 8px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--line-subtle);
  background: rgba(5, 10, 22, 0.78);
  text-align: left;
  cursor: pointer;
  align-items: center;
}

.thumb-item.is-active {
  border-color: rgba(240, 147, 92, 0.7);
  background: rgba(240, 147, 92, 0.1);
}

.thumb-item img {
  width: 88px;
  height: 56px;
  object-fit: cover;
  object-position: top left;
  border-radius: 5px;
  background: #070d1c;
}

.thumb-tag {
  font-size: 10.5px;
  color: #ffd0a8;
}

.thumb-title {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ink-primary);
}

.arch-list {
  display: grid;
  gap: 10px;
  padding-left: 18px;
}

.arch-list strong {
  color: var(--ink-primary);
}

@media (max-width: 1024px) {
  .replay-main,
  .pillar-strip {
    grid-template-columns: 1fr;
  }
}
</style>
