import serviceAiImg from '../assets/images/service-ai.jpg';
import serviceProductImg from '../assets/images/service-product.jpg';
import serviceSystemImg from '../assets/images/service-system.jpg';

export type ConceptId = 'operations' | 'agent' | 'workflow';

export interface ConceptTabSpec {
  id: string;
  label: string;
}

export interface ConceptScopeRow {
  title: string;
  detail: string;
  includedInDemo: boolean;
}

export interface ConceptSpec {
  id: ConceptId;
  name: string;
  subtitle: string;
  categoryTag: string;
  filterCategory: 'system' | 'ai' | 'workflow';
  serviceKey: 'system' | 'ai';
  image: string;
  imageAlt: string;
  shortSummary: string;
  contextTitle: string;
  contextBody: string;
  approachSteps: readonly { title: string; detail: string }[];
  scopes: readonly ConceptScopeRow[];
  tabs: readonly ConceptTabSpec[];
  nextId: ConceptId;
}

export const CONCEPTS: Record<ConceptId, ConceptSpec> = {
  operations: {
    id: 'operations',
    name: '01',
    subtitle: '业务管理后台',
    categoryTag: '业务后台与管理系统',
    filterCategory: 'system',
    serviceKey: 'system',
    image: serviceSystemImg,
    imageAlt: '业务后台与管理系统暗黑立体结构图',
    shortSummary: '把散落在表格和群聊里的订单进展、待办归属与操作记录收进同一套工作台。',
    contextTitle: '任务发在群里，进度还得逐个追问',
    contextBody:
      '团队变大后，客户需求、排期变更和验收口径往往散落在多份表格与聊天记录里。这套原型展示了如何把项目总览、任务确认与操作留痕放进同一个视角。',
    approachSteps: [
      {
        title: '进展与负责人一眼看清',
        detail: '在项目总览直接看到当前推进阶段，点进任务就能明确谁在负责、还卡在哪个确认环节。'
      },
      {
        title: '背景说明与验收标准就近放',
        detail: '任务旁边集中展示需求背景与核对要点，不用在几百条聊天记录里反复往上翻。'
      },
      {
        title: '状态确认自动留痕',
        detail: '在演示中确认示例任务后，待办数量与操作记录会同步更新，方便事后复盘核对。'
      }
    ],
    scopes: [
      { title: '界面结构与项目总览视图', detail: '项目进展统计与个人待办列表', includedInDemo: true },
      { title: '任务确认与留痕联动', detail: '前端页面内切换状态并实时更新记录', includedInDemo: true },
      { title: '组织账号体系与数据库', detail: '按部门与角色配置数据权限及持久化存储', includedInDemo: false },
      { title: '既有系统接口打通与上线', detail: '按实际业务对接企业微信、钉钉或既有 ERP', includedInDemo: false }
    ],
    tabs: [
      { id: 'overview', label: '项目总览' },
      { id: 'tasks', label: '任务确认' },
      { id: 'activity', label: '操作记录' }
    ],
    nextId: 'agent'
  },
  agent: {
    id: 'agent',
    name: '02',
    subtitle: '企业知识 Agent',
    categoryTag: 'AI Agent',
    filterCategory: 'ai',
    serviceKey: 'ai',
    image: serviceAiImg,
    imageAlt: '企业知识库与大模型智能体暗黑结构图',
    shortSummary: '基于企业确认可用的文档库回答常见问题，每条回复旁边直接附上可核对的原文出处。',
    contextTitle: '制度和产品资料都写好了，大家还是反复来问',
    contextBody:
      '团队资料一多，新人和一线同事很难快速翻到最新版口径，熟悉业务的人每天都要停下来答疑。这套原型重点演示“回答可溯源”和“按权限检索”两个边界。',
    approachSteps: [
      {
        title: '先做权限过滤，再做检索',
        detail: '在真实落地系统里，服务端会先校验提问人身份，只检索其有权查阅的文档目录。'
      },
      {
        title: '回答与原文并排对照',
        detail: '每条回复下方附带对应的制度标题、章节和版本号，点击就能跳到原文片段核对。'
      },
      {
        title: '关键决策保留人工复核',
        detail: '遇到文档依据不足或涉及对外报价承诺时，明确提示边界并交由负责人把关。'
      }
    ],
    scopes: [
      { title: '三组常见业务问答切换', detail: '内置新人入职、项目启动、报价变更 3 组场景', includedInDemo: true },
      { title: '原文出处定位与权限边界说明', detail: '支持点击出处直接查看对应文档原文', includedInDemo: true },
      { title: '文档解析切片与检索调优', detail: '对接实际资料库、配置召回策略与模型调用', includedInDemo: false },
      { title: '企业身份认证与数据隔离', detail: '按岗位角色在服务端控制文档可见范围', includedInDemo: false }
    ],
    tabs: [
      { id: 'overview', label: '问答空间' },
      { id: 'sources', label: '引用原文' },
      { id: 'boundary', label: '权限边界' }
    ],
    nextId: 'workflow'
  },
  workflow: {
    id: 'workflow',
    name: '03',
    subtitle: '审批工作流',
    categoryTag: '工作流自动化',
    filterCategory: 'workflow',
    serviceKey: 'ai',
    image: serviceProductImg,
    imageAlt: '自动化审批与流程编排暗黑结构图',
    shortSummary: '按金额和条件自动校验材料、匹配审批路径，支持分步模拟与运行日志追踪。',
    contextTitle: '申请发出去之后，不知道卡在谁手里',
    contextBody:
      '常规采购或业务申请靠群聊转发和人工登记，很容易漏单或拖延。这套原型演示了从提交校验、金额路由判断到送达人工审批节点的完整流转过程。',
    approachSteps: [
      {
        title: '提交前先核验必填信息',
        detail: '自动检查金额、用途与凭证是否齐备，漏填时当场退回申请人补充，减少来回沟通。'
      },
      {
        title: '按规则自动匹配审批路径',
        detail: '演示中可以切换小额与大额两档采购单，直观对比系统如何路由给不同负责人。'
      },
      {
        title: '流转留痕，但不越权代批',
        detail: '每一步规则判定都写入运行日志，抵达审批节点后仍由对应负责人作出最终决定。'
      }
    ],
    scopes: [
      { title: '两档采购金额路径切换', detail: '对比 ¥3,200 与 ¥12,800 的审批分支路由', includedInDemo: true },
      { title: '分步模拟推进与日志同步', detail: '完整走通提交、校验、路由与抵达人工审批', includedInDemo: true },
      { title: '企业微信 / 钉钉通知对接', detail: '连接真实组织架构与消息卡片提醒', includedInDemo: false },
      { title: '退回、撤回与异常重试机制', detail: '覆盖实际审批中的撤回、加签与失败告警', includedInDemo: false }
    ],
    tabs: [
      { id: 'overview', label: '流程画布' },
      { id: 'runs', label: '运行记录' },
      { id: 'rules', label: '路由规则' }
    ],
    nextId: 'operations'
  }
};

