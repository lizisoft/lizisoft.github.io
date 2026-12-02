import { COPY_YEAR, SITE, type PageId } from '../data/site';

/**
 * 渲染「光蚀栗实」矢量品牌徽标（方案 A 图标）
 */
function renderBrandMark(sizeClass: string, maskId: string): string {
  return `<svg aria-hidden="true" class="${sizeClass} text-white shrink-0 transition-transform duration-300 group-hover:scale-105" viewBox="0 0 32 32" fill="none">
  <defs>
    <mask id="${maskId}">
      <rect width="32" height="32" fill="white"/>
      <path d="M4 13.2L28 8.2" stroke="black" stroke-width="2.1"/>
      <path d="M4 19.2L28 14.2" stroke="black" stroke-width="2.1"/>
      <path d="M5 25.0L27 20.4" stroke="black" stroke-width="1.9"/>
    </mask>
  </defs>
  <path mask="url(#${maskId})" d="M16 3.5C17.4 6.2 26.5 11.4 26.5 19.2C26.5 24.9 22 28.5 16 28.5C10 28.5 5.5 24.9 5.5 19.2C5.5 11.4 14.6 6.2 16 3.5Z" fill="currentColor"/>
</svg>`;
}

/**
 * 渲染宽字距现代几何黑体 + 英文副标字标（方案 B 字体排版）
 */
function renderBrandWordmark(size: 'sm' | 'md' = 'sm'): string {
  if (size === 'md') {
    return `<span class="flex flex-col leading-none">
  <span class="text-[15px] font-semibold tracking-[0.15em] text-white">${SITE.brandName}</span>
  <span class="mt-[4px] text-[9.5px] font-normal tracking-[0.26em] text-neutral-500 uppercase">LIZI STUDIO</span>
</span>`;
  }
  return `<span class="flex flex-col leading-none">
  <span class="text-[14px] font-semibold tracking-[0.14em] text-white">${SITE.brandName}</span>
  <span class="mt-[3px] text-[9px] font-normal tracking-[0.25em] text-neutral-500 uppercase">LIZI STUDIO</span>
</span>`;
}

/**
 * 渲染 Moonshot 级极简无边框透明顶部导航栏（零按钮堆砌、纯粹留白）
 */
export function renderHeader(activePage: PageId): string {
  const currentNavId = activePage === 'project' ? 'work' : activePage;

  const desktopNav = SITE.nav
    .map((item) => {
      const isCurrent = item.id === currentNavId;
      return `<a href="${item.href}"${isCurrent ? ' aria-current="page"' : ''} class="text-[14px] tracking-wide transition-colors ${
        isCurrent ? 'text-white font-medium' : 'text-neutral-400 hover:text-white'
      }">${item.label}</a>`;
    })
    .join('');

  const mobileNavLinks = SITE.nav
    .map((item) => {
      const isCurrent = item.id === currentNavId;
      return `<a href="${item.href}"${isCurrent ? ' aria-current="page"' : ''} class="block py-4 text-lg border-b border-white/[0.08] transition-colors ${
        isCurrent ? 'text-white font-medium' : 'text-neutral-400 hover:text-white'
      }">${item.label}</a>`;
    })
    .join('');

  return `<a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-white focus:text-black focus:text-sm focus:font-medium">跳至主要内容</a>
<header class="moon-header sticky top-0 z-40 h-[72px]">
  <div class="max-w-[1200px] mx-auto h-full px-6 sm:px-10 flex items-center justify-between gap-8">
    <a href="index.html" aria-label="${SITE.brandName}首页" class="inline-flex items-center gap-3 shrink-0 group">
      ${renderBrandMark('w-[26px] h-[26px]', 'lizi-mark-header')}
      ${renderBrandWordmark('sm')}
    </a>

    <nav class="hidden md:flex items-center gap-9" aria-label="主导航">
      ${desktopNav}
      <a href="${activePage === 'about' ? '#contact' : 'about.html#contact'}" class="text-[14px] tracking-wide text-neutral-400 hover:text-white transition-colors">联系合作</a>
    </nav>

    <button type="button" id="menu-toggle" aria-label="打开菜单" aria-expanded="false" aria-controls="mobile-nav" class="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full text-neutral-300 hover:text-white transition-colors">
      <svg id="menu-icon-open" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 8h16M4 16h16"/></svg>
      <svg id="menu-icon-close" class="w-5 h-5 hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
    </button>
  </div>
</header>
<div id="mobile-nav" inert class="hidden fixed inset-x-0 top-[72px] bottom-0 z-30 bg-black/98 backdrop-blur-xl overflow-y-auto md:hidden">
  <nav class="max-w-md mx-auto px-6 py-8 flex flex-col" aria-label="移动导航">
    ${mobileNavLinks}
    <a href="${activePage === 'about' ? '#contact' : 'about.html#contact'}" class="block py-4 text-lg text-neutral-300 hover:text-white">联系合作</a>
    <div class="mt-10 text-xs text-neutral-500 space-y-2">
      <p>微信 / 电话：<a href="tel:${SITE.phoneRaw}" class="text-neutral-200 tabular-nums">${SITE.phoneDisplay}</a></p>
      <p>邮箱：${SITE.email}</p>
    </div>
  </nav>
</div>`;
}

