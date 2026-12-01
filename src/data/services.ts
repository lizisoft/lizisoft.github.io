import type { ServiceKey } from './home';

export interface CoreServiceSpec {
  id: ServiceKey;
  number: string;
  title: string;
  summary: string;
  points: readonly string[];
  serviceQuery: ServiceKey;
}

export const CORE_SERVICES: readonly CoreServiceSpec[] = [
  {
    id: 'product',
    number: '01',
    title: '产品梳理与原型规划',
    summary: '商业需求拆解、功能优先级裁剪与 MVP 架构设计，把模糊想法变成可落地的产品方案。',
    points: ['需求拆解与伪需求裁剪', 'MVP 架构与核心交互原型', '需求评审同步技术评估'],
    serviceQuery: 'product'
  },
  {
    id: 'web',
    number: '02',
    title: 'Web 官网与互动应用',
    summary: '注重转化路径与用户体验的企业官网、产品展示页及定制 Web 应用。',
    points: ['清晰的信息结构与转化路径', '桌面与移动端一致的高级体验', '轻量加载与工程化部署'],
    serviceQuery: 'web'
  },
  {
    id: 'miniprogram',
    number: '03',
    title: '小程序定制开发',
    summary: '微信与支付宝小程序定制，覆盖交易闭环、预约服务、工具类及私域增长场景。',
    points: ['交易闭环与在线预约核销', '会员私域与复购增长链路', '配套后台与审核上架交付'],
    serviceQuery: 'miniprogram'
  },
  {
    id: 'system',
    number: '04',
    title: '业务后台与管理系统',
    summary: '贴合真实业务流的企业 ERP/CRM、数据看板、SaaS 后台及第三方接口集成。',
    points: ['贴合团队真实流程定制模块', '按部门与角色精细控制权限', '数据看板与既有系统接口打通'],
    serviceQuery: 'system'
  },
  {
    id: 'ai',
    number: '05',
    title: 'AI Agent 与工作流自动化',
    summary: '围绕业务降本增效定制大模型智能体、企业知识库及自动化工具。',
    points: ['企业知识库问答与原文溯源', '业务场景智能体与内容起草', '跨工具审批与自动化流转'],
    serviceQuery: 'ai'
  }
];
