# 栗子软件科技官网（定兴县栗子软件科技店）

栗子软件科技是一家以产品思维驱动的全栈软件与 AI 开发工作室。创始人兼具产品经理与全栈工程师双背景，专注服务初创团队、成长型企业及独立品牌，提供从需求梳理、MVP 规划到研发上线的端到端数字化落地服务。

线上地址：<https://lizisoft.github.io/>

## 核心业务范围

1. **产品梳理与原型规划**：商业需求拆解、功能优先级裁剪、MVP（最小可行性产品）架构设计，帮客户把模糊想法变成可落地的产品方案。
2. **Web 官网与互动应用**：注重转化路径与用户体验的企业官网、产品展示页及 Web 应用。
3. **小程序定制开发**：微信 / 支付宝小程序，覆盖交易闭环、预约服务、工具类及私域增长场景。
4. **业务后台与管理系统**：贴合真实业务流的企业 ERP / CRM、数据看板、SaaS 后台及接口集成。
5. **AI Agent 与工作流自动化**：围绕业务降本增效定制大模型智能体、企业知识库及自动化工具。

## 技术架构

- **Vite 6 + TypeScript + Tailwind CSS v4** 多页静态应用（MPA）
- 构建配置 `base: './'`，支持 GitHub Pages 零服务器托管，所有字体与视觉资源均本地打包、国内网络直连无阻碍
- 共享 Header / Footer 通过 [vite.config.ts](vite.config.ts) 在构建期直接注入 HTML

## 本地开发与校验

```sh
npm install
npm run dev
npm run typecheck
npm run build
npm run check
npm run preview
```

在 Windows PowerShell 中如遇执行策略限制，可改用 `npm.cmd` 与 `npx.cmd`。
