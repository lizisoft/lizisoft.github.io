/**
 * 6 套纯前端实时 60fps 业务可视化动画引擎（彻底替代静态抽象图片）
 * 每一套画面都与对应业务强绑定、全代码矢量绘制、自动按视口启停保持满帧流畅：
 *   - product     : 需求拆解 → MVP 交互原型连线动态蓝图
 *   - web         : 桌面 / 平板 / 手机三端丝滑变形响应式官网引擎
 *   - miniprogram : 手机端小程序预约下单 + 支付勾选 + 商家实时弹单动画
 *   - system      : 企业 ERP/CRM 实时经营曲线 + 订单流转看板
 *   - ai          : 知识库文档 → AI Agent 路由核心 → 多端输出光束引擎
 *   - workflow    : 采购申请 → 自动核验 → 双金额分支自动审批路由图
 */

export type LiveVisualKind = 'product' | 'web' | 'miniprogram' | 'system' | 'ai' | 'workflow';

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  if (w <= 0.5 || h <= 0.5) return;
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function drawGridBg(ctx: CanvasRenderingContext2D, w: number, h: number, step = 28): void {
  ctx.fillStyle = '#060608';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = step; x < w; x += step) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
  }
  for (let y = step; y < h; y += step) {
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
  }
  ctx.stroke();

  const glow = ctx.createRadialGradient(w * 0.5, h * 0.36, 8, w * 0.5, h * 0.36, Math.max(40, w * 0.52));
  glow.addColorStop(0, 'rgba(255, 255, 255, 0.055)');
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);
}

