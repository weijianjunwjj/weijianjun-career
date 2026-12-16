<script setup lang="ts">
import { nextTick, ref } from 'vue'
import AppIcon from '../components/AppIcon.vue'
import ResumeLink from '../components/ResumeLink.vue'
import { links } from '../data/links.ts'
import { profile } from '../data/profile.ts'
import {
  AVAILABILITY_HINT,
  AVAILABILITY_STATUS,
  IS_WECHAT_ID_PLACEHOLDER,
  RECRUITER_CONFIG,
  RESUME_FILENAME,
} from '../data/siteConfig.ts'

const copiedKey = ref<'wechat' | 'email' | null>(null)
const toastMessage = ref('')
let toastTimer: number | null = null

const qrDialogRef = ref<HTMLDialogElement | null>(null)
const qrOpen = ref(false)
const qrTrigger = ref<HTMLElement | null>(null)

function showToast(message: string) {
  toastMessage.value = message
  if (toastTimer !== null) window.clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => {
    toastMessage.value = ''
  }, 2400)
}

async function copyText(key: 'wechat' | 'email', value: string, label: string) {
  try {
    await navigator.clipboard.writeText(value)
    copiedKey.value = key
    showToast(`已复制${label}：${value}`)
    window.setTimeout(() => {
      if (copiedKey.value === key) copiedKey.value = null
    }, 2200)
  } catch {
    copiedKey.value = null
    showToast(`复制失败，请手动复制：${value}`)
  }
}

async function openQrModal(event: MouseEvent) {
  qrTrigger.value = event.currentTarget as HTMLElement | null
  qrOpen.value = true
  await nextTick()
  const el = qrDialogRef.value
  if (el && !el.open) {
    el.showModal()
  }
}

function closeQrModal() {
  if (qrDialogRef.value?.open) {
    qrDialogRef.value.close()
  }
  qrOpen.value = false
  qrTrigger.value?.focus()
}

function handleBackdropClick(event: MouseEvent) {
  if (event.target === qrDialogRef.value) {
    closeQrModal()
  }
}
</script>

