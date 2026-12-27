import { publicAsset } from '../utils/publicAsset.ts'
import type { ArchProjectId } from '../components/ProjectArchDiagram.vue'
import type { VideoChapter } from '../components/VideoChapterPlayer.vue'

export interface TocItem {
  id: string
  num: string
  label: string
}

export interface KpiCard {
  value: string
  label: string
  detail: string
}

export interface ComparisonRow {
  anchor: string
  name: string
  period: string
  form: string
  reliabilityFocus: string
  stack: string
  tests: string
}

export interface AdrCard {
  id: string
  title: string
  problem: string
  tradeoff: string
  implementation: string
  verification: string
}

export interface WhitepaperProject {
  id: ArchProjectId
  sectionNum: string
  name: string
  subtitle: string
  period: string
  deliveryBadge: string
  testBadge: string
  positioning: string
  stack: readonly string[]
  repoUrl: string
  extraLink?: { label: string; href: string }
  video: {
    title: string
    src: string
    poster: string
    durationText: string
    sizeText: string
    chapters: readonly VideoChapter[]
  }
  archCaption: string
  adrs: readonly AdrCard[]
  moduleTreeTitle: string
  moduleTree: string
  contractTitle: string
  contractPath: string
  contractCode: string
}

export interface TestPyramidRow {
  project: string
  files: string
  totalTests: string
  unitScope: string
  integrationScope: string
  e2eScope: string
}

export interface EngineeringPractice {
  num: string
  title: string
  summary: string
  evidence: string
}

export interface CommercialTimelineItem {
  period: string
  company: string
  role: string
  scope: string
  bullets: readonly string[]
}

export const tocItems: readonly TocItem[] = [
  { id: 'overview', num: '00', label: '工程总览' },
  { id: 'aichat', num: '01', label: 'AIChat' },
  { id: 'novawing', num: '02', label: 'NovaWing' },
  { id: 'offerflow', num: '03', label: 'OfferFlow' },
  { id: 'foundation', num: '04', label: '横向工程能力基座' },
  { id: 'experience', num: '05', label: '商业履历与实操收口' },
]

export const overviewPositioning =
  'AI 应用全栈工程师（TypeScript / Vue / React / Node.js / Electron）—— 专注大模型不可靠层治理、本地持久化一致性与复杂 B 端端到端工程交付。'

export const overviewKpis: readonly KpiCard[] = [
  {
    value: '7年商业前端',
    label: '复杂 B 端与跨端底盘',
    detail: '微前端构建提效 300s→30s · 开源 npm 状态库',
  },
  {
    value: '3款AI应用稳定版交付',
    label: 'Web / Electron / MV3',
    detail: 'AIChat · NovaWing · OfferFlow 端到端闭环',
  },
  {
    value: '5,249条自动化用例',
    label: '446 个测试文件',
    detail: '覆盖畸形输出、并发覆写、漂移拦截与中断恢复',
  },
  {
    value: '京沪支持视频面本地实操',
    label: '随时开仓共享屏幕',
    detail: '支持 localhost 现场运行与关键源码边界走读',
  },
]

export const comparisonRows: readonly ComparisonRow[] = [
  {
    anchor: '#aichat',
    name: 'AIChat',
    period: '2026.11–2026.12',
    form: '本地多模型协作与记忆检索 Web 工作台',
    reliabilityFocus: '防检索漂移（时间轴多节点）、防单模型迎合、断连子进程回收',
    stack: 'React 19 / NestJS 12 / SQLite WAL+FTS5 / SSE',
    tests: '1,211 用例 / 87 文件',
  },
  {
    anchor: '#novawing',
    name: 'NovaWing',
    period: '2026.07–2026.10',
    form: '编程 Agent 任务审批与安全恢复桌面端',
    reliabilityFocus: '防工具越界（6 工具 MCP）、禁单模型自审、Git 四重指纹防脏恢复',
    stack: 'Electron 44 / Node 24 / MCP SDK / Mastra / SQLite',
    tests: '1,230 用例 / 138 文件',
  },
  {
    anchor: '#offerflow',
    name: 'OfferFlow',
    period: '2026.06–2026.08',
    form: 'AI 驱动的结构化流程管理与数据解析工作台',
    reliabilityFocus: '确定性边界划分、Zod 证据白名单、SQLite 版本锁、23 阶段中断恢复',
    stack: 'Vue 3 / Fastify 5 / Chrome MV3 / SQLite / Zod',
    tests: '2,808 用例 / 221 文件',
  },
]