function drawPulseDot(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color = '#FFFFFF'): void {
  const safeR = Math.max(1, r);
  ctx.save();
  ctx.shadowColor = color;
  ctx.shadowBlur = 12;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, safeR, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function quadPoint(
  p0x: number,
  p0y: number,
  cx: number,
  cy: number,
  p1x: number,
  p1y: number,
  t: number
): [number, number] {
  const mt = 1 - t;
  return [
    mt * mt * p0x + 2 * mt * t * cx + t * t * p1x,
    mt * mt * p0y + 2 * mt * t * cy + t * t * p1y
  ];
}

/* --------------------------------------------------------------------------
 * 1. 产品梳理与原型规划：动态线框原型图 + 用户路径光脉连线 + 需求裁剪高亮
 * -------------------------------------------------------------------------- */
function drawProductVisual(ctx: CanvasRenderingContext2D, w: number, fullH: number, t: number, h: number): void {
  drawGridBg(ctx, w, fullH, 26);

  const cards = [
    { x: w * 0.08, y: h * 0.16, cw: w * 0.23, ch: h * 0.68, label: '01 需求拆解', rows: 4 },
    { x: w * 0.38, y: h * 0.11, cw: w * 0.25, ch: h * 0.78, label: '02 MVP 核心闭环', rows: 3, primary: true },
    { x: w * 0.7, y: h * 0.18, cw: w * 0.22, ch: h * 0.64, label: '03 交互原型', rows: 3 }
  ];

  const links = [
    [cards[0].x + cards[0].cw, cards[0].y + cards[0].ch * 0.45, cards[1].x, cards[1].y + cards[1].ch * 0.45],
    [cards[1].x + cards[1].cw, cards[1].y + cards[1].ch * 0.52, cards[2].x, cards[2].y + cards[2].ch * 0.5]
  ];

  links.forEach(([x0, y0, x1, y1], idx) => {
    const midX = (x0 + x1) * 0.5;
    const midY = (y0 + y1) * 0.5 - (idx === 0 ? 14 : -14);
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(midX, midY, x1, y1);
    ctx.stroke();
    ctx.setLineDash([]);

    const prog = (t * 0.52 + idx * 0.45) % 1;
    const [px, py] = quadPoint(x0, y0, midX, midY, x1, y1, prog);
    drawPulseDot(ctx, px, py, 2.8, '#FFFFFF');
  });

  const activeStep = Math.floor(t * 0.55) % 3;

  cards.forEach((c, idx) => {
    const floatY = Math.sin(t * 1.4 + idx * 1.3) * Math.min(3, h * 0.015);
    const cy = c.y + floatY;
    const isActive = idx === activeStep;
    const padX = Math.max(6, c.cw * 0.09);
    const headerH = Math.max(18, Math.min(30, c.ch * 0.23));

    roundRect(ctx, c.x, cy, c.cw, c.ch, 10);
    ctx.fillStyle = isActive ? '#121216' : '#0B0B0E';
    ctx.fill();
    ctx.strokeStyle = isActive ? 'rgba(255,255,255,0.52)' : 'rgba(255,255,255,0.14)';
    ctx.lineWidth = isActive ? 1.4 : 1;
    ctx.stroke();

    ctx.fillStyle = isActive ? '#FFFFFF' : 'rgba(255,255,255,0.68)';
    ctx.font = `600 ${Math.max(8, Math.min(12, Math.round(w * 0.02)))}px Manrope, sans-serif`;
    ctx.fillText(c.label, c.x + padX, cy + headerH * 0.68);

    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.beginPath();
    ctx.moveTo(c.x + padX * 0.8, cy + headerH);
    ctx.lineTo(c.x + c.cw - padX * 0.8, cy + headerH);
    ctx.stroke();

    const innerTop = cy + headerH + Math.max(4, c.ch * 0.05);
    const innerAvail = Math.max(12, c.ch - headerH - Math.max(10, c.ch * 0.1));
    const rowH = innerAvail / c.rows;
    const gap = Math.max(3, rowH * 0.22);

    for (let r = 0; r < c.rows; r++) {
      const ry = innerTop + r * rowH;
      const boxH = Math.max(4, rowH - gap);
      const checked = idx === 0 ? r < 2 : true;

      roundRect(ctx, c.x + padX, ry, c.cw - padX * 2, boxH, 4);
      ctx.fillStyle =
        idx === 1 && r === 0
          ? 'rgba(255,255,255,0.14)'
          : checked
            ? 'rgba(255,255,255,0.055)'
            : 'rgba(255,255,255,0.02)';
      ctx.fill();

      if (idx === 0 && r >= 2) {
        ctx.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx.beginPath();
        ctx.moveTo(c.x + padX + 5, ry + boxH * 0.5);
        ctx.lineTo(c.x + c.cw - padX - 6, ry + boxH * 0.5);
        ctx.stroke();
      } else {
        ctx.fillStyle = isActive && r === 0 ? '#34D399' : 'rgba(255,255,255,0.45)';
        ctx.beginPath();
        ctx.arc(c.x + padX + 7, ry + boxH * 0.5, Math.min(2.4, boxH * 0.26), 0, Math.PI * 2);
        ctx.fill();

        const lineW = Math.max(8, (c.cw - padX * 2 - 22) * (0.62 + (r % 2) * 0.24));
        ctx.fillStyle = 'rgba(255,255,255,0.32)';
        roundRect(ctx, c.x + padX + 14, ry + boxH * 0.5 - 1.8, lineW, Math.min(3.6, boxH * 0.35), 1.8);
        ctx.fill();
      }
    }
  });
}

/* --------------------------------------------------------------------------
 * 2. Web 官网与互动应用：三端丝滑自适应变形浏览器 + 实时性能标签
 * -------------------------------------------------------------------------- */
function drawWebVisual(ctx: CanvasRenderingContext2D, w: number, fullH: number, t: number, h: number): void {
  drawGridBg(ctx, w, fullH, 26);

  const cycle = (t * 0.32) % 3;
  const smooth = (x: number) => x * x * (3 - 2 * x);
  let targetWFrac = 0.76;
  let modeLabel = 'DESKTOP · 1440px';
  if (cycle < 1) {
    const p = smooth(Math.min(1, Math.max(0, (cycle - 0.55) / 0.45)));
    targetWFrac = 0.76 - p * 0.26;
    modeLabel = p < 0.5 ? 'DESKTOP · 1440px' : 'TABLET · 768px';
  } else if (cycle < 2) {
    const p = smooth(Math.min(1, Math.max(0, (cycle - 1.55) / 0.45)));
    targetWFrac = 0.5 - p * 0.2;
    modeLabel = p < 0.5 ? 'TABLET · 768px' : 'MOBILE · 390px';
  } else {
    const p = smooth(Math.min(1, Math.max(0, (cycle - 2.55) / 0.45)));
    targetWFrac = 0.3 + p * 0.46;
    modeLabel = p < 0.5 ? 'MOBILE · 390px' : 'DESKTOP · 1440px';
  }

  const bw = w * targetWFrac;
  const bh = h * 0.76;
  const bx = (w - bw) / 2;
  const by = h * 0.08;

  roundRect(ctx, bx, by, bw, bh, 11);
  ctx.fillStyle = '#0B0B0F';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  const barH = Math.max(18, Math.min(26, bh * 0.16));
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = i === 0 ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.18)';
    ctx.beginPath();
    ctx.arc(bx + 12 + i * 8, by + barH * 0.5, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  if (bw > 110) {
    ctx.fillStyle = 'rgba(255,255,255,0.52)';
    ctx.font = `500 ${Math.max(8, Math.min(11, Math.round(w * 0.018)))}px monospace`;
    ctx.textAlign = 'right';
    ctx.fillText(modeLabel, bx + bw - 12, by + barH * 0.65);
    ctx.textAlign = 'left';
  }

  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.beginPath();
  ctx.moveTo(bx, by + barH);
  ctx.lineTo(bx + bw, by + barH);
  ctx.stroke();

  const pad = Math.max(10, Math.min(15, bh * 0.08));
  const ix = bx + pad;
  const iw = Math.max(16, bw - pad * 2);
  const iy = by + barH + pad * 0.8;

  const barW = Math.min(iw * 0.72, 200);
  roundRect(ctx, ix, iy, barW, Math.max(6, bh * 0.055), 3.5);
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fill();

  roundRect(ctx, ix, iy + Math.max(11, bh * 0.095), barW * 0.68, Math.max(4, bh * 0.032), 2.5);
  ctx.fillStyle = 'rgba(255,255,255,0.24)';
  ctx.fill();

  const ctaY = iy + Math.max(20, bh * 0.165);
  const ctaH = Math.max(10, Math.min(15, bh * 0.09));
  roundRect(ctx, ix, ctaY, Math.min(54, iw * 0.45), ctaH, ctaH / 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();

  const cols = bw > w * 0.56 ? 3 : bw > w * 0.38 ? 2 : 1;
  const gap = 7;
  const cardW = (iw - gap * (cols - 1)) / cols;
  const cardTop = ctaY + ctaH + Math.max(8, bh * 0.06);
  const cardH = Math.max(16, by + bh - cardTop - pad);

  for (let i = 0; i < cols; i++) {
    const cx = ix + i * (cardW + gap);
    roundRect(ctx, cx, cardTop, cardW, cardH, 7);
    ctx.fillStyle = i === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.04)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.stroke();

    const pulse = (Math.sin(t * 2.2 + i) * 0.5 + 0.5) * 0.5 + 0.3;
    ctx.fillStyle = `rgba(255,255,255,${(0.25 * pulse).toFixed(2)})`;
    roundRect(ctx, cx + 8, cardTop + Math.min(10, cardH * 0.25), Math.max(10, cardW * 0.42), 4, 2);
    ctx.fill();
  }

  // 安全区内底部状态行（始终在 safeH 之内）
  const badgeY = Math.min(h - 7, by + bh + Math.max(11, h * 0.075));
  if (badgeY <= h - 4) {
    ctx.fillStyle = '#34D399';
    ctx.beginPath();
    ctx.arc(bx + 7, badgeY - 3, 2.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.58)';
    ctx.font = `500 ${Math.max(8, Math.min(11, Math.round(w * 0.018)))}px monospace`;
    ctx.fillText('120 FPS · 响应式多端同步', bx + 16, badgeY);
  }
}

/* --------------------------------------------------------------------------
 * 3. 小程序定制开发：动态手机预约下单 + 微信支付成功波纹 + 商家实时弹单
 * -------------------------------------------------------------------------- */
function drawMiniprogramVisual(ctx: CanvasRenderingContext2D, w: number, fullH: number, t: number, h: number): void {
  drawGridBg(ctx, w, fullH, 26);

  const ph = h * 0.84;
  const pw = Math.min(w * 0.36, ph * 0.58);
  const px = w * 0.14;
  const py = (h - ph) * 0.5;

  // 手机机身
  roundRect(ctx, px, py, pw, ph, Math.min(20, pw * 0.18));
  ctx.fillStyle = '#0A0A0E';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.34)';
  ctx.lineWidth = 1.3;
  ctx.stroke();

  // 灵动岛
  roundRect(ctx, px + pw * 0.34, py + ph * 0.04, pw * 0.32, Math.max(3, ph * 0.028), 2.5);
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.fill();

  const phase = (t * 0.45) % 3;
  const innerPad = Math.max(6, pw * 0.085);
  const innerX = px + innerPad;
  const innerW = pw - innerPad * 2;

  // 顶部商品卡
  const itemY = py + ph * 0.11;
  const itemH = ph * 0.27;
  roundRect(ctx, innerX, itemY, innerW, itemH, 7);
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.88)';
  ctx.font = `600 ${Math.max(8, Math.min(12, Math.round(pw * 0.105)))}px Manrope, sans-serif`;
  ctx.fillText('在线预约服务', innerX + 7, itemY + itemH * 0.44);
  ctx.fillStyle = 'rgba(255,255,255,0.48)';
  ctx.font = `500 ${Math.max(7, Math.min(10, Math.round(pw * 0.085)))}px monospace`;
  ctx.fillText('¥ 299.00', innerX + 7, itemY + itemH * 0.78);

  // 预约时段胶囊（按 ph 比例排版，绝不溢出手机框）
  const slotY = itemY + itemH + ph * 0.06;
  const slotGap = Math.max(4, pw * 0.05);
  const slotW = (innerW - slotGap) / 2;
  const slotH = Math.max(12, ph * 0.105);
  const slots = ['10:00', '14:00', '16:30', '19:00'];
  slots.forEach((label, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const sx = innerX + col * (slotW + slotGap);
    const sy = slotY + row * (slotH + Math.max(4, ph * 0.035));
    const selected = idx === 1;
    roundRect(ctx, sx, sy, slotW, slotH, 4.5);
    ctx.fillStyle = selected ? '#FFFFFF' : 'rgba(255,255,255,0.06)';
    ctx.fill();
    ctx.fillStyle = selected ? '#000000' : 'rgba(255,255,255,0.62)';
    ctx.font = `600 ${Math.max(7, Math.min(10, Math.round(pw * 0.082)))}px monospace`;
    ctx.textAlign = 'center';
    ctx.fillText(label, sx + slotW / 2, sy + slotH * 0.68);
    ctx.textAlign = 'left';
  });

  // 底部支付按钮
  const btnH = Math.max(15, ph * 0.125);
  const btnY = py + ph - btnH - ph * 0.06;
  const paid = phase >= 1.85;
  roundRect(ctx, innerX, btnY, innerW, btnH, btnH / 2);
  ctx.fillStyle = paid ? '#34D399' : '#FFFFFF';
  ctx.fill();
  ctx.fillStyle = '#000000';
  ctx.font = `700 ${Math.max(7, Math.min(10, Math.round(pw * 0.088)))}px Manrope, sans-serif`;
  ctx.textAlign = 'center';
  ctx.fillText(paid ? '✓ 支付成功' : '立即微信支付', innerX + innerW / 2, btnY + btnH * 0.66);
  ctx.textAlign = 'left';

  if (phase >= 1.2 && phase < 1.85) {
    const rp = (phase - 1.2) / 0.65;
    ctx.strokeStyle = `rgba(255,255,255,${(1 - rp).toFixed(2)})`;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(innerX + innerW / 2, btnY + btnH / 2, 5 + rp * 20, 0, Math.PI * 2);
    ctx.stroke();
  }

  // 右侧：2 张实时同步的业务通知与会员卡（按 ph 比例排版，严格留在 safeH 内）
  const rx = px + pw + w * 0.07;
  const rw = Math.max(90, w - rx - w * 0.08);
  const cardH = Math.max(32, ph * 0.34);
  const card1Y = py + ph * 0.1 + (paid ? 0 : 4);
  const card2Y = py + ph * 0.54;

  roundRect(ctx, rx, card1Y, rw, cardH, 10);
  ctx.fillStyle = paid ? '#141716' : '#0D0D10';
  ctx.fill();
  ctx.strokeStyle = paid ? 'rgba(52, 211, 153, 0.55)' : 'rgba(255,255,255,0.14)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.fillStyle = paid ? '#34D399' : 'rgba(255,255,255,0.45)';
  ctx.beginPath();
  ctx.arc(rx + 12, card1Y + cardH * 0.36, 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = `600 ${Math.max(8, Math.min(12, Math.round(w * 0.021)))}px Manrope, sans-serif`;
  ctx.fillText(paid ? '新订单已支付' : '等待下单触发', rx + 21, card1Y + cardH * 0.42);
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.font = `400 ${Math.max(7, Math.min(10, Math.round(w * 0.017)))}px monospace`;
  ctx.fillText('14:00 预约 · ¥299.00', rx + 12, card1Y + cardH * 0.76);

  roundRect(ctx, rx, card2Y, rw, cardH, 10);
  ctx.fillStyle = '#0D0D10';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.14)';
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.font = `600 ${Math.max(8, Math.min(12, Math.round(w * 0.02)))}px Manrope, sans-serif`;
  ctx.fillText('私域会员 & 复购券', rx + 12, card2Y + cardH * 0.42);
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  ctx.font = `400 ${Math.max(7, Math.min(10, Math.round(w * 0.017)))}px monospace`;
  ctx.fillText(paid ? '+299 积分已到账' : '核销后自动发放权益', rx + 12, card2Y + cardH * 0.76);

  // 手机到通知卡的数据连线光点
  const connProg = (t * 0.8) % 1;
  const lx0 = px + pw;
  const ly0 = py + ph * 0.45;
  const lx1 = rx;
  const ly1 = card1Y + cardH * 0.5;
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.beginPath();
  ctx.moveTo(lx0, ly0);
  ctx.quadraticCurveTo((lx0 + lx1) / 2, ly0, lx1, ly1);
  ctx.stroke();
  const [dotX, dotY] = quadPoint(lx0, ly0, (lx0 + lx1) / 2, ly0, lx1, ly1, connProg);
  drawPulseDot(ctx, dotX, dotY, 2.6, paid ? '#34D399' : '#FFFFFF');
}

