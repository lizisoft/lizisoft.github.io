import { COPY_YEAR, SITE, type PageId } from '../data/site';

/**
 * 渲染克制高质感导航栏（Linear / Apple Pro 极简暗黑风格）
 */
export function renderHeader(activePage: PageId): string {
  const currentNavId = activePage === 'project' ? 'work' : activePage;
  const contactHref = activePage === 'about' ? '#contact' : 'about.html#contact';

  const desktopNav = SITE.nav
    .map((item) => {
      const isCurrent = item.id === currentNavId;
      return `<a href="${item.href}"${isCurrent ? ' aria-current="page"' : ''} class="relative inline-flex items-center h-[68px] px-1 text-[14px] transition-colors ${
        isCurrent
          ? 'text-white font-medium'
          : 'text-zinc-400 hover:text-zinc-100'
      }">${item.label}${
        isCurrent
          ? '<span aria-hidden="true" class="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#E4D5B7] rounded-full"></span>'
          : ''
      }</a>`;
    })
    .join('');

  const mobileNavLinks = SITE.nav
    .map((item) => {
      const isCurrent = item.id === currentNavId;
      return `<a href="${item.href}"${isCurrent ? ' aria-current="page"' : ''} class="block px-4 py-3.5 rounded-xl text-base transition-colors ${
        isCurrent
          ? 'text-white bg-white/[0.07] border border-white/10 font-medium'
          : 'text-zinc-400 hover:bg-white/[0.04] hover:text-white'
      }">${item.label}</a>`;
    })
    .join('');

  return `<a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-white focus:text-zinc-950 focus:text-sm focus:font-medium">跳至主要内容</a>
<div id="page-progress" aria-hidden="true" class="fixed top-0 left-0 right-0 h-[1.5px] origin-left scale-x-0 z-50 pointer-events-none"></div>
<header class="sticky top-0 z-40 h-[68px] bg-[#09090B]/85 backdrop-blur-xl border-b border-white/[0.07]">
  <div class="max-w-6xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
    <a href="index.html" aria-label="${SITE.brandName}首页" class="inline-flex items-center gap-3 shrink-0 group">
      <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#FAFAFA] text-[#09090B] font-bold text-sm tracking-tight transition-transform group-hover:scale-105">L</span>
      <span class="flex items-baseline gap-2">
        <span class="text-[15px] font-semibold tracking-tight text-white">${SITE.brandName}</span>
        <span class="hidden sm:inline text-[11px] font-medium text-zinc-500 tracking-wide">${SITE.brandEn}</span>
      </span>
    </a>

    <nav class="hidden md:flex items-center gap-8" aria-label="主导航">
      ${desktopNav}
    </nav>

    <div class="flex items-center gap-2.5 shrink-0">
      <button
        type="button"
        id="cmd-palette-trigger"
        aria-label="打开快捷导航 (Ctrl+K)"
        class="hidden sm:inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.09] text-xs text-zinc-400 hover:text-zinc-200 transition-colors"
      >
        <span>快捷导航</span>
        <kbd class="px-1.5 py-0.5 rounded bg-white/[0.06] font-mono text-[10px] text-zinc-300">⌘K</kbd>
      </button>

      <a href="${contactHref}" class="btn-fx btn-primary inline-flex items-center justify-center px-4 py-2 rounded-lg text-[13px] font-semibold whitespace-nowrap">
        <span>联系沟通</span>
      </a>

      <button type="button" id="menu-toggle" aria-label="打开菜单" aria-expanded="false" aria-controls="mobile-nav" class="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-zinc-300 hover:bg-white/[0.06] transition-colors">
        <svg id="menu-icon-open" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        <svg id="menu-icon-close" class="w-5 h-5 hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
    </div>
  </div>
</header>
<div id="mobile-nav" inert class="hidden fixed inset-x-0 top-[68px] bottom-0 z-30 bg-[#09090B]/98 backdrop-blur-xl border-t border-white/[0.07] overflow-y-auto md:hidden">
  <nav class="max-w-md mx-auto px-5 py-6 flex flex-col gap-2" aria-label="移动导航">
    ${mobileNavLinks}
    <div class="mt-6 pt-6 border-t border-white/[0.07] space-y-4">
      <a href="${contactHref}" class="btn-fx btn-primary block w-full text-center px-5 py-3 rounded-xl text-sm font-semibold">联系沟通</a>
      <div class="text-center text-xs text-zinc-400 space-y-1">
        <p>电话 / 微信：<a href="tel:${SITE.phoneRaw}" class="font-medium text-zinc-100 tabular-nums">${SITE.phoneDisplay}</a></p>
        <p>邮箱：${SITE.email}</p>
      </div>
    </div>
  </nav>
</div>`;
}

/**
 * 渲染克制的右下角快捷联系浮窗与 Ctrl+K 快捷导航面板
 */
