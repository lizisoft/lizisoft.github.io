export type PageId = 'home' | 'work' | 'project' | 'capabilities' | 'about';

export interface NavItem {
  id: Exclude<PageId, 'project'>;
  label: string;
  href: string;
}

export const SITE = {
  brandName: '栗子软件科技',
  brandEn: 'Lizi Studio',
  legalEntity: '定兴县栗子软件科技店',
  tagline: '以产品思维驱动的全栈软件与 AI 开发工作室',
  description:
    '栗子软件科技是一家以产品思维驱动的全栈软件与 AI 开发工作室。创始人兼具产品经理与全栈工程师双背景，专注服务初创团队、成长型企业及独立品牌，提供从需求梳理、MVP 规划到研发上线的端到端落地服务。',
  phoneDisplay: '199 3259 9869',
  phoneRaw: '19932599869',
  email: 'dingxinglizi@outlook.com',
  nav: [
    { id: 'home', label: '首页', href: 'index.html' },
    { id: 'capabilities', label: '核心业务', href: 'capabilities.html' },
    { id: 'work', label: '方案原型', href: 'work.html' },
    { id: 'about', label: '关于我们', href: 'about.html' }
  ] satisfies readonly NavItem[]
} as const;

export const COPY_YEAR = 2026;
