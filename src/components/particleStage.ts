/**
 * 极简建筑感空间粒子星尘（120fps 极低开销单色版）
 * 仅 150 颗柔和银白/香槟微粒随鼠标轻微视差流动，每帧 2 次批处理 fill，不干扰正文阅读。
 */

const PARTICLE_COUNT = 150;
const TWO_PI = Math.PI * 2;

interface StarParticle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  warm: boolean;
}

let activeFormIndex = 0;

export function setParticleForm(index: number): void {
  activeFormIndex = index;
}

export function initParticleStage(initialForm = 0): void {
  activeFormIndex = initialForm;
  document.body.classList.add('studio-stage');

  if (!document.querySelector('.studio-ambient-bg')) {
    const bg = document.createElement('div');
    bg.className = 'studio-ambient-bg';
    bg.setAttribute('aria-hidden', 'true');
    document.body.prepend(bg);
  }

  let canvas = document.getElementById('lizi-particle-canvas') as HTMLCanvasElement | null;
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'lizi-particle-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);
  }

  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  let width = window.innerWidth;
  let height = window.innerHeight;
  let targetOffsetX = 0;
  let targetOffsetY = 0;
  let offsetX = 0;
  let offsetY = 0;

  const particles: StarParticle[] = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
    x: Math.random() * width,
    y: Math.random() * height,
    z: 0.3 + Math.random() * 0.7,
    vx: (Math.random() - 0.5) * 0.16,
    vy: (Math.random() - 0.5) * 0.14 - 0.04,
    warm: i % 4 === 0
  }));

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    if (!canvas) return;
    canvas.width = width;
    canvas.height = height;
  };

  resize();
  window.addEventListener('resize', resize, { passive: true });

  window.addEventListener(
    'pointermove',
    (event) => {
      targetOffsetX = (event.clientX / Math.max(1, width) - 0.5) * -28;
      targetOffsetY = (event.clientY / Math.max(1, height) - 0.5) * -18;
    },
    { passive: true }
  );

  const renderFrame = () => {
    if (!document.hidden) {
      offsetX += (targetOffsetX - offsetX) * 0.04;
      offsetY += (targetOffsetY - offsetY) * 0.04;

      ctx.clearRect(0, 0, width, height);

      const driftBias = (activeFormIndex % 5 - 2) * 0.025;

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p = particles[i];
        p.x += p.vx + driftBias * p.z;
        p.y += p.vy;

        if (p.x < -20) p.x = width + 20;
        else if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        else if (p.y > height + 20) p.y = -20;
      }

      // 批次 1：冷银微粒
      ctx.fillStyle = '#E4E4E7';
      ctx.globalAlpha = 0.24;
      ctx.beginPath();
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p = particles[i];
        if (p.warm) continue;
        const sx = p.x + offsetX * p.z;
        const sy = p.y + offsetY * p.z;
        const r = 0.7 + p.z * 0.75;
        ctx.moveTo(sx + r, sy);
        ctx.arc(sx, sy, r, 0, TWO_PI);
      }
      ctx.fill();

      // 批次 2：暖香槟微粒
      ctx.fillStyle = '#E4D5B7';
      ctx.globalAlpha = 0.34;
      ctx.beginPath();
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p = particles[i];
        if (!p.warm) continue;
        const sx = p.x + offsetX * p.z;
        const sy = p.y + offsetY * p.z;
        const r = 0.8 + p.z * 0.85;
        ctx.moveTo(sx + r, sy);
        ctx.arc(sx, sy, r, 0, TWO_PI);
      }
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    window.requestAnimationFrame(renderFrame);
  };

  window.requestAnimationFrame(renderFrame);
}
