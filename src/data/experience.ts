import { links } from './links.ts'

export interface RelatedLink {
  label: string
  href: string
  external?: boolean
}

export interface ExperienceItem {
  stageLabel: string
  period: string
  company: string
  department: string
  role: string
  stack: string[]
  highlights: string[]
  relatedLinks: RelatedLink[]
}

export interface EducationItem {
  school: string
  major: string
  degree: string
  period: string
}

export const experience: ExperienceItem[] = [
  {
    stageLabel: '架构治理与复杂数据平台',
    period: '2025 — 2026',
    company: '友谊时光科技股份有限公司',
    role: '高级前端 / 核心研发',
    department: '游戏行为分析与异常监控平台（EBI / CRM）',
    stack: ['Vue 2.6', 'single-spa', 'Webpack 5', 'ECharts / VXE Table'],
    highlights: [
      '在不推倒重写的前提下，以字段 Schema 化与 adapter / mapper / resolver 分层治理高状态密度查询与监控下钻模块。',
      '定位 Vue 2.6 + composition-api 切回前台 RefImpl 失活缺陷，落地 Options API 页面级 Store 边界并开源 3 个 npm 包。',
      '排查微前端子包 webpack@4 导致的缓存失效与 Jenkins OOM，通过 resolutions 统一 Webpack 5 持久化缓存，二次构建 300s → 30s。',
    ],
    relatedLinks: [
      { label: '友谊时光 EBI 复现证据', href: links.workAnalytics, external: true },
      { label: 'vue-page-store 源码', href: 'https://github.com/weijianjunwjj/vue-page-store', external: true },
    ],
  },
  {
    stageLabel: '复杂业务系统与企业级多端交付',
    period: '2019 — 2025',
    company: '文思海辉智科科技有限公司无锡分公司',
    role: 'Web 前端工程师',
    department: '快递业务平台 / 低代码引擎 / 海外社交电商 / 音视频客服 / 品牌官网',
    stack: ['Vue 2 / 3', 'TypeScript', '微信原生小程序', 'uni-app / Nuxt 3', '腾讯 TRTC / TIM'],
    highlights: [
      '主导中邮通/逍遥邮寄件小程序（微信支付分先寄后付、WebSocket + 3s 阶梯轮询有界状态机）与运营后台（双 CSV 账单比对）。',
      '重构企业级低代码图表统一数据层（+365 / −735 行，O(n) 多维透视）与 CRUD 异步导入轮询；修复企业 AI 对话流式重复输出缺陷。',
      '负责 LiveShop 海外社交电商 App 核心业务（社区/商城/五态订单、X OAuth 回跳、PayPal/IAP），协同完成后台 109 接口覆测。',
      '独立搭建码上售后音视频客服 Web 系统，设计拨号中 / 被呼叫 / 通话中三态互斥与 Android 端 WakeLock 后台保活及重登机制。',
      '负责设备物联小程序核心页面与雅迪品牌官网（Nuxt 3 + Strapi），配置按路由选择性预渲染兼顾 SEO 与构建效率。',
    ],
    relatedLinks: [
      { label: '中邮通双端录屏证据', href: links.workCourier, external: true },
      { label: '低代码交互沙盒', href: links.workLowcode, external: true },
      { label: 'LiveShop 双端证据', href: links.workLiveshop, external: true },
      { label: 'GitHub 开源与规则库', href: links.repositories, external: true },
    ],
  },
]

export const education: EducationItem[] = [
  {
    school: '南京邮电大学',
    major: '计算机科学与技术',
    degree: '非全日制本科',
    period: '2023 — 2026',
  },
  {
    school: '上海电子信息职业技术学院',
    major: '移动互联应用技术',
    degree: '大专',
    period: '2016 — 2019',
  },
]

export const languageSkill = '大学英语四级（CET-4），可流畅阅读英文技术文档与第三方 SDK 文档。'
