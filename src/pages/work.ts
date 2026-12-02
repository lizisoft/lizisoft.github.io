import '../styles/main.css';
import { initScrollReveals, initShell, initSlidingTabs, mountLiveVisuals } from '../components/shell';
import { SOLUTION_LIST } from '../data/concepts';

function renderCards(): void {
  const grid = document.getElementById('work-cards-grid');
  if (!grid) return;

  grid.innerHTML = SOLUTION_LIST.map(
    (item) => `<article data-category="${item.filterCategory}" class="void-card reveal-target rounded-2xl overflow-hidden group">
      <a href="project.html?project=${item.id}" class="block relative aspect-[16/10] bg-black overflow-hidden">
        <div data-live-visual="${item.visualKind}" data-live-inset-bottom="0.38" class="absolute inset-0 w-full h-full"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent pointer-events-none"></div>
        <div class="absolute inset-x-0 bottom-0 p-6 sm:p-8 z-10 pointer-events-none">
          <div class="flex items-center justify-between gap-4 text-xs text-neutral-400">
            <span>${item.index} · ${item.categoryTag}</span>
            <span class="hidden sm:inline text-neutral-500">${item.cycle}</span>
          </div>
          <h2 class="mt-2.5 text-xl sm:text-2xl font-semibold text-white">${item.title}</h2>
          <p class="mt-2 text-xs sm:text-sm text-neutral-400 line-clamp-2 leading-relaxed">${item.oneLiner}</p>
        </div>
      </a>
    </article>`
  ).join('');
}

function initFilters(): void {
  const filterGroup = document.querySelector<HTMLElement>('[role="group"][aria-label="按业务方向筛选"]');
  const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-filter]')];
  const cards = [...document.querySelectorAll<HTMLElement>('[data-category]')];
  const empty = document.getElementById('work-empty');

  const syncIndicator = initSlidingTabs(filterGroup);

  const applyFilter = (filter: string) => {
    buttons.forEach((button) => {
      const active = button.dataset.filter === filter;
      button.setAttribute('aria-pressed', String(active));
      button.dataset.active = String(active);
      button.className = active
        ? 'px-4 py-2 rounded-full text-xs sm:text-sm font-medium text-black transition-colors'
        : 'px-4 py-2 rounded-full text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors';
    });
    syncIndicator();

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

    if (empty) empty.hidden = visibleCount !== 0;
  };

  buttons.forEach((button) => {
    button.addEventListener('click', () => applyFilter(button.dataset.filter ?? 'all'));
  });

  applyFilter('all');
}

renderCards();
mountLiveVisuals();
initFilters();
initShell(false);
initScrollReveals();
