export type ServiceKey = 'product' | 'web' | 'miniprogram' | 'system' | 'ai';

export interface HeroCarouselSlide {
  id: ServiceKey;
  indexLabel: string;
  shortTab: string;
  title: string;
  summary: string;
  tag: string;
  href: string;
  ctaLabel: string;
}

export const HERO_CAROUSEL_SLIDES: readonly HeroCarouselSlide[] = [
  {
    id: 'product',
    indexLabel: '01',
    shortTab: '产品规划',
    title: '产品梳理与原型规划',
    summary: '商业需求拆解、功能优先级裁剪与 MVP 架构设计，把模糊想法梳理成能直接开工的产品方案。',
    tag: '需求拆解 · MVP 架构',
    href: 'capabilities.html#product',
    ctaLabel: '了解产品规划'
  },
  {
    id: 'web',
    indexLabel: '02',
    shortTab: 'Web 官网',
    title: 'Web 官网与互动应用',
    summary: '注重转化路径与阅读体验的企业官网、产品展示页及定制 Web 应用，多端加载流畅。',
    tag: '品牌转化 · Web 应用',
    href: 'capabilities.html#web',
    ctaLabel: '查看官网服务'
  },
  {
    id: 'miniprogram',
    indexLabel: '03',
    shortTab: '小程序',
    title: '小程序定制开发',
    summary: '微信与支付宝小程序定制，覆盖交易闭环、在线预约、效率工具及私域复购增长场景。',
    tag: '微信 / 支付宝 · 交易与预约',
    href: 'capabilities.html#miniprogram',
    ctaLabel: '查看小程序服务'
  },
  {
    id: 'system',
    indexLabel: '04',
    shortTab: '业务后台',
    title: '业务后台与管理系统',
    summary: '贴合实际业务流的企业 ERP/CRM、数据看板、SaaS 后台及第三方接口打通。',
    tag: 'ERP / CRM · 数据看板',
    href: 'project.html?project=operations',
    ctaLabel: '体验后台原型'
  },
  {
    id: 'ai',
    indexLabel: '05',
    shortTab: 'AI 与自动化',
    title: 'AI Agent 与工作流自动化',
    summary: '围绕降本增效定制大模型智能体、企业知识库问答与跨工具自动化流转。',
    tag: '企业知识库 · 智能体工作流',
    href: 'project.html?project=agent',
    ctaLabel: '体验 AI 原型'
  }
];

export interface HomeServiceItem {
  id: ServiceKey;
  number: string;
  title: string;
  summary: string;
  tags: readonly string[];
  href: string;
  featured?: boolean;
}

export const HOME_SERVICES: readonly HomeServiceItem[] = [
  {
    id: 'product',
    number: '01',
    title: '产品梳理与原型规划',
    summary:
      '商业需求拆解、功能优先级裁剪、MVP（最小可行性产品）架构设计，帮您把模糊想法变成可落地的产品方案。',
    tags: ['需求拆解', '优先级裁剪', 'MVP 架构', '交互原型'],
    href: 'capabilities.html#product',
    featured: true
  },
  {
    id: 'ai',
    number: '02',
    title: 'AI Agent 与工作流自动化',
    summary:
      '围绕业务降本增效定制大模型智能体、企业知识库及自动化工具，让重复查询和手工流转交给系统处理。',
    tags: ['大模型智能体', '企业知识库', '工作流自动化'],
    href: 'capabilities.html#ai',
    featured: true
  },
  {
    id: 'web',
    number: '03',
    title: 'Web 官网与互动应用',
    summary:
      '注重转化路径与用户体验的企业官网、产品展示页及 Web 应用，让客户一眼看懂您做什么。',
    tags: ['品牌官网', '产品展示页', 'Web 应用'],
    href: 'capabilities.html#web'
  },
  {
    id: 'miniprogram',
    number: '04',
    title: '小程序定制开发',
    summary:
      '微信 / 支付宝小程序，覆盖交易闭环、预约服务、工具类及私域增长场景，轻量触达终端用户。',
    tags: ['交易闭环', '预约服务', '私域增长'],
    href: 'capabilities.html#miniprogram'
  },
  {
    id: 'system',
    number: '05',
    title: '业务后台与管理系统',
    summary:
      '贴合真实业务流的企业 ERP/CRM、数据看板、SaaS 后台及接口集成，数据与权限一次理顺。',
    tags: ['ERP / CRM', '数据看板', 'SaaS 与接口集成'],
    href: 'capabilities.html#system'
  }
];

