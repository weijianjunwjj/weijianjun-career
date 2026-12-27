<script setup lang="ts">
import { nextTick, ref } from 'vue'

export type ArchProjectId = 'aichat' | 'novawing' | 'offerflow'

const props = defineProps<{
  projectId: ArchProjectId
  caption: string
}>()

const dialogRef = ref<HTMLDialogElement | null>(null)
const triggerRef = ref<HTMLElement | null>(null)

async function openFullscreen(event: MouseEvent) {
  triggerRef.value = event.currentTarget as HTMLElement | null
  await nextTick()
  if (dialogRef.value && !dialogRef.value.open) {
    dialogRef.value.showModal()
  }
}

function closeFullscreen() {
  if (dialogRef.value?.open) {
    dialogRef.value.close()
  }
  triggerRef.value?.focus()
}

function handleBackdropClick(event: MouseEvent) {
  if (event.target === dialogRef.value) {
    closeFullscreen()
  }
}
</script>

<template>
  <figure class="arch-figure">
    <div class="arch-head">
      <figcaption class="arch-caption">{{ caption }}</figcaption>
      <button type="button" class="wp-btn wp-btn-ghost wp-btn-sm" @click="openFullscreen($event)">
        全屏放大
      </button>
    </div>

    <div
      class="arch-canvas"
      role="button"
      tabindex="0"
      :aria-label="`放大查看 ${caption}`"
      @click="openFullscreen($event)"
      @keydown.enter.prevent="openFullscreen($event as unknown as MouseEvent)"
    >
      <!-- AIChat Real Architecture SVG (4 layers, 10 nodes, strict anti-overlap coordinates) -->
      <svg
        v-if="projectId === 'aichat'"
        class="arch-svg"
        viewBox="0 0 960 450"
        role="img"
        aria-label="AIChat 系统架构与数据流图"
      >
        <defs>
          <marker id="arr-ac" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--wp-accent)" />
          </marker>
        </defs>

        <!-- Layer bands -->
        <rect x="16" y="14" width="928" height="86" rx="10" class="band" />
        <text x="30" y="34" class="band-label">L1 · React 19 工作台（apps/web · localhost:5188）</text>

        <rect x="16" y="122" width="928" height="86" rx="10" class="band" />
        <text x="30" y="142" class="band-label">L2 · NestJS 12 安全网关与流式编排（apps/api · 127.0.0.1:5189）</text>

        <rect x="16" y="230" width="928" height="90" rx="10" class="band" />
        <text x="30" y="250" class="band-label">L3 · 双管线记忆检索与厂商出站门控（memory / gateway）</text>

        <rect x="16" y="342" width="928" height="92" rx="10" class="band" />
        <text x="30" y="362" class="band-label">L4 · 本地持久化、隔离沙箱与评测基线（SQLite WAL / Vault）</text>

        <!-- L1 Nodes -->
        <rect x="30" y="44" width="276" height="46" rx="7" class="node node-accent" />
        <text x="168" y="64" text-anchor="middle" class="node-title">多模型群聊与四档研判</text>
        <text x="168" y="81" text-anchor="middle" class="node-sub">independent → relay → synthesis</text>

        <rect x="342" y="44" width="276" height="46" rx="7" class="node" />
        <text x="480" y="64" text-anchor="middle" class="node-title">M / M0 / P 三态记忆切换</text>
        <text x="480" y="81" text-anchor="middle" class="node-sub">Composer + SourcePanel 溯源</text>

        <rect x="654" y="44" width="276" height="46" rx="7" class="node" />
        <text x="792" y="64" text-anchor="middle" class="node-title">chatSync 增量队列同步</text>
        <text x="792" y="81" text-anchor="middle" class="node-sub">64KB 分片迁移 · /history-memories</text>

        <!-- L2 Nodes -->
        <rect x="30" y="152" width="276" height="46" rx="7" class="node" />
        <text x="168" y="172" text-anchor="middle" class="node-title">HTTP 纵深安全守卫</text>
        <text x="168" y="189" text-anchor="middle" class="node-sub">64位 PageToken · 禁 CORS · 回环</text>

        <rect x="342" y="152" width="276" height="46" rx="7" class="node node-accent" />
        <text x="480" y="172" text-anchor="middle" class="node-title">CLI Bridge / DeepSeek Proxy</text>
        <text x="480" y="189" text-anchor="middle" class="node-sub">90s 空闲 vs 10m 运行超时分层</text>

        <rect x="654" y="152" width="276" height="46" rx="7" class="node" />
        <text x="792" y="172" text-anchor="middle" class="node-title">断连回收与孤立消息清理</text>
        <text x="792" y="189" text-anchor="middle" class="node-sub">killTree + markStaleActiveMessages</text>

        <!-- L3 Nodes -->
        <rect x="30" y="262" width="276" height="48" rx="7" class="node node-emerald" />
        <text x="168" y="282" text-anchor="middle" class="node-title">A / B / AB / C 门控与时间轴对照</text>
        <text x="168" y="299" text-anchor="middle" class="node-sub">temporal-contrast · 35题 92.3%</text>

        <rect x="342" y="262" width="276" height="48" rx="7" class="node node-emerald" />
        <text x="480" y="282" text-anchor="middle" class="node-title">FTS5 trigram + instr() 混合检索</text>
        <text x="480" y="299" text-anchor="middle" class="node-sub">补齐中文2字短词 · [M1] 行号引用</text>

        <rect x="654" y="262" width="276" height="48" rx="7" class="node" />
        <text x="792" y="282" text-anchor="middle" class="node-title">厂商出站授权矩阵</text>
        <text x="792" y="299" text-anchor="middle" class="node-sub">服务端剥离重注 · 联网屏蔽隐私</text>

        <!-- L4 Nodes -->
        <rect x="30" y="374" width="430" height="48" rx="7" class="node" />
        <text x="245" y="394" text-anchor="middle" class="node-title">Obsidian 白名单只读 Vault + 90-Daily 候选写入</text>
        <text x="245" y="411" text-anchor="middle" class="node-sub">Layer0/0.5 常驻画像 · 人工审核晋升 · 禁止直改主档案</text>

        <rect x="498" y="374" width="432" height="48" rx="7" class="node" />
        <text x="714" y="394" text-anchor="middle" class="node-title">SQLite WAL 原生 SQL（aichat.db · 无 ORM）</text>
        <text x="714" y="411" text-anchor="middle" class="node-sub">chat_messages · imported_memories · grants · runs</text>

        <!-- Clean vertical arrows in inter-layer gutters (zero text crossings) -->
        <line x1="168" y1="90" x2="168" y2="120" class="arrow" marker-end="url(#arr-ac)" />
        <line x1="480" y1="90" x2="480" y2="120" class="arrow" marker-end="url(#arr-ac)" />
        <line x1="792" y1="90" x2="792" y2="120" class="arrow" marker-end="url(#arr-ac)" />
        <line x1="168" y1="198" x2="168" y2="228" class="arrow" marker-end="url(#arr-ac)" />
        <line x1="480" y1="198" x2="480" y2="228" class="arrow" marker-end="url(#arr-ac)" />
        <line x1="792" y1="198" x2="792" y2="228" class="arrow" marker-end="url(#arr-ac)" />
        <line x1="245" y1="310" x2="245" y2="340" class="arrow" marker-end="url(#arr-ac)" />
        <line x1="714" y1="310" x2="714" y2="340" class="arrow" marker-end="url(#arr-ac)" />
      </svg>

      <!-- NovaWing Real Architecture SVG (4 layers, 10 nodes) -->
      <svg
        v-else-if="projectId === 'novawing'"
        class="arch-svg"
        viewBox="0 0 960 450"
        role="img"
        aria-label="NovaWing 系统架构与数据流图"
      >
        <defs>
          <marker id="arr-nw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--wp-accent)" />
          </marker>
        </defs>

        <rect x="16" y="14" width="928" height="86" rx="10" class="band" />
        <text x="30" y="34" class="band-label">L1 · Electron 44 零 Preload 沙箱壳层（desktop/main）</text>

        <rect x="16" y="122" width="928" height="86" rx="10" class="band" />
        <text x="30" y="142" class="band-label">L2 · 本地回环控制面（127.0.0.1:0 · 零前端构建链 + SSE）</text>

        <rect x="16" y="230" width="928" height="90" rx="10" class="band" />
        <text x="30" y="250" class="band-label">L3 · V2 策略编排、异构审查与受限 MCP 沙箱（development-guardian）</text>

        <rect x="16" y="342" width="928" height="92" rx="10" class="band" />
        <text x="30" y="362" class="band-label">L4 · 仓库现实核对、Safe Git Checkpoint 与独立复用内核包</text>

        <!-- L1 -->
        <rect x="30" y="44" width="276" height="46" rx="7" class="node node-accent" />
        <text x="168" y="64" text-anchor="middle" class="node-title">零 Preload / 零 IPC 沙箱窗口</text>
        <text x="168" y="81" text-anchor="middle" class="node-sub">contextIsolation · sandbox · 隔离分区</text>

        <rect x="342" y="44" width="276" height="46" rx="7" class="node" />
        <text x="480" y="64" text-anchor="middle" class="node-title">精确同源导航守卫</text>
        <text x="480" y="81" text-anchor="middle" class="node-sub">仅放行 Host 登记端口 · 拦截外网</text>

        <rect x="654" y="44" width="276" height="46" rx="7" class="node" />
        <text x="792" y="64" text-anchor="middle" class="node-title">崩溃自愈与更新安全门</text>
        <text x="792" y="81" text-anchor="middle" class="node-sub">60s 限 3 次重载 · 防白屏帧检测</text>

        <!-- L2 -->
        <rect x="30" y="152" width="430" height="46" rx="7" class="node" />
        <text x="245" y="172" text-anchor="middle" class="node-title">Launchpad 入口（Quick Fill / Preflight / 运行统计）</text>
        <text x="245" y="189" text-anchor="middle" class="node-sub">严格 Host + Origin + 32B 随机令牌校验</text>

        <rect x="498" y="152" width="432" height="46" rx="7" class="node node-accent" />
        <text x="714" y="172" text-anchor="middle" class="node-title">Work Session 控制台（SSE + 多态人工审批卡片）</text>
        <text x="714" y="189" text-anchor="middle" class="node-sub">验证命令授权 · 业务决策 · 可恢复卡片 · Debug 脱敏</text>

        <!-- L3 -->
        <rect x="30" y="262" width="276" height="48" rx="7" class="node node-emerald" />
        <text x="168" y="282" text-anchor="middle" class="node-title">受限 6 工具 MCP Server</text>
        <text x="168" y="299" text-anchor="middle" class="node-sub">read-only Codex + 路径防逃逸白名单</text>

        <rect x="342" y="262" width="276" height="48" rx="7" class="node node-emerald" />
        <text x="480" y="282" text-anchor="middle" class="node-title">异构厂商独立交叉审查</text>
        <text x="480" y="299" text-anchor="middle" class="node-sub">禁止自审 · 强制异构只读 + 写保护</text>

        <rect x="654" y="262" width="276" height="48" rx="7" class="node" />
        <text x="792" y="282" text-anchor="middle" class="node-title">6 维审批失效校验</text>
        <text x="792" y="299" text-anchor="middle" class="node-sub">工作区指纹变动立即失效旧审批</text>

        <!-- L4 -->
        <rect x="30" y="374" width="430" height="48" rx="7" class="node" />
        <text x="245" y="394" text-anchor="middle" class="node-title">四重 Git 现实对账与 Safe Git Checkpoint</text>
        <text x="245" y="411" text-anchor="middle" class="node-sub">核对 Repo / Branch / HEAD / SHA-256 指纹 · 漂移即中止</text>

        <rect x="498" y="374" width="432" height="48" rx="7" class="node node-accent" />
        <text x="714" y="394" text-anchor="middle" class="node-title">独立发布内核包 @weijianjunwjj/nova-wing</text>
        <text x="714" y="411" text-anchor="middle" class="node-sub">core / sqlite (nw_*) / host-snapshot v3 · 复用于 OfferFlow</text>

        <line x1="245" y1="90" x2="245" y2="120" class="arrow" marker-end="url(#arr-nw)" />
        <line x1="714" y1="90" x2="714" y2="120" class="arrow" marker-end="url(#arr-nw)" />
        <line x1="168" y1="198" x2="168" y2="228" class="arrow" marker-end="url(#arr-nw)" />
        <line x1="480" y1="198" x2="480" y2="228" class="arrow" marker-end="url(#arr-nw)" />
        <line x1="792" y1="198" x2="792" y2="228" class="arrow" marker-end="url(#arr-nw)" />
        <line x1="245" y1="310" x2="245" y2="340" class="arrow" marker-end="url(#arr-nw)" />
        <line x1="714" y1="310" x2="714" y2="340" class="arrow" marker-end="url(#arr-nw)" />
      </svg>

      <!-- OfferFlow Real Architecture SVG (4 layers, 10 nodes) -->
      <svg
        v-else
        class="arch-svg"
        viewBox="0 0 960 450"
        role="img"
        aria-label="OfferFlow 系统架构与数据流图"
      >
        <defs>
          <marker id="arr-of" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--wp-accent)" />
          </marker>
        </defs>

        <rect x="16" y="14" width="928" height="86" rx="10" class="band" />
        <text x="30" y="34" class="band-label">L1 · Vue 3 工作台与最小权限 Chrome MV3 扩展（src / browser-extension）</text>

        <rect x="16" y="122" width="928" height="86" rx="10" class="band" />
        <text x="30" y="142" class="band-label">L2 · Fastify 5 API 网关、确定性计算与流式解析（server/routes）</text>

        <rect x="16" y="230" width="928" height="90" rx="10" class="band" />
        <text x="30" y="250" class="band-label">L3 · 结构化校验契约、事务版本锁与受控晋升（radar / job-memory）</text>

        <rect x="16" y="342" width="928" height="92" rx="10" class="band" />
        <text x="30" y="362" class="band-label">L4 · SQLite 持久化演进、23 阶段中断恢复与跨项目内核复用</text>

        <!-- L1 -->
        <rect x="30" y="44" width="276" height="46" rx="7" class="node" />
        <text x="168" y="64" text-anchor="middle" class="node-title">13 路由结构化流程工作台</text>
        <text x="168" y="81" text-anchor="middle" class="node-sub">多维筛选 · 六维雷达 · 漏斗 · 策略</text>

        <rect x="342" y="44" width="276" height="46" rx="7" class="node node-accent" />
        <text x="480" y="64" text-anchor="middle" class="node-title">vue-page-scope / runtime 竞态防线</text>
        <text x="480" y="81" text-anchor="middle" class="node-sub">AbortController + generation 拦截旧响应</text>

        <rect x="654" y="44" width="276" height="46" rx="7" class="node" />
        <text x="792" y="64" text-anchor="middle" class="node-title">MV3 扩展当前页采集与 OCR</text>
        <text x="792" y="81" text-anchor="middle" class="node-sub">人工触发预览 · Tesseract 本地识别</text>

        <!-- L2 -->
        <rect x="30" y="152" width="276" height="46" rx="7" class="node" />
        <text x="168" y="172" text-anchor="middle" class="node-title">SSE 流式解析与原文双存</text>
        <text x="168" y="189" text-anchor="middle" class="node-sub">Markdown 原文 + JSON 解析零丢损</text>

        <rect x="342" y="152" width="276" height="46" rx="7" class="node node-emerald" />
        <text x="480" y="172" text-anchor="middle" class="node-title">确定性规则引擎与决策门禁</text>
        <text x="480" y="189" text-anchor="middle" class="node-sub">代码算硬指标 · AI 仅做受限叙事解释</text>

        <rect x="654" y="152" width="276" height="46" rx="7" class="node" />
        <text x="792" y="172" text-anchor="middle" class="node-title">回环安全网关</text>
        <text x="792" y="189" text-anchor="middle" class="node-sub">校验自定义头与 Origin · 122-bit 会话</text>

        <!-- L3 -->
        <rect x="30" y="262" width="276" height="48" rx="7" class="node node-emerald" />
        <text x="168" y="282" text-anchor="middle" class="node-title">Zod 严格契约 + 证据白名单</text>
        <text x="168" y="299" text-anchor="middle" class="node-sub">evidenceKeys 核对 · 最多 1 次 repair</text>

        <rect x="342" y="262" width="276" height="48" rx="7" class="node node-accent" />
        <text x="480" y="282" text-anchor="middle" class="node-title">SQLite 事务版本锁与 CAS</text>
        <text x="480" y="299" text-anchor="middle" class="node-sub">BEGIN IMMEDIATE · 迟到旧响应零覆写</text>

        <rect x="654" y="262" width="276" height="48" rx="7" class="node" />
        <text x="792" y="282" text-anchor="middle" class="node-title">预览与晋升共用确定性计划</text>
        <text x="792" y="299" text-anchor="middle" class="node-sub">单事务落库 · 双向溯源 · 幂等键防重</text>

        <!-- L4 -->
        <rect x="30" y="374" width="430" height="48" rx="7" class="node" />
        <text x="245" y="394" text-anchor="middle" class="node-title">16 版前向 SQLite 迁移链 + 23 阶段中断恢复</text>
        <text x="245" y="411" text-anchor="middle" class="node-sub">启动版本强门禁 · 候选库隔离恢复 · 源库零原地改写</text>

        <rect x="498" y="374" width="432" height="48" rx="7" class="node node-accent" />
        <text x="714" y="394" text-anchor="middle" class="node-title">跨项目复用 @weijianjunwjj/nova-wing 核心包</text>
        <text x="714" y="411" text-anchor="middle" class="node-sub">只读主线上下文投影 + 双组件 Host Snapshot V3 一致校验</text>

        <line x1="168" y1="90" x2="168" y2="120" class="arrow" marker-end="url(#arr-of)" />
        <line x1="480" y1="90" x2="480" y2="120" class="arrow" marker-end="url(#arr-of)" />
        <line x1="792" y1="90" x2="792" y2="120" class="arrow" marker-end="url(#arr-of)" />
        <line x1="168" y1="198" x2="168" y2="228" class="arrow" marker-end="url(#arr-of)" />
        <line x1="480" y1="198" x2="480" y2="228" class="arrow" marker-end="url(#arr-of)" />
        <line x1="792" y1="198" x2="792" y2="228" class="arrow" marker-end="url(#arr-of)" />
        <line x1="245" y1="310" x2="245" y2="340" class="arrow" marker-end="url(#arr-of)" />
        <line x1="714" y1="310" x2="714" y2="340" class="arrow" marker-end="url(#arr-of)" />
      </svg>
    </div>

    <dialog
      ref="dialogRef"
      class="arch-dialog"
      aria-modal="true"
      :aria-label="caption"
      @cancel.prevent="closeFullscreen"
      @click="handleBackdropClick"
    >
      <div class="arch-dialog-head">
        <span class="arch-caption">{{ caption }}</span>
        <button type="button" class="wp-btn wp-btn-sm" @click="closeFullscreen">关闭 (Esc)</button>
      </div>
      <div class="arch-dialog-body">
        <svg
          v-if="projectId === 'aichat'"
          class="arch-svg"
          viewBox="0 0 960 450"
          role="img"
          aria-label="AIChat 系统架构与数据流全屏图"
        >
          <defs>
            <marker id="arr-ac-fs" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--wp-accent)" />
            </marker>
          </defs>
          <rect x="16" y="14" width="928" height="86" rx="10" class="band" />
          <text x="30" y="34" class="band-label">L1 · React 19 工作台（apps/web · localhost:5188）</text>
          <rect x="16" y="122" width="928" height="86" rx="10" class="band" />
          <text x="30" y="142" class="band-label">L2 · NestJS 12 安全网关与流式编排（apps/api · 127.0.0.1:5189）</text>
          <rect x="16" y="230" width="928" height="90" rx="10" class="band" />
          <text x="30" y="250" class="band-label">L3 · 双管线记忆检索与厂商出站门控（memory / gateway）</text>
          <rect x="16" y="342" width="928" height="92" rx="10" class="band" />
          <text x="30" y="362" class="band-label">L4 · 本地持久化、隔离沙箱与评测基线（SQLite WAL / Vault）</text>
          <rect x="30" y="44" width="276" height="46" rx="7" class="node node-accent" />
          <text x="168" y="64" text-anchor="middle" class="node-title">多模型群聊与四档研判</text>
          <text x="168" y="81" text-anchor="middle" class="node-sub">independent → relay → synthesis</text>
          <rect x="342" y="44" width="276" height="46" rx="7" class="node" />
          <text x="480" y="64" text-anchor="middle" class="node-title">M / M0 / P 三态记忆切换</text>
          <text x="480" y="81" text-anchor="middle" class="node-sub">Composer + SourcePanel 溯源</text>
          <rect x="654" y="44" width="276" height="46" rx="7" class="node" />
          <text x="792" y="64" text-anchor="middle" class="node-title">chatSync 增量队列同步</text>
          <text x="792" y="81" text-anchor="middle" class="node-sub">64KB 分片迁移 · /history-memories</text>
          <rect x="30" y="152" width="276" height="46" rx="7" class="node" />
          <text x="168" y="172" text-anchor="middle" class="node-title">HTTP 纵深安全守卫</text>
          <text x="168" y="189" text-anchor="middle" class="node-sub">64位 PageToken · 禁 CORS · 回环</text>
          <rect x="342" y="152" width="276" height="46" rx="7" class="node node-accent" />
          <text x="480" y="172" text-anchor="middle" class="node-title">CLI Bridge / DeepSeek Proxy</text>
          <text x="480" y="189" text-anchor="middle" class="node-sub">90s 空闲 vs 10m 运行超时分层</text>
          <rect x="654" y="152" width="276" height="46" rx="7" class="node" />
          <text x="792" y="172" text-anchor="middle" class="node-title">断连回收与孤立消息清理</text>
          <text x="792" y="189" text-anchor="middle" class="node-sub">killTree + markStaleActiveMessages</text>
          <rect x="30" y="262" width="276" height="48" rx="7" class="node node-emerald" />
          <text x="168" y="282" text-anchor="middle" class="node-title">A / B / AB / C 门控与时间轴对照</text>
          <text x="168" y="299" text-anchor="middle" class="node-sub">temporal-contrast · 35题 92.3%</text>
          <rect x="342" y="262" width="276" height="48" rx="7" class="node node-emerald" />
          <text x="480" y="282" text-anchor="middle" class="node-title">FTS5 trigram + instr() 混合检索</text>
          <text x="480" y="299" text-anchor="middle" class="node-sub">补齐中文2字短词 · [M1] 行号引用</text>
          <rect x="654" y="262" width="276" height="48" rx="7" class="node" />
          <text x="792" y="282" text-anchor="middle" class="node-title">厂商出站授权矩阵</text>
          <text x="792" y="299" text-anchor="middle" class="node-sub">服务端剥离重注 · 联网屏蔽隐私</text>
          <rect x="30" y="374" width="430" height="48" rx="7" class="node" />
          <text x="245" y="394" text-anchor="middle" class="node-title">Obsidian 白名单只读 Vault + 90-Daily 候选写入</text>
          <text x="245" y="411" text-anchor="middle" class="node-sub">Layer0/0.5 常驻画像 · 人工审核晋升 · 禁止直改主档案</text>
          <rect x="498" y="374" width="432" height="48" rx="7" class="node" />
          <text x="714" y="394" text-anchor="middle" class="node-title">SQLite WAL 原生 SQL（aichat.db · 无 ORM）</text>
          <text x="714" y="411" text-anchor="middle" class="node-sub">chat_messages · imported_memories · grants · runs</text>
          <line x1="168" y1="90" x2="168" y2="120" class="arrow" marker-end="url(#arr-ac-fs)" />
          <line x1="480" y1="90" x2="480" y2="120" class="arrow" marker-end="url(#arr-ac-fs)" />
          <line x1="792" y1="90" x2="792" y2="120" class="arrow" marker-end="url(#arr-ac-fs)" />
          <line x1="168" y1="198" x2="168" y2="228" class="arrow" marker-end="url(#arr-ac-fs)" />
          <line x1="480" y1="198" x2="480" y2="228" class="arrow" marker-end="url(#arr-ac-fs)" />
          <line x1="792" y1="198" x2="792" y2="228" class="arrow" marker-end="url(#arr-ac-fs)" />
          <line x1="245" y1="310" x2="245" y2="340" class="arrow" marker-end="url(#arr-ac-fs)" />
          <line x1="714" y1="310" x2="714" y2="340" class="arrow" marker-end="url(#arr-ac-fs)" />
        </svg>

        <svg
          v-else-if="projectId === 'novawing'"
          class="arch-svg"
          viewBox="0 0 960 450"
          role="img"
          aria-label="NovaWing 系统架构与数据流全屏图"
        >
          <defs>
            <marker id="arr-nw-fs" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--wp-accent)" />
            </marker>
          </defs>
          <rect x="16" y="14" width="928" height="86" rx="10" class="band" />
          <text x="30" y="34" class="band-label">L1 · Electron 44 零 Preload 沙箱壳层（desktop/main）</text>
          <rect x="16" y="122" width="928" height="86" rx="10" class="band" />
          <text x="30" y="142" class="band-label">L2 · 本地回环控制面（127.0.0.1:0 · 零前端构建链 + SSE）</text>
          <rect x="16" y="230" width="928" height="90" rx="10" class="band" />
          <text x="30" y="250" class="band-label">L3 · V2 策略编排、异构审查与受限 MCP 沙箱（development-guardian）</text>
          <rect x="16" y="342" width="928" height="92" rx="10" class="band" />
          <text x="30" y="362" class="band-label">L4 · 仓库现实核对、Safe Git Checkpoint 与独立复用内核包</text>
          <rect x="30" y="44" width="276" height="46" rx="7" class="node node-accent" />
          <text x="168" y="64" text-anchor="middle" class="node-title">零 Preload / 零 IPC 沙箱窗口</text>
          <text x="168" y="81" text-anchor="middle" class="node-sub">contextIsolation · sandbox · 隔离分区</text>
          <rect x="342" y="44" width="276" height="46" rx="7" class="node" />
          <text x="480" y="64" text-anchor="middle" class="node-title">精确同源导航守卫</text>
          <text x="480" y="81" text-anchor="middle" class="node-sub">仅放行 Host 登记端口 · 拦截外网</text>
          <rect x="654" y="44" width="276" height="46" rx="7" class="node" />
          <text x="792" y="64" text-anchor="middle" class="node-title">崩溃自愈与更新安全门</text>
          <text x="792" y="81" text-anchor="middle" class="node-sub">60s 限 3 次重载 · 防白屏帧检测</text>
          <rect x="30" y="152" width="430" height="46" rx="7" class="node" />
          <text x="245" y="172" text-anchor="middle" class="node-title">Launchpad 入口（Quick Fill / Preflight / 运行统计）</text>
          <text x="245" y="189" text-anchor="middle" class="node-sub">严格 Host + Origin + 32B 随机令牌校验</text>
          <rect x="498" y="152" width="432" height="46" rx="7" class="node node-accent" />
          <text x="714" y="172" text-anchor="middle" class="node-title">Work Session 控制台（SSE + 多态人工审批卡片）</text>
          <text x="714" y="189" text-anchor="middle" class="node-sub">验证命令授权 · 业务决策 · 可恢复卡片 · Debug 脱敏</text>
          <rect x="30" y="262" width="276" height="48" rx="7" class="node node-emerald" />
          <text x="168" y="282" text-anchor="middle" class="node-title">受限 6 工具 MCP Server</text>
          <text x="168" y="299" text-anchor="middle" class="node-sub">read-only Codex + 路径防逃逸白名单</text>
          <rect x="342" y="262" width="276" height="48" rx="7" class="node node-emerald" />
          <text x="480" y="282" text-anchor="middle" class="node-title">异构厂商独立交叉审查</text>
          <text x="480" y="299" text-anchor="middle" class="node-sub">禁止自审 · 强制异构只读 + 写保护</text>
          <rect x="654" y="262" width="276" height="48" rx="7" class="node" />
          <text x="792" y="282" text-anchor="middle" class="node-title">6 维审批失效校验</text>
          <text x="792" y="299" text-anchor="middle" class="node-sub">工作区指纹变动立即失效旧审批</text>
          <rect x="30" y="374" width="430" height="48" rx="7" class="node" />
          <text x="245" y="394" text-anchor="middle" class="node-title">四重 Git 现实对账与 Safe Git Checkpoint</text>
          <text x="245" y="411" text-anchor="middle" class="node-sub">核对 Repo / Branch / HEAD / SHA-256 指纹 · 漂移即中止</text>
          <rect x="498" y="374" width="432" height="48" rx="7" class="node node-accent" />
          <text x="714" y="394" text-anchor="middle" class="node-title">独立发布内核包 @weijianjunwjj/nova-wing</text>
          <text x="714" y="411" text-anchor="middle" class="node-sub">core / sqlite (nw_*) / host-snapshot v3 · 复用于 OfferFlow</text>
          <line x1="245" y1="90" x2="245" y2="120" class="arrow" marker-end="url(#arr-nw-fs)" />
          <line x1="714" y1="90" x2="714" y2="120" class="arrow" marker-end="url(#arr-nw-fs)" />
          <line x1="168" y1="198" x2="168" y2="228" class="arrow" marker-end="url(#arr-nw-fs)" />
          <line x1="480" y1="198" x2="480" y2="228" class="arrow" marker-end="url(#arr-nw-fs)" />
          <line x1="792" y1="198" x2="792" y2="228" class="arrow" marker-end="url(#arr-nw-fs)" />
          <line x1="245" y1="310" x2="245" y2="340" class="arrow" marker-end="url(#arr-nw-fs)" />
          <line x1="714" y1="310" x2="714" y2="340" class="arrow" marker-end="url(#arr-nw-fs)" />
        </svg>

        <svg
          v-else
          class="arch-svg"
          viewBox="0 0 960 450"
          role="img"
          aria-label="OfferFlow 系统架构与数据流全屏图"
        >
          <defs>
            <marker id="arr-of-fs" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--wp-accent)" />
            </marker>
          </defs>
          <rect x="16" y="14" width="928" height="86" rx="10" class="band" />
          <text x="30" y="34" class="band-label">L1 · Vue 3 工作台与最小权限 Chrome MV3 扩展（src / browser-extension）</text>
          <rect x="16" y="122" width="928" height="86" rx="10" class="band" />
          <text x="30" y="142" class="band-label">L2 · Fastify 5 API 网关、确定性计算与流式解析（server/routes）</text>
          <rect x="16" y="230" width="928" height="90" rx="10" class="band" />
          <text x="30" y="250" class="band-label">L3 · 结构化校验契约、事务版本锁与受控晋升（radar / job-memory）</text>
          <rect x="16" y="342" width="928" height="92" rx="10" class="band" />
          <text x="30" y="362" class="band-label">L4 · SQLite 持久化演进、23 阶段中断恢复与跨项目内核复用</text>
          <rect x="30" y="44" width="276" height="46" rx="7" class="node" />
          <text x="168" y="64" text-anchor="middle" class="node-title">13 路由结构化流程工作台</text>
          <text x="168" y="81" text-anchor="middle" class="node-sub">多维筛选 · 六维雷达 · 漏斗 · 策略</text>
          <rect x="342" y="44" width="276" height="46" rx="7" class="node node-accent" />
          <text x="480" y="64" text-anchor="middle" class="node-title">vue-page-scope / runtime 竞态防线</text>
          <text x="480" y="81" text-anchor="middle" class="node-sub">AbortController + generation 拦截旧响应</text>
          <rect x="654" y="44" width="276" height="46" rx="7" class="node" />
          <text x="792" y="64" text-anchor="middle" class="node-title">MV3 扩展当前页采集与 OCR</text>
          <text x="792" y="81" text-anchor="middle" class="node-sub">人工触发预览 · Tesseract 本地识别</text>
          <rect x="30" y="152" width="276" height="46" rx="7" class="node" />
          <text x="168" y="172" text-anchor="middle" class="node-title">SSE 流式解析与原文双存</text>
          <text x="168" y="189" text-anchor="middle" class="node-sub">Markdown 原文 + JSON 解析零丢损</text>
          <rect x="342" y="152" width="276" height="46" rx="7" class="node node-emerald" />
          <text x="480" y="172" text-anchor="middle" class="node-title">确定性规则引擎与决策门禁</text>
          <text x="480" y="189" text-anchor="middle" class="node-sub">代码算硬指标 · AI 仅做受限叙事解释</text>
          <rect x="654" y="152" width="276" height="46" rx="7" class="node" />
          <text x="792" y="172" text-anchor="middle" class="node-title">回环安全网关</text>
          <text x="792" y="189" text-anchor="middle" class="node-sub">校验自定义头与 Origin · 122-bit 会话</text>
          <rect x="30" y="262" width="276" height="48" rx="7" class="node node-emerald" />
          <text x="168" y="282" text-anchor="middle" class="node-title">Zod 严格契约 + 证据白名单</text>
          <text x="168" y="299" text-anchor="middle" class="node-sub">evidenceKeys 核对 · 最多 1 次 repair</text>
          <rect x="342" y="262" width="276" height="48" rx="7" class="node node-accent" />
          <text x="480" y="282" text-anchor="middle" class="node-title">SQLite 事务版本锁与 CAS</text>
          <text x="480" y="299" text-anchor="middle" class="node-sub">BEGIN IMMEDIATE · 迟到旧响应零覆写</text>
          <rect x="654" y="262" width="276" height="48" rx="7" class="node" />
          <text x="792" y="282" text-anchor="middle" class="node-title">预览与晋升共用确定性计划</text>
          <text x="792" y="299" text-anchor="middle" class="node-sub">单事务落库 · 双向溯源 · 幂等键防重</text>
          <rect x="30" y="374" width="430" height="48" rx="7" class="node" />
          <text x="245" y="394" text-anchor="middle" class="node-title">16 版前向 SQLite 迁移链 + 23 阶段中断恢复</text>
          <text x="245" y="411" text-anchor="middle" class="node-sub">启动版本强门禁 · 候选库隔离恢复 · 源库零原地改写</text>
          <rect x="498" y="374" width="432" height="48" rx="7" class="node node-accent" />
          <text x="714" y="394" text-anchor="middle" class="node-title">跨项目复用 @weijianjunwjj/nova-wing 核心包</text>
          <text x="714" y="411" text-anchor="middle" class="node-sub">只读主线上下文投影 + 双组件 Host Snapshot V3 一致校验</text>
          <line x1="168" y1="90" x2="168" y2="120" class="arrow" marker-end="url(#arr-of-fs)" />
          <line x1="480" y1="90" x2="480" y2="120" class="arrow" marker-end="url(#arr-of-fs)" />
          <line x1="792" y1="90" x2="792" y2="120" class="arrow" marker-end="url(#arr-of-fs)" />
          <line x1="168" y1="198" x2="168" y2="228" class="arrow" marker-end="url(#arr-of-fs)" />
          <line x1="480" y1="198" x2="480" y2="228" class="arrow" marker-end="url(#arr-of-fs)" />
          <line x1="792" y1="198" x2="792" y2="228" class="arrow" marker-end="url(#arr-of-fs)" />
          <line x1="245" y1="310" x2="245" y2="340" class="arrow" marker-end="url(#arr-of-fs)" />
          <line x1="714" y1="310" x2="714" y2="340" class="arrow" marker-end="url(#arr-of-fs)" />
        </svg>
      </div>
    </dialog>
  </figure>
