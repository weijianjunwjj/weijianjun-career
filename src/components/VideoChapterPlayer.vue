<script setup lang="ts">
import { ref } from 'vue'

export interface VideoChapter {
  seconds: number
  timeText: string
  label: string
}

const props = defineProps<{
  title: string
  src: string
  poster: string
  durationText: string
  sizeText: string
  chapters: readonly VideoChapter[]
}>()

const videoRef = ref<HTMLVideoElement | null>(null)
const activeChapterIdx = ref(0)

function jumpTo(seconds: number, idx: number) {
  activeChapterIdx.value = idx
  const el = videoRef.value
  if (!el) return
  el.currentTime = seconds
  const p = el.play()
  if (p && typeof p.catch === 'function') {
    p.catch(() => {})
  }
}

function handleTimeUpdate() {
  const el = videoRef.value
  if (!el) return
  const t = el.currentTime
  let matched = 0
  for (let i = 0; i < props.chapters.length; i++) {
    if (t >= props.chapters[i].seconds - 0.35) {
      matched = i
    }
  }
  activeChapterIdx.value = matched
}
</script>

<template>
  <div class="vp-shell">
    <div class="vp-meta">
      <span class="vp-title">{{ title }}</span>
      <span class="mono vp-specs">1440×900 · {{ durationText }} · {{ sizeText }} · 含中文工程字幕</span>
    </div>

    <div class="vp-stage">
      <video
        ref="videoRef"
        class="vp-video"
        controls
        preload="metadata"
        playsinline
        :poster="poster"
        :src="src"
        @timeupdate="handleTimeUpdate"
      />
    </div>

    <div class="vp-chapters" role="group" :aria-label="`${title} 章节跳转`">
      <button
        v-for="(chapter, idx) in chapters"
        :key="chapter.timeText + chapter.label"
        type="button"
        class="vp-chapter-pill"
        :class="{ 'is-active': activeChapterIdx === idx }"
        :data-chapter-seconds="chapter.seconds"
        @click="jumpTo(chapter.seconds, idx)"
      >
        <span class="mono vp-time">{{ chapter.timeText }}</span>
        <span>{{ chapter.label }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.vp-shell {
  border: 1px solid var(--wp-border);
  border-radius: var(--wp-radius-md);
  background: var(--wp-bg-subtle);
  overflow: hidden;
}

.vp-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px 12px;
  padding: 10px 14px;
  border-bottom: 1px solid var(--wp-border);
  background: var(--wp-surface);
}

.vp-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--wp-ink);
}

.vp-specs {
  font-size: 11.5px;
  color: var(--wp-ink-muted);
}

.vp-stage {
  background: #070a12;
  aspect-ratio: 16 / 10;
  width: 100%;
}

.vp-video {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.vp-chapters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 12px 14px;
  border-top: 1px solid var(--wp-border);
}

.vp-chapter-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 999px;
  border: 1px solid var(--wp-border-strong);
  background: var(--wp-surface);
  color: var(--wp-ink-secondary);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: border-color 0.12s ease, background-color 0.12s ease, color 0.12s ease;
}

.vp-chapter-pill:hover {
  border-color: var(--wp-accent);
  color: var(--wp-ink);
}

.vp-chapter-pill.is-active {
  border-color: var(--wp-accent);
  background: var(--wp-accent-soft);
  color: var(--wp-accent);
  font-weight: 600;
}

.vp-time {
  font-size: 11px;
  opacity: 0.85;
}
</style>
