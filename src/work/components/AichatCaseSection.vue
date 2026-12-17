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
                <span>点击放大 / 1:1 原图</span>
              </span>
            </button>
          </div>

          <div class="replay-sidebar">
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
                <LazyImg :src="shot.src" :alt="shot.title" :width="160" :height="80" />
                <span class="thumb-meta">
                  <span class="mono thumb-tag">{{ shot.tag }}</span>
                  <span class="thumb-title">{{ shot.title }}</span>
                </span>
              </button>
            </div>
            <p class="provenance-note">{{ aichatCase.evidenceNote }}</p>
          </div>
        </div>
      </div>

      <div id="aichat-architecture" class="glass-panel arch-panel">
        <span class="eyebrow">ARCHITECTURE · CORE BOUNDARIES</span>
        <h2 class="arch-title">系统分层与核心工程边界</h2>
        <ol class="arch-list">
          <li>
            <strong>前端工作台（React 19 + TypeScript + Vite）</strong>
            采用三栏对话布局（会话列表 / 主结论区 / 来源与思考详情侧栏），主界面优先展示可读结论，独立思考原文、互检过程与记忆来源按需展开。
          </li>
          <li>
            <strong>多模型回合编排</strong>
            单次提问拆分为「独立思考 → 多轮互相检验 → 综合与分歧提取」有界状态流；综合页结构化输出策略与反对理由，并只摘录模型原文中明确保留的分歧，不做额外脑补。
          </li>
          <li>
            <strong>本地记忆检索与按轮授权（NestJS + SQLite）</strong>
            后端只读检索本机已审核的白名单档案；命中个人资料时先暂停发送并弹窗计数，由用户按模型勾选本轮放行，授权范围绑定当次请求并由服务端二次校验，避免隐私默认外发。
          </li>
          <li>
            <strong>来源溯源与可纠偏闭环</strong>
            每条注入的记忆片段均回传文件路径与行号，支持单条停用或纠正；未调用记忆或联网时直接标明“仅基于模型自身知识”，档案缺失内容明确说明没有。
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
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
}

.replay-primary img {
  width: 100%;
  height: auto;
  display: block;
  background: #070d1c;
}

.replay-sidebar {
  display: grid;
  gap: 12px;
}

.active-shot-info,
.thumb-meta {
  display: grid;
  gap: 6px;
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
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 10px;
}

.thumb-item {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 8px;
  padding: 8px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--line-subtle);
  background: rgba(5, 10, 22, 0.78);
  text-align: left;
  cursor: pointer;
  align-content: start;
}

.thumb-item.is-active {
  border-color: rgba(240, 147, 92, 0.7);
  background: rgba(240, 147, 92, 0.1);
}

.thumb-item img {
  width: 100%;
  aspect-ratio: 2 / 1;
  height: auto;
  object-fit: cover;
  object-position: top center;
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
  .pillar-strip {
    grid-template-columns: 1fr;
  }

  .thumb-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
