<script setup lang="ts">
import AppIcon from './AppIcon.vue'
import { RESUME_FILENAME, RESUME_HREF } from '../data/siteConfig.ts'

withDefaults(
  defineProps<{
    label?: string
    variant?: 'ghost' | 'primary' | 'portal' | 'link'
    compact?: boolean
    mode?: 'preview' | 'download'
  }>(),
  {
    label: '下载简历',
    variant: 'ghost',
    compact: false,
    mode: 'download',
  },
)
</script>

<template>
  <a
    :href="RESUME_HREF"
    :download="mode === 'download' ? RESUME_FILENAME : undefined"
    :target="mode === 'preview' ? '_blank' : undefined"
    :rel="mode === 'preview' ? 'noopener noreferrer' : undefined"
    class="btn"
    :class="[`btn-${variant}`, compact ? 'btn-sm' : '']"
    :aria-label="
      mode === 'preview'
        ? `${label}（新标签页浏览器原生预览 ${RESUME_FILENAME}）`
        : `${label}（${RESUME_FILENAME}）`
    "
  >
    <AppIcon :name="mode === 'preview' ? 'arrow-up-right' : 'download'" :size="compact ? 14 : 15" />
    <span>{{ label }}</span>
  </a>
</template>
