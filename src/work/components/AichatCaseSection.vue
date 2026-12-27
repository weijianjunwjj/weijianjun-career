<script setup lang="ts">
import { ref } from 'vue'
import AppIcon from '../../components/AppIcon.vue'
import LazyImg from '../../components/LazyImg.vue'
import type { LightboxItem } from '../../components/MediaLightbox.vue'
import CaseValueStrip from './CaseValueStrip.vue'
import DecisionAccordion from './DecisionAccordion.vue'
import { aichatCase } from '../workData.ts'

const emit = defineEmits<{
  openMedia: [payload: { items: LightboxItem[]; startIndex: number; trigger: HTMLElement | null }]
}>()

const videoRef = ref<HTMLVideoElement | null>(null)
const activeChapter = ref(0)

function jumpChapter(index: number, seconds: number) {
  activeChapter.value = index
  const video = videoRef.value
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

function openVideoLightbox(event: MouseEvent) {
  videoRef.value?.pause()
  emit('openMedia', {
    items: [
      {
        kind: 'video',
        src: aichatCase.demo.src,
        poster: aichatCase.demo.poster,
        title: `${aichatCase.demo.title}（${aichatCase.demo.duration}）`,
        caption: aichatCase.demo.description,
        provenance: aichatCase.demo.provenance,
        chapters: aichatCase.demo.chapters,
      },
    ],
    startIndex: 0,
    trigger: event.currentTarget as HTMLElement | null,
  })
}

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
            <span class="eyebrow">REAL RUNNING DEMO · VIDEO FIRST</span>
            <h2 class="replay-title">实机演示录屏（主展示） · 工作台、互检抽屉、长期记忆与历史档案</h2>
          </div>
          <button
            type="button"
            class="btn btn-primary btn-sm"
            aria-label="放大播放 AIChat 实机演示视频"
            @click="openVideoLightbox($event)"
          >
            <AppIcon name="expand" :size="13" />
            <span>影院模式 / 分章播放</span>
          </button>
        </div>

        <div class="optical-frame video-primary">
          <div class="optical-frame-bar">
            <span class="optical-dots"><span /><span /><span /></span>
            <span class="optical-bar-label">
              {{ aichatCase.demo.duration }} · {{ aichatCase.demo.provenance }}
            </span>
          </div>
          <video
            ref="videoRef"
            class="demo-video"
            controls
            preload="none"
            playsinline
            :poster="aichatCase.demo.poster"
            :src="aichatCase.demo.src"
          />
        </div>

        <div class="replay-tabs" role="group" aria-label="AIChat 演示视频章节跳转">
          <button
            v-for="(chapter, idx) in aichatCase.demo.chapters"
            :key="chapter.timeText"
            type="button"
            class="replay-tab"
            :class="{ 'is-active': activeChapter === idx }"
            @click="jumpChapter(idx, chapter.seconds)"
          >
            <span class="mono">{{ chapter.timeText }}</span>
            <span>{{ chapter.label }}</span>
          </button>
        </div>

        <div class="supporting-gallery">
          <div class="supporting-head">
            <span class="mono supporting-kicker">SUPPORTING SCREENS · 5 张 2000px 辅助原图（点击 1:1 放大）</span>
          </div>
          <div class="thumb-list">
            <button
              v-for="(shot, idx) in aichatCase.evidence"
              :key="shot.id"
              type="button"
              class="thumb-item"
              :aria-label="`放大查看 ${shot.tag}`"
              @click="openGallery(idx, $event)"
            >
              <LazyImg :src="shot.src" :alt="shot.alt" :width="320" :height="160" />
              <span class="thumb-meta">
                <span class="mono thumb-tag">{{ shot.tag }}</span>
                <span class="thumb-title">{{ shot.title }}</span>
              </span>
            </button>
          </div>
          <p class="provenance-note">{{ aichatCase.evidenceNote }}</p>
        </div>
      </div>

      <div id="aichat-architecture" class="glass-panel arch-panel">
        <span class="eyebrow">ARCHITECTURE · CORE BOUNDARIES</span>
        <h2 class="arch-title">系统分层与核心工程边界</h2>
        <ol class="arch-list">
          <li>
            <strong>前端工作台（React 19 + TypeScript + Vite）</strong>
            采用深色现代三栏工作台布局（会话列表 / 主结论区 / 来源与思考详情侧栏），主界面优先展示可读结论，独立思考原文、互检过程与记忆来源按需展开。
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

.demo-video {
  width: 100%;
  aspect-ratio: 16 / 10;
  display: block;
  background: #070d1c;
}

.replay-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.replay-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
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

.supporting-gallery {
  display: grid;
  gap: 10px;
  padding-top: 4px;
}

.supporting-kicker {
  font-size: 11.5px;
  color: var(--ink-muted);
}

.thumb-meta {
  display: grid;
  gap: 5px;
}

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
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.thumb-item:hover,
.thumb-item:focus-visible {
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
  font-size: 12.2px;
  font-weight: 600;
  line-height: 1.35;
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
