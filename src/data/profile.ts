import { HERO_DECISION_BAR, POSITIONING } from './siteConfig.ts'

export const profile = {
  name: '魏建军',
  englishName: 'WEI JIANJUN',
  positioning: POSITIONING,
  role: POSITIONING,
  chineseRole: POSITIONING,
  experience: '7 年商业前端',
  location: '上海 / 北京 · 支持视频面本地实操 · 随时到岗',
  headlineTop: 'AI 应用全栈工程师',
  headlineBottom: '资深全栈技术白皮书',
  decisionBar: HERO_DECISION_BAR,
  intro: '专注大模型不可靠层治理、本地持久化一致性与复杂 B 端端到端工程交付。',
  description:
    '覆盖 3 款独立稳定交付 AI 应用（AIChat / NovaWing / OfferFlow，5,249 条自动化用例）与 7 年上市公司微前端数据平台、多端商业中台架构治理经验。',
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
      company: '文思海辉智科（无锡）',
      period: '2019 — 2025',
      focus: '企业级多端商业交付 · 快递平台 / 低代码 / 海外电商 / 音视频客服 / 官网',
    },
  ],
  meta: {
    title: `魏建军 · ${POSITIONING}`,
    description:
      '7 年商业前端与 AI 应用全栈工程师技术白皮书：AIChat / NovaWing / OfferFlow 稳定版本交付、5,249 条自动化用例、矢量架构图与真实工程权衡（ADR）。支持上海/北京视频面试 localhost 现场实操。',
  },
}