export const whitepaperProjects: readonly WhitepaperProject[] = [
  {
    id: 'aichat',
    sectionNum: '01',
    name: 'AIChat',
    subtitle: '多模型 AI 群聊协同与可控长期记忆检索工作台',
    period: '2026.11–2026.12',
    deliveryBadge: '稳定版本交付',
    testBadge: '1,211 用例 / 87 文件',
    positioning:
      '聚焦解决朴素 RAG 检索漂移、单模型盲区迎合以及流式断连假死问题。通过独立作答→交叉互检→综合留分歧的多模型编排、M / M0 / P 三态记忆控制、FTS5 + instr() 本地混合检索与子进程树安全回收，构建透明可追溯的本地 AI 工程工作台。',
    stack: [
      'React 19',
      'TypeScript 7',
      'NestJS 12',
      'Express',
      'SQLite WAL / FTS5',
      'Zod',
      'NDJSON / SSE',
      'Vitest',
    ],
    repoUrl: 'https://github.com/weijianjunwjj/ai-chat',
    extraLink: { label: '工程体验子站详情', href: 'https://work.weijianjun.me/projects/aichat/' },
    video: {
      title: 'AIChat 实机全功能演示（合成脱敏档案 · 实时本地 NestJS + SQLite）',
      src: publicAsset('projects/aichat/aichat.mp4'),
      poster: publicAsset('projects/aichat/aichat-poster.webp'),
      durationText: '01:20',
      sizeText: '3.98 MB',
      chapters: [
        { seconds: 0, timeText: '00:00', label: '多模型 AI 群聊协同' },
        { seconds: 17, timeText: '00:17', label: 'M / M0 / P 三态记忆切换' },
        { seconds: 36, timeText: '00:36', label: 'FTS5 + instr() 混合检索' },
        { seconds: 54, timeText: '00:54', label: '异常中断与子进程回收' },
        { seconds: 63, timeText: '01:03', label: '35 题离线评测 92.3%' },
        { seconds: 71, timeText: '01:11', label: '1,211 条测试全绿' },
      ],
    },
    archCaption: '图 1 · AIChat 四层架构与双管线记忆检索数据流（apps/web → apps/api → SQLite WAL / Vault）',
    adrs: [
      {
        id: 'ADR-AC-01',
        title: '时间轴多节点对照检索 vs 朴素 Top-K 覆盖',
        problem: '查询同一项目或决策的长期演变时，普通 Top-K 往往只命中最新 1–2 条切片，丢弃早期瓶颈与约束导致答偏。',
        tradeoff: '放弃引入重型向量库与额外 Embedding 服务，保持单机零外部依赖，在 SQLite 检索精排层增加时间维度保底配对。',
        implementation: '在 temporal-contrast.ts 中按 observed_at 强制保住最早与最近观察节点，叠加同质词团首轮限槽与 Dice 2-gram(0.72) 去重。',
        verification: '使用同模型固定种子（gemma-4-26b-a4b, temp=0）对 35 道合成题离线三臂对照：事实准确率由普通 RAG 的 84.6% 提升至 92.3%（+7.7pp，M 胜 5 / 平 30 / 负 0，两组建议质量 85.7% 持平）。',
      },
      {
        id: 'ADR-AC-02',
        title: 'M / M0 / P 三态记忆与 FTS5 + instr() 本地混合检索',
        problem: '一方面 SQLite FTS5 trigram 分词对 2 字中文短词（如“熔断”“缓存”）直接漏检；另一方面长期记忆一刀切开关难以区分画像与动态事实。',
        tradeoff: '不引入外部中文分词插件，采用内存 FTS5 trigram + instr() 短词补检双路合并；前端提供 M（完整）/ M0（仅常驻画像）/ P（关闭）三态切换，服务端剥离客户端正文后按 DB 权威授权重注。',
        implementation: 'memory-gateway.service.ts 合并 FTS5 MATCH 与 instr() 候选 rowid 并按锚点/短语/短词精排；obsidian-memory.service.ts 实施 A/B/AB/C 门控与厂商×隐私域出站授权矩阵。',
        verification: '2 字中文词召回回归测试与出站越权拦截测试全绿，联网查证时强制屏蔽 private_personal 隐私记忆。',
      },
      {
        id: 'ADR-AC-03',
        title: '流式断连子进程树回收与孤立等待消息终态修复',
        problem: '浏览器断连或服务异常重启后，本机 CLI 子进程易成僵尸进程继续消耗额度，聊天记录永久卡在 streaming/pending 态。',
        tradeoff: '在单一请求超时之外显式分层（90s 正文流停顿 vs 10min 单次运行 vs 20min 服务端总上限），并由启动器登记 PID 创建时间窗口避免 Windows PID 复用误杀。',
        implementation: 'bridge.ts 监听 res.on("close") 触发 killTree；dev.mjs 结合 stop-windows-descendants.ps1 精准回收孤儿树；ChatHistoryService.markStaleActiveMessages 结合 Runtime 终态自动将不可达消息转 error。',
        verification: 'bridge.test.ts、windows-process.test.ts、dev-crash.test.ts 与 chat-history.test.ts 全量通过。',
      },
    ],
    moduleTreeTitle: '核心模块分层目录（npm workspaces）',
    moduleTree: `ai-chat/
├── apps/web/src/
│   ├── components/       # Threshold / Composer(M·M0·P) / InquiryTurn / SourcePanel / MemorySheet
│   ├── responders/       # cli.ts (NDJSON) / deepseek.ts (SSE) 流式协议适配
│   ├── council.ts        # 四档认知研判与渐进式复用升级
│   ├── relay.ts          # 独立作答 → 多轮互检 → 综合留分歧编排
│   └── chatSync.ts       # 64KB 分片无损迁移与增量队列同步
├── apps/api/src/
│   ├── security/         # 64位 PageToken · 回环校验 · 禁 CORS
│   ├── agent-bridge/     # CLI 临时空目录沙箱 · killTree · 分层超时
│   ├── memory/           # obsidian-memory / temporal-contrast / memory-gateway(FTS5+instr)
│   └── chat-history/     # SQLite WAL 原生 SQL · markStaleActiveMessages
└── packages/contracts/   # 共享 Zod/TS 契约、SSE 解析器与出站授权策略`,
    contractTitle: '三态记忆与厂商出站策略契约（脱敏源码节选）',
    contractPath: 'packages/contracts/src/memory-policy.ts',
    contractCode: `export type MemoryMode = 'full' | 'persona_only' | 'off';
export type MemoryVendor = 'openai' | 'xai' | 'moonshot' | 'deepseek' | 'mock';
export type MemoryQueryGate = 'A' | 'B' | 'AB' | 'C';

export interface MemoryPolicyFlags {
  useMemory: boolean;
  webSearch: boolean;
  evidenceBatch: boolean;
  turnPrivateVendors: readonly MemoryVendor[];
  policyVersion: 'memory-policy-v1';
  memoryMode?: MemoryMode;
  standingPersona?: { layer0?: string | null; layer05?: string | null } | null;
}

export interface MemoryOutboundDecision {
  allowedItems: MemoryReferenceItem[];
  promptBlock: string | null;
  layeredPromptBlock?: string | null; // <standing_persona> + <current_stage_constraints> + <retrieved_memory_evidence>
  denials: MemoryDenial[];
  audit: MemoryAuditRecord;
}`,
  },
  {
    id: 'novawing',
    sectionNum: '02',
    name: 'NovaWing',
    subtitle: '编程 Agent 任务审批、异构审查与异常中断安全恢复桌面端',
    period: '2026.07–2026.10',
    deliveryBadge: '端到端架构与稳定版交付',
    testBadge: '1,230 用例 / 138 文件',
    positioning:
      '面向本地代码编辑与仓库操作的编程 Agent 安全治理桌面端。核心原则是执行权、验证权与审批权彻底分离：通过受限 6 工具 MCP 沙箱收口写入范围、强制异构厂商只读交叉审查、6 维工作区指纹自动失效过时审批，以及恢复前四重 Git 现实核对防脏恢复。',
    stack: [
      'Electron 44',
      'Node.js 24 (node:sqlite)',
      'TypeScript 5.9',
      'MCP SDK',
      'Mastra Core',
      'Codex SDK',
      'Zod 4',
      'node:test',
    ],
    repoUrl: 'https://github.com/weijianjunwjj/nova-wing',
    extraLink: { label: 'Showcase 架构概览', href: 'https://weijianjunwjj.github.io/nova-wing-showcase/' },
    video: {
      title: 'NovaWing Electron 44 实机全功能演示（真实桌面隔离沙箱 + 实时 SSE 控制面）',
      src: publicAsset('projects/nova-wing/novawing.mp4'),
      poster: publicAsset('projects/nova-wing/novawing-poster.webp'),
      durationText: '01:23',
      sizeText: '2.54 MB',
      chapters: [
        { seconds: 0, timeText: '00:00', label: 'Launchpad 统计与 Quick Fill' },
        { seconds: 17, timeText: '00:17', label: '受限 MCP 与异构交叉审查' },
        { seconds: 34, timeText: '00:34', label: '人工审批门控与防过时审批' },
        { seconds: 58, timeText: '00:58', label: '异常中断安全恢复与 Checkpoint' },
        { seconds: 73, timeText: '01:13', label: '1,230 条测试全绿' },
      ],
    },
    archCaption: '图 2 · NovaWing 零 Preload 桌面隔离、受限 MCP 与可复用内核包架构',
    adrs: [
      {
        id: 'ADR-NW-01',
        title: '受限 6 工具 MCP Server + 异构厂商独立交叉审查',
        problem: '直接开放 Shell 的编码 Agent 存在越权修改与删除风险，且同一执行模型自查代码容易盲区放行。',
        tradeoff: '放弃便利的全权限 Shell，将 Codex 锁死在 read-only 沙箱并仅经临时随机路径 MCP Server 暴露 6 个受限工具；高风险任务必须交由异构 Provider（非实现厂商）只读审查。',
        implementation: 'codex-workspace-tools.ts 逐级 lstat/realpath 阻断符号链接逃逸与受保护目录，且拒绝对任何带 Origin 请求放行；reviewer-runtime.ts 强校验 runtimeIdentity 与 implementerProviders 双重独立，审查前后核对工作区指纹防越权写入。',
        verification: 'codex-executor.test.ts、reviewer-runtime.test.ts 与 v0.2 全场景认证套件锁定越权与自审回归。',
      },
      {
        id: 'ADR-NW-02',
        title: '6 维工作区指纹防过时审批与四重 Git 现实恢复对账',
        problem: '人工批准变更后若工作区发生二次编辑，旧审批不再对应真实代码；进程崩溃重启若盲目续跑，会在漂移分支上造成脏提交。',
        tradeoff: '持久化状态与进程存活态严格分离，重启后绝不自动静默续跑；所有恢复、审批与验证证据均强绑定仓库现实指纹。',
        implementation: 'risk-evidence.ts#approvalSatisfied 绑定 repo/branch/HEAD/worktreeFingerprint/risk/riskContext，任一变动自动失效；reconciliation.ts 在恢复前四重核对 Git 现实，发现漂移即转 SUSPENDED + REPO_DRIFT 且零破坏性 Git 操作。',
        verification: 'risk-evidence.test.ts、work-session-w003-recovery.test.js 与 Safe Git Checkpoint 套件全绿验证。',
      },
      {
        id: 'ADR-NW-03',
        title: 'Electron 零 Preload / 零 IPC 安全壳与独立可复用内核包',
        problem: '常规 Electron 暴露 IPC 与宽泛导航易受 XSS/跨站本机调用放大；同时主线审批与快照协议需要跨项目复用。',
        tradeoff: '前端控制面刻意零构建链（原生 HTML/CSS/Vanilla JS + SSE），Electron 窗口不挂任何 preload，全部通信走 127.0.0.1 精确 Host + 32 字节随机令牌；核心审批与快照契约抽离为独立私有包。',
        implementation: 'window-lifecycle.mjs 锁定 sandbox/contextIsolation、60s 限 3 次崩溃重载与 2s 真实渲染帧防白屏检测；packages/{core,sqlite,host-snapshot} 发布为 @weijianjunwjj/nova-wing 并在 OfferFlow 实战复用。',
        verification: '14 个桌面单元测试 + 真实 Electron 44 冒烟套件 + check:boundaries 静态边界守卫全部通过。',
      },
    ],
    moduleTreeTitle: '核心模块分层目录（含跨项目复用内核包）',
    moduleTree: `nova-wing/
├── desktop/main/                   # [L5] Electron 44 零 Preload 壳层、精确导航守卫、崩溃自愈、更新安全门
├── packages/development-guardian/
│   ├── codex-workspace-tools.ts    # [L2] 6 工具受限 MCP Server + 路径/符号链接防逃逸
│   ├── executor-router.ts          # [L2] SQLite 工作区互斥锁 + Codex→DeepSeek 配额接力
│   └── work-session/
│       ├── launchpad/              # [L4] Launchpad HTTP + Quick Fill + Preflight + Analytics
│       ├── control-ui/             # [L4] Control HTTP+SSE + 多态审批/恢复卡片 + Debug 脱敏
│       ├── reviewer-runtime.ts     # [L3] 禁止自审与异构厂商只读交叉审查调度
│       ├── risk-evidence.ts        # [L3] 6 维审批/审查/验证证据失效校验
│       ├── reconciliation.ts       # [L3] 恢复前 Git 四重现实对账
│       └── git-checkpoint.ts       # [L3] Safe Git Checkpoint 校验与不可变 SHA 推送
└── packages/{core,sqlite,host-snapshot,testing}/  # [L0] 独立发布内核包 @weijianjunwjj/nova-wing`,
    contractTitle: '审批自动失效与四重 Git 恢复对账契约（脱敏源码节选）',
    contractPath: 'packages/development-guardian/work-session/risk-evidence.ts & reconciliation.ts',
    contractCode: `export function approvalSatisfied(task: TaskStateV2): boolean {
  const a = task.completion.approval
  return a?.approved === true
    && a.repositoryIdentity === task.gitState.repositoryIdentity
    && a.branch === task.gitState.branch
    && a.reviewedCommit === task.gitState.headSha
    && a.workspaceIdentity === task.gitState.worktreeFingerprint
    && a.risk === assessRisk(task).level
    && a.riskContext === approvalContext(task)
}

export function reconcileTaskState(task: TaskStateV2, reality: RepositoryReality): ReconciliationResult {
  const reasons: string[] = []
  if (task.gitState.branch && task.gitState.branch !== reality.branch) reasons.push('branch mismatch')
  if (task.gitState.headSha && task.gitState.headSha !== reality.headSha) reasons.push('HEAD mismatch')
  if (task.gitState.worktreeFingerprint && task.gitState.worktreeFingerprint !== reality.worktreeFingerprint) {
    reasons.push('workspace changed since checkpoint')
  }
  return { reconciled: reasons.length === 0, reasons, state: { ...task, gitState: { ...reality } } }
}`,
  },
  {
    id: 'offerflow',
    sectionNum: '03',
    name: 'OfferFlow',
    subtitle: 'AI 驱动的结构化流程管理与数据解析工作台',
    period: '2026.06–2026.08',
    deliveryBadge: '稳定版本交付',
    testBadge: '2,808 用例 / 221 文件',
    positioning:
      '全栈 TypeScript 结构化流程与数据解析工作台。遵循“代码做确定性计算、模型只解释证据、人工确认后落库”原则，系统治理 AI 畸形输出、高频切换并发覆写、本地 SQLite 长期演进迁移与磁盘级崩溃恢复，并实战复用自研 vue-page-scope 体系与 NovaWing 审批内核包。',
    stack: [
      'Vue 3.5',
      'TypeScript',
      'Fastify 5',
      'SQLite (better-sqlite3)',
      'Chrome MV3',
      'Zod 4',
      'vue-page-scope / runtime',
      '@weijianjunwjj/nova-wing',
      'Playwright',
    ],
    repoUrl: 'https://github.com/weijianjunwjj/offer-flow',
    video: {
      title: 'OfferFlow 实机全功能演示（合成脱敏样本 · 隔离 SQLite v16 + SSE 流式解析）',
      src: publicAsset('projects/offerflow/offerflow.mp4'),
      poster: publicAsset('projects/offerflow/offerflow-poster.webp'),
      durationText: '01:16',
      sizeText: '3.01 MB',
      chapters: [
        { seconds: 0, timeText: '00:00', label: '机会台账与多维筛选' },
        { seconds: 14, timeText: '00:14', label: 'AI 流式解析与防并发覆写' },
        { seconds: 29, timeText: '00:29', label: '事件链、转化漏斗与策略窗口' },
        { seconds: 44, timeText: '00:44', label: '雷达评审与证据白名单' },
        { seconds: 59, timeText: '00:59', label: '16 版迁移与 23 阶段恢复' },
        { seconds: 67, timeText: '01:07', label: '2,808 条测试全绿' },
      ],
    },
    archCaption: '图 3 · OfferFlow 确定性边界、Zod 证据校验、CAS 事务锁与 23 阶段恢复架构',
    adrs: [
      {
        id: 'ADR-OF-01',
        title: '确定性规则边界、Zod 证据白名单与原文/结构化双存',
        problem: '直接让大模型输出打分与决策容易出现幻觉引用、格式畸形或丢失细节，导致展示与落库口径不一致。',
        tradeoff: '将硬筛选、证据充分度与门禁计算全部留在纯函数代码中，大模型只产出受 Zod strictObject 约束的解释叙事；同时保留 Markdown 原文，解析失败不丢损也不覆盖既有结构化数据。',
        implementation: 'analysisPayload.ts 强制非 unknown 结论必须引用白名单 evidenceKeys 且严禁 missing=negative；repair.ts 仅对 5 类结构错误做最多 1 次修复；preview 与 promote 共用 buildPromotionPlan。',
        verification: 'analysisPayload.spec.ts、repair.spec.ts 与 promotionService.spec.ts 全绿覆盖畸形 JSON、越界键与幂等重放。',
      },
      {
        id: 'ADR-OF-02',
        title: '前端竞态取消 + SQLite BEGIN IMMEDIATE / CAS 版本锁防覆写',
        problem: '快速切换详情页或并发取消分析任务时，迟到的旧网络响应或模型返回可能覆盖当前页面或把已取消任务改回完成态。',
        tradeoff: '单靠前端 AbortController 无法兜底服务端异步回调，必须前后端双保险：前端用页面作用域隔离生命周期，后端用 SQLite 写锁事务 + 状态机 CAS 裁决终态。',
        implementation: 'jobDetailScope.ts 消费自研 vue-page-scope/vue-page-runtime 维护 generation + ownerToken + AbortSignal；executor.ts 在单事务内重读状态并用 WHERE id=? AND status=? CAS 落库，取消先到则直接丢弃迟到模型输出。',
        verification: 'JobDetailPage.race.spec.ts、executor.spec.ts 与 analysis-reliability.e2e.spec.ts 实测验证迟到响应零覆写。',
      },
      {
        id: 'ADR-OF-03',
        title: '16 版前向 SQLite 迁移链 + 23 阶段进程中断恢复校验',
        problem: '本地持久化跨多个版本迭代易出现旧库误迁移或快照恢复中途断电/强杀毁坏原库的风险。',
        tradeoff: '生产真实库启动默认禁用自动迁移（须显式授权升级命令）；快照恢复绝不原地改写源库，拆解为 23 个独立磁盘边界阶段，在候选库通过双组件与运行时探活后才原子切换。',
        implementation: 'migrations.ts 维护 v1→v16 前向迁移并在每步执行 PRAGMA foreign_key_check；server/snapshot/v3 复用 @weijianjunwjj/nova-wing/host-snapshot 校验 OfferFlow + NovaWing 双组件一致性。',
        verification: 'restoreInterruption.spec.ts 通过子进程在 13 个关键落盘/切换点强杀注入，验证残留分类准确且源库 SHA-256 零变化。',
      },
    ],
    moduleTreeTitle: '核心模块分层目录（dependency-cruiser 依赖守卫）',
    moduleTree: `offer-flow/
├── src/
│   ├── pages/            # 13 业务路由：台账/主战场/简历版本/漏斗/市场位置/策略窗口/雷达评审
│   ├── page-scopes/      # 消费 vue-page-scope + vue-page-runtime（AbortSignal 竞态收敛）
│   └── domain/ & decision/ # 纯函数领域模型、事件投影、跟进决策与 OFFER_FLOW_JSON 解析
├── server/
│   ├── routes/           # Fastify 5 API 路由、SSE 流式分析与回环安全网关
│   ├── job-memory/       # 不可变简历版本、只追加 FeedbackEvent 与 row_version 乐观锁
│   ├── radar/            # 结构化规则证据、Zod 证据白名单分析、0–8 推荐收敛、受控晋升溯源
│   ├── novawing/         # 惰性加载 @weijianjunwjj/nova-wing 只读主线投影
│   ├── migrations.ts     # v1→v16 前向 SQLite 迁移链与启动版本强门禁
│   └── snapshot/v3/      # 23 阶段中断恢复引擎与双组件 Host Snapshot V3
└── browser-extension/    # 最小权限 MV3 扩展（activeTab + scripting，仅人工触发当前页预览）`,
    contractTitle: '严格输出契约与 SQLite 写锁版本控制（脱敏源码节选）',
    contractPath: 'server/radar/analysis/analysisPayload.ts & server/capability-baseline/repository.ts',
    contractCode: `export const AnalysisPointSchema = z
  .strictObject({
    statement: z.string().min(1).max(STATEMENT_MAX),
    kind: z.enum(ANALYSIS_POINT_KINDS),
    evidenceKeys: z.array(evidenceKey).max(EVIDENCE_REFS_MAX),
    explanation: z.string().min(1).max(EXPLANATION_MAX),
    impact: z.enum(['positive', 'negative', 'mixed', 'unknown']),
    severity: z.enum(['critical', 'high', 'medium', 'low', 'none']),
    confidence: z.enum(['low', 'medium', 'high']),
  })
  .superRefine((point, ctx) => {
    if (point.kind !== 'unknown' && point.evidenceKeys.length === 0) {
      ctx.addIssue({ code: 'custom', message: '非 unknown 结论必须至少引用一个 evidenceKey' });
    }
    if (point.kind === 'unknown' && point.impact === 'negative') {
      ctx.addIssue({ code: 'custom', message: 'unknown 结论不得表达为负面事实（missing ≠ negative）' });
    }
  });

// SQLite BEGIN IMMEDIATE 事务版本锁防并发覆写
updateState(expectedVersion: number, update: (cur: State) => State): State {
  return this.db.transaction(() => {
    const current = this.getState();
    if (current.stateVersion !== expectedVersion) throw new StateVersionConflictError(current.stateVersion);
    const next = StateSchema.parse(update(structuredClone(current)));
    this.persist(next);
    return next;
  }).immediate();
}`,
  },
]

