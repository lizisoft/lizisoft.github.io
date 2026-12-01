import '../styles/main.css';
import serviceAiImg from '../assets/images/service-ai.jpg';
import serviceMiniprogramImg from '../assets/images/service-miniprogram.jpg';
import serviceProductImg from '../assets/images/service-product.jpg';
import serviceSystemImg from '../assets/images/service-system.jpg';
import serviceWebImg from '../assets/images/service-web.jpg';
import { enhanceSpotlightCards, initScrollReveals, initShell, setParticleForm } from '../components/shell';
import type { ServiceKey } from '../data/home';
import { CORE_SERVICES, DELIVERY_GUARANTEES } from '../data/services';

const SERVICE_VISUALS: Record<ServiceKey, { src: string; alt: string }> = {
  product: { src: serviceProductImg, alt: '产品梳理与原型规划视觉' },
  web: { src: serviceWebImg, alt: 'Web 官网与互动应用视觉' },
  miniprogram: { src: serviceMiniprogramImg, alt: '小程序定制开发视觉' },
  system: { src: serviceSystemImg, alt: '业务后台与管理系统视觉' },
  ai: { src: serviceAiImg, alt: 'AI Agent 与工作流自动化视觉' }
};

function renderServices(): void {
  const container = document.getElementById('services-zig-zag');
  if (!container) return;

  container.innerHTML = CORE_SERVICES.map((service, index) => {
    const visual = SERVICE_VISUALS[service.id];
    const imageFirst = index % 2 === 1;

    return `<section id="${service.id}" data-particle-form="${index}" class="specular-frame reveal-target rounded-2xl p-6 sm:p-10 lg:p-12 scroll-mt-24">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div class="lg:col-span-6 ${imageFirst ? 'lg:order-2' : ''}">
          <div class="inline-flex items-center gap-2.5 text-xs text-zinc-400">
            <span class="font-mono text-[#E4D5B7]">${service.number}</span>
            <span>·</span>
            <span>${service.subtitle}</span>
          </div>
          <h2 class="mt-2.5 text-2xl sm:text-[28px] font-semibold tracking-tight text-white">${service.title}</h2>
          <p class="mt-4 text-sm sm:text-[15px] text-zinc-400 leading-[1.8]">${service.description}</p>

          <ul class="mt-6 space-y-2.5">
            ${service.points
              .map(
                (point) => `<li class="flex items-start gap-2.5 text-sm text-zinc-300 leading-relaxed">
                  <span aria-hidden="true" class="text-[#E4D5B7] shrink-0">—</span>
                  <span>${point}</span>
                </li>`
              )
              .join('')}
          </ul>

          <p class="mt-6 pt-5 border-t border-white/[0.07] text-xs sm:text-[13px] text-zinc-400 leading-relaxed">
            <strong class="font-medium text-zinc-200">常见交付物：</strong>${service.deliverable}
          </p>

          <div class="mt-6">
            <a href="about.html?service=${service.serviceQuery}#contact" class="btn-fx btn-primary inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold">
              <span>咨询此项业务</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div class="lg:col-span-6 ${imageFirst ? 'lg:order-1' : ''}">
          <div class="rounded-xl overflow-hidden bg-[#0B0C10] border border-white/[0.08]">
            <img src="${visual.src}" alt="${visual.alt}" class="w-full aspect-video object-cover block" />
          </div>
        </div>
      </div>
    </section>`;
  }).join('');

  container.querySelectorAll<HTMLElement>('[data-particle-form]').forEach((sec) => {
    sec.addEventListener('mouseenter', () => {
      setParticleForm(Number(sec.dataset.particleForm ?? 0));
    });
  });
}

function renderGuarantees(): void {
  const grid = document.getElementById('guarantees-grid');
  if (!grid) return;

  grid.innerHTML = DELIVERY_GUARANTEES.map(
    (item, idx) => `<div class="studio-card reveal-target rounded-2xl p-6">
      <div class="relative z-10">
        <span class="text-xs font-mono text-[#E4D5B7]">0${idx + 1}</span>
        <h3 class="mt-3 text-base font-semibold text-white">${item.title}</h3>
        <p class="mt-2 text-sm text-zinc-400 leading-[1.75]">${item.description}</p>
      </div>
    </div>`
  ).join('');
}

renderServices();
renderGuarantees();
initShell(1);
enhanceSpotlightCards();
initScrollReveals();
