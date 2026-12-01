import '../styles/main.css';
import { enhanceSpotlightCards, initScrollReveals, initShell, setParticleForm } from '../components/shell';
import { CONCEPTS } from '../data/concepts';

function renderCards(): void {
  const grid = document.getElementById('work-cards-grid');
  if (!grid) return;

  const list = [CONCEPTS.operations, CONCEPTS.agent, CONCEPTS.workflow];
  grid.innerHTML = list
    .map(
      (item, idx) => `<article data-category="${item.filterCategory}" data-particle-idx="${idx}" class="studio-card reveal-target group rounded-2xl overflow-hidden flex flex-col justify-between">
        <div class="relative z-10">
          <a href="project.html?project=${item.id}" class="block overflow-hidden bg-[#0B0C10] border-b border-white/[0.07]">
            <img src="${item.image}" alt="${item.imageAlt}" class="w-full aspect-video object-cover group-hover:scale-[1.03] transition-transform duration-500 block" />
          </a>
          <div class="p-6">
            <p class="text-xs text-zinc-400">
              <span class="font-mono text-[#E4D5B7]">0${idx + 1}</span>
              <span class="mx-1.5">·</span>
              <span>${item.categoryTag}</span>
            </p>
            <h2 class="mt-2 text-lg font-semibold text-white">
              <a href="project.html?project=${item.id}" class="hover:text-[#E4D5B7] transition-colors">${item.name} · ${item.subtitle}</a>
            </h2>
            <p class="mt-2.5 text-sm text-zinc-400 leading-[1.75]">${item.shortSummary}</p>
          </div>
        </div>

        <div class="relative z-10 px-6 pb-6 pt-2">
          <a href="project.html?project=${item.id}" class="inline-flex items-center gap-1.5 text-sm font-medium text-[#E4D5B7] hover:text-white transition-colors">
            <span>在线试用原型</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </article>`
    )
    .join('');

  grid.querySelectorAll<HTMLElement>('[data-particle-idx]').forEach((card) => {
    card.addEventListener('mouseenter', () => {
      setParticleForm(Number(card.dataset.particleIdx ?? 0));
    });
  });
}

function initFilters(): void {
  const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-filter]')];
  const cards = [...document.querySelectorAll<HTMLElement>('[data-category]')];
  const empty = document.getElementById('work-empty');
  const grid = document.getElementById('work-cards-grid');

  const filterFormMap: Record<string, number> = {
    all: 2,
    system: 0,
    ai: 1,
    workflow: 2
  };

  const applyFilter = (filter: string) => {
    setParticleForm(filterFormMap[filter] ?? 2);

    buttons.forEach((button) => {
      const active = button.dataset.filter === filter;
      button.setAttribute('aria-pressed', String(active));
      button.className = active
        ? 'px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors bg-white text-zinc-950'
        : 'px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors bg-white/[0.04] text-zinc-400 hover:text-white border border-white/[0.08]';
    });

    let visibleCount = 0;
    cards.forEach((card) => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.hidden = !show;
      if (show) {
        visibleCount += 1;
        card.classList.remove('panel-morph-enter');
        void card.offsetWidth;
        card.classList.add('panel-morph-enter');
      }
    });

    if (grid) {
      grid.className =
        visibleCount === 1
          ? 'grid grid-cols-1 md:grid-cols-2 gap-6'
          : 'grid grid-cols-1 lg:grid-cols-3 gap-6';
    }
    if (empty) {
      empty.hidden = visibleCount !== 0;
    }
  };

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      applyFilter(button.dataset.filter ?? 'all');
    });
  });
}

renderCards();
initFilters();
initShell(2);
enhanceSpotlightCards();
initScrollReveals();
