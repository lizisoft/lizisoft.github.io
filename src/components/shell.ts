import { initParticleStage, setParticleForm } from './particleStage';

export { setParticleForm };

/**
 * 复制文本到剪贴板，优先 Clipboard API，并在非安全上下文回退到 execCommand
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;';
  document.body.appendChild(textarea);

  const previouslyFocused = document.activeElement as HTMLElement | null;
  textarea.select();
  textarea.setSelectionRange(0, textarea.value.length);

  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  }

  textarea.remove();
  previouslyFocused?.focus({ preventScroll: true });
  return copied;
}

let toastTimer: number | undefined;

/**
 * 弹出克制的顶部悬浮通知胶囊
 */
export function showToast(message: string): void {
  let toast = document.getElementById('lizi-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'lizi-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }

  toast.innerHTML = `<div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#16181F]/95 text-zinc-100 text-xs sm:text-[13px] font-medium shadow-[0_12px_36px_rgba(0,0,0,0.65)] backdrop-blur-xl border border-white/[0.14]">
    <span class="inline-flex items-center justify-center w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 text-[11px] font-bold">✓</span>
    <span>${message}</span>
  </div>`;

  toast.classList.add('is-visible');
  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast?.classList.remove('is-visible');
  }, 2400);
}

/**
 * 为卡片注入极其细腻的银白聚光灯追踪（零布局抖动，RAF 节流）
 */