export const testPyramidRows: readonly TestPyramidRow[] = [
  {
    project: 'AIChat',
    files: '87 文件',
    totalTests: '1,211 用例',
    unitScope: '43 前端文件：多模型 Relay/Council 状态机、M/M0/P 策略、chatSync 分片与记忆权限纯逻辑',
    integrationScope: '42 后端与跨层文件：NestJS HTTP 守卫、SQLite WAL、FTS5+instr() 检索、时间轴对照、子进程树回收',
    e2eScope: '真实 CLI 录包夹具回放（7 份 JSONL）与 35 题合成离线基准评测集',
  },
  {
    project: 'NovaWing',
    files: '138 文件',
    totalTests: '1,230 用例',
    unitScope: '领域内核（core Facade、6 维审批失效、异构独立性、V2 Policy 状态机）与 14 个桌面主进程单测',
    integrationScope: '真实 node:sqlite 并发 Worker 审批冲突、受限 6 工具 MCP 逃逸拦截、Git 四重对账与 Safe Checkpoint',
    e2eScope: '10 套真实 Electron 44 隔离冒烟（渲染进程强杀自愈、托盘恢复像素抽样）+ 18 个 v0.2 全场景认证套件',
  },
  {
    project: 'OfferFlow',
    files: '221 文件',
    totalTests: '2,808 用例',
    unitScope: '前端纯领域投影、决策引擎、vue-page-scope 竞态切换、MV3 扩展提取器与 Zod 证据契约',
    integrationScope: 'Fastify API、SQLite v1→v16 前向迁移、row_version CAS 乐观锁、NovaWing 边界守卫与 11 个 Selftest',
    e2eScope: '8 套独立 Playwright E2E（评审/分析可靠性/推荐/晋升/溯源）+ 子进程 23 阶段中断恢复强杀测试',
  },
]

