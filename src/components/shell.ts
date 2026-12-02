import { initGlobalWebglStage } from './globalWebgl';
import { mountLiveVisuals } from './liveVisuals';

export { mountLiveVisuals };

/**
 * 全站 120fps 高级单色前端交互引擎：
 *   - 全屏 WebGL GLSL 光学流体与滚动编排舞台
 *   - 滚动驱动双向巨幕排版 ([data-scroll-x]) 与速度惯性物理 ([data-velocity-tilt])
 *   - 顶部极细银白阅读光束
 *   - 近场感应 1px 光学边框折射 + 3D 物理微倾
 *   - 磁吸弹性胶囊按钮 + 跟随坐标光幕扫掠 + 点击涟漪
 *   - 滚动视差深度引擎 ([data-parallax])
 *   - 滑动分段筛选器指示条 (initSlidingTabs)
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
 * 1. 全局近场光学边框追踪（鼠标在卡片之间移动也会点亮相邻 1px 银边）+ 3D 微倾
 */
export function initOpticalSurfaces(): void {
  if (!window.matchMedia('(pointer: fine)').matches) return;

  const surfaces = [...document.querySelectorAll<HTMLElement>('.void-card, .spec-strip')];
  if (surfaces.length === 0) return;

  let pointerX = -9999;
  let pointerY = -9999;
  let rafId = 0;

  const updateProximityGlow = () => {
    rafId = 0;
    const vh = window.innerHeight;
    for (let i = 0; i < surfaces.length; i++) {
      const el = surfaces[i];
      const rect = el.getBoundingClientRect();
      // 跳过屏幕外很远的元素，保持极低开销
      if (rect.bottom < -180 || rect.top > vh + 180) continue;

      const x = pointerX - rect.left;
      const y = pointerY - rect.top;
      el.style.setProperty('--gx', `${x.toFixed(0)}px`);
      el.style.setProperty('--gy', `${y.toFixed(0)}px`);
    }
  };

  window.addEventListener(
    'pointermove',
    (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProximityGlow);
      }
    },
    { passive: true }
  );

  // 为卡片注入克制的高质感 3D 物理微倾（±2.2deg，无粘滞感）
  surfaces.forEach((card) => {
    if (!card.classList.contains('void-card') || card.dataset.tiltReady === 'true') return;
    card.dataset.tiltReady = 'true';

    let rect: DOMRect | null = null;
    let tiltRaf = 0;
    let cx = 0;
    let cy = 0;

    card.addEventListener(
      'pointerenter',
      () => {
        rect = card.getBoundingClientRect();
        card.classList.add('is-tilting');
      },
      { passive: true }
    );

    card.addEventListener(
      'pointermove',
      (event) => {
        cx = event.clientX;
        cy = event.clientY;
        if (tiltRaf) return;
        tiltRaf = window.requestAnimationFrame(() => {
          tiltRaf = 0;
          if (!rect) rect = card.getBoundingClientRect();
          if (rect.width > 760) return;
          const nx = (cx - rect.left) / rect.width - 0.5;
          const ny = (cy - rect.top) / rect.height - 0.5;
          card.style.transform = `perspective(1100px) rotateX(${(-ny * 3.4).toFixed(2)}deg) rotateY(${(nx * 4.2).toFixed(2)}deg) translate3d(0, -2px, 0)`;
        });
      },
      { passive: true }
    );

    card.addEventListener(
      'pointerleave',
      () => {
        if (tiltRaf) {
          window.cancelAnimationFrame(tiltRaf);
          tiltRaf = 0;
        }
        rect = null;
        card.classList.remove('is-tilting');
        card.style.transform = '';
      },
      { passive: true }
    );
  });
}

/**
 * 2. 磁吸胶囊按钮 + 跟随坐标光幕 + 单色点击涟漪
 */
