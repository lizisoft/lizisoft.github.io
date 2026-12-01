export interface AboutPrinciple {
  title: string;
  description: string;
}

export const ABOUT_COMPANY = {
  intro:
    '栗子软件科技是一家以产品思维驱动的全栈软件与 AI 开发工作室。创始人兼具产品经理与全栈工程师双背景，专注服务初创团队、成长型企业及独立品牌，提供从需求梳理、MVP 规划到研发上线的端到端数字化落地服务。',
  whyUs:
    '传统外包往往存在“产品不懂技术画大饼、开发不懂业务盲目写代码”的割裂。在栗子软件科技，产品设计与全栈开发合二为一——需求评审即技术评估，拒绝冗余功能堆砌，结合现代化 AI 研发工作流，帮您用更可控的预算，做出真正好用、能跑通业务的软件产品。'
} as const;

export const ABOUT_PRINCIPLES: readonly AboutPrinciple[] = [
  {
    title: '产品与技术合二为一',
    description:
      '创始人兼具产品经理与全栈工程师双背景，不用在销售、产品、开发之间层层传话，需求评审即技术评估。'
  },
  {
    title: '先做减法，再做开发',
    description:
      '开工前帮您做商业需求拆解与 MVP 优先级裁剪，拒绝冗余功能堆砌，把预算集中在最能跑通业务的闭环上。'
  },
  {
    title: 'AI 研发工作流提效',
    description:
      '结合现代化 AI 研发工作流缩短从原型到上线的周期，按清晰节点交付验证，用可控预算做出真正好用的产品。'
  }
];

export type ConsultServiceKey = 'product' | 'web' | 'miniprogram' | 'system' | 'ai' | 'undecided';

export const CONSULT_SERVICE_OPTIONS: readonly { key: ConsultServiceKey; label: string }[] = [
  { key: 'product', label: '产品梳理与原型规划' },
  { key: 'web', label: 'Web 官网与互动应用' },
  { key: 'miniprogram', label: '小程序定制开发' },
  { key: 'system', label: '业务后台与管理系统' },
  { key: 'ai', label: 'AI Agent 与工作流自动化' },
  { key: 'undecided', label: '还没想好具体形态，先聊聊需求' }
];