function renderFloatingWidgets(activePage: PageId): string {
  const formHref = activePage === 'about' ? '#contact' : 'about.html#contact';
  return `
<!-- 右下角快捷联系浮窗 -->
<div id="quick-contact-widget" class="fixed bottom-5 right-5 z-40 flex flex-col items-end">
  <div
    id="quick-contact-panel"
    hidden
    role="dialog"
    aria-label="快捷联系栗子软件科技"
    class="hidden mb-2.5 w-72 sm:w-80 rounded-2xl bg-[#111216]/95 backdrop-blur-xl border border-white/[0.12] shadow-[0_24px_64px_rgba(0,0,0,0.85)] p-5 text-zinc-100"
  >
    <div class="flex items-start justify-between gap-2 pb-3.5 border-b border-white/[0.08]">
      <div>
        <p class="text-sm font-semibold text-white">直接联系工作室</p>
        <p class="text-xs text-zinc-400 mt-0.5">微信或电话直通产品与开发负责人</p>
      </div>
      <button
        type="button"
        id="quick-contact-close"
        aria-label="收起快捷联系"
        class="inline-flex items-center justify-center w-7 h-7 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors"
      >
        ✕
      </button>
    </div>

    <div class="mt-3.5 space-y-2.5 text-xs">
      <div class="rounded-xl bg-white/[0.03] border border-white/[0.07] p-3 flex items-center justify-between gap-2">
        <div>
          <p class="text-zinc-500">电话 / 微信同号</p>
          <p class="mt-0.5 text-sm font-semibold text-white tabular-nums">${SITE.phoneDisplay}</p>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            data-copy="${SITE.phoneRaw}"
            data-copy-label="复制微信"
            class="px-2.5 py-1.5 rounded-lg bg-white text-zinc-950 font-semibold hover:bg-zinc-200 transition-colors"
          >
            复制微信
          </button>
          <a
            href="tel:${SITE.phoneRaw}"
            class="px-2.5 py-1.5 rounded-lg bg-white/[0.06] border border-white/[0.1] text-zinc-200 hover:bg-white/[0.1] font-medium transition-colors"
          >
            拨打
          </a>
        </div>
      </div>

      <div class="rounded-xl bg-white/[0.03] border border-white/[0.07] p-3 flex items-center justify-between gap-2">
        <div class="min-w-0">
          <p class="text-zinc-500">联系邮箱</p>
          <p class="mt-0.5 text-xs font-medium text-zinc-100 truncate">${SITE.email}</p>
        </div>
        <button
          type="button"
          data-copy="${SITE.email}"
          data-copy-label="复制邮箱"
          class="px-2.5 py-1.5 rounded-lg bg-white/[0.06] border border-white/[0.1] text-zinc-200 hover:bg-white/[0.1] font-medium transition-colors shrink-0"
        >
          复制邮箱
        </button>
      </div>
    </div>

    <a
      href="${formHref}"
      id="quick-contact-form-link"
      class="mt-3.5 btn-fx btn-primary flex items-center justify-center gap-1.5 w-full px-4 py-2.5 rounded-xl text-xs font-semibold"
    >
      <span>在线填写需求单</span>
      <span aria-hidden="true">→</span>
    </a>
  </div>

  <button
    type="button"
    id="quick-contact-toggle"
    aria-expanded="false"
    aria-controls="quick-contact-panel"
    class="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#16181F]/95 hover:bg-[#1F212B] border border-white/[0.14] text-zinc-100 text-xs sm:text-[13px] font-medium shadow-[0_12px_32px_rgba(0,0,0,0.65)] backdrop-blur-md transition-all"
  >
    <span class="w-1.5 h-1.5 rounded-full bg-[#E4D5B7]"></span>
    <span>微信 / 电话咨询</span>
  </button>
</div>

<!-- 快捷导航面板 (Ctrl+K / ⌘K) -->
<div
  id="cmd-palette-modal"
  hidden
  role="dialog"
  aria-modal="true"
  aria-label="快捷导航"
  class="hidden fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 bg-black/70 backdrop-blur-sm p-4"
>
  <div class="w-full max-w-lg rounded-2xl bg-[#111216] border border-white/[0.12] shadow-[0_30px_80px_rgba(0,0,0,0.85)] overflow-hidden">
    <div class="px-5 py-3.5 border-b border-white/[0.08] flex items-center justify-between gap-3">
      <span class="text-xs font-medium text-zinc-400">快捷导航 · 按 ESC 关闭</span>
      <button type="button" id="cmd-palette-close" class="px-2 py-0.5 rounded bg-white/[0.06] text-[11px] font-mono text-zinc-300 hover:text-white">ESC</button>
    </div>
    <div class="p-2.5 space-y-1 text-sm">
      <a href="index.html" class="flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-white/[0.06] text-zinc-200 hover:text-white transition-colors">
        <span>首页 · 工作室概览与五大业务</span>
        <span class="text-xs text-zinc-500">→</span>
      </a>
      <a href="capabilities.html" class="flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-white/[0.06] text-zinc-200 hover:text-white transition-colors">
        <span>核心业务 · 产品规划 / 官网 / 小程序 / 后台 / AI</span>
        <span class="text-xs text-zinc-500">→</span>
      </a>
      <a href="work.html" class="flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-white/[0.06] text-zinc-200 hover:text-white transition-colors">
        <span>方案原型 · 在线试用典型业务系统</span>
        <span class="text-xs text-zinc-500">→</span>
      </a>
      <a href="project.html?project=operations" class="flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-white/[0.06] text-zinc-200 hover:text-white transition-colors">
        <span>交互原型试用 · 业务后台 / 知识 Agent / 审批流</span>
        <span class="text-xs text-zinc-500">→</span>
      </a>
      <a href="about.html#contact" class="flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-white/[0.06] text-zinc-200 hover:text-white transition-colors">
        <span>关于我们与需求咨询</span>
        <span class="text-xs text-zinc-500">→</span>
      </a>
      <div class="pt-2 mt-2 border-t border-white/[0.07]">
        <button type="button" data-copy="${SITE.phoneRaw}" data-copy-label="复制微信号：${SITE.phoneDisplay}" class="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-white/[0.06] text-[#E4D5B7] font-medium transition-colors text-left">
          <span>复制微信号 / 电话：${SITE.phoneDisplay}</span>
          <span class="text-xs font-mono text-zinc-400">复制</span>
        </button>
      </div>
    </div>
  </div>
</div>`;
}