export const lockedFailureClasses: readonly { title: string; detail: string }[] = [
  {
    title: '① 模型输出畸形与越界幻觉',
    detail: 'Zod strictObject 校验、evidenceKeys 白名单核对、缺失不等于负面、Markdown 原文与结构化双存。',
  },
  {
    title: '② 取消后迟到旧响应覆写',
    detail: '前端 AbortController + generation 代次拦截，后端 SQLite BEGIN IMMEDIATE + CAS 终态裁决。',
  },
  {
    title: '③ SQLite 并发写入与崩溃毁库',
    detail: '行级 row_version 乐观锁、16 版外键校验前向迁移、23 阶段独立候选库恢复与源库零改写。',
  },
  {
    title: '④ Agent 越界执行与中断脏恢复',
    detail: '6 工具 MCP 路径防逃逸、禁单模型自审、6 维指纹失效旧审批、恢复前 Git 四重现实对账。',
  },
]

export const crossProjectPractices: readonly EngineeringPractice[] = [
  {
    num: '01',
    title: '确定性边界优先，拒绝让模型做状态裁决',
    summary:
      '凡是权限边界、硬筛选条件、工作区指纹、版本冲突与资金/状态流转，全部收口为可单测的确定性 TypeScript 代码；大模型只负责在受控 Schema 与白名单证据内完成推理、交叉审查与可解释叙事。',
    evidence: '落地于 AIChat A/B/C 门控、NovaWing 6 维审批失效校验、OfferFlow 证据白名单与确定性推荐收敛。',
  },
  {
    num: '02',
    title: '流式协议、异步竞态与进程生命周期显式治理',
    summary:
      '把流停顿、总超时、主动取消与客户端断连拆分为独立状态机事件：前端按页面作用域自动中止过期请求，后端同步切断上游连接、回收本地子进程树并在重启时清理孤立等待记录。',
    evidence: '落地于 AIChat killTree + markStaleActiveMessages、OfferFlow CAS 取消态、以及商业项目 SSE 重复拼接修复。',
  },
  {
    num: '03',
    title: '拒绝一次性 Demo：抽离跨项目复用基础设施',
    summary:
      '将复杂中台页面状态边界抽象为 npm 开源套件 vue-page-store / vue-page-scope / vue-page-runtime，将审批与双组件快照协议封装为 @weijianjunwjj/nova-wing 内核包，并在 OfferFlow 生产路径中实战消费与边界守护。',
    evidence: '配套掘金专栏《页面级 Scope：复杂页面的状态边界》与 dependency-cruiser / check-boundaries 静态守卫。',
  },
]

