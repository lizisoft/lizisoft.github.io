import '../styles/main.css';
import serviceAiImg from '../assets/images/service-ai.jpg';
import serviceMiniprogramImg from '../assets/images/service-miniprogram.jpg';
import serviceProductImg from '../assets/images/service-product.jpg';
import serviceSystemImg from '../assets/images/service-system.jpg';
import serviceWebImg from '../assets/images/service-web.jpg';
import {
  enhanceSpotlightCards,
  initScrollReveals,
  initShell,
  setParticleForm
} from '../components/shell';
import {
  HERO_CAROUSEL_SLIDES,
  HOME_PROCESS_STEPS,
  HOME_SCENARIOS,
  HOME_SERVICES,
  WHY_US_COMPARE,
  type HomeScenarioId,
  type ServiceKey
} from '../data/home';

const SERVICE_IMAGES: Record<ServiceKey, { src: string; alt: string }> = {
  product: { src: serviceProductImg, alt: '产品梳理与 MVP 架构设计暗黑立体视觉' },
  web: { src: serviceWebImg, alt: 'Web 官网与互动应用暗黑玻璃层级视觉' },
  miniprogram: { src: serviceMiniprogramImg, alt: '微信与支付宝小程序定制开发视觉' },
  system: { src: serviceSystemImg, alt: '业务后台与企业管理系统模块化视觉' },
  ai: { src: serviceAiImg, alt: 'AI Agent 与工作流自动化节点视觉' }
};

const SCENARIO_IMAGES: Record<HomeScenarioId, { src: string; alt: string }> = {
  operations: { src: serviceSystemImg, alt: '业务后台与订单协同系统视觉' },
  agent: { src: serviceAiImg, alt: '企业知识库 AI Agent 视觉' },
  workflow: { src: serviceProductImg, alt: '审批工作流与规则编排视觉' }
};

