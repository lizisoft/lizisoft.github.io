import '../styles/main.css';
import { initScrollReveals, initShell, mountLiveVisuals } from '../components/shell';
import { CORE_SERVICES } from '../data/services';

function renderServices(): void {
  const container = document.getElementById('services-zig-zag');
  if (!container) return;

  container.innerHTML = CORE_SERVICES.map((service, index) => {
    const imageFirst = index % 2 === 1;

    return `<section id="${service.id}" class="reveal-target py-16 lg:py-24 scroll-mt-20">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div class="lg:col-span-5 ${imageFirst ? 'lg:order-2' : ''}">
          <p class="text-xs font-mono text-neutral-500">${service.number}</p>
          <h2 class="mt-3 text-2xl sm:text-[32px] font-semibold tracking-tight text-white leading-tight">${service.title}</h2>
          <p class="mt-4 text-sm sm:text-[15px] text-neutral-400 leading-[1.8]">${service.summary}</p>

          <ul class="mt-6 space-y-2.5 text-sm text-neutral-300">
            ${service.points
              .map((point) => `<li class="flex items-center gap-2.5"><span class="w-1 h-1 rounded-full bg-neutral-500"></span><span>${point}</span></li>`)
              .join('')}
          </ul>

          <div class="mt-8">
            <a href="about.html?service=${service.serviceQuery}#contact" class="pill-btn px-6 py-2.5 text-sm">
              咨询此项业务
            </a>
          </div>
        </div>

        <div class="lg:col-span-7 ${imageFirst ? 'lg:order-1' : ''}">
          <div class="void-card rounded-2xl overflow-hidden">
            <div data-live-visual="${service.id}" class="w-full aspect-video"></div>
          </div>
        </div>
      </div>
    </section>`;
  }).join('');
}

renderServices();
mountLiveVisuals();
initShell(false);
initScrollReveals();