export const commercialTimeline: readonly CommercialTimelineItem[] = [
  {
    period: '2025.08–2026.05',
    company: '友谊时光科技股份有限公司',
    role: '前端开发工程师 · 平台技术部',
    scope: 'EBI 游戏行为分析微前端平台 / CRM 活动配置（Vue 2.6 · TS · single-spa · Webpack 5 · ECharts · VXE Table）',
    bullets: [
      '复杂中台渐进治理：不推倒重写老系统，为单用户 7 类行为模块构建局部状态隔离与展开懒加载，落地漏斗跳设备明细下钻与字段 Schema 化动态查询表单。',
      '根治切回前台 RefImpl 失活缺陷：在不升级 Vue 2.7 约束下改以 Options API 页面级 Store 收口，抽象发布 vue-page-store / vue-page-scope / vue-page-runtime 开源 npm 套件。',
      '构建排障提效 10 倍：定位微前端子包滞留 webpack@4 导致持久化缓存失效与 Jenkins OOM，通过 resolutions 统一 Webpack 5 启用 filesystem 缓存，本机二次构建从约 300 秒缩短至 30 秒。',
    ],
  },
  {
    period: '2019.03–2025.05',
    company: '文思海辉智科科技有限公司无锡分公司',
    role: 'Web 前端工程师 · 企业级多端商业交付',
    scope: '快递双端体系 / 低代码图表数据层 / 企业 AI 对话 / 海外社交电商 / 音视频客服 / Nuxt 3 官网',
    bullets: [
      '中邮通寄件小程序与 Vue 3 运营后台：主导微信支付分“先寄后付”异步出单有界状态机（WebSocket 推送 → 异常降级 3s 轮询 → 17s 停轮询 → 20s 终检）与双 CSV 账单比对。',
      '企业级低代码与 AI 对话排障：重构 4 类图表统一统计数据层（+365 / −735 行，O(n) 多维透视）与异步导入轮询；定位修复企业 Vue 3 + SSE AI 对话重新生成时累计响应误按增量拼接导致的重复输出缺陷。',
      '跨端与实时通信底座：独立搭建码上售后 TRTC/TIM 音视频客服三态互斥状态机与 Android 端 WakeLock 保活重登；主导 LiveShop 海外 App OAuth / PayPal / Google Play 支付接入；推进品牌官网 Nuxt 3 路由级预渲染。',
    ],
  },
]

export const closingDemoNote =
  '以上全部架构图、ADR 权衡、35 题离线评测结论与 5,249 条自动化回归用例均来自真实可运行源码仓库；主看上海、北京（及等同标准的 Remote）AI 应用全栈、Agent 工程与资深前端机会。'

export const liveDemoItems: readonly string[] = [
  'AIChat：现场运行多模型独立思考→交叉互检→分歧面板、M/M0/P 三态切换与本地 FTS5 + instr() 混合检索源码走读。',
  'NovaWing：现场启动 Electron 桌面端，演示受限 6 工具 MCP 边界、异构厂商交叉审查与 Git 四重指纹恢复机制。',
  'OfferFlow：现场走读 vue-page-scope 竞态取消、Zod 证据白名单校验、SQLite 事务版本锁与 23 阶段中断恢复测试。',
]
