export type ServiceKey = 'product' | 'web' | 'miniprogram' | 'system' | 'ai';

export interface HomeServiceCard {
  id: ServiceKey;
  index: string;
  title: string;
  caption: string;
  href: string;
  wide?: boolean;
}

export const HOME_SERVICE_CARDS: readonly HomeServiceCard[] = [
  {
    id: 'product',
    index: '01',
    title: '产品梳理与原型规划',
    caption: '商业需求拆解 · 优先级裁剪 · MVP 架构',
    href: 'capabilities.html#product',
    wide: true
  },
  {
    id: 'ai',
    index: '02',
    title: 'AI Agent 与工作流自动化',
    caption: '大模型智能体 · 企业知识库 · 自动化工具',
    href: 'capabilities.html#ai',
    wide: true
  },
  {
    id: 'web',
    index: '03',
    title: 'Web 官网与互动应用',
    caption: '品牌官网 · 转化路径 · Web 应用',
    href: 'capabilities.html#web'
  },
  {
    id: 'miniprogram',
    index: '04',
    title: '小程序定制开发',
    caption: '微信 / 支付宝 · 交易预约与私域增长',
    href: 'capabilities.html#miniprogram'
  },
  {
    id: 'system',
    index: '05',
    title: '业务后台与管理系统',
    caption: 'ERP / CRM · 数据看板 · SaaS 后台',
    href: 'capabilities.html#system'
  }
];

export interface ShowcaseSlide {
  id: string;
  imageKey: ServiceKey;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
}

export const SHOWCASE_SLIDES: readonly ShowcaseSlide[] = [
  {
    id: 'unified',
    imageKey: 'product',
    title: '产品与开发合一',
    description:
      '创始人兼具产品经理与全栈工程师双背景。需求评审即技术评估，拒绝冗余功能堆砌，把预算留在核心闭环。',
    ctaLabel: '了解工作室',
    href: 'about.html'
  },
  {
    id: 'fullstack',
    imageKey: 'system',
    title: '端到端全栈交付',
    description:
      '覆盖 Web 官网、微信/支付宝小程序与企业 ERP/CRM 后台。结合 AI 研发工作流，以更可控的预算和周期跑通业务。',
    ctaLabel: '查看管理后台方案',
    href: 'project.html?project=operations'
  },
  {
    id: 'ai-agent',
    imageKey: 'ai',
    title: '可控的 AI 落地',
    description:
      '围绕降本增效定制企业知识库、AI 客服与日常审批自动化，帮团队省下重复答疑和手工汇总的时间。',
    ctaLabel: '查看 AI 落地方案',
    href: 'project.html?project=agent'
  }
];
