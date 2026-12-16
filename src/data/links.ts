import { MAIN_SITE_URL, RESUME_HREF, WORK_SITE_URL, workUrl } from './siteConfig.ts'

export const links = {
  main: MAIN_SITE_URL,
  work: WORK_SITE_URL,
  workCourier: workUrl('projects/courier/'),
  workCourierMini: workUrl('projects/courier/mini/'),
  workCourierAdmin: workUrl('projects/courier/admin/'),
  workAnalytics: workUrl('projects/analytics/'),
  workLowcode: workUrl('projects/lowcode/'),
  workLiveshop: workUrl('projects/liveshop/'),
  workAichat: workUrl('projects/aichat/'),
  github: 'https://github.com/weijianjunwjj',
  repositories: 'https://github.com/weijianjunwjj?tab=repositories',
  novaRepo: 'https://github.com/weijianjunwjj/nova-wing',
  novaShowcase: 'https://github.com/weijianjunwjj/nova-wing-showcase',
  novaProject: 'https://weijianjunwjj.github.io/nova-wing-showcase/',
  novaDemo: 'https://weijianjunwjj.github.io/nova-wing-showcase/#demo',
  offerFlowRepo: 'https://github.com/weijianjunwjj/offer-flow',
  articles: 'https://juejin.cn/column/7649686982609469475',
  resume: RESUME_HREF,
}

export const navigation = [
  { label: '代表作品', accessibleLabel: '跳转到企业级架构与 AI 工程代表作品', href: '#projects' },
  { label: '工程履历', accessibleLabel: '跳转到工程履历与能力演化', href: '#credentials' },
  { label: '开源与文章', accessibleLabel: '跳转到 npm 开源包与掘金技术专栏', href: '#open-source' },
  { label: '联系我', accessibleLabel: '跳转到微信与邮箱约面联系方式', href: '#contact' },
]
