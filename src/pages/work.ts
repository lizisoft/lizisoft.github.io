import '../styles/main.css';
import { initScrollReveals, initShell } from '../components/shell';
import { CONCEPTS } from '../data/concepts';

function renderCards(): void {
  const grid = document.getElementById('work-cards-grid');
  if (!grid) return;

  const list = [CONCEPTS.operations, CONCEPTS.agent, CONCEPTS.workflow];
  grid.innerHTML = list
    .map(
      (item, idx) => `<article data-category="${item.filterCategory}" class="void-card reveal-target rounded-2xl overflow-hidden group">
        <a href="project.html?project=${item.id}" class="block relative aspect-[4/3] bg-black overflow-hidden">
          <img src="${item.image}" alt="${item.imageAlt}" class="w-full h-full object-cover opacity-85 group-hover:opacity-100" />
          <div class="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent"></div>
          <div class="absolute inset-x-0 bottom-0 p-6">
            <p class="text-xs font-mono text-neutral-400">0${idx + 1} · ${item.categoryTag}</p>
            <h2 class="mt-2 text-xl font-semibold text-white">${item.name} · ${item.subtitle}</h2>
            <p class="mt-2 text-xs sm:text-[13px] text-neutral-400 line-clamp-2 leading-relaxed">${item.shortSummary}</p>
          </div>
        </a>
      </article>`
    )
    .join('');
}

function initFilters(): void {
  const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-filter]')];
  const cards = [...document.querySelectorAll<HTMLElement>('[data-category]')];
  const empty = document.getElementById('work-empty');
  const grid = document.getElementById('work-cards-grid');

  const applyFilter = (filter: string) => {
    buttons.forEach((button) => {
      const active = button.dataset.filter === filter;
      button.setAttribute('aria-pressed', String(active));
      button.className = active
        ? 'pill-btn-solid px-4 py-2 text-xs sm:text-sm font-medium'
        : 'pill-btn px-4 py-2 text-xs sm:text-sm text-neutral-300';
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
    if (empty) empty.hidden = visibleCount !== 0;
  };

  buttons.forEach((button) => {
    button.addEventListener('click', () => applyFilter(button.dataset.filter ?? 'all'));
  });
}

renderCards();
initFilters();
initShell();
initScrollReveals();
