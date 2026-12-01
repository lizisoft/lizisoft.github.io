import type { ServiceKey } from './home';

export interface CoreServiceSpec {
  id: ServiceKey;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  points: readonly string[];
  deliverable: string;
  serviceQuery: ServiceKey;
}

export const CORE_SERVICES: readonly CoreServiceSpec[] = [
  {
    id: 'product',
    number: '01',
    title: '产品梳理与原型规划',
    subtitle: '把模糊想法变成可落地的产品方案',
    description:
      '很多项目踩坑并不是代码写不好，而是开工前没想清楚到底要做什么。我们从商业需求拆解入手，帮您做功能优先级裁剪与 MVP（最小可行性产品）架构设计，用更小试错成本验证业务闭环。',
    points: [
      '商业目标与用户路径拆解，剔除前期用不上的冗余功能',
      '输出清晰的 MVP 架构设计、信息结构与关键页面交互原型',
      '需求评审同步完成技术选型与工期预算评估，避免画大饼'
    ],
    deliverable: '需求拆解清单、MVP 功能优先级表、核心交互原型、技术方案与排期报价。',
    serviceQuery: 'product'
  },
  {
    id: 'web',
    number: '02',
    title: 'Web 官网与互动应用',
    subtitle: '注重转化路径与用户体验的 Web 交付',
    description:
      '无论是初创团队的首个产品官网、独立品牌展示页，还是面向客户的 Web 互动应用，我们都从访客阅读动线与咨询转化出发，兼顾桌面端与移动端体验和加载速度。',
    points: [
      '围绕目标客户最关心的问题重构页面文案与信息层次',
      '响应式多端适配，保证手机与电脑端同样干净顺手',
      '注重首屏性能、交互流畅度与清晰的留资 / 联系入口'
    ],
    deliverable: '信息架构与文案梳理、UI 视觉设计、前端/全栈开发、部署上线与维护指引。',
    serviceQuery: 'web'
  },
  {
    id: 'miniprogram',
    number: '03',
    title: '小程序定制开发',
    subtitle: '微信 / 支付宝小程序全场景落地',
    description:
      '针对交易闭环、在线预约、效率工具及私域增长等高频场景，定制轻量易用的微信与支付宝小程序，配合后台完成订单、会员与消息触达的完整链路。',
    points: [
      '覆盖商品下单支付、服务预约核销、实用工具与内容展示',
      '打通分销裂变、会员积分、模板消息等私域留存与复购环节',
      '同步交付配套管理后台，协助完成审核上架与版本迭代'
    ],
    deliverable: '小程序端定制开发、配套运营后台、支付/登录接口对接与上线提审协助。',
    serviceQuery: 'miniprogram'
  },
  {
    id: 'system',
    number: '04',
    title: '业务后台与管理系统',
    subtitle: '贴合真实业务流的企业 ERP / CRM 与 SaaS 后台',
    description:
      '当团队还在靠十几个表格和群消息手工对账时，我们按您实际的业务流定制轻量好用的 ERP/CRM、数据看板与 SaaS 管理后台，并按需打通现有第三方系统接口。',
    points: [
      '贴合团队日常工作习惯定制客户、订单、库存或项目流转',
      '按部门与角色精细划分数据查看、编辑与审批权限',
      '支持数据看板汇总以及与企业微信、钉钉或既有系统接口集成'
    ],
    deliverable: '业务流程建模、定制后台与数据库开发、权限体系配置、部署上线与使用培训。',
    serviceQuery: 'system'
  },
  {
    id: 'ai',
    number: '05',
    title: 'AI Agent 与工作流自动化',
    subtitle: '围绕降本增效的大模型智能体与自动化工具',
    description:
      '不为了蹭概念而硬加 AI，而是瞄准团队里重复查资料、反复写初稿、手工搬数据的真实耗时环节，定制可控、可溯源的企业知识库、大模型智能体与自动化工作流。',
    points: [
      '基于内部确认可用的资料搭建企业知识库问答，附带原文出处',
      '定制业务场景 AI Agent：客服初稿、单据提取、报告汇总等',
      '串联表单、表格、业务后台与即时通讯，异常节点自动提醒人工兜底'
    ],
    deliverable: '场景可行性评估、知识库与 Agent 搭建、自动化流程编排、样本测试与交接文档。',
    serviceQuery: 'ai'
  }
];

export interface DeliveryGuarantee {
  title: string;
  description: string;
}

export const DELIVERY_GUARANTEES: readonly DeliveryGuarantee[] = [
  {
    title: '需求评审即技术评估',
    description: '产品设计与全栈开发由同一团队完成，聊业务时就能同步判断实现路径、风险点与真实成本。'
  },
  {
    title: '拒绝冗余功能堆砌',
    description: '先裁剪出最核心的 MVP 闭环，书面约定本期边界与验收清单，不让预算消耗在用不上的功能里。'
  },
  {
    title: '拿真实业务样本验收',
    description: '不仅交付能点开的界面，更用您的实际数据和边界情况逐项跑通，确保上线后团队真正用得顺手。'
  }
];