export interface AgentQuestionPreset {
  id: string;
  tag: string;
  question: string;
  answerLead: string;
  bullets: readonly string[];
  sourceTitle: string;
  sourceVersion: string;
  sectionTitle: string;
  docHeading: string;
  quote: string;
  docContext: string;
  maintainer: string;
}

export const AGENT_PRESET_QUESTIONS: readonly AgentQuestionPreset[] = [
  {
    id: 'onboarding',
    tag: '新同事入职',
    question: '新同事入职第一周，需要完成哪些准备？',
    answerLead: '按内部入职指引，建议按顺序完成以下三件事：',
    bullets: [
      '开通工作账号，按岗位申请常用业务系统与资料目录权限。',
      '与直属负责人对齐第一周的任务清单和日常协作对接人。',
      '熟悉团队文档存放位置与常用沟通节奏，约一次简短的业务介绍。'
    ],
    sourceTitle: '团队入职指引',
    sourceVersion: 'v1.2 · 内部通用',
    sectionTitle: '第 2 节 · 入职第一周',
    docHeading: '入职第一周准备事项',
    quote: '入职第一周，请先完成工作账号与基础工具权限申请，并与直属负责人共同确认首周工作计划。',
    docContext:
      '权限开通遵循最小够用原则，如涉及特殊业务系统权限，由直属负责人确认后补充开通。',
    maintainer: '行政与协作负责人'
  },
  {
    id: 'kickoff',
    tag: '项目启动',
    question: '一个定制开发项目启动前，需要确认哪些事？',
    answerLead: '项目启动清单里列出了开工前必须对齐的三项内容：',
    bullets: [
      '明确本期要解决的核心问题、MVP 范围，以及暂时不做的边界。',
      '确认业务接口人、研发负责人与每周演示反馈节奏。',
      '约定交付清单、测试用的真实业务样本以及上线验收标准。'
    ],
    sourceTitle: '项目协作手册',
    sourceVersion: 'v1.4 · 交付规范',
    sectionTitle: '第 1 节 · 启动准备',
    docHeading: '项目启动前确认清单',
    quote: '启动项目前，应书面明确业务目标、接口人分工、本期边界与验收标准，并由双方负责人确认。',
    docContext:
      '把范围和验收标准在动工前落到纸面上，能减少开发过程中的理解偏差和返工成本。',
    maintainer: '项目交付负责人'
  },
  {
    id: 'quote-change',
    tag: '交期与报价变更',
    question: '客户临时改了交期或报价，流程怎么留痕？',
    answerLead: '涉及交期调整或金额变动时，需要完成以下留痕动作：',
    bullets: [
      '在原订单记录下新增变更备注，写清变动原因和客户确认依据。',
      '交期提前或报价变动超过约定幅度时，触发负责人二次复核。',
      '复核通过后同步更新排期视图，系统自动记录操作人与时间戳。'
    ],
    sourceTitle: '订单与变更管理规范',
    sourceVersion: 'v2.0 · 业务规则',
    sectionTitle: '第 4 节 · 变更留痕',
    docHeading: '交期与报价修改规范',
    quote: '任何影响交付时间或结算金额的修改，均不得仅在群聊口头确认，必须在系统记录中完成负责人复核留痕。',
    docContext:
      '变更记录直接挂在订单详情下面，跟单、财务和交付打开同一个页面就能看到最新版本。',
    maintainer: '运营与交付管理组'
  }
];

export interface WorkflowAmountPreset {
  id: 'small' | 'large';
  label: string;
  itemTitle: string;
  amountText: string;
  ruleMatch: string;
  approverTitle: string;
  approverRole: string;
}

export const WORKFLOW_PRESETS: Record<'small' | 'large', WorkflowAmountPreset> = {
  small: {
    id: 'small',
    label: '小额采购（¥3,200）',
    itemTitle: '办公外设与配件采购',
    amountText: '¥ 3,200.00',
    ruleMatch: '金额 ≤ ¥5,000',
    approverTitle: '部门负责人审批',
    approverRole: '部门负责人 · 待人工审批'
  },
  large: {
    id: 'large',
    label: '大额采购（¥12,800）',
    itemTitle: '云服务器年度续费',
    amountText: '¥ 12,800.00',
    ruleMatch: '金额 ＞ ¥5,000',
    approverTitle: '财务负责人审批',
    approverRole: '财务负责人 · 待人工审批'
  }
};
