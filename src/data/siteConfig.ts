import { publicAsset } from '../utils/publicAsset.ts'

export const POSITIONING = '高级前端工程师 · 全栈与 AI 工程化'
export const HERO_DECISION_BAR =
  '7年商业交付 · Vue2/3 & TS / Node.js / AI Agent · 上市公司数据平台构建 300s→30s · 意向苏/沪/杭/锡 · 随时到岗'
export const AVAILABILITY_STATUS = '当前状态：开放新机会（苏 / 沪 / 杭 / 锡 · 随时到岗）'
export const AVAILABILITY_HINT = '欢迎备注公司与岗位直接沟通，也可直接查看或下载完整 PDF 简历。'

export const RESUME_FILENAME = '魏建军-资深7年前端-18352517082.pdf'
export const RESUME_LEGACY_FILENAME = 'wei-jianjun-resume.pdf'
export const RESUME_SHA256 = '08eab5fe16ead1e965149a879fe30c62b3790f083ad9e360f39753e28252622c'

export const RESUME_PATH = `resume/${encodeURIComponent(RESUME_FILENAME)}`
export const RESUME_HREF = publicAsset(RESUME_PATH)

export interface MetricSlot {
  label: string
  value: string
}

/**
 * 个人求职转化集中配置（所有待补充/待替换素材统一收口于此）
 */
export const RECRUITER_CONFIG = {
  // TODO: 替换为你的真实微信号（用于「一键复制微信号」与扫码弹窗展示）
  wechatId: 'TODO_WECHAT_ID',
  // TODO: 确认或替换为最新微信二维码图片路径（当前指向已有文件 public/contact/wechat-qr.jpg）
  wechatQrPath: publicAsset('contact/wechat-qr.jpg'),
  // TODO: 替换为 NovaWing 60 秒精剪视频或 GIF 链接（留空时默认回退本地 75 秒精华预览 demo-preview.mp4）
  novaWingPreview60sUrl: '',
  // TODO: 填入友谊时光 EBI 平台的真实业务体量指标（例如接入游戏数、日均查询量等）；value 为空时页面自动隐藏，严禁编造数字
  analyticsExtraMetrics: [
    { label: '接入游戏 / 业务线规模', value: '' },
    { label: '核心分析模块 / 日均查询体量', value: '' },
  ] as MetricSlot[],
}

export const IS_WECHAT_ID_PLACEHOLDER = RECRUITER_CONFIG.wechatId.startsWith('TODO_')

const envMeta = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : undefined

export const MAIN_SITE_URL = (envMeta?.VITE_MAIN_SITE_URL || 'https://weijianjun.me/').replace(
  /\/?$/,
  '/',
)
export const WORK_SITE_URL = (envMeta?.VITE_WORK_SITE_URL || 'https://work.weijianjun.me/').replace(
  /\/?$/,
  '/',
)

export function workUrl(path = ''): string {
  const clean = path.replace(/^\/+/, '')
  return clean ? `${WORK_SITE_URL}${clean}` : WORK_SITE_URL
}

export function mainUrl(hash = ''): string {
  if (!hash) return MAIN_SITE_URL
  return hash.startsWith('#') ? `${MAIN_SITE_URL}${hash}` : `${MAIN_SITE_URL}#${hash}`
}
