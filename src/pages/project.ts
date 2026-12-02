import '../styles/main.css';
import { initOpticalSurfaces, initScrollReveals, initShell, initSlidingTabs, mountLiveVisuals } from '../components/shell';
import { SOLUTIONS, type SolutionId } from '../data/concepts';

function getSolutionFromQuery(): SolutionId {
  const raw = new URLSearchParams(window.location.search).get('project');
  if (raw === 'operations' || raw === 'miniprogram' || raw === 'agent' || raw === 'workflow') {
    return raw;
  }
  return 'operations';
}

function initSolutionPage(): void {
  let currentId: SolutionId = getSolutionFromQuery();
  const switchGroup = document.querySelector<HTMLElement>('[role="group"][aria-label="切换解决方案"]');
  const switcherButtons = [...document.querySelectorAll<HTMLButtonElement>('[data-solution-switch]')];
  const syncIndicator = initSlidingTabs(switchGroup);

  const setText = (id: string, value: string) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  const renderSolution = (id: SolutionId, syncUrl = false) => {
    currentId = id;
    const spec = SOLUTIONS[id];
    const nextSpec = SOLUTIONS[spec.nextId];

    document.title = `${spec.title} — 栗子软件科技`;
    if (syncUrl) {
      const nextUrl = new URL(window.location.href);
      nextUrl.searchParams.set('project', id);
      window.history.replaceState(null, '', nextUrl);
    }

    switcherButtons.forEach((btn) => {
      const active = btn.dataset.solutionSwitch === id;
      btn.dataset.active = String(active);
      btn.className = active
        ? 'px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium text-black transition-colors'
        : 'px-4 py-1.5 rounded-full text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors';
    });
    syncIndicator();

    setText('solution-category', `${spec.index} · ${spec.categoryTag}`);
    setText('solution-title', spec.title);
    setText('solution-oneliner', spec.oneLiner);
    setText('solution-audience', spec.audience);
    setText('solution-outcome', spec.outcome);
    setText('solution-cycle', spec.cycle);

    const visualEl = document.getElementById('solution-visual');
    if (visualEl) {
      visualEl.dataset.liveVisual = spec.visualKind;
      mountLiveVisuals(visualEl.parentElement ?? document);
    }

    const beforeEl = document.getElementById('solution-before-list');
    if (beforeEl) {
      beforeEl.innerHTML = spec.beforeItems
        .map(
          (item) => `<li class="flex items-start gap-3">
            <span aria-hidden="true" class="text-neutral-600 mt-0.5 shrink-0">×</span>
            <span>${item}</span>
          </li>`
        )
        .join('');
    }

    const afterEl = document.getElementById('solution-after-list');
    if (afterEl) {
      afterEl.innerHTML = spec.afterItems
        .map(
          (item) => `<li class="flex items-start gap-3">
            <span aria-hidden="true" class="text-white mt-0.5 shrink-0">✓</span>
            <span>${item}</span>
          </li>`
        )
        .join('');
    }

    const usageEl = document.getElementById('solution-usage-steps');
    if (usageEl) {
      usageEl.innerHTML = spec.usageSteps
        .map(
          (item) => `<div class="void-card rounded-2xl p-6">
            <p class="relative z-10 text-xs font-mono text-neutral-500">第 ${item.step} 步</p>
            <h3 class="relative z-10 mt-3 text-base font-semibold text-white">${item.title}</h3>
            <p class="relative z-10 mt-2.5 text-sm text-neutral-400 leading-[1.75]">${item.detail}</p>
          </div>`
        )
        .join('');
      initOpticalSurfaces();
    }

    const deliverablesEl = document.getElementById('solution-deliverables');
    if (deliverablesEl) {
      deliverablesEl.innerHTML = spec.deliverables
        .map(
          (row) => `<div class="py-4 border-b border-white/[0.08]">
            <h3 class="text-sm sm:text-[15px] font-medium text-white">${row.title}</h3>
            <p class="mt-1 text-xs sm:text-[13px] text-neutral-500 leading-relaxed">${row.detail}</p>
          </div>`
        )
        .join('');
    }

    const briefLink = document.getElementById('solution-brief-link') as HTMLAnchorElement | null;
    if (briefLink) {
      briefLink.href = `about.html?service=${spec.serviceKey}#contact`;
    }

    const nextLink = document.getElementById('next-solution-link') as HTMLAnchorElement | null;
    if (nextLink) {
      nextLink.href = `project.html?project=${nextSpec.id}`;
      nextLink.textContent = `查看：${nextSpec.shortName} →`;
    }
  };

  switcherButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextId = btn.dataset.solutionSwitch as SolutionId | undefined;
      if (nextId && nextId !== currentId) {
        renderSolution(nextId, true);
      }
    });
  });

  renderSolution(currentId, false);
}

initShell();
initSolutionPage();
initScrollReveals();