/**
 * 渲染简洁极简暗黑页脚
 */
export function renderFooter(activePage: PageId): string {
  const isCompact = activePage === 'about';
  const year = COPY_YEAR;
  const widgetHtml = renderFloatingWidgets(activePage);

  if (isCompact) {
    return `<footer class="bg-[#09090B] border-t border-white/[0.07]">
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
    <p>© ${year} ${SITE.brandName} · 经营主体：${SITE.legalEntity}</p>
    <div class="flex items-center gap-6">
      <nav class="flex items-center gap-5 text-zinc-400" aria-label="页脚导航">
        <a href="index.html" class="hover:text-white transition-colors">首页</a>
        <a href="capabilities.html" class="hover:text-white transition-colors">核心业务</a>
        <a href="work.html" class="hover:text-white transition-colors">方案原型</a>
      </nav>
      <button type="button" data-back-top class="text-zinc-400 hover:text-white font-medium transition-colors">回到顶部 ↑</button>
    </div>
  </div>
</footer>
${widgetHtml}`;
  }

  const navLinks = SITE.nav
    .map(
      (item) =>
        `<li><a href="${item.href}" class="text-sm text-zinc-400 hover:text-white transition-colors">${item.label}</a></li>`
    )
    .join('');

  return `<footer class="bg-[#09090B] border-t border-white/[0.07]">
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
    <div class="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.07]">
      <div class="md:col-span-5 space-y-4">
        <div class="flex items-center gap-2.5">
          <span class="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#FAFAFA] text-[#09090B] font-bold text-sm">L</span>
          <span class="text-[15px] font-semibold text-white">${SITE.brandName}</span>
        </div>
        <p class="text-sm text-zinc-400 leading-relaxed max-w-sm">
          以产品思维驱动的全栈软件与 AI 开发工作室。产品设计与全栈开发合二为一，提供从需求梳理、MVP 规划到研发上线的端到端落地服务。
        </p>
        <p class="text-xs text-zinc-500">工商经营主体：${SITE.legalEntity}</p>
      </div>

      <div class="md:col-span-3">
        <h2 class="text-xs font-semibold uppercase tracking-wider text-zinc-300">站内导航</h2>
        <ul class="mt-4 space-y-2.5">
          ${navLinks}
        </ul>
      </div>

      <div class="md:col-span-4">
        <h2 class="text-xs font-semibold uppercase tracking-wider text-zinc-300">联系方式</h2>
        <div class="mt-4 space-y-3 text-sm">
          <div class="flex items-center justify-between gap-3">
            <span class="text-zinc-400">电话 / 微信：<a href="tel:${SITE.phoneRaw}" class="font-medium text-zinc-100 tabular-nums hover:text-white">${SITE.phoneDisplay}</a></span>
            <button type="button" data-copy="${SITE.phoneRaw}" data-copy-label="复制微信号" class="text-xs font-medium text-[#E4D5B7] hover:text-white shrink-0">复制微信号</button>
          </div>
          <div class="flex items-center justify-between gap-3">
            <span class="text-zinc-400 truncate">邮箱：<a href="mailto:${SITE.email}" class="font-medium text-zinc-100 hover:text-white">${SITE.email}</a></span>
            <button type="button" data-copy="${SITE.email}" data-copy-label="复制邮箱" class="text-xs font-medium text-[#E4D5B7] hover:text-white shrink-0">复制邮箱</button>
          </div>
          <p id="footer-copy-status" role="status" aria-live="polite" class="text-xs text-emerald-400 min-h-[1rem]"></p>
        </div>
      </div>
    </div>

    <div class="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
      <p>© ${year} ${SITE.brandName} · ${SITE.legalEntity}</p>
      <button type="button" data-back-top class="text-zinc-400 hover:text-white font-medium transition-colors">回到顶部 ↑</button>
    </div>
  </div>
</footer>
${widgetHtml}`;
}