<template>
  <section id="contact" class="section-block contact-section">
    <div class="container">
      <div class="glass-panel contact-panel" data-reveal>
        <div class="contact-copy">
          <div class="availability-pill" role="status">
            <span class="status-dot-green" aria-hidden="true" />
            <span>{{ AVAILABILITY_STATUS }}</span>
          </div>

          <h2 class="contact-title">欢迎直接联系约面，或先查验完整简历</h2>
          <p class="contact-desc">{{ AVAILABILITY_HINT }}</p>

          <div class="contact-actions">
            <ResumeLink mode="preview" label="在线看简历" variant="primary" />
            <ResumeLink mode="download" label="下载 PDF 简历" variant="portal" />
            <a :href="links.work" class="btn btn-ghost">
              <span>项目体验中心</span>
              <AppIcon name="arrow-up-right" :size="15" />
            </a>
          </div>
          <p class="mono resume-file-hint">PDF 简历文件：{{ RESUME_FILENAME }}</p>
        </div>

        <div class="contact-cards">
          <!-- Primary Channel: WeChat (Copy ID + QR Scan Modal) -->
          <div class="channel-card channel-card-primary">
            <div class="channel-info">
              <span class="mono channel-label">WECHAT · 首选约面通道</span>
              <span class="channel-value mono">
                {{ IS_WECHAT_ID_PLACEHOLDER ? '扫码添加' : RECRUITER_CONFIG.wechatId }}
              </span>
            </div>
            <div class="channel-actions">
              <button
                v-if="!IS_WECHAT_ID_PLACEHOLDER"
                type="button"
                class="btn btn-primary btn-sm channel-copy-btn"
                @click="copyText('wechat', RECRUITER_CONFIG.wechatId, '微信号')"
              >
                <AppIcon :name="copiedKey === 'wechat' ? 'check' : 'copy'" :size="14" />
                <span>{{ copiedKey === 'wechat' ? '已复制' : '一键复制微信号' }}</span>
              </button>
              <button
                type="button"
                class="btn btn-portal btn-sm channel-copy-btn"
                @click="openQrModal($event)"
              >
                <AppIcon name="qr" :size="14" />
                <span>扫码联系</span>
              </button>
            </div>
          </div>

          <!-- Secondary Channel: Email (Preserved unchanged) -->
          <div class="channel-card">
            <div class="channel-info">
              <span class="mono channel-label">EMAIL · 邮件联系</span>
              <a :href="`mailto:${profile.email}`" class="channel-value mono">{{ profile.email }}</a>
            </div>
            <div class="channel-actions">
              <button
                type="button"
                class="btn btn-ghost btn-sm channel-copy-btn"
                @click="copyText('email', profile.email, '邮箱')"
              >
                <AppIcon :name="copiedKey === 'email' ? 'check' : 'copy'" :size="14" />
                <span>{{ copiedKey === 'email' ? '已复制' : '复制邮箱' }}</span>
              </button>
              <a :href="`mailto:${profile.email}`" class="btn btn-link btn-sm">
                <AppIcon name="mail" :size="14" />
                <span>发邮件</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Floating Copy Toast -->
    <div v-if="toastMessage" class="copy-toast" role="status" aria-live="polite">
      <AppIcon name="check" :size="15" />
      <span>{{ toastMessage }}</span>
    </div>

    <!-- WeChat QR Code Dialog -->
    <dialog
      ref="qrDialogRef"
      class="qr-dialog"
      aria-modal="true"
      aria-label="微信扫码联系魏建军"
      @cancel.prevent="closeQrModal"
      @click="handleBackdropClick"
    >
      <div class="qr-dialog-card">
        <header class="qr-dialog-head">
          <div>
            <span class="mono channel-label">WECHAT QR CODE</span>
            <h3 class="qr-dialog-title">微信扫码联系约面</h3>
          </div>
          <button
            type="button"
            class="btn btn-ghost btn-sm"
            aria-label="关闭微信二维码弹窗"
            @click="closeQrModal"
          >
            <AppIcon name="close" :size="15" />
            <span>关闭</span>
          </button>
        </header>

        <div class="qr-dialog-body">
          <div class="qr-image-frame">
            <img
              v-if="qrOpen"
              :src="RECRUITER_CONFIG.wechatQrPath"
              alt="魏建军微信联系二维码"
              width="240"
              height="240"
              decoding="async"
            />
          </div>
          <p class="qr-dialog-hint">
            微信扫一扫添加好友，欢迎备注「公司 + 岗位」快速沟通。
          </p>
          <div class="qr-dialog-actions">
            <button
              v-if="!IS_WECHAT_ID_PLACEHOLDER"
              type="button"
              class="btn btn-primary btn-sm"
              @click="copyText('wechat', RECRUITER_CONFIG.wechatId, '微信号')"
            >
              <AppIcon :name="copiedKey === 'wechat' ? 'check' : 'copy'" :size="14" />
              <span>{{ copiedKey === 'wechat' ? '已复制微信号' : '复制微信号' }}</span>
            </button>
            <ResumeLink mode="preview" label="在线看简历" variant="ghost" compact />
          </div>
        </div>
      </div>
    </dialog>
  </section>
</template>

<style scoped>
.contact-section {
  padding-bottom: clamp(44px, 5vw, 72px);
}

.contact-panel {
  padding: clamp(22px, 3.2vw, 36px);
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.95fr);
  gap: clamp(20px, 3vw, 36px);
  align-items: center;
  border-color: rgba(56, 232, 255, 0.24);
  background:
    radial-gradient(60% 90% at 100% 0%, rgba(56, 232, 255, 0.1), transparent 65%),
    var(--bg-glass);
}

.contact-copy {
  display: grid;
  gap: 13px;
}