function initHeroCarousel(): void {
  const viewport = document.getElementById('hero-carousel-viewport');
  const caption = document.getElementById('hero-carousel-caption');
  const tabsContainer = document.getElementById('hero-carousel-tabs');
  if (!viewport || !caption || !tabsContainer) return;

  const slides = HERO_CAROUSEL_SLIDES;
  const SLIDE_DURATION_MS = 4000;

  let activeIndex = 0;
  let isHoverPaused = false;
  let elapsedMs = 0;
  let lastTickTime = Date.now();

  const computeSlideState = (idx: number, current: number): 'active' | 'prev' | 'next' | 'hidden' => {
    if (idx === current) return 'active';
    if (idx === (current - 1 + slides.length) % slides.length) return 'prev';
    if (idx === (current + 1) % slides.length) return 'next';
    return 'hidden';
  };

  viewport.innerHTML = `
    ${slides
      .map((slide, idx) => {
        const img = SERVICE_IMAGES[slide.id];
        const state = computeSlideState(idx, 0);
        return `<div
          data-carousel-slide="${idx}"
          data-state="${state}"
          aria-hidden="${state !== 'active'}"
          class="showcase-slide"
        >
          <img src="${img.src}" alt="${img.alt}" class="w-full h-full object-cover block" />
          <div class="absolute inset-0 bg-gradient-to-t from-[#0B0C10]/70 via-transparent to-[#0B0C10]/20 pointer-events-none"></div>
          <div class="absolute inset-x-0 top-0 p-4 flex items-center justify-between gap-2 pointer-events-none">
            <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B0C10]/80 backdrop-blur-md border border-white/[0.12] text-xs font-medium text-zinc-200">
              <span class="font-mono text-[#E4D5B7]">${slide.indexLabel}</span>
              <span>${slide.shortTab}</span>
            </span>
            <span class="hidden sm:inline-flex items-center px-3 py-1 rounded-full bg-[#0B0C10]/75 backdrop-blur-md border border-white/[0.08] text-[11px] text-zinc-300">
              ${slide.tag}
            </span>
          </div>
        </div>`;
      })
      .join('')}
    <button
      type="button"
      id="hero-carousel-prev"
      aria-label="上一项业务"
      class="absolute left-3 top-1/2 -translate-y-1/2 z-30 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#0B0C10]/80 hover:bg-white hover:text-zinc-950 text-zinc-200 border border-white/[0.14] backdrop-blur-md transition-colors"
    >
      <svg class="w-4 h-4" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z" clip-rule="evenodd"/></svg>
    </button>
    <button
      type="button"
      id="hero-carousel-next"
      aria-label="下一项业务"
      class="absolute right-3 top-1/2 -translate-y-1/2 z-30 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#0B0C10]/80 hover:bg-white hover:text-zinc-950 text-zinc-200 border border-white/[0.14] backdrop-blur-md transition-colors"
    >
      <svg class="w-4 h-4" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clip-rule="evenodd"/></svg>
    </button>
  `;

  tabsContainer.innerHTML = slides
    .map(
      (slide, idx) => `<button
        type="button"
        role="tab"
        id="hero-slide-tab-${idx}"
        aria-selected="${idx === 0}"
        data-carousel-tab="${idx}"
        class="relative px-1.5 py-3 sm:px-3 text-center transition-colors overflow-hidden focus-visible:z-10 ${
          idx === 0 ? 'bg-white/[0.06] text-white font-medium' : 'text-zinc-500 hover:bg-white/[0.03] hover:text-zinc-200'
        }"
      >
        <span class="block text-[11px] sm:text-xs truncate">${slide.shortTab}</span>
        <span aria-hidden="true" class="absolute inset-x-0 bottom-0 h-[2px] bg-white/[0.06]">
          <span
            data-carousel-progress="${idx}"
            class="block h-full bg-[#E4D5B7] origin-left"
            style="transform: scaleX(0)"
          ></span>
        </span>
      </button>`
    )
    .join('');

  const slideEls = [...viewport.querySelectorAll<HTMLElement>('[data-carousel-slide]')];
  const tabEls = [...tabsContainer.querySelectorAll<HTMLButtonElement>('[data-carousel-tab]')];
  const progressEls = [...tabsContainer.querySelectorAll<HTMLElement>('[data-carousel-progress]')];

  const renderCaption = (index: number) => {
    const slide = slides[index] ?? slides[0];
    caption.innerHTML = `<div class="panel-morph-enter flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div class="min-w-0">
        <div class="flex items-center gap-2.5">
          <h2 class="text-[15px] sm:text-base font-semibold text-white truncate">${slide.title}</h2>
          <span class="text-xs font-mono text-zinc-500 shrink-0">${slide.indexLabel} / 0${slides.length}</span>
        </div>
        <p class="mt-1 text-xs sm:text-[13px] text-zinc-400 line-clamp-2">${slide.summary}</p>
      </div>
      <a
        href="${slide.href}"
        class="inline-flex items-center gap-1 text-xs sm:text-[13px] font-medium text-[#E4D5B7] hover:text-white transition-colors shrink-0"
      >
        <span>${slide.ctaLabel}</span>
        <span aria-hidden="true">→</span>
      </a>
    </div>`;
  };

  const updateProgressBars = (ratio: number) => {
    progressEls.forEach((bar, idx) => {
      bar.style.transform = idx === activeIndex ? `scaleX(${Math.min(1, Math.max(0, ratio))})` : 'scaleX(0)';
    });
  };

  const goToSlide = (nextIdx: number) => {
    activeIndex = (nextIdx + slides.length) % slides.length;
    elapsedMs = 0;
    lastTickTime = Date.now();
    setParticleForm(activeIndex);

    slideEls.forEach((el, idx) => {
      const state = computeSlideState(idx, activeIndex);
      el.dataset.state = state;
      el.setAttribute('aria-hidden', String(state !== 'active'));
    });

    tabEls.forEach((tab, idx) => {
      const current = idx === activeIndex;
      tab.setAttribute('aria-selected', String(current));
      tab.className = `relative px-1.5 py-3 sm:px-3 text-center transition-colors overflow-hidden focus-visible:z-10 ${
        current ? 'bg-white/[0.06] text-white font-medium' : 'text-zinc-500 hover:bg-white/[0.03] hover:text-zinc-200'
      }`;
    });

    renderCaption(activeIndex);
    updateProgressBars(0);
  };

  renderCaption(0);

  document.getElementById('hero-carousel-prev')?.addEventListener('click', () => goToSlide(activeIndex - 1));
  document.getElementById('hero-carousel-next')?.addEventListener('click', () => goToSlide(activeIndex + 1));

  tabEls.forEach((tab, idx) => {
    tab.addEventListener('click', () => goToSlide(idx));
    tab.addEventListener('keydown', (event) => {
      let targetIdx = idx;
      if (event.key === 'ArrowRight') targetIdx = (idx + 1) % slides.length;
      else if (event.key === 'ArrowLeft') targetIdx = (idx - 1 + slides.length) % slides.length;
      else if (event.key === 'Home') targetIdx = 0;
      else if (event.key === 'End') targetIdx = slides.length - 1;
      else return;
      event.preventDefault();
      goToSlide(targetIdx);
      tabEls[targetIdx]?.focus();
    });
  });

  let pointerStartX: number | null = null;
  viewport.addEventListener('pointerdown', (event) => {
    pointerStartX = event.clientX;
  });
  viewport.addEventListener('pointerup', (event) => {
    if (pointerStartX === null) return;
    const deltaX = event.clientX - pointerStartX;
    pointerStartX = null;
    if (Math.abs(deltaX) > 40) {
      goToSlide(deltaX < 0 ? activeIndex + 1 : activeIndex - 1);
    }
  });

  viewport.addEventListener('mouseenter', () => {
    isHoverPaused = true;
  });
  viewport.addEventListener('mouseleave', () => {
    isHoverPaused = false;
    lastTickTime = Date.now();
  });

  window.setInterval(() => {
    const now = Date.now();
    if (!isHoverPaused && !document.hidden) {
      elapsedMs += now - lastTickTime;
      if (elapsedMs >= SLIDE_DURATION_MS) {
        goToSlide(activeIndex + 1);
      } else {
        updateProgressBars(elapsedMs / SLIDE_DURATION_MS);
      }
    }
    lastTickTime = now;
  }, 80);
}

