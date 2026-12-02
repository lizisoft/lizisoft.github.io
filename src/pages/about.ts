import '../styles/main.css';
import type { LiveVisualKind } from '../components/liveVisuals';
import { copyToClipboard, initScrollReveals, initShell, mountLiveVisuals, showToast } from '../components/shell';
import { CONSULT_SERVICE_OPTIONS, type ConsultServiceKey } from '../data/about';
import { CORE_SERVICES } from '../data/services';
import { SITE } from '../data/site';

function renderScopeSummary(): void {
  const list = document.getElementById('about-scope-summary');
  if (!list) return;

  list.innerHTML = CORE_SERVICES.map(
    (service) => `<a href="capabilities.html#${service.id}" data-preview-kind="${service.id}" class="group py-6 px-3 -mx-3 rounded-xl hover:bg-white/[0.03] transition-colors flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-8">
      <div class="flex items-baseline gap-4 shrink-0">
        <span class="text-xs font-mono text-neutral-600 group-hover:text-neutral-300 transition-colors">${service.number}</span>
        <h3 class="text-base sm:text-lg font-medium text-white group-hover:translate-x-1 transition-transform">${service.title}</h3>
      </div>
      <p class="text-sm text-neutral-500 sm:text-right max-w-md leading-relaxed">${service.summary}</p>
    </a>`
  ).join('');

  // 桌面端悬浮业务行时，平滑跟随展示对应的实时动态 60fps 前端演示微窗
  if (!window.matchMedia('(pointer: fine)').matches) return;

  let preview = document.getElementById('hover-visual-preview');
  if (!preview) {
    preview = document.createElement('div');
    preview.id = 'hover-visual-preview';
    preview.setAttribute('aria-hidden', 'true');
    preview.innerHTML =
      '<div id="hover-preview-stage" data-live-visual="product" data-live-always-active="true" class="w-full h-full"></div>';
    document.body.appendChild(preview);
    mountLiveVisuals(preview);
  }
  const previewStage = document.getElementById('hover-preview-stage');
  if (!previewStage) return;

  let targetX = -999;
  let targetY = -999;
  let curX = -999;
  let curY = -999;
  let visible = false;
  let rafRunning = false;

  const animatePreview = () => {
    curX += (targetX - curX) * 0.16;
    curY += (targetY - curY) * 0.16;
    preview!.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) scale(${visible ? 1 : 0.92})`;

    if (visible || Math.abs(targetX - curX) > 0.5 || Math.abs(targetY - curY) > 0.5) {
      window.requestAnimationFrame(animatePreview);
    } else {
      rafRunning = false;
    }
  };

  list.querySelectorAll<HTMLElement>('[data-preview-kind]').forEach((row) => {
    row.addEventListener('pointerenter', (event) => {
      const kind = row.dataset.previewKind as LiveVisualKind | undefined;
      if (kind) {
        previewStage.dataset.liveVisual = kind;
        mountLiveVisuals(preview!);
      }
      const offsetX = Math.min(window.innerWidth - 310, event.clientX + 26);
      const offsetY = Math.max(88, Math.min(window.innerHeight - 200, event.clientY - 90));
      if (!visible) {
        curX = offsetX;
        curY = offsetY;
      }
      targetX = offsetX;
      targetY = offsetY;
      visible = true;
      preview!.classList.add('is-visible');
      if (!rafRunning) {
        rafRunning = true;
        window.requestAnimationFrame(animatePreview);
      }
    });

    row.addEventListener('pointermove', (event) => {
      targetX = Math.min(window.innerWidth - 310, event.clientX + 26);
      targetY = Math.max(88, Math.min(window.innerHeight - 200, event.clientY - 90));
    });
  });

  list.addEventListener('pointerleave', () => {
    visible = false;
    preview!.classList.remove('is-visible');
  });
}

function initConsultSection(): void {
  const form = document.getElementById('consult-form') as HTMLFormElement | null;
  const nameInput = document.getElementById('consult-name') as HTMLInputElement | null;
  const serviceSelect = document.getElementById('consult-service') as HTMLSelectElement | null;
  const messageInput = document.getElementById('consult-message') as HTMLTextAreaElement | null;
  const copyWechatBtn = document.getElementById('copy-consult-wechat') as HTMLButtonElement | null;
  const statusEl = document.getElementById('consult-status');
  const contactCopyStatus = document.getElementById('contact-copy-status');

  const modal = document.getElementById('consult-modal');
  const modalCloseBtn = document.getElementById('consult-modal-close') as HTMLButtonElement | null;
  const modalPreview = document.getElementById('consult-modal-preview') as HTMLTextAreaElement | null;
  const modalCopySummaryBtn = document.getElementById('modal-copy-summary') as HTMLButtonElement | null;
  const modalCopyWechatBtn = document.getElementById('modal-copy-wechat-id') as HTMLButtonElement | null;
  const modalMailtoLink = document.getElementById('modal-mailto-link') as HTMLAnchorElement | null;
  const modalFeedback = document.getElementById('modal-copy-feedback');

  if (!form || !nameInput || !serviceSelect || !messageInput) return;

  serviceSelect.innerHTML = CONSULT_SERVICE_OPTIONS.map(
    (opt) => `<option value="${opt.key}">${opt.label}</option>`
  ).join('');

  const params = new URLSearchParams(window.location.search);
  const reqService = params.get('service') as ConsultServiceKey | null;
  const matchedOption = CONSULT_SERVICE_OPTIONS.find((opt) => opt.key === reqService);
  if (matchedOption) {
    serviceSelect.value = matchedOption.key;
  }

  // 支持从首页输入框带入想法
  const ideaFromHome = params.get('idea')?.trim();
  if (ideaFromHome) {
    messageInput.value = ideaFromHome;
  }

  const labelByKey = Object.fromEntries(
    CONSULT_SERVICE_OPTIONS.map((opt) => [opt.key, opt.label])
  ) as Record<ConsultServiceKey, string>;

  const buildConsultSummary = (): { summary: string; serviceLabel: string } | null => {
    const message = messageInput.value.trim();
    if (!message) {
      messageInput.setCustomValidity('请简单填写想做的产品或要解决的问题。');
      messageInput.reportValidity();
      return null;
    }

    const name = nameInput.value.trim() || '未填写';
    const serviceKey = (serviceSelect.value as ConsultServiceKey) || 'undecided';
    const serviceLabel = labelByKey[serviceKey] ?? '还没想好具体形态，先聊聊需求';

    const summary = [
      `咨询对象：${SITE.brandName}`,
      `称呼 / 团队：${name}`,
      `需求方向：${serviceLabel}`,
      '',
      '需求描述：',
      message
    ].join('\n');

    return { summary, serviceLabel };
  };

  const syncModalMailto = (summaryText: string, serviceLabel: string) => {
    if (!modalMailtoLink) return;
    const subject = encodeURIComponent(`官网需求咨询｜${serviceLabel}`);
    const body = encodeURIComponent(summaryText);
    modalMailtoLink.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  };

  let lastTriggerEl: HTMLElement | null = null;

  const openConfirmModal = async () => {
    const result = buildConsultSummary();
    if (!result) return;

    lastTriggerEl = document.activeElement as HTMLElement | null;

    if (modal && modalPreview) {
      modalPreview.value = result.summary;
      syncModalMailto(result.summary, result.serviceLabel);
      modal.hidden = false;
      modal.classList.remove('hidden');
      document.body.classList.add('overflow-hidden');
      modalCopySummaryBtn?.focus({ preventScroll: true });
    }

    const copied = await copyToClipboard(result.summary);

    if (modal && modalPreview) {
      if (modalFeedback) {
        modalFeedback.textContent = copied
          ? `✓ 已复制到剪贴板，可直接发至微信 ${SITE.phoneDisplay}`
          : '可点击上方按钮复制或通过邮件发送';
      }
    } else if (statusEl) {
      statusEl.className = 'text-xs text-emerald-400 min-h-[1rem]';
      statusEl.textContent = copied
        ? `✓ 已复制，请添加微信 ${SITE.phoneDisplay} 直接粘贴。`
        : `请手动复制并添加微信 ${SITE.phoneDisplay}。`;
    }
  };

  const closeConfirmModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
    lastTriggerEl?.focus({ preventScroll: true });
  };

  messageInput.addEventListener('input', () => messageInput.setCustomValidity(''));

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    await openConfirmModal();
  });

  copyWechatBtn?.addEventListener('click', async () => {
    await openConfirmModal();
  });

  modalPreview?.addEventListener('input', () => {
    const serviceKey = (serviceSelect.value as ConsultServiceKey) || 'undecided';
    const serviceLabel = labelByKey[serviceKey] ?? '需求咨询';
    syncModalMailto(modalPreview.value, serviceLabel);
  });

  modalCopySummaryBtn?.addEventListener('click', async () => {
    if (!modalPreview) return;
    const copied = await copyToClipboard(modalPreview.value);
    if (modalFeedback) {
      modalFeedback.textContent = copied
        ? `✓ 已复制最新内容，可前往微信（${SITE.phoneDisplay}）粘贴`
        : '请手动全选复制';
    }
  });

  modalCopyWechatBtn?.addEventListener('click', async () => {
    const copied = await copyToClipboard(SITE.phoneRaw);
    if (modalFeedback) {
      modalFeedback.textContent = copied
        ? `✓ 微信号 ${SITE.phoneDisplay} 已复制`
        : `请手动添加：${SITE.phoneDisplay}`;
    }
  });

  modalCloseBtn?.addEventListener('click', closeConfirmModal);

  modal?.addEventListener('click', (event) => {
    if (event.target === modal) closeConfirmModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && !modal.hidden) closeConfirmModal();
  });

  document.querySelectorAll<HTMLButtonElement>('[data-contact-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const value = button.dataset.contactCopy ?? '';
      if (!value) return;
      const copied = await copyToClipboard(value);
      if (copied) showToast(`已复制：${value}`);
      if (contactCopyStatus) {
        contactCopyStatus.textContent = copied ? `已复制到剪贴板：${value}` : `请手动复制：${value}`;
      }
    });
  });
}

renderScopeSummary();
initShell();
initScrollReveals();
initConsultSection();
