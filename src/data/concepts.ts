import serviceAiImg from '../assets/images/service-ai.jpg';
import serviceMiniprogramImg from '../assets/images/service-miniprogram.jpg';
import serviceProductImg from '../assets/images/service-product.jpg';
import serviceSystemImg from '../assets/images/service-system.jpg';

export type SolutionId = 'operations' | 'miniprogram' | 'agent' | 'workflow';

export interface SolutionSpec {
  id: SolutionId;
  index: string;
  title: string;
  shortName: string;
  categoryTag: string;
  filterCategory: 'system' | 'miniprogram' | 'ai' | 'workflow';
  serviceKey: 'system' | 'miniprogram' | 'ai';
  image: string;
  imageAlt: string;
  oneLiner: string;
  audience: string;
  outcome: string;
  cycle: string;
  beforeItems: readonly string[];
  afterItems: readonly string[];
  usageSteps: readonly { step: string; title: string; detail: string }[];
  deliverables: readonly { title: string; detail: string }[];
  nextId: SolutionId;
}

export const SOLUTIONS: Record<SolutionId, SolutionSpec> = {
  operations: {
    id: 'operations',
    index: '01',
    title: '客户订单与业务管理后台',
    shortName: '客户与订单后台',
    categoryTag: '业务后台',
    filterCategory: 'system',
    serviceKey: 'system',
    image: serviceSystemImg,
    imageAlt: '客户订单与业务管理后台视觉图',
    oneLiner: '把微信群派活和零散 Excel 收进同一套后台，客户跟进、订单进度和业绩汇总一屏看清。',
    audience: '贸易、服务、项目交付等成长型团队',
    outcome: '进度透明、减少漏单错单',
    cycle: '通常 3 ~ 5 周上线首版',
    beforeItems: [
      '客户报价、交期改动全在微信群里口头沟通，事后翻不到记录',
      '销售、跟单、财务各维护一张 Excel，月底对账经常对不上',
      '老板想看当前哪些订单快超期，必须挨个找负责人问一遍'
    ],
    afterItems: [
      '所有客户资料、订单状态和变更记录集中在同一套后台，随时可查',
      '不同岗位只看自己权限内的数据，跟单改了状态，财务和交付同步可见',
      '老板打开手机或电脑就能看清待处理订单、回款进度和团队产出'
    ],
    usageSteps: [
      {
        step: '01',
        title: '客户与订单统一建档',
        detail: '销售录入客户需求与报价，自动生成订单编号，告别不同表格来回复制粘贴。'
      },
      {
        step: '02',
        title: '节点推进自动留痕',
        detail: '发货、改期、验收每一步点一下确认，系统自动记下操作人和时间，责任一目了然。'
      },
      {
        step: '03',
        title: '经营看板实时汇总',
        detail: '自动统计本月成交、在途订单与异常提醒，不用再等财务和运营手工拼报表。'
      }
    ],
    deliverables: [
      { title: '贴合业务的定制后台', detail: '按您现有的表格字段和流转习惯定制，员工上手零负担' },
      { title: '多角色权限管理', detail: '老板、主管、销售、财务分级授权，核心客户资料不外泄' },
      { title: '数据导出与接口对接', detail: '支持一键导出 Excel，并可按需打通企业微信、钉钉提醒' },
      { title: '独立部署与操作交接', detail: '部署上线后提供清晰使用指南，并协助团队平稳切入日常使用' }
    ],
    nextId: 'miniprogram'
  },
  miniprogram: {
    id: 'miniprogram',
    index: '02',
    title: '微信 / 支付宝商业小程序',
    shortName: '商业小程序',
    categoryTag: '小程序定制',
    filterCategory: 'miniprogram',
    serviceKey: 'miniprogram',
    image: serviceMiniprogramImg,
    imageAlt: '微信与支付宝商业小程序定制视觉图',
    oneLiner: '在微信里直接跑通展示、预约下单、在线支付与会员复购，把流量沉淀在自己的私域里。',
    audience: '独立品牌、本地服务、消费零售与私域运营团队',
    outcome: '成交路径更短、客户留存更高',
    cycle: '通常 3 ~ 6 周上架首版',
    beforeItems: [
      '客户加了微信还得反复发图文介绍、手动登记预约时间，容易流失',
      '用通用模板小程序功能臃肿、界面千篇一律，拉低品牌质感',
      '平台抽佣越来越高，老客户复购缺少自己的会员和优惠触达渠道'
    ],
    afterItems: [
      '客户点开小程序就能浏览商品或服务、选时间直接下单付款，全程自助',
      '视觉与交互按品牌调性定制，下单路径极简，明显提升转化率',
      '订单、会员积分、优惠券和消息提醒统一在后台管理，老客复购更省心'
    ],
    usageSteps: [
      {
        step: '01',
        title: '扫码即用，无需下载',
        detail: '客户从公众号、微信群或朋友圈点开即进首页，快速看懂核心商品与服务。'
      },
      {
        step: '02',
        title: '在线预约或直接成交',
        detail: '选规格、挑时段、微信一键支付，订单实时推送到商家后台与微信提醒。'
      },
      {
        step: '03',
        title: '核销履约与会员复购',
        detail: '到店扫码核销或在线发货，自动累计会员权益，支持老带新与券包回访。'
      }
    ],
    deliverables: [
      { title: '微信 / 支付宝小程序端', detail: '按品牌风格定制页面，覆盖核心下单、预约或工具使用闭环' },
      { title: '配套商家运营后台', detail: '商品上下架、订单处理、核销统计与会员管理一站搞定' },
      { title: '支付与消息接口打通', detail: '完整接入微信支付、授权登录与订单状态订阅消息' },
      { title: '全流程协助提审上架', detail: '协助完成资质配置、审核提交与上线后的首轮调优' }
    ],
    nextId: 'agent'
  },
  agent: {
    id: 'agent',
    index: '03',
    title: '企业 AI 知识库与客服助手',
    shortName: 'AI 知识与客服',
    categoryTag: 'AI 落地应用',
    filterCategory: 'ai',
    serviceKey: 'ai',
    image: serviceAiImg,
    imageAlt: '企业 AI 知识库与客服助手视觉图',
    oneLiner: '把产品手册、报价规则和公司制度装进专属 AI 助手，员工和客户随时问、秒出准确答案。',
    audience: '产品线多、新人培养慢、重复答疑耗时的企业',
    outcome: '减少 70%+ 重复问询、统一对外口径',
    cycle: '通常 2 ~ 4 周上线首版',
    beforeItems: [
      '产品资料和制度散落在不同文件夹和聊天记录里，新人根本找不到最新版',
      '老员工和主管每天反复回答相同的业务、报价和售后问题，精力被切碎',
      '直接用公共大模型容易胡说八道，不敢拿来回复真实客户或查内部规范'
    ],
    afterItems: [
      '只基于公司确认过的最新文档作答，每条回答都附上对应的文件出处方便核对',
      '不同部门只查自己有权看的内容，薪资、底价等敏感资料严格隔离',
      '遇到资料里没写或需要特批报价的情况，直接提示并转人工处理，不越权乱承诺'
    ],
    usageSteps: [
      {
        step: '01',
        title: '导入公司现有资料',
        detail: '把平时用的产品说明书、PDF 手册、常见问题表和制度文档直接同步进知识库。'
      },
      {
        step: '02',
        title: '像聊微信一样直接提问',
        detail: '员工或客服直接问“这款产品保修怎么算”“大单怎么申请折扣”，几秒拿到标准答复。'
      },
      {
        step: '03',
        title: '核对来源，放心使用',
        detail: '每条回复标注引用的文档名称和章节，点开即可核对原文，资料更新后回复自动同步。'
      }
    ],
    deliverables: [
      { title: '专属企业知识库后台', detail: '支持随时上传、更新和停用文档，维护成本极低' },
      { title: '可控的 AI 问答与客服助手', detail: '紧扣内部资料回答，减少幻觉，关键问题支持转人工' },
      { title: '分岗位文档可见权限', detail: '按部门与角色隔离查阅范围，保障商业资料安全' },
      { title: '多端接入与样本调优', detail: '可嵌入官网、内部后台或企业微信，用真实问题逐条测试验收' }
    ],
    nextId: 'workflow'
  },
  workflow: {
    id: 'workflow',
    index: '04',
    title: '日常审批与跨工具自动化',
    shortName: '审批与自动化',
    categoryTag: '工作流自动化',
    filterCategory: 'workflow',
    serviceKey: 'ai',
    image: serviceProductImg,
    imageAlt: '日常审批与跨工具自动化视觉图',
    oneLiner: '打通表单、表格、业务后台和微信提醒，让采购审批、数据汇总和异常通知自动流转。',
    audience: '每天大量手工导表、群里催审批、跨软件搬数据的团队',
    outcome: '解放重复人工、流程不再卡壳漏单',
    cycle: '通常 1 ~ 3 周落地见效',
    beforeItems: [
      '采购、报销或用印申请靠群里发消息，漏填凭证来回返工，不知道卡在谁手里',
      '表单收上来的线索或订单，每天还得安排专人手工一条条录入另一个系统',
      '客户超期未跟进、库存低于警戒线全靠人工肉眼盯，发现时往往已经晚了'
    ],
    afterItems: [
      '提交申请时自动核对必填项和凭证，漏填当场提醒补齐，不浪费审批人时间',
      '按金额大小、部门或业务类型自动路由给对应负责人，审批结果同步写回台账',
      '跨工具数据定时或实时同步，遇到异常情况第一时间推送消息提醒人工介入'
    ],
    usageSteps: [
      {
        step: '01',
        title: '梳理最费人工的环节',
        detail: '不用推翻您现有的工具，先挑出每天最耗时的 1~2 条重复流程作为切入点。'
      },
      {
        step: '02',
        title: '设定清晰流转规则',
        detail: '比如“5000 元以下部门主管批、以上财务和老板批”“新线索 10 分钟自动分配提醒”。'
      },
      {
        step: '03',
        title: '自动执行，人工兜底',
        detail: '系统 24 小时按规则自动跑通同步与提醒，最终审批拍板和异常处理始终由人掌控。'
      }
    ],
    deliverables: [
      { title: '自动化流程搭建与联调', detail: '把您现有的表单、表格、后台与企业微信/钉钉串成自动链路' },
      { title: '条件分支与审批路由', detail: '按金额、类型或状态自动分发任务，全程保留流转记录' },
      { title: '异常告警与人工兜底', detail: '遇到漏填、超时或接口异常第一时间通知责任人，绝不静默丢单' },
      { title: '规则文档与交接培训', detail: '交付清晰配置说明，后续微调规则简单透明' }
    ],
    nextId: 'operations'
  }
};

export const SOLUTION_LIST: readonly SolutionSpec[] = [
  SOLUTIONS.operations,
  SOLUTIONS.miniprogram,
  SOLUTIONS.agent,
  SOLUTIONS.workflow
];