function renderServices(): void {
  const container = document.getElementById('home-services-grid');
  if (!container) return;

  container.innerHTML = HOME_SERVICES.map((item) => {
    const spanClass = item.featured ? 'md:col-span-3' : 'md:col-span-2';
    return `<article class="${spanClass} studio-card reveal-target rounded-2xl p-6 sm:p-7 flex flex-col justify-between group">
      <div class="relative z-10">
        <div class="flex items-center justify-between">
          <span class="text-xs font-mono text-[#E4D5B7]">${item.number}</span>
          <a href="${item.href}" aria-label="了解${item.title}" class="text-zinc-500 group-hover:text-white transition-colors text-sm">↗</a>
        </div>
        <h3 class="mt-4 text-lg sm:text-[19px] font-semibold tracking-tight text-white">
          <a href="${item.href}" class="hover:text-[#E4D5B7] transition-colors">${item.title}</a>
        </h3>
        <p class="mt-2.5 text-sm text-zinc-400 leading-[1.75]">${item.summary}</p>
      </div>

      <div class="relative z-10 mt-6 pt-4 border-t border-white/[0.06] flex flex-wrap gap-2">
        ${item.tags
          .map(
            (tag) =>
              `<span class="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.06] text-[11px] text-zinc-300">${tag}</span>`
          )
          .join('')}
      </div>
    </article>`;
  }).join('');
}

function renderWhyCompare(): void {
  const container = document.getElementById('why-compare-list');
  if (!container) return;

  container.innerHTML = WHY_US_COMPARE.map(
    (row, idx) => `<div class="studio-card reveal-target rounded-2xl p-5 sm:p-6">
      <div class="relative z-10">
        <div class="flex items-center gap-2.5 text-xs font-medium text-zinc-400">
          <span class="font-mono text-[#E4D5B7]">0${idx + 1}</span>
          <span>${row.topic}</span>
        </div>
        <div class="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="rounded-xl bg-white/[0.02] border border-white/[0.05] p-4">
            <p class="text-[11px] font-medium text-zinc-500">传统外包常见情况</p>
            <p class="mt-1.5 text-xs sm:text-[13px] text-zinc-400 leading-relaxed">${row.traditional}</p>
          </div>
          <div class="rounded-xl bg-white/[0.05] border border-white/[0.12] p-4">
            <p class="text-[11px] font-medium text-[#E4D5B7]">栗子软件科技的做法</p>
            <p class="mt-1.5 text-xs sm:text-[13px] text-zinc-100 leading-relaxed">${row.lizi}</p>
          </div>
        </div>
      </div>
    </div>`
  ).join('');
}