</template>

<style scoped>
.arch-figure {
  margin: 0;
  border: 1px solid var(--wp-border);
  border-radius: var(--wp-radius-md);
  background: var(--wp-bg-subtle);
  overflow: hidden;
}

.arch-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 14px;
  border-bottom: 1px solid var(--wp-border);
  background: var(--wp-surface);
}

.arch-caption {
  font-size: 13px;
  font-weight: 600;
  color: var(--wp-ink);
}

.arch-canvas {
  padding: 14px;
  cursor: zoom-in;
  overflow-x: auto;
}

.arch-svg {
  width: 100%;
  height: auto;
  min-width: 640px;
  display: block;
}

.band {
  fill: var(--wp-surface);
  stroke: var(--wp-border);
  stroke-width: 1;
}

.band-label {
  fill: var(--wp-ink-muted);
  font-size: 11.5px;
  font-weight: 600;
  font-family: var(--wp-font-mono);
}

.node {
  fill: var(--wp-bg-subtle);
  stroke: var(--wp-border-strong);
  stroke-width: 1;
}

.node-accent {
  fill: var(--wp-accent-soft);
  stroke: var(--wp-accent-border);
}

.node-emerald {
  fill: var(--wp-emerald-soft);
  stroke: var(--wp-emerald-border);
}

.node-title {
  fill: var(--wp-ink);
  font-size: 13px;
  font-weight: 700;
  font-family: var(--wp-font-sans);
}

.node-sub {
  fill: var(--wp-ink-secondary);
  font-size: 10.8px;
  font-family: var(--wp-font-mono);
}

.arrow {
  stroke: var(--wp-accent);
  stroke-width: 1.4;
}

.arch-dialog {
  width: min(1160px, calc(100vw - 24px));
  max-height: calc(100vh - 24px);
  margin: auto;
  padding: 0;
  border: 1px solid var(--wp-border-strong);
  border-radius: var(--wp-radius-lg);
  background: var(--wp-surface);
  color: var(--wp-ink);
  box-shadow: var(--wp-shadow-md);
}

.arch-dialog::backdrop {
  background: rgba(15, 23, 42, 0.78);
  backdrop-filter: blur(4px);
}

.arch-dialog-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--wp-border);
}

.arch-dialog-body {
  padding: 18px;
  background: var(--wp-bg-subtle);
  overflow: auto;
}
</style>