export interface WhyCompareRow {
  topic: string;
  traditional: string;
  lizi: string;
}

export const WHY_US_COMPARE: readonly WhyCompareRow[] = [
  {
    topic: '需求与技术衔接',
    traditional: '产品不懂技术画大饼，开发不懂业务盲目写代码，沟通层层失真。',
    lizi: '产品设计与全栈开发合二为一，需求评审即技术评估，方案当场可验证。'
  },
  {
    topic: '功能范围与预算',
    traditional: '按功能点凑页数，前期堆砌大量用不上的模块，预算越滚越大。',
    lizi: '先做功能优先级裁剪与 MVP 规划，拒绝冗余堆砌，把预算花在核心业务闭环上。'
  },
  {
    topic: '研发效率与交付',
    traditional: '流程冗长、返工频繁，做出来的系统与一线实际操作脱节。',
    lizi: '结合现代化 AI 研发工作流快速迭代，用真实业务样本共同验收，交付即能上手。'
  }
];

export type HomeScenarioId = 'operations' | 'agent' | 'workflow';

export interface HomeScenarioSpec {
  id: HomeScenarioId;
  tabLabel: string;
  title: string;
  description: string;
  points: readonly string[];
  demoHref: string;
  demoLabel: string;
}

export const HOME_SCENARIOS: Record<HomeScenarioId, HomeScenarioSpec> = {
  operations: {
    id: 'operations',
    tabLabel: '业务后台与协同',
    title: '订单、客户与任务收进同一套后台，进度不用在群里逐个问',
    description:
      '把散落在表格、聊天记录和个人备忘里的客户跟进、项目交期与操作记录统一管理，不同岗位只看权限内的数据。',
    points: [
      '交期或需求变更同步更新，业务与交付同事打开同一界面看到最新版',
      '关键事项明确责任人与确认节点，减少反复口头核对',
      '每次确认自动留痕，随时可查谁在什么时候完成了哪一步'
    ],
    demoHref: 'project.html?project=operations',
    demoLabel: '试用业务后台原型'
  },
  agent: {
    id: 'agent',
    tabLabel: '企业知识库 Agent',
    title: '基于内部资料做问答，每条回复都带可核对的原文出处',
    description:
      '将产品手册、制度文档与常见问答整理为企业知识助手，按岗位权限检索，避免大模型脱离资料自由发挥。',
    points: [
      '仅检索当前角色有权查看的文档目录，守住内部资料权限边界',
      '每条结论附带制度名称、章节与版本号，点开即可核对原文',
      '资料依据不足或涉及对外报价承诺时，明确提示并交由人工复核'
    ],
    demoHref: 'project.html?project=agent',
    demoLabel: '试用知识 Agent 原型'
  },
  workflow: {
    id: 'workflow',
    tabLabel: '自动化审批工作流',
    title: '材料校验与审批分发自动跑，关键决定依然由人把关',
    description:
      '打通表单提交、规则分支与消息提醒，减少手工抄录与群里转发，异常和驳回情况全程留痕。',
    points: [
      '提交申请先自动核验必填字段，材料不全当场退回补充',
      '按金额、类目或部门自动匹配审批路径，直达对应负责人',
      '全流程记录流转日志，最终审批权保留在人工节点'
    ],
    demoHref: 'project.html?project=workflow',
    demoLabel: '试用审批工作流原型'
  }
};

export interface HomeProcessStep {
  step: string;
  title: string;
  description: string;
}

export const HOME_PROCESS_STEPS: readonly HomeProcessStep[] = [
  {
    step: '01',
    title: '需求拆解与评估',
    description: '直接与具备产品和开发双背景的负责人沟通，理清商业目标，同步评估技术可行性与成本。'
  },
  {
    step: '02',
    title: 'MVP 规划与原型确认',
    description: '裁剪非核心冗余功能，明确本期范围、交互原型、排期节点与验收清单，双方书面确认后再开工。'
  },
  {
    step: '03',
    title: '全栈开发与节点联调',
    description: '结合现代化 AI 研发工作流高效推进，按阶段提供可操作演示版本，用真实业务数据联调验证。'
  },
  {
    step: '04',
    title: '上线交付与持续支持',
    description: '按约定标准共同核对验收，完成部署上线、操作说明交接，并明确后续维护与迭代方式。'
  }
];