function initScenarioTabs(): void {
  const tabs = [...document.querySelectorAll<HTMLButtonElement>('[data-scene-tab]')];
  const progressBars = [...document.querySelectorAll<HTMLElement>('[data-scene-progress]')];
  const panel = document.getElementById('home-scenario-panel');
  if (!panel || tabs.length === 0) return;

  const scenarioOrder: readonly HomeScenarioId[] = ['operations', 'agent', 'workflow'];
  const SCENARIO_DURATION_MS = 5000;
  let activeId: HomeScenarioId = 'operations';
  let scenarioHovered = false;
  let scenarioElapsed = 0;
  let scenarioLastTick = Date.now();

  const updateScenarioProgress = (ratio: number) => {
    progressBars.forEach((bar) => {
      bar.style.transform =
        bar.dataset.sceneProgress === activeId ? `scaleX(${Math.min(1, Math.max(0, ratio))})` : 'scaleX(0)';
    });
  };

  const renderPanel = (id: HomeScenarioId) => {
    const spec = HOME_SCENARIOS[id];
    const visual = SCENARIO_IMAGES[id];

    panel.setAttribute('aria-labelledby', `scene-tab-${id}`);
    panel.innerHTML = `<div class="panel-morph-enter grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
      <div class="lg:col-span-5">
        <h3 class="text-xl sm:text-2xl font-semibold text-white leading-snug">${spec.title}</h3>
        <p class="mt-3 text-sm text-zinc-400 leading-[1.75]">${spec.description}</p>
        <ul class="mt-5 space-y-2.5">
          ${spec.points
            .map(
              (point) => `<li class="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                <span aria-hidden="true" class="text-[#E4D5B7] mt-0.5 shrink-0">—</span>
                <span>${point}</span>
              </li>`
            )
            .join('')}
        </ul>
        <div class="mt-7">
          <a href="${spec.demoHref}" class="btn-fx btn-primary inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold">
            <span>${spec.demoLabel}</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <div class="lg:col-span-7">
        <div class="rounded-xl overflow-hidden bg-[#0B0C10] border border-white/[0.08]">
          <img src="${visual.src}" alt="${visual.alt}" class="w-full aspect-video object-cover block" />
        </div>
      </div>
    </div>`;
  };

  const selectTab = (id: HomeScenarioId) => {
    activeId = id;
    scenarioElapsed = 0;
    scenarioLastTick = Date.now();

    tabs.forEach((tab) => {
      const active = tab.dataset.sceneTab === id;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      tab.className = active
        ? 'relative overflow-hidden px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors bg-white text-zinc-950'
        : 'relative overflow-hidden px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors bg-white/[0.04] text-zinc-400 hover:text-white border border-white/[0.08]';
    });
    updateScenarioProgress(0);
    renderPanel(id);
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      const id = tab.dataset.sceneTab as HomeScenarioId | undefined;
      if (id) selectTab(id);
    });
    tab.addEventListener('keydown', (event) => {
      let nextIdx = index;
      if (event.key === 'ArrowRight') nextIdx = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') nextIdx = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') nextIdx = 0;
      else if (event.key === 'End') nextIdx = tabs.length - 1;
      else return;
      event.preventDefault();
      const targetTab = tabs[nextIdx];
      const id = targetTab?.dataset.sceneTab as HomeScenarioId | undefined;
      if (targetTab && id) {
        selectTab(id);
        targetTab.focus();
      }
    });
  });

  panel.addEventListener('mouseenter', () => {
    scenarioHovered = true;
  });
  panel.addEventListener('mouseleave', () => {
    scenarioHovered = false;
    scenarioLastTick = Date.now();
  });

  window.setInterval(() => {
    const now = Date.now();
    if (!scenarioHovered && !document.hidden) {
      scenarioElapsed += now - scenarioLastTick;
      if (scenarioElapsed >= SCENARIO_DURATION_MS) {
        const currentIdx = scenarioOrder.indexOf(activeId);
        const nextId = scenarioOrder[(currentIdx + 1) % scenarioOrder.length] ?? 'operations';
        selectTab(nextId);
      } else {
        updateScenarioProgress(scenarioElapsed / SCENARIO_DURATION_MS);
      }
    }
    scenarioLastTick = now;
  }, 80);

  selectTab('operations');
}

function renderProcessSteps(): void {
  const list = document.getElementById('home-process-list');
  if (!list) return;

  list.innerHTML = HOME_PROCESS_STEPS.map(
    (item) => `<li class="studio-card reveal-target rounded-2xl p-6">
      <div class="relative z-10">
        <span class="inline-block text-xs font-mono text-[#E4D5B7]">${item.step}</span>
        <h3 class="mt-3 text-base font-semibold text-white">${item.title}</h3>
        <p class="mt-2 text-sm text-zinc-400 leading-[1.7]">${item.description}</p>
      </div>
    </li>`
  ).join('');
}

initHeroCarousel();
renderServices();
renderWhyCompare();
initScenarioTabs();
renderProcessSteps();
initShell(0);
enhanceSpotlightCards();
initScrollReveals();