.availability-pill {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  width: fit-content;
  max-width: 100%;
  padding: 6px 13px;
  border-radius: var(--radius-pill);
  border: 1px solid rgba(34, 211, 168, 0.38);
  background: rgba(34, 211, 168, 0.12);
  font-size: 13px;
  font-weight: 600;
  color: #a7f3d0;
}

.status-dot-green {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--emerald);
  box-shadow: 0 0 0 4px rgba(34, 211, 168, 0.22), 0 0 12px var(--emerald);
  flex-shrink: 0;
}

.contact-title {
  margin: 0;
  font-size: clamp(21px, 2.5vw, 29px);
  line-height: 1.24;
  color: var(--ink-primary);
}

.contact-desc {
  margin: 0;
  font-size: 14px;
  color: var(--ink-secondary);
}

.contact-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding-top: 2px;
}

.resume-file-hint {
  margin: 0;
  font-size: 12px;
  color: var(--ink-muted);
}

.contact-cards {
  display: grid;
  gap: 12px;
}

.channel-card {
  display: grid;
  gap: 12px;
  padding: 16px 18px;
  border-radius: var(--radius-md);
  border: 1px solid var(--line-subtle);
  background: rgba(6, 11, 24, 0.78);
}

.channel-card-primary {
  border-color: rgba(56, 232, 255, 0.34);
  background: linear-gradient(145deg, rgba(56, 232, 255, 0.08), rgba(6, 11, 24, 0.88));
}

.channel-info {
  display: grid;
  gap: 3px;
  min-width: 0;
}

.channel-label {
  font-size: 11px;
  color: var(--cyan);
  letter-spacing: 0.08em;
}

.channel-value {
  font-size: 14.5px;
  font-weight: 600;
  color: var(--ink-primary);
  overflow-wrap: anywhere;
}

.channel-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 10px;
}

.channel-copy-btn {
  flex-shrink: 0;
  white-space: nowrap;
}

/* Floating Toast */
.copy-toast {
  position: fixed;
  left: 50%;
  bottom: 24px;
  transform: translateX(-50%);
  z-index: 160;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: var(--radius-pill);
  border: 1px solid rgba(34, 211, 168, 0.48);
  background: rgba(6, 14, 28, 0.96);
  color: #a7f3d0;
  font-size: 13.5px;
  font-weight: 500;
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.72);
  max-width: calc(100vw - 32px);
}

/* QR Code Dialog */
.qr-dialog {
  width: min(400px, calc(100vw - 28px));
  margin: auto;
  padding: 0;
  border: 1px solid rgba(56, 232, 255, 0.36);
  border-radius: var(--radius-lg);
  background: #060b18;
  color: var(--ink-primary);
  box-shadow: 0 36px 90px rgba(0, 0, 0, 0.92);
}

.qr-dialog::backdrop {
  background: rgba(2, 5, 13, 0.84);
  backdrop-filter: blur(10px);
}

.qr-dialog-card {
  display: grid;
}

.qr-dialog-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 18px;
  border-bottom: 1px solid var(--line-subtle);
  background: rgba(11, 19, 38, 0.9);
}

.qr-dialog-title {
  margin: 3px 0 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--ink-primary);
}

.qr-dialog-body {
  padding: 22px 20px;
  display: grid;
  justify-items: center;
  gap: 14px;
  text-align: center;
}

.qr-image-frame {
  padding: 10px;
  border-radius: var(--radius-md);
  background: #ffffff;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
}

.qr-image-frame img {
  width: 220px;
  height: 220px;
  object-fit: contain;
}

.qr-dialog-hint {
  margin: 0;
  font-size: 13px;
  color: var(--ink-secondary);
}

.qr-dialog-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}

@media (max-width: 960px) {
  .contact-panel {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .channel-card {
    padding: 14px;
  }

  .channel-value {
    font-size: 13.5px;
  }
}
</style>
