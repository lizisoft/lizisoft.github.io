/**
 * Moonshot 风格光学日蚀折射环主视觉引擎 (60/120fps 纯 Canvas 零依赖)
 * - 底层：超大号柔焦品牌字标 (LIZI STUDIO) 缓慢横向流过
 * - 中层：圆形光学透镜折射放大与微色散光晕
 * - 表层：纯白银辉日蚀光环（底部强辉光 + 鼠标轻微视差倾斜）
 */
export function initEclipseHero(canvasId = 'eclipse-hero-canvas'): void {
  const canvas = document.getElementById(canvasId) as HTMLCanvasElement | null;
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 离屏文字纹理，避免每帧重新光栅化大号文字
  const textBuffer = document.createElement('canvas');
  const tCtx = textBuffer.getContext('2d');
  if (!tCtx) return;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let pointerX = 0;
  let pointerY = 0;
  let smoothX = 0;
  let smoothY = 0;
  let scrollOffset = 0;
  let tileWidth = 960;

  const rebuildTextTile = () => {
    const fontSize = Math.round(Math.max(84, Math.min(148, width * 0.115)));
    const label = 'LIZI STUDIO';
    tCtx.font = `700 ${fontSize}px Manrope, system-ui, -apple-system, sans-serif`;
    const metrics = tCtx.measureText(label);
    const gap = Math.round(fontSize * 0.95);
    tileWidth = Math.ceil(metrics.width + gap);

    textBuffer.width = tileWidth;
    textBuffer.height = Math.ceil(fontSize * 1.6);

    tCtx.clearRect(0, 0, textBuffer.width, textBuffer.height);
    tCtx.font = `700 ${fontSize}px Manrope, system-ui, -apple-system, sans-serif`;
    tCtx.textBaseline = 'middle';
    tCtx.textAlign = 'left';

    // 轻微水平运动柔光 + 极克制的棱镜微色散
    tCtx.fillStyle = 'rgba(255, 255, 255, 0.22)';
    tCtx.fillText(label, 0, textBuffer.height / 2);

    tCtx.fillStyle = 'rgba(210, 225, 255, 0.10)';
    tCtx.fillText(label, 4, textBuffer.height / 2 - 1);

    tCtx.fillStyle = 'rgba(255, 235, 215, 0.08)';
    tCtx.fillText(label, -4, textBuffer.height / 2 + 1);
  };

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(320, Math.round(rect.width));
    height = Math.max(220, Math.round(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    rebuildTextTile();
  };

  resize();
  window.addEventListener('resize', resize, { passive: true });

  window.addEventListener(
    'pointermove',
    (event) => {
      pointerX = (event.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointerY = (event.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    },
    { passive: true }
  );

  const drawMarqueeBand = (
    offsetX: number,
    centerY: number,
    scaleX: number,
    scaleY: number,
    alpha: number
  ) => {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(width / 2, centerY);
    ctx.scale(scaleX, scaleY);
    ctx.translate(-width / 2, -textBuffer.height / 2);

    const startX = -((offsetX % tileWidth) + tileWidth) % tileWidth - tileWidth;
    for (let x = startX; x < width + tileWidth; x += tileWidth) {
      ctx.drawImage(textBuffer, x, 0);
    }
    ctx.restore();
  };

  const render = () => {
    if (!document.hidden) {
      scrollOffset += 0.55;
      smoothX += (pointerX - smoothX) * 0.05;
      smoothY += (pointerY - smoothY) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2 + smoothX * 14;
      const cy = height * 0.5 + smoothY * 8;
      const radius = Math.min(width * 0.2, height * 0.34, 118);

      // 1. 背景柔焦品牌字标带（左右渐隐融入纯黑）
      ctx.save();
      ctx.filter = 'blur(5.5px)';
      drawMarqueeBand(scrollOffset, cy, 1, 1, 0.78);
      ctx.restore();

      // 两侧边缘纯黑暗角遮罩
      const edgeFade = ctx.createLinearGradient(0, 0, width, 0);
      edgeFade.addColorStop(0, '#000000');
      edgeFade.addColorStop(0.18, 'rgba(0,0,0,0)');
      edgeFade.addColorStop(0.82, 'rgba(0,0,0,0)');
      edgeFade.addColorStop(1, '#000000');
      ctx.fillStyle = edgeFade;
      ctx.fillRect(0, 0, width, height);

      // 2. 日蚀圆环内部：微暗光学透镜 + 局部畸变放大折射
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();

      ctx.fillStyle = 'rgba(0, 0, 0, 0.72)';
      ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

      // 透镜中心放大扭曲层
      ctx.filter = 'blur(2.5px)';
      drawMarqueeBand(scrollOffset * 1.06 + smoothX * 12, cy, 0.78, 0.62, 0.85);
      ctx.filter = 'none';

      // 内部边缘暗影，营造光学玻璃球感
      const innerShadow = ctx.createRadialGradient(cx, cy - radius * 0.1, radius * 0.25, cx, cy, radius);
      innerShadow.addColorStop(0, 'rgba(0, 0, 0, 0.25)');
      innerShadow.addColorStop(0.75, 'rgba(0, 0, 0, 0.62)');
      innerShadow.addColorStop(1, 'rgba(255, 255, 255, 0.16)');
      ctx.fillStyle = innerShadow;
      ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
      ctx.restore();

      // 3. 外圈微弱环境光晕（纯白银辉）
      const aura = ctx.createRadialGradient(cx, cy + radius * 0.38, radius * 0.4, cx, cy + radius * 0.2, radius * 1.9);
      aura.addColorStop(0, 'rgba(255, 255, 255, 0.16)');
      aura.addColorStop(0.45, 'rgba(255, 255, 255, 0.04)');
      aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = aura;
      ctx.fillRect(cx - radius * 2, cy - radius * 2, radius * 4, radius * 4);

      // 4. 纤细暗圆底环
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // 5. Moonshot 标志性底部月蚀亮弧（随鼠标轻微摆动）
      const arcCenterAngle = Math.PI * 0.5 + smoothX * 0.18;
      ctx.save();
      ctx.shadowColor = 'rgba(255, 255, 255, 0.92)';
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, arcCenterAngle - 1.02, arcCenterAngle + 1.02);
      const rimGrad = ctx.createLinearGradient(cx - radius, cy, cx + radius, cy + radius);
      rimGrad.addColorStop(0, 'rgba(255, 255, 255, 0.05)');
      rimGrad.addColorStop(0.28, 'rgba(255, 255, 255, 0.85)');
      rimGrad.addColorStop(0.5, '#FFFFFF');
      rimGrad.addColorStop(0.72, 'rgba(255, 255, 255, 0.85)');
      rimGrad.addColorStop(1, 'rgba(255, 255, 255, 0.05)');
      ctx.strokeStyle = rimGrad;
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.restore();
    }

    window.requestAnimationFrame(render);
  };

  window.requestAnimationFrame(render);
}
