import { HERO_DECISION_BAR, POSITIONING } from './siteConfig.ts'

export const profile = {
  name: '魏建军',
  englishName: 'WEI JIANJUN',
  positioning: POSITIONING,
  role: POSITIONING,
  chineseRole: POSITIONING,
  experience: '7 年商业交付',
  location: '苏 / 沪 / 杭 / 锡 · 随时到岗',
  headlineTop: '高级前端工程师',
  headlineBottom: '全栈与 AI 工程化落地',
  decisionBar: HERO_DECISION_BAR,
  intro: '专注复杂 Vue 中后台架构治理、多端商业交付与可控 AI 工程化落地。',
  description:
    '覆盖上市公司微前端数据平台渐进治理（二次构建 300s→30s）、微信支付分异步出单、低代码统一数据层，以及具备独立验证与断点恢复能力的 AI Agent 守护系统。',
  email: '2661043132@qq.com',
  phone: '18352517082',
  statement: '代码可以生成，交付需要判断。',
  heroFacts: [
    {
      value: '300s → 30s',
      label: '上市公司数据平台治理',
      detail: '微前端 Webpack 5 缓存提效 · 页面级 Store 边界',
    },
    {
      value: '7 年',
      label: '复杂业务多端商业交付',
      detail: '数据平台、小程序支付、低代码与海外电商',
    },
    {
      value: '3 开源 + AI',
      label: 'npm 资产与 AI 工程化',
      detail: 'vue-page-* 开源库 · NovaWing · AIChat',
    },
  ],
  careerSnapshot: [
    {
      company: '友谊时光科技',
      period: '2025 — 2026',
      focus: '架构治理与复杂数据平台 · EBI 行为分析与异常监控',
    },
    {
      company: '南京递吾件融',
      period: '2023 — 2025',
      focus: '复杂业务系统与多端交付 · 快递平台 / 低代码 / 海外电商',
    },
    {
      company: '文思海辉智科',
      period: '2019 — 2023',
      focus: '企业级多端前端交付 · 音视频售后 / 物联小程序 / 官网',
    },
  ],
  meta: {
    title: `魏建军 · ${POSITIONING}`,
    description:
      '7 年高级前端工程师，聚焦 Vue2/3 & TypeScript、Node.js、微前端数据平台架构治理、多端商业交付，以及自研 AI 应用 AIChat。支持在线预览与下载 PDF 简历。',
  },
}
