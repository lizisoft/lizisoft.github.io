import '../styles/main.css';
import { initMagneticPills, initScrollReveals, initShell, mountLiveVisuals } from '../components/shell';
import { HOME_SERVICE_CARDS, SHOWCASE_SLIDES } from '../data/home';

function renderServiceGallery(): void {
  const grid = document.getElementById('moon-services-grid');
  if (!grid) return;

  grid.innerHTML = HOME_SERVICE_CARDS.map((card) => {
    const spanClass = card.wide ? 'md:col-span-3 aspect-[16/10]' : 'md:col-span-2 aspect-[4/3]';

    return `<a href="${card.href}" class="${spanClass} void-card reveal-target rounded-2xl block group">
      <div data-live-visual="${card.id}" data-live-inset-bottom="0.30" class="absolute inset-0 w-full h-full"></div>
      <div class="absolute inset-0 bg-gradient-to-t from-black via-black/65 to-transparent pointer-events-none"></div>
      <div class="absolute inset-x-0 bottom-0 p-6 sm:p-7 z-10 pointer-events-none">
        <p class="text-xs font-mono text-neutral-400">${card.index} · ${card.caption}</p>
        <h3 class="mt-2 text-lg sm:text-[21px] font-semibold tracking-tight text-white">${card.title}</h3>
      </div>
    </a>`;
  }).join('');
}

function initSplitShowcase(): void {
  const indicatorsEl = document.getElementById('showcase-indicators');
  const copyEl = document.getElementById('showcase-copy');
  const stageEl = document.getElementById('showcase-stage');
  const container = document.getElementById('moon-showcase');
  if (!indicatorsEl || !copyEl || !stageEl || !container) return;

  const slides = SHOWCASE_SLIDES;
  const DURATION_MS = 5500;

  let activeIdx = 0;
  let elapsedMs = 0;
  let lastTick = Date.now();
  let hovered = false;

  // 右侧：3 套实时运行的前端可视化业务引擎叠层切换
  stageEl.innerHTML = slides
    .map(
      (slide, idx) => `<div data-showcase-visual="${idx}" data-active="${idx === 0}" class="showcase-visual rounded-2xl overflow-hidden border border-white/[0.12]">
        <div data-live-visual="${slide.imageKey}" class="w-full h-full"></div>
      </div>`
    )
    .join('');

  indicatorsEl.innerHTML = slides
    .map(
      (slide, idx) => `<button
        type="button"
        role="tab"
        aria-label="${slide.title}"
        aria-selected="${idx === 0}"
        data-showcase-tab="${idx}"
        class="relative w-[3px] rounded-full bg-white/20 overflow-hidden transition-all duration-300 ${
          idx === 0 ? 'h-14' : 'h-5 hover:bg-white/40'
        }"
      >
        <span
          data-showcase-bar="${idx}"
          class="block w-full h-full bg-white origin-top"
          style="transform: scaleY(0)"
        ></span>
      </button>`
    )
    .join('');

  const visualEls = [...stageEl.querySelectorAll<HTMLElement>('[data-showcase-visual]')];
  const tabEls = [...indicatorsEl.querySelectorAll<HTMLButtonElement>('[data-showcase-tab]')];
  const barEls = [...indicatorsEl.querySelectorAll<HTMLElement>('[data-showcase-bar]')];

  const renderCopy = (index: number) => {
    const slide = slides[index] ?? slides[0];
    copyEl.innerHTML = `<div class="panel-morph-enter">
      <h3 class="text-3xl sm:text-[40px] font-semibold tracking-tight text-white leading-[1.18]">${slide.title}</h3>
      <p class="mt-5 text-sm sm:text-[15px] text-neutral-400 leading-[1.85] max-w-md">${slide.description}</p>
      <div class="mt-8">
        <a href="${slide.href}" class="pill-btn px-6 py-2.5 text-sm">${slide.ctaLabel}</a>
      </div>
    </div>`;
    initMagneticPills(copyEl);
  };

  const updateBars = (ratio: number) => {
    barEls.forEach((bar, idx) => {
      bar.style.transform = idx === activeIdx ? `scaleY(${Math.min(1, Math.max(0, ratio))})` : 'scaleY(0)';
    });
  };

  const goTo = (nextIdx: number) => {
    activeIdx = (nextIdx + slides.length) % slides.length;
    elapsedMs = 0;
    lastTick = Date.now();

    visualEls.forEach((el, idx) => {
      el.dataset.active = String(idx === activeIdx);
    });

    tabEls.forEach((tab, idx) => {
      const current = idx === activeIdx;
      tab.setAttribute('aria-selected', String(current));
      tab.className = `relative w-[3px] rounded-full bg-white/20 overflow-hidden transition-all duration-300 ${
        current ? 'h-14' : 'h-5 hover:bg-white/40'
      }`;
    });

    renderCopy(activeIdx);
    updateBars(0);
  };

  tabEls.forEach((tab, idx) => {
    tab.addEventListener('click', () => goTo(idx));
  });

  container.addEventListener('mouseenter', () => {
    hovered = true;
  });
  container.addEventListener('mouseleave', () => {
    hovered = false;
    lastTick = Date.now();
  });

  renderCopy(0);

  window.setInterval(() => {
    const now = Date.now();
    if (!hovered && !document.hidden) {
      elapsedMs += now - lastTick;
      if (elapsedMs >= DURATION_MS) {
        goTo(activeIdx + 1);
      } else {
        updateBars(elapsedMs / DURATION_MS);
      }
    }
    lastTick = now;
  }, 80);
}

renderServiceGallery();
initSplitShowcase();
mountLiveVisuals();
initShell(true);
initScrollReveals();