/* --------------------------------------------------------------------------
 * 4. 业务后台与管理系统：实时经营曲线 + 动态订单状态流
 * -------------------------------------------------------------------------- */
function drawSystemVisual(ctx: CanvasRenderingContext2D, w: number, fullH: number, t: number, h: number): void {
  drawGridBg(ctx, w, fullH, 28);

  const padX = w * 0.075;
  const topY = h * 0.09;
  const panelW = w - padX * 2;
  const panelH = h * 0.82;

  roundRect(ctx, padX, topY, panelW, panelH, 11);
  ctx.fillStyle = '#0A0A0D';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  const innerPad = Math.max(10, Math.min(16, panelW * 0.035));
  const kpiGap = Math.max(6, Math.min(10, panelW * 0.02));
  const kpiW = (panelW - innerPad * 2 - kpiGap * 2) / 3;
  const kpiH = Math.max(28, Math.min(44, panelH * 0.24));
  const kpis = [
    { label: '在途订单', val: String(128 + (Math.floor(t * 0.5) % 4)) },
    { label: '今日核销', val: '96.4%' },
    { label: '异常预警', val: '00' }
  ];

  kpis.forEach((k, idx) => {
    const kx = padX + innerPad + idx * (kpiW + kpiGap);
    const ky = topY + innerPad * 0.85;
    roundRect(ctx, kx, ky, kpiW, kpiH, 7);
    ctx.fillStyle = 'rgba(255,255,255,0.04)';
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.font = `500 ${Math.max(8, Math.min(11, Math.round(w * 0.017)))}px Manrope, sans-serif`;
    ctx.fillText(k.label, kx + 8, ky + kpiH * 0.38);
    ctx.fillStyle = idx === 2 ? '#34D399' : '#FFFFFF';
    ctx.font = `700 ${Math.max(10, Math.min(15, Math.round(w * 0.025)))}px monospace`;
    ctx.fillText(k.val, kx + 8, ky + kpiH * 0.8);
  });

  // 实时平滑流动经营折线图
  const chartX = padX + innerPad;
  const chartY = topY + innerPad * 0.85 + kpiH + Math.max(6, panelH * 0.05);
  const chartW = panelW - innerPad * 2;
  const chartH = panelH * 0.34;

  const pts: [number, number][] = [];
  const steps = 24;
  for (let i = 0; i <= steps; i++) {
    const frac = i / steps;
    const x = chartX + frac * chartW;
    const wave =
      Math.sin(frac * 5.2 + t * 1.3) * 0.22 +
      Math.cos(frac * 9.0 - t * 0.9) * 0.11 +
      frac * 0.34;
    const y = chartY + chartH * (0.78 - wave * 0.72);
    pts.push([x, y]);
  }

  ctx.beginPath();
  ctx.moveTo(pts[0][0], chartY + chartH);
  pts.forEach(([x, y]) => ctx.lineTo(x, y));
  ctx.lineTo(pts[pts.length - 1][0], chartY + chartH);
  ctx.closePath();
  const areaGrad = ctx.createLinearGradient(0, chartY, 0, chartY + chartH);
  areaGrad.addColorStop(0, 'rgba(255,255,255,0.18)');
  areaGrad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = areaGrad;
  ctx.fill();

  ctx.beginPath();
  pts.forEach(([x, y], idx) => (idx === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 1.7;
  ctx.stroke();

  const lastPt = pts[pts.length - 1];
  drawPulseDot(ctx, lastPt[0], lastPt[1], 3.2, '#FFFFFF');

  // 底部实时订单状态行（按剩余高度自适应渲染 1~2 行，绝不溢出 panelH）
  const rowTop = chartY + chartH + Math.max(6, panelH * 0.045);
  const availH = topY + panelH - rowTop - innerPad * 0.7;
  const rowH = Math.max(15, Math.min(22, availH * 0.44));
  const rowGap = Math.max(4, Math.min(6, availH * 0.1));
  const activeRow = Math.floor(t * 0.7) % 2;
  const orders = [
    { id: '#ORD-2048', text: '客户报价确认 · 跟单已同步', status: '已完成', ok: true },
    { id: '#ORD-2049', text: '供应链发货排期 · 财务核对中', status: '推进中', ok: false }
  ];
  orders.forEach((o, idx) => {
    const ry = rowTop + idx * (rowH + rowGap);
    if (ry + rowH > topY + panelH - 5) return;
    roundRect(ctx, chartX, ry, chartW, rowH, 5);
    ctx.fillStyle = idx === activeRow ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.03)';
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.font = `500 ${Math.max(7, Math.min(10, Math.round(w * 0.0155)))}px monospace`;
    ctx.fillText(o.id, chartX + 7, ry + rowH * 0.67);
    if (chartW > 190) {
      ctx.fillStyle = 'rgba(255,255,255,0.82)';
      ctx.font = `400 ${Math.max(8, Math.min(10, Math.round(w * 0.016)))}px Manrope, sans-serif`;
      ctx.fillText(o.text, chartX + 68, ry + rowH * 0.67);
    }
    ctx.fillStyle = o.ok ? '#34D399' : 'rgba(255,255,255,0.65)';
    ctx.textAlign = 'right';
    ctx.fillText(o.status, chartX + chartW - 7, ry + rowH * 0.67);
    ctx.textAlign = 'left';
  });
}

/* --------------------------------------------------------------------------
 * 5. AI Agent 与工作流自动化：知识库文档 → AI 核心 → 多端流式输出光束
 * -------------------------------------------------------------------------- */
function drawAiVisual(ctx: CanvasRenderingContext2D, w: number, fullH: number, t: number, h: number): void {
  drawGridBg(ctx, w, fullH, 26);

  const cx = w * 0.5;
  const cy = h * 0.5;
  const coreR = Math.max(18, Math.min(27, h * 0.145));
  const leftNodes = [
    { x: w * 0.15, y: h * 0.22, label: '产品手册' },
    { x: w * 0.15, y: h * 0.5, label: '报价规则' },
    { x: w * 0.15, y: h * 0.78, label: '公司制度' }
  ];
  const rightNodes = [
    { x: w * 0.85, y: h * 0.24, label: 'AI 客服答复' },
    { x: w * 0.85, y: h * 0.5, label: '附带原文出处' },
    { x: w * 0.85, y: h * 0.76, label: '转人工确认' }
  ];

  const pillW = Math.max(58, Math.min(104, w * 0.18));
  const pillH = Math.max(18, Math.min(26, h * 0.14));

  leftNodes.forEach((n, idx) => {
    const startX = n.x + pillW / 2;
    const endX = cx - coreR;
    const midX = (startX + endX) * 0.5;
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(startX, n.y);
    ctx.quadraticCurveTo(midX, n.y, endX, cy);
    ctx.stroke();

    const p = (t * 0.65 + idx * 0.33) % 1;
    const [dx, dy] = quadPoint(startX, n.y, midX, n.y, endX, cy, p);
    drawPulseDot(ctx, dx, dy, 2.6, '#FFFFFF');
  });

  rightNodes.forEach((n, idx) => {
    const startX = cx + coreR;
    const endX = n.x - pillW / 2;
    const midX = (startX + endX) * 0.5;
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(startX, cy);
    ctx.quadraticCurveTo(midX, n.y, endX, n.y);
    ctx.stroke();

    const p = (t * 0.65 + 0.5 + idx * 0.31) % 1;
    const [dx, dy] = quadPoint(startX, cy, midX, n.y, endX, n.y, p);
    drawPulseDot(ctx, dx, dy, 2.6, idx === 1 ? '#34D399' : '#FFFFFF');
  });

  const drawNodePill = (x: number, y: number, label: string) => {
    roundRect(ctx, x - pillW / 2, y - pillH / 2, pillW, pillH, pillH / 2);
    ctx.fillStyle = '#0F0F13';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.font = `500 ${Math.max(8, Math.min(11, Math.round(w * 0.0175)))}px Manrope, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(label, x, y + 3);
    ctx.textAlign = 'left';
  };

  leftNodes.forEach((n) => drawNodePill(n.x, n.y, n.label));
  rightNodes.forEach((n) => drawNodePill(n.x, n.y, n.label));

  const pulseR = coreR + 6 + Math.sin(t * 2.6) * 4;
  ctx.strokeStyle = 'rgba(255,255,255,0.14)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, cy, pulseR, 0, Math.PI * 2);
  ctx.stroke();

  const coreGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, coreR + 4);
  coreGrad.addColorStop(0, 'rgba(255,255,255,0.28)');
  coreGrad.addColorStop(1, 'rgba(12,12,16,0.95)');
  ctx.fillStyle = coreGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.68)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 ${Math.max(9, Math.min(13, Math.round(w * 0.022)))}px monospace`;
  ctx.textAlign = 'center';
  ctx.fillText('AI', cx, cy + 4);
  ctx.textAlign = 'left';
}

/* --------------------------------------------------------------------------
 * 6. 日常审批与跨工具自动化：多条件金额分支动态路由引擎
 * -------------------------------------------------------------------------- */
function drawWorkflowVisual(ctx: CanvasRenderingContext2D, w: number, fullH: number, t: number, h: number): void {
  drawGridBg(ctx, w, fullH, 26);

  const n1 = { x: w * 0.15, y: h * 0.5, label: '提交申请' };
  const n2 = { x: w * 0.45, y: h * 0.5, label: '规则校验' };
  const n3a = { x: w * 0.79, y: h * 0.28, label: '≤¥5k 主管批' };
  const n3b = { x: w * 0.79, y: h * 0.72, label: '>¥5k 财务批' };

  const bw = Math.max(66, Math.min(126, w * 0.2));
  const bh = Math.max(22, Math.min(32, h * 0.18));
  const branchHigh = Math.floor(t * 0.35) % 2 === 1;

  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(n1.x + bw / 2, n1.y);
  ctx.lineTo(n2.x - bw / 2, n2.y);
  ctx.stroke();

  [
    { target: n3a, active: !branchHigh },
    { target: n3b, active: branchHigh }
  ].forEach(({ target, active }) => {
    const sx = n2.x + bw / 2;
    const ex = target.x - bw / 2;
    const midX = (sx + ex) * 0.5;
    ctx.strokeStyle = active ? 'rgba(255,255,255,0.58)' : 'rgba(255,255,255,0.14)';
    ctx.lineWidth = active ? 1.6 : 1.1;
    ctx.beginPath();
    ctx.moveTo(sx, n2.y);
    ctx.quadraticCurveTo(midX, target.y, ex, target.y);
    ctx.stroke();

    if (active) {
      const p = (t * 0.75) % 1;
      const [dx, dy] = quadPoint(sx, n2.y, midX, target.y, ex, target.y, p);
      drawPulseDot(ctx, dx, dy, 3, '#34D399');
    }
  });

  const mp = (t * 0.75) % 1;
  drawPulseDot(ctx, n1.x + bw / 2 + (n2.x - n1.x - bw) * mp, n1.y, 2.8, '#FFFFFF');

  const drawBox = (x: number, y: number, label: string, highlight: boolean) => {
    roundRect(ctx, x - bw / 2, y - bh / 2, bw, bh, 9);
    ctx.fillStyle = highlight ? '#131816' : '#0D0D10';
    ctx.fill();
    ctx.strokeStyle = highlight ? '#34D399' : 'rgba(255,255,255,0.22)';
    ctx.lineWidth = highlight ? 1.4 : 1;
    ctx.stroke();
    ctx.fillStyle = highlight ? '#FFFFFF' : 'rgba(255,255,255,0.82)';
    ctx.font = `500 ${Math.max(8, Math.min(12, Math.round(w * 0.0185)))}px Manrope, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(label, x, y + 3.5);
    ctx.textAlign = 'left';
  };

  drawBox(n1.x, n1.y, n1.label, false);
  drawBox(n2.x, n2.y, n2.label, false);
  drawBox(n3a.x, n3a.y, n3a.label, !branchHigh);
  drawBox(n3b.x, n3b.y, n3b.label, branchHigh);
}

const RENDERERS: Record<
  LiveVisualKind,
  (ctx: CanvasRenderingContext2D, w: number, fullH: number, t: number, safeH: number) => void
> = {
  product: drawProductVisual,
  web: drawWebVisual,
  miniprogram: drawMiniprogramVisual,
  system: drawSystemVisual,
  ai: drawAiVisual,
  workflow: drawWorkflowVisual
};

/**
 * 扫描并挂载页面上所有 [data-live-visual] 实时业务动画画布（仅在可视区域内渲染，节能满帧）
 */
export function mountLiveVisuals(root: ParentNode = document): void {
  const hosts = [...root.querySelectorAll<HTMLElement>('[data-live-visual]')];
  if (hosts.length === 0) return;

  hosts.forEach((host) => {
    const kind = host.dataset.liveVisual as LiveVisualKind | undefined;
    if (!kind || !RENDERERS[kind]) return;

    let canvas = host.querySelector<HTMLCanvasElement>('canvas.live-visual-canvas');
    if (canvas) {
      canvas.dataset.kind = kind;
      return;
    }

    canvas = document.createElement('canvas');
    canvas.className = 'live-visual-canvas w-full h-full block';
    canvas.dataset.kind = kind;
    canvas.setAttribute('aria-hidden', 'true');
    host.prepend(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 320;
    let height = 200;
    const alwaysActive = host.dataset.liveAlwaysActive === 'true';
    let inView = true;

    const resize = () => {
      const rect = host.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      width = Math.round(rect.width);
      height = Math.round(rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(resize).observe(host);
    } else {
      window.addEventListener('resize', resize, { passive: true });
    }

    if (!alwaysActive && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          inView = Boolean(entries[0]?.isIntersecting);
        },
        { rootMargin: '120px' }
      );
      io.observe(host);
    }

    const start = performance.now() * 0.001;
    const tick = (nowMs: number) => {
      if (!document.body.contains(canvas!)) return;
      if ((alwaysActive || inView) && !document.hidden) {
        const currentKind = (canvas!.dataset.kind as LiveVisualKind) || kind;
        const insetBottom = Math.min(0.48, Math.max(0, Number(host.dataset.liveInsetBottom || 0)));
        const safeH = Math.max(80, height * (1 - insetBottom));
        const draw = RENDERERS[currentKind];
        if (draw) {
          draw(ctx, width, height, nowMs * 0.001 - start, safeH);
        }
      }
      window.requestAnimationFrame(tick);
    };
    window.requestAnimationFrame(tick);
  });
}