export function enhanceSpotlightCards(root: ParentNode = document): void {
  const cards = root.querySelectorAll<HTMLElement>('.studio-card');
  if (!window.matchMedia('(pointer: fine)').matches) return;

  cards.forEach((card) => {
    if (card.dataset.spotlightReady === 'true') return;
    card.dataset.spotlightReady = 'true';

    let cachedRect: DOMRect | null = null;
    let rafId = 0;
    let lastX = 0;
    let lastY = 0;

    card.addEventListener(
      'pointerenter',
      () => {
        cachedRect = card.getBoundingClientRect();
      },
      { passive: true }
    );

    card.addEventListener(
      'pointermove',
      (event) => {
        lastX = event.clientX;
        lastY = event.clientY;
        if (rafId) return;
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          if (!cachedRect) cachedRect = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${(lastX - cachedRect.left).toFixed(0)}px`);
          card.style.setProperty('--my', `${(lastY - cachedRect.top).toFixed(0)}px`);
        });
      },
      { passive: true }
    );

    card.addEventListener(
      'pointerleave',
      () => {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        cachedRect = null;
      },
      { passive: true }
    );
  });
}

/**
 * 滚动渐进揭示动画
 */
export function initScrollReveals(): void {
  const targets = document.querySelectorAll<HTMLElement>('.reveal-target');
  if (!('IntersectionObserver' in window) || targets.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.04, rootMargin: '0px 0px 60px 0px' }
  );

  targets.forEach((el, index) => {
    if (el.dataset.revealReady === 'true') return;
    el.dataset.revealReady = 'true';
    el.style.setProperty('--reveal-delay', `${(index % 4) * 55}ms`);
    el.classList.add('reveal-item');

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 60 && rect.bottom > 0) {
      el.classList.add('is-revealed');
    } else {
      observer.observe(el);
    }
  });
}

/**
 * 极轻量的站内平滑切页过渡（无夸张弹窗遮罩）
 */
function initPageTransitions(): void {
  window.addEventListener('pageshow', () => {
    document.body.classList.remove('is-page-leaving');
  });

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    const anchor = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href]');
    if (!anchor) return;

    const rawHref = anchor.getAttribute('href') ?? '';
    if (
      !rawHref ||
      rawHref.startsWith('#') ||
      rawHref.startsWith('mailto:') ||
      rawHref.startsWith('tel:') ||
      rawHref.startsWith('javascript:') ||
      anchor.target === '_blank' ||
      anchor.hasAttribute('download')
    ) {
      return;
    }

    let targetUrl: URL;
    try {
      targetUrl = new URL(anchor.href, window.location.href);
    } catch {
      return;
    }

    if (targetUrl.origin !== window.location.origin) return;
    if (targetUrl.pathname === window.location.pathname && targetUrl.search === window.location.search && targetUrl.hash) {
      return;
    }
    if (targetUrl.href === window.location.href) return;

    event.preventDefault();
    const progressBar = document.getElementById('page-progress');
    if (progressBar) {
      progressBar.style.transform = 'scaleX(0.85)';
    }
    document.body.classList.add('is-page-leaving');
    window.setTimeout(() => {
      window.location.href = targetUrl.href;
    }, 80);
  });
}

/**
 * 全局 Ctrl+K / ⌘K 快捷导航
 */
function initCommandPalette(): void {
  const trigger = document.getElementById('cmd-palette-trigger');
  const modal = document.getElementById('cmd-palette-modal');
  const closeBtn = document.getElementById('cmd-palette-close');
  if (!modal) return;

  const setOpen = (open: boolean) => {
    modal.hidden = !open;
    modal.classList.toggle('hidden', !open);
  };

  trigger?.addEventListener('click', () => setOpen(modal.hidden));
  closeBtn?.addEventListener('click', () => setOpen(false));
  modal.addEventListener('click', (event) => {
    if (event.target === modal) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      setOpen(modal.hidden);
    } else if (event.key === 'Escape' && !modal.hidden) {
      setOpen(false);
    }
  });
}

/**
 * 初始化全站共享交互
 */
export function initShell(initialParticleForm = 0): void {
  initParticleStage(initialParticleForm);
  initCommandPalette();

  const menuToggle = document.getElementById('menu-toggle') as HTMLButtonElement | null;
  const mobileNav = document.getElementById('mobile-nav');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');

  const setMenuOpen = (open: boolean) => {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
    mobileNav.classList.toggle('hidden', !open);
    mobileNav.inert = !open;
    document.body.classList.toggle('overflow-hidden', open);
    iconOpen?.classList.toggle('hidden', open);
    iconClose?.classList.toggle('hidden', !open);
  };

  menuToggle?.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isOpen);
  });

  mobileNav?.addEventListener('click', (event) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest('a')) setMenuOpen(false);
  });

  const desktopQuery = window.matchMedia('(min-width: 768px)');
  desktopQuery.addEventListener?.('change', (event) => {
    if (event.matches) setMenuOpen(false);
  });

  // 右下角快捷联系浮窗
  const quickWidget = document.getElementById('quick-contact-widget');
  const quickToggle = document.getElementById('quick-contact-toggle') as HTMLButtonElement | null;
  const quickPanel = document.getElementById('quick-contact-panel');
  const quickClose = document.getElementById('quick-contact-close');
  const quickFormLink = document.getElementById('quick-contact-form-link');

  const setQuickOpen = (open: boolean) => {
    if (!quickToggle || !quickPanel) return;
    quickToggle.setAttribute('aria-expanded', String(open));
    quickPanel.hidden = !open;
    quickPanel.classList.toggle('hidden', !open);
  };

  quickToggle?.addEventListener('click', () => {
    const isOpen = quickToggle.getAttribute('aria-expanded') === 'true';
    setQuickOpen(!isOpen);
  });

  quickClose?.addEventListener('click', () => {
    setQuickOpen(false);
    quickToggle?.focus({ preventScroll: true });
  });

  quickFormLink?.addEventListener('click', () => setQuickOpen(false));

  document.addEventListener('click', (event) => {
    if (!quickWidget || !quickToggle || quickToggle.getAttribute('aria-expanded') !== 'true') return;
    const target = event.target as Node | null;
    if (target && !quickWidget.contains(target)) {
      setQuickOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (menuToggle?.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        menuToggle.focus();
      }
      if (quickToggle?.getAttribute('aria-expanded') === 'true') {
        setQuickOpen(false);
        quickToggle.focus({ preventScroll: true });
      }
    }
  });

  // 顶部阅读进度条
  const progressBar = document.getElementById('page-progress');
  let rafPending = false;
  const updateProgress = () => {
    if (progressBar && !document.body.classList.contains('is-page-leaving')) {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
    }
    rafPending = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(updateProgress);
      }
    },
    { passive: true }
  );
  updateProgress();

  document.querySelectorAll<HTMLButtonElement>('[data-back-top]').forEach((button) => {
    button.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  const footerStatus = document.getElementById('footer-copy-status');
  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const value = button.dataset.copy ?? '';
      if (!value) return;
      const defaultLabel = button.dataset.copyLabel || button.textContent || '复制';
      const copied = await copyToClipboard(value);

      if (copied) {
        button.textContent = '已复制 ✓';
        showToast(`已复制到剪贴板：${value}`);
        if (footerStatus) {
          footerStatus.textContent = `已复制到剪贴板：${value}`;
        }
        window.setTimeout(() => {
          button.textContent = defaultLabel;
        }, 2200);
      } else if (footerStatus) {
        footerStatus.textContent = `请手动复制：${value}`;
      }
    });
  });

  initPageTransitions();
  window.requestAnimationFrame(() => {
    enhanceSpotlightCards();
    initScrollReveals();
  });
}
