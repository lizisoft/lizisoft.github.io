/**
 * 复制文本到剪贴板，优先 Clipboard API，非安全上下文回退 execCommand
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
 * 极简悬浮提示胶囊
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

  toast.innerHTML = `<div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#141414]/95 text-white text-xs font-medium border border-white/15 backdrop-blur-md">
    <span>${message}</span>
  </div>`;

  toast.classList.add('is-visible');
  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast?.classList.remove('is-visible');
  }, 2400);
}

/**
 * 滚动优雅揭示动画（Moonshot 同款沉稳淡入上移）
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
    { threshold: 0.01, rootMargin: '0px 0px 220px 0px' }
  );

  targets.forEach((el, index) => {
    if (el.dataset.revealReady === 'true') return;
    el.dataset.revealReady = 'true';
    el.style.setProperty('--reveal-delay', `${(index % 3) * 55}ms`);
    el.classList.add('reveal-item');

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 220 && rect.bottom > 0) {
      el.classList.add('is-revealed');
    } else {
      observer.observe(el);
    }
  });
}

/**
 * 轻量切页淡出过渡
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
    document.body.classList.add('is-page-leaving');
    window.setTimeout(() => {
      window.location.href = targetUrl.href;
    }, 85);
  });
}

/**
 * 初始化全站共享交互（极简、零冗余）
 */
export function initShell(): void {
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
    setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
  });

  mobileNav?.addEventListener('click', (event) => {
    if ((event.target as HTMLElement | null)?.closest('a')) setMenuOpen(false);
  });

  window.matchMedia('(min-width: 768px)').addEventListener?.('change', (event) => {
    if (event.matches) setMenuOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuToggle?.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  document.querySelectorAll<HTMLButtonElement>('[data-back-top]').forEach((button) => {
    button.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  });

  const footerStatus = document.getElementById('footer-copy-status');
  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const value = button.dataset.copy ?? '';
      if (!value) return;
      const defaultLabel = button.dataset.copyLabel || button.textContent || '复制';
      const copied = await copyToClipboard(value);
      if (copied) {
        if (defaultLabel.length > 2) button.textContent = '已复制';
        showToast(`已复制：${value}`);
        if (footerStatus) footerStatus.textContent = `已复制到剪贴板：${value}`;
        window.setTimeout(() => {
          button.textContent = defaultLabel;
        }, 2000);
      } else if (footerStatus) {
        footerStatus.textContent = `请手动复制：${value}`;
      }
    });
  });

  initPageTransitions();
  window.requestAnimationFrame(() => {
    initScrollReveals();
  });
}
