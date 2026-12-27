/* ==========================================================================
   poster.js — 海报主画布渲染器（1680 × 2520 虚拟坐标，2× / 3× 导出）
   ========================================================================== */
(function (root) {
  'use strict';
  const P = root.AtlasPlot;
  const FI = root.AtlasFormulaImg;
  const C = root.AtlasCatalog;

  const W = 1680, H = 2520, M = 36, COLS = 8;
  const GAP_X = 8, ROW_GAP = 6, SEC_GAP = 8;
  const HEAD_H = 24, HEAD_GAP = 6, CARD_H = 136;
  const GRID_TOP = 336;
  const CARD_W = (W - 2 * M - (COLS - 1) * GAP_X) / COLS; // 194

  const PAPER = '#F3EEE3';
  const CARD = '#FBF8F1';
  const INK = '#17140F';
  const MUTED = '#71685B';
  const VERMILION = '#D7492B';

  const SERIF = '"Atlas Serif", "Noto Serif SC", serif';
  const SANS = '"Atlas Sans", "Noto Sans SC", sans-serif';
  const MONO = '"Atlas Mono", "JetBrains Mono", monospace';
  const GROTESK = '"Space Grotesk", "Atlas Sans", sans-serif';
  const ITALIC = '"Instrument Serif", Georgia, serif';

  function rgba(hex, a) { return P.rgba(hex, a); }

  /* ---------- 布局 ---------- */
  const layout = { W, H, M, cardW: CARD_W, cardH: CARD_H, sections: [], cards: [] };
  (function computeLayout() {
    let y = GRID_TOP;
    for (let fi = 0; fi < C.families.length; fi++) {
      const fam = C.families[fi];
      const famCards = C.cards.filter(c => c.family === fam.key);
      const rows = Math.ceil(famCards.length / COLS);
      const sec = { fam, cards: [], y, headH: HEAD_H, rows };
      const cardsTop = y + HEAD_H + HEAD_GAP;
      famCards.forEach((card, i) => {
        const r = Math.floor(i / COLS), c = i % COLS;
        const rect = {
          x: M + c * (CARD_W + GAP_X),
          y: cardsTop + r * (CARD_H + ROW_GAP),
          w: CARD_W, h: CARD_H
        };
        sec.cards.push({ card, rect });
        layout.cards.push({ card, rect, section: sec });
      });
      sec.height = HEAD_H + HEAD_GAP + rows * CARD_H + (rows - 1) * ROW_GAP;
      y += sec.height + (fi < C.families.length - 1 ? SEC_GAP : 0);
      layout.sections.push(sec);
    }
    layout.gridBottom = y;
  })();

  /* ---------- 绘图工具 ---------- */
  function roundRect(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function spacedText(ctx, text, x, y, spacing, align) {
    spacing = spacing || 0;
    const widths = [];
    let total = 0;
    for (const ch of Array.from(text)) {
      const w = ctx.measureText(ch).width;
      widths.push(w);
      total += w + spacing;
    }
    total -= spacing;
    let cx = x;
    if (align === 'right') cx = x - total;
    else if (align === 'center') cx = x - total / 2;
    const oldAlign = ctx.textAlign;
    ctx.textAlign = 'left';
    let i = 0;
    for (const ch of Array.from(text)) {
      ctx.fillText(ch, cx, y);
      cx += widths[i] + spacing;
      i++;
    }
    ctx.textAlign = oldAlign;
    return total;
  }
  function spacedWidth(ctx, text, spacing) {
    let total = 0;
    for (const ch of Array.from(text)) total += ctx.measureText(ch).width + (spacing || 0);
    return total - (spacing || 0);
  }

  function mulberry32(a) {
    return function () {
      let t = a += 0x6D2B79F5;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  let noisePattern = null;
  function getNoisePattern(ctx) {
    if (noisePattern) return noisePattern;
    const size = 180;
    const cv = document.createElement('canvas');
    cv.width = size; cv.height = size;
    const c = cv.getContext('2d');
    const img = c.createImageData(size, size);
    const rnd = mulberry32(20261227);
    for (let i = 0; i < size * size; i++) {
      const v = rnd();
      const dark = v < 0.5;
      const a = Math.floor(rnd() * 26);
      img.data[i * 4] = dark ? 40 : 255;
      img.data[i * 4 + 1] = dark ? 32 : 250;
      img.data[i * 4 + 2] = dark ? 22 : 238;
      img.data[i * 4 + 3] = a;
    }
    c.putImageData(img, 0, 0);
    noisePattern = ctx.createPattern(cv, 'repeat');
    return noisePattern;
  }

  function drawPaper(ctx) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#F7F2E8');
    g.addColorStop(0.42, '#F3EEE3');
    g.addColorStop(1, '#EFE8DA');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    // 细颗粒纸纹
    ctx.save();
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = getNoisePattern(ctx);
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
    // 极淡的坐标纸底纹（只出现在页边，不影响阅读）
    ctx.save();
    ctx.strokeStyle = rgba(INK, 0.028);
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 24) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
    for (let y = 0; y <= H; y += 24) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
    ctx.stroke();
    ctx.restore();
  }

  /* ---------- 页眉 ---------- */
  const hero = {
    x: 1004, y: 78, w: 640, h: 226,
    plot: { x: 1016, y: 106, w: 616, h: 154 },
    curves: [
      { key: 'hero_rat', color: '#2453C6', f: (x) => 1 / (1 + x * x), label: '有理函数' },
      { key: 'hero_sinc', color: '#0A7C6C', f: (x) => (x === 0 ? 1 : Math.sin(x) / x), label: '辛格函数' },
      { key: 'hero_gauss', color: VERMILION, f: (x) => Math.exp(-x * x), label: '高斯函数' }
    ]
  };

  function drawHeader(ctx) {
    // 顶部元信息
    ctx.fillStyle = VERMILION;
    ctx.fillRect(M, 42, 8, 8);
    ctx.fillStyle = INK;
    ctx.font = `700 11px ${SANS}`;
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';
    spacedText(ctx, '高等数学图像志', M + 15, 51, 0.6);
    ctx.fillStyle = MUTED;
    ctx.font = `600 8.5px ${GROTESK}`;
    spacedText(ctx, 'MATHEMATICAL ATLAS · VOL. 01', M + 148, 50.5, 1.7);
    ctx.textAlign = 'right';
    ctx.fillStyle = rgba(INK, 0.62);
    ctx.font = `600 8.5px ${GROTESK}`;
    spacedText(ctx, '104 FUNCTIONS   ·   9 FAMILIES   ·   6 RENDERING ENGINES   ·   MMXXVI', W - M, 50.5, 1.35, 'right');

    ctx.strokeStyle = rgba(INK, 0.2);
    ctx.lineWidth = 0.8;
    ctx.beginPath(); ctx.moveTo(M, 64.5); ctx.lineTo(W - M, 64.5); ctx.stroke();

    // 引题
    ctx.fillStyle = VERMILION;
    ctx.fillRect(38, 86, 22, 2);
    ctx.fillStyle = rgba(INK, 0.78);
    ctx.font = `600 10px ${GROTESK}`;
    spacedText(ctx, 'THE ATLAS OF CALCULUS FUNCTIONS', 68, 91, 2.5);

    // 主标题
    ctx.fillStyle = INK;
    ctx.font = `900 140px ${SERIF}`;
    ctx.textBaseline = 'alphabetic';
    spacedText(ctx, '函数图鉴', 32, 224, -3);

    // 朱红印章
    ctx.save();
    ctx.translate(628, 152);
    ctx.rotate(-5.5 * Math.PI / 180);
    ctx.fillStyle = VERMILION;
    roundRect(ctx, -28, -28, 56, 56, 4); ctx.fill();
    ctx.strokeStyle = rgba(PAPER, 0.85);
    ctx.lineWidth = 1.1;
    roundRect(ctx, -23.5, -23.5, 47, 47, 2); ctx.stroke();
    ctx.fillStyle = '#FBF3E8';
    ctx.font = `900 21px ${SERIF}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('高', 0, -10.5);
    ctx.fillText('数', 0, 11.5);
    ctx.restore();

    // 副标题
    ctx.fillStyle = rgba(INK, 0.76);
    ctx.font = `400 14.2px ${SANS}`;
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.fillText('从幂函数、三角函数到 Γ 函数、黎曼 ζ 函数与魏尔斯特拉斯函数——', 38, 252);
    ctx.fillText('104 幅图像全部由采样计算绘制，一张图读懂高等数学的曲线版图。', 38, 273);

    // 数据条
    const stats = [
      ['104', '幅函数图像'],
      ['9', '大函数族'],
      ['6', '类绘制引擎'],
      ['100%', '数值计算绘制']
    ];
    let sx = 38;
    const sy = 302;
    for (const [num, label] of stats) {
      ctx.fillStyle = INK;
      ctx.font = `700 16.5px ${GROTESK}`;
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(num, sx, sy);
      const nw = ctx.measureText(num).width;
      ctx.fillStyle = rgba(INK, 0.58);
      ctx.font = `500 9.2px ${SANS}`;
      ctx.fillText(label, sx + nw + 5, sy - 1);
      const lw = ctx.measureText(label).width;
      sx += nw + 5 + lw + 26;
    }

    drawHero(ctx);
  }

  function drawHero(ctx) {
    const h = hero;
    // 面板
    ctx.save();
    ctx.fillStyle = rgba(CARD, 0.78);
    ctx.strokeStyle = rgba(INK, 0.14);
    ctx.lineWidth = 0.8;
    roundRect(ctx, h.x, h.y, h.w, h.h, 4);
    ctx.fill(); ctx.stroke();

    // 标题行
    ctx.fillStyle = INK;
    ctx.font = `900 15px ${SERIF}`;
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.fillText('三条钟形曲线', h.x + 16, h.y + 23);
    const tw = ctx.measureText('三条钟形曲线').width;
    ctx.fillStyle = rgba(INK, 0.52);
    ctx.font = `600 7.2px ${GROTESK}`;
    spacedText(ctx, 'THREE BELLS, ONE AXIS', h.x + 16 + tw + 12, h.y + 22, 1.3);
    ctx.textAlign = 'right';
    ctx.font = `500 7.6px ${MONO}`;
    ctx.fillStyle = rgba(INK, 0.48);
    ctx.fillText('x ∈ [−6.5, 6.5]   y ∈ [−0.45, 1.35]', h.x + h.w - 14, h.y + 22);

    // 三条曲线共用同一坐标系：先准备三个模型，再画一次坐标轴
    const models = h.curves.map(c => P.prepare({
      type: 'explicit', f: c.f, xRange: [-6.5, 6.5], yRange: [-0.45, 1.35], samples: 720
    }, h.plot, { detail: true, color: c.color, paper: CARD, ink: INK }));
    P.drawAxesFrame(ctx, models[0]);
    for (const m of models) P.drawExplicitCurve(ctx, m);

    // 图例
    ctx.textBaseline = 'middle';
    let lx = h.x + 20;
    const ly = h.y + 205;
    for (const c of h.curves) {
      ctx.strokeStyle = c.color;
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + 18, ly); ctx.stroke();
      const r = FI.drawHeightSync(ctx, c.key, lx + 25, ly, 14.5, INK);
      const fw = r ? r.w : 40;
      ctx.fillStyle = rgba(INK, 0.68);
      ctx.font = `500 9.4px ${SANS}`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(c.label, lx + 25 + fw + 8, ly + 0.5);
      lx += 25 + fw + 8 + ctx.measureText(c.label).width + 34;
    }
    ctx.restore();
  }

  /* ---------- 分族标题 ---------- */
  function drawSectionHeader(ctx, sec) {
    const fam = sec.fam;
    const y = sec.y;
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';
    // 编号
    ctx.fillStyle = fam.color;
    ctx.font = `700 11.5px ${MONO}`;
    ctx.fillText(fam.num, M, y + 16);
    // 中文标题
    ctx.fillStyle = INK;
    ctx.font = `900 16.5px ${SERIF}`;
    const titleX = M + 31;
    ctx.fillText(fam.title, titleX, y + 16.5);
    const titleW = ctx.measureText(fam.title).width;
    // 英文副题
    ctx.fillStyle = rgba(INK, 0.48);
    ctx.font = `600 7.1px ${GROTESK}`;
    const enX = titleX + titleW + 13;
    const enW = spacedText(ctx, fam.en, enX, y + 15.5, 1.15);
    // 数量
    ctx.fillStyle = rgba(INK, 0.6);
    ctx.font = `500 9px ${SANS}`;
    ctx.textAlign = 'right';
    const countText = `${sec.cards.length} 幅`;
    ctx.fillText(countText, W - M, y + 15.5);
    const countW = ctx.measureText(countText).width;
    // 细线
    const lineX0 = enX + enW + 14;
    const lineX1 = W - M - countW - 14;
    if (lineX1 > lineX0 + 8) {
      ctx.strokeStyle = rgba(INK, 0.16);
      ctx.lineWidth = 0.75;
      ctx.beginPath(); ctx.moveTo(lineX0, y + 12); ctx.lineTo(lineX1, y + 12); ctx.stroke();
      ctx.fillStyle = fam.color;
      ctx.beginPath(); ctx.arc(lineX0 - 5, y + 12, 1.8, 0, Math.PI * 2); ctx.fill();
    }
  }

  /* ---------- 单张卡片 ---------- */
  function drawCard(ctx, card, rect) {
    const { x, y, w, h } = rect;
    const fam = C.families.find(f => f.key === card.family);
    const color = fam.color;

    // 卡片底
    ctx.fillStyle = CARD;
    roundRect(ctx, x, y, w, h, 3.5);
    ctx.fill();
    ctx.strokeStyle = rgba(INK, 0.11);
    ctx.lineWidth = 0.7;
    roundRect(ctx, x + 0.35, y + 0.35, w - 0.7, h - 0.7, 3.3);
    ctx.stroke();

    // 曲线绘制区（引擎内部自行求解坐标轴位置）
    const plotRect = { x: x + 7, y: y + 4, w: w - 14, h: 90 };
    const model = P.prepare(card.plot, plotRect, { color, paper: CARD, ink: INK });
    P.draw(ctx, model, { color, paper: CARD, ink: INK });

    // 分隔线
    ctx.strokeStyle = rgba(INK, 0.09);
    ctx.lineWidth = 0.65;
    ctx.beginPath(); ctx.moveTo(x + 10, y + 97); ctx.lineTo(x + w - 10, y + 97); ctx.stroke();

    // 名称（必要时缩小字号）
    let nameSize = 11.2;
    ctx.font = `700 ${nameSize}px ${SANS}`;
    const idxW = 22;
    const maxNameW = w - 20 - idxW - 6;
    while (ctx.measureText(card.name).width > maxNameW && nameSize > 9) {
      nameSize -= 0.3;
      ctx.font = `700 ${nameSize}px ${SANS}`;
    }
    ctx.fillStyle = INK;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(card.name, x + 10, y + 110.5);

    // 编号
    ctx.fillStyle = color;
    ctx.font = `500 8.2px ${MONO}`;
    ctx.textAlign = 'right';
    ctx.fillText(card.id, x + w - 10, y + 110.2);

    // 公式
    FI.drawCenteredSync(ctx, card.id, x + 7, y + 112, w - 14, 19.5, INK);

    // 非初等徽标
    if (card.badge) {
      const bw = 26, bh = 12;
      const bx = x + w - 9 - bw, by = y + 8;
      ctx.save();
      ctx.fillStyle = rgba(CARD, 0.9);
      ctx.strokeStyle = rgba(color, 0.55);
      ctx.lineWidth = 0.65;
      roundRect(ctx, bx, by, bw, bh, 6);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = color;
      ctx.font = `500 7px ${SANS}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('非初', bx + bw / 2, by + bh / 2 + 0.4);
      ctx.restore();
    }
  }

  /* ---------- 页脚 ---------- */
  function drawFooter(ctx) {
    ctx.strokeStyle = rgba(INK, 0.18);
    ctx.lineWidth = 0.8;
    ctx.beginPath(); ctx.moveTo(M, 2480); ctx.lineTo(W - M, 2480); ctx.stroke();

    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';
    ctx.fillStyle = INK;
    ctx.font = `italic 400 17px ${ITALIC}`;
    ctx.fillText('ƒ', M, 2500);
    ctx.font = `900 10.5px ${SERIF}`;
    ctx.fillText('高等数学函数图鉴', M + 20, 2499.5);

    // 图例
    let lx = 262;
    ctx.strokeStyle = rgba(VERMILION, 0.65);
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 2.6]);
    ctx.beginPath(); ctx.moveTo(lx, 2495.5); ctx.lineTo(lx + 17, 2495.5); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = rgba(INK, 0.62);
    ctx.font = `500 8.8px ${SANS}`;
    ctx.fillText('渐近线', lx + 23, 2498.8);
    lx += 23 + 30 + 20;

    // 非初徽标
    ctx.strokeStyle = rgba(INK, 0.45);
    ctx.lineWidth = 0.65;
    roundRect(ctx, lx, 2489, 23, 11, 5.5); ctx.stroke();
    ctx.fillStyle = rgba(INK, 0.7);
    ctx.font = `500 6.5px ${SANS}`;
    ctx.textAlign = 'center';
    ctx.fillText('非初', lx + 11.5, 2497.6);
    ctx.textAlign = 'left';
    ctx.font = `500 8.8px ${SANS}`;
    ctx.fillText('非初等函数', lx + 29, 2498.8);
    lx += 29 + 54 + 20;

    ctx.fillStyle = rgba(INK, 0.62);
    ctx.font = `500 8.8px ${SANS}`;
    ctx.fillText('所有曲线均由采样计算绘制 · 坐标轴位置由定义域与值域自动求解', lx, 2498.8);

    ctx.textAlign = 'right';
    ctx.fillStyle = rgba(INK, 0.5);
    ctx.font = `600 7.5px ${GROTESK}`;
    spacedText(ctx, 'ATLAS OF CALCULUS FUNCTIONS · PLATE 01/01 · MMXXVI', W - M, 2498.8, 1.3, 'right');
  }

  /* ---------- 主渲染 ---------- */
  async function renderPoster(canvas, scale, opts) {
    opts = opts || {};
    scale = scale || 2;
    canvas.width = Math.round(W * scale);
    canvas.height = Math.round(H * scale);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, W, H);

    // 预加载公式
    const keys = C.cards.map(c => c.id).concat(['hero_gauss', 'hero_sinc', 'hero_rat']);
    await FI.preload(keys, INK);

    drawPaper(ctx);
    drawHeader(ctx);
    for (const sec of layout.sections) {
      drawSectionHeader(ctx, sec);
      for (const { card, rect } of sec.cards) drawCard(ctx, card, rect);
    }
    drawFooter(ctx);
    return canvas;
  }

  root.AtlasPoster = {
    W, H, layout, renderPoster,
    colors: { PAPER, CARD, INK, MUTED, VERMILION },
    fonts: { SERIF, SANS, MONO, GROTESK, ITALIC }
  };
})(window);