/**
 * 渲染 Moonshot 同款底部地平线银光极简页脚（零右下角悬浮球遮挡）
 */
export function renderFooter(_activePage: PageId): string {
  const year = COPY_YEAR;

  return `<footer class="moon-footer-glow bg-black pt-20 pb-10 border-t border-white/[0.08]">
  <div class="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-10">
    <div class="grid grid-cols-1 md:grid-cols-12 gap-12 pb-20">
      <div class="md:col-span-5 space-y-5">
        <a href="index.html" class="inline-flex items-center gap-3 group">
          ${renderBrandMark('w-7 h-7', 'lizi-mark-footer')}
          ${renderBrandWordmark('md')}
        </a>
        <p class="text-xs sm:text-[13px] text-neutral-500 leading-relaxed max-w-xs">
          以产品思维驱动的全栈软件与 AI 开发工作室。<br />
          从需求梳理、MVP 规划到研发上线，端到端落地。
        </p>

        <!-- 极简圆形快捷联系图标 -->
        <div class="pt-2 flex items-center gap-2.5">
          <button
            type="button"
            data-copy="${SITE.phoneRaw}"
            data-copy-label="微"
            title="复制微信号：${SITE.phoneDisplay}"
            aria-label="复制微信号 ${SITE.phoneDisplay}"
            class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.08] hover:bg-white hover:text-black text-neutral-300 text-xs font-medium transition-colors"
          >
            微
          </button>
          <a
            href="tel:${SITE.phoneRaw}"
            title="拨打电话：${SITE.phoneDisplay}"
            aria-label="拨打电话 ${SITE.phoneDisplay}"
            class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.08] hover:bg-white hover:text-black text-neutral-300 text-xs font-medium transition-colors"
          >
            电
          </a>
          <button
            type="button"
            data-copy="${SITE.email}"
            data-copy-label="邮"
            title="复制邮箱：${SITE.email}"
            aria-label="复制邮箱 ${SITE.email}"
            class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.08] hover:bg-white hover:text-black text-neutral-300 text-xs font-medium transition-colors"
          >
            邮
          </button>
        </div>
        <p id="footer-copy-status" role="status" aria-live="polite" class="text-xs text-neutral-400 min-h-[1rem]"></p>
      </div>

      <div class="md:col-span-2">
        <h2 class="text-xs font-medium text-neutral-500">核心业务</h2>
        <ul class="mt-5 space-y-3.5 text-sm text-neutral-300 whitespace-nowrap">
          <li><a href="capabilities.html#product" class="hover:text-white transition-colors">产品与原型</a></li>
          <li><a href="capabilities.html#web" class="hover:text-white transition-colors">Web 官网</a></li>
          <li><a href="capabilities.html#miniprogram" class="hover:text-white transition-colors">小程序定制</a></li>
          <li><a href="capabilities.html#system" class="hover:text-white transition-colors">业务后台</a></li>
          <li><a href="capabilities.html#ai" class="hover:text-white transition-colors">AI 与自动化</a></li>
        </ul>
      </div>

      <div class="md:col-span-2">
        <h2 class="text-xs font-medium text-neutral-500">解决方案</h2>
        <ul class="mt-5 space-y-3.5 text-sm text-neutral-300 whitespace-nowrap">
          <li><a href="project.html?project=operations" class="hover:text-white transition-colors">客户与订单后台</a></li>
          <li><a href="project.html?project=miniprogram" class="hover:text-white transition-colors">商业小程序</a></li>
          <li><a href="project.html?project=agent" class="hover:text-white transition-colors">AI 知识与客服</a></li>
          <li><a href="project.html?project=workflow" class="hover:text-white transition-colors">审批与自动化</a></li>
        </ul>
      </div>

      <div class="md:col-span-3">
        <h2 class="text-xs font-medium text-neutral-500">工作室</h2>
        <ul class="mt-5 space-y-3.5 text-sm text-neutral-300">
          <li><a href="about.html" class="hover:text-white transition-colors">关于我们</a></li>
          <li><a href="about.html#contact" class="hover:text-white transition-colors">预约沟通</a></li>
          <li><a href="tel:${SITE.phoneRaw}" class="tabular-nums text-neutral-400 hover:text-white transition-colors">${SITE.phoneDisplay}</a></li>
          <li><a href="mailto:${SITE.email}" class="text-neutral-400 hover:text-white transition-colors">${SITE.email}</a></li>
        </ul>
      </div>
    </div>

    <div class="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
      <p>© ${year} ${SITE.brandName} · ${SITE.legalEntity}</p>
      <button type="button" data-back-top class="text-neutral-400 hover:text-white transition-colors">回到顶部 ↑</button>
    </div>
  </div>
</footer>`;
}