export function initMagneticPills(root: ParentNode = document): void {
  const isFine = window.matchMedia('(pointer: fine)').matches;
  const pills = root.querySelectorAll<HTMLElement>('.pill-btn, .pill-btn-solid');

  pills.forEach((btn) => {
    if (btn.dataset.magReady === 'true') return;
    btn.dataset.magReady = 'true';

    if (isFine) {
      let rect: DOMRect | null = null;

      btn.addEventListener(
        'pointerenter',
        () => {
          rect = btn.getBoundingClientRect();
          btn.classList.add('is-magnetic');
        },
        { passive: true }
      );

      btn.addEventListener(
        'pointermove',
        (event) => {
          if (!rect) rect = btn.getBoundingClientRect();
          const x = event.clientX - rect.left;
          const y = event.clientY - rect.top;
          btn.style.setProperty('--bx', `${x.toFixed(0)}px`);
          btn.style.setProperty('--by', `${y.toFixed(0)}px`);

          if (rect.width < 280) {
            const dx = x - rect.width / 2;
            const dy = y - rect.height / 2;
            btn.style.transform = `translate3d(${(dx * 0.14).toFixed(1)}px, ${(dy * 0.22).toFixed(1)}px, 0)`;
          }
        },
        { passive: true }
      );

      btn.addEventListener(
        'pointerleave',
        () => {
          rect = null;
          btn.classList.remove('is-magnetic');
          btn.style.transform = '';
        },
        { passive: true }
      );
    }

    btn.addEventListener('pointerdown', (event) => {
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 1.15;
      const ripple = document.createElement('span');
      ripple.className = 'mono-ripple';
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${event.clientX - rect.left}px`;
      ripple.style.top = `${event.clientY - rect.top}px`;
      btn.appendChild(ripple);
      window.setTimeout(() => ripple.remove(), 540);
    });
  });
}

/**
 * 3. 滚动驱动双向巨幕字带 + 滚动速度惯性物理 + 视差深度引擎
 */
export function initScrollParallax(): void {
  const parallaxEls = [...document.querySelectorAll<HTMLElement>('[data-parallax]')];
  const scrollXEls = [...document.querySelectorAll<HTMLElement>('[data-scroll-x]')];
  const velocityEls = [...document.querySelectorAll<HTMLElement>('[data-velocity-tilt]')];
  const gridWraps = [...document.querySelectorAll<HTMLElement>('.perspective-grid-wrap')];

  if (parallaxEls.length > 0 || scrollXEls.length > 0 || velocityEls.length > 0) {
    let lastY = window.scrollY;
    let smoothVel = 0;
    let running = false;

    const tickScrollPhysics = () => {
      const vh = window.innerHeight;
      const curY = window.scrollY;
      const deltaY = curY - lastY;
      lastY = curY;

      // 惯性速度阻尼
      smoothVel += (deltaY - smoothVel) * 0.14;
      if (Math.abs(smoothVel) < 0.05) smoothVel = 0;

      for (let i = 0; i < parallaxEls.length; i++) {
        const el = parallaxEls[i];
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -140 || rect.top > vh + 140) continue;
        const progress = (rect.top + rect.height * 0.5) / vh - 0.5;
        const speed = Number(el.dataset.parallax || 18);
        el.style.transform = `scale(1.06) translate3d(0, ${(-progress * speed * 2).toFixed(1)}px, 0)`;
      }

      for (let i = 0; i < scrollXEls.length; i++) {
        const el = scrollXEls[i];
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > vh + 200) continue;
        const progress = (rect.top + rect.height * 0.5) / vh - 0.5;
        const dir = Number(el.dataset.scrollX || 1);
        const shiftX = progress * dir * 160;
        el.style.transform = `translate3d(${shiftX.toFixed(1)}px, 0, 0)`;
      }

      if (velocityEls.length > 0) {
        const skew = Math.max(-2.6, Math.min(2.6, smoothVel * 0.07));
        for (let i = 0; i < velocityEls.length; i++) {
          velocityEls[i].style.transform = skew === 0 ? '' : `skewY(${skew.toFixed(2)}deg)`;
        }
      }

      if (Math.abs(smoothVel) > 0.05) {
        window.requestAnimationFrame(tickScrollPhysics);
      } else {
        running = false;
      }
    };

    const kick = () => {
      if (!running) {
        running = true;
        window.requestAnimationFrame(tickScrollPhysics);
      }
    };

    window.addEventListener('scroll', kick, { passive: true });
    tickScrollPhysics();
  }

  if (gridWraps.length > 0 && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener(
      'pointermove',
      (event) => {
        const nx = (event.clientX / Math.max(1, window.innerWidth) - 0.5) * 6;
        const ny = (event.clientY / Math.max(1, window.innerHeight) - 0.5) * 5;
        gridWraps.forEach((wrap) => {
          wrap.style.setProperty('--px', `${nx.toFixed(2)}deg`);
          wrap.style.setProperty('--py', `${ny.toFixed(2)}deg`);
        });
      },
      { passive: true }
    );
  }
}

/**
 * 4. 滑动分段筛选器指示条 (Apple / Linear Segmented Control)
 */
export function initSlidingTabs(container: HTMLElement | null): () => void {
  if (!container) return () => {};
  container.classList.add('sliding-tabs');

  let indicator = container.querySelector<HTMLElement>('.sliding-tabs-indicator');
  if (!indicator) {
    indicator = document.createElement('span');
    indicator.className = 'sliding-tabs-indicator';
    indicator.setAttribute('aria-hidden', 'true');
    container.prepend(indicator);
  }

  const sync = () => {
    const activeBtn = container.querySelector<HTMLElement>('button[data-active="true"]');
    if (!activeBtn || !indicator) {
      if (indicator) indicator.style.opacity = '0';
      return;
    }
    const containerRect = container.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    // 换行时回退为按元素定位
    indicator.style.opacity = '1';
    indicator.style.width = `${btnRect.width.toFixed(1)}px`;
    indicator.style.height = `${btnRect.height.toFixed(1)}px`;
    indicator.style.top = `${(btnRect.top - containerRect.top).toFixed(1)}px`;
    indicator.style.transform = `translate3d(${(btnRect.left - containerRect.left).toFixed(1)}px, 0, 0)`;
  };

  window.addEventListener('resize', sync, { passive: true });
  window.requestAnimationFrame(sync);
  return sync;
}

/**
 * 5. 滚动渐进揭示动画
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

function initTopReadingBeam(): void {
  let beam = document.getElementById('top-reading-beam');
  if (!beam) {
    beam = document.createElement('div');
    beam.id = 'top-reading-beam';
    beam.setAttribute('aria-hidden', 'true');
    document.body.prepend(beam);
  }

  let rafPending = false;
  const update = () => {
    rafPending = false;
    if (!beam || document.body.classList.contains('is-page-leaving')) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    beam.style.transform = `scaleX(${ratio.toFixed(4)})`;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!rafPending) {
        rafPending = true;
        window.requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
  update();
}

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
    const beam = document.getElementById('top-reading-beam');
    if (beam) beam.style.transform = 'scaleX(0.92)';
    document.body.classList.add('is-page-leaving');
    window.setTimeout(() => {
      window.location.href = targetUrl.href;
    }, 90);
  });
}

export function initShell(hasHeroEclipse = false): void {
  initGlobalWebglStage(hasHeroEclipse);
  initTopReadingBeam();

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
    mountLiveVisuals();
    initOpticalSurfaces();
    initMagneticPills();
    initScrollParallax();
    initScrollReveals();
  });
}
