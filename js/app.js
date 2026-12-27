/* ==========================================================================
   app.js — 页面交互：海报渲染、搜索高亮、详情弹窗、导出
   ========================================================================== */
(function () {
  'use strict';

  const cards = AtlasCatalog.cards;
  const families = AtlasCatalog.families;
  const famByKey = new Map(families.map(f => [f.key, f]));
  const cardIndex = new Map(cards.map((c, i) => [c.id, i]));
  const F = window.AtlasFormulas || {};
  const INK = '#17140F';
  const CARD_PAPER = '#FBF8F1';
  const W = AtlasPoster.W, H = AtlasPoster.H;

  const $ = (id) => document.getElementById(id);
  const el = {
    loading: $('loading'), loadingText: $('loadingText'),
    canvas: $('posterCanvas'), overlay: $('posterOverlay'),
    searchInput: $('searchInput'), searchCount: $('searchCount'), searchKbd: $('searchKbd'), searchClear: $('searchClear'),
    btnRandom: $('btnRandom'), btnExport: $('btnExport'), exportMenu: $('exportMenu'), exportWrap: $('exportMenuWrap'),
    modal: $('modal'), mClose: $('mClose'), mAccent: $('mAccent'), mDot: $('mDot'), mFam: $('mFam'), mId: $('mId'),
    mHint: $('mHint'), mAxisInfo: $('mAxisInfo'), mBadges: $('mBadges'), mName: $('mName'), mEn: $('mEn'),
    mFormula: $('mFormula'), mDomain: $('mDomain'), mRange: $('mRange'), mProps: $('mProps'), mNote: $('mNote'), mTags: $('mTags'),
    mPrev: $('mPrev'), mNext: $('mNext'), mCounter: $('mCounter'),
    modalCanvas: $('modalCanvas'), modalCanvasWrap: $('modalCanvasWrap'), plotTip: $('plotTip'),
    busy: $('busy'), busyTitle: $('busyTitle'), busySub: $('busySub'), toast: $('toast')
  };

  let searchMatches = [];
  let currentIndex = -1;
  let modalState = null;
  let exporting = false;
  let toastTimer = null;
  let lastFocusEl = null;

  /* ---------- 小工具 ---------- */
  function nextFrame() { return new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); }
  function hexToRgba(hex, a) {
    const h = hex.replace('#', '');
    const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function formatRich(str) {
    let s = escapeHtml(str);
    s = s.replace(/\^\{([^{}]+)\}/g, '<sup>$1</sup>');
    s = s.replace(/_\{([^{}]+)\}/g, '<sub>$1</sub>');
    s = s.replace(/\^([A-Za-z0-9+\-])/g, '<sup>$1</sup>');
    s = s.replace(/_([0-9])/g, '<sub>$1</sub>');
    return s;
  }
  function fmtNum(v) {
    if (!isFinite(v)) return '—';
    if (Math.abs(v) < 5e-4) return '0';
    const av = Math.abs(v);
    if (av >= 1000 || av < 0.001) return v.toExponential(2).replace('e+', 'e');
    return (+v.toFixed(3)).toString().replace('-', '−');
  }
  function plotLabel(type) {
    return ({ explicit: '显式函数', segments: '分段 / 阶梯', custom: '散点 / 分形', parametric: '参数曲线', polar: '极坐标曲线', surface: '空间曲面' })[type] || '函数图像';
  }
  function toast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('show'), 2800);
  }
  function showBusy(title, sub) {
    el.busyTitle.textContent = title;
    el.busySub.textContent = sub;
    el.busy.hidden = false;
  }
  function hideBusy() { el.busy.hidden = true; }

  /* ---------- 字体加载 ---------- */
  async function loadFonts() {
    if (!document.fonts || !document.fonts.load) return;
    const jobs = [
      ['900 40px "Atlas Serif"', '函数图鉴三条钟形曲线高等数学'],
      ['600 20px "Atlas Serif"', '函数图鉴'],
      ['400 14px "Atlas Sans"', '从幂函数三角函数到函数黎曼与魏尔斯特拉斯——图像全部由采样计算绘制读懂版图'],
      ['500 14px "Atlas Sans"', '函数图像族渐近线非初等函数'],
      ['700 14px "Atlas Sans"', '函数图鉴二次函数'],
      ['400 12px "Atlas Mono"', 'A01 0123456789'],
      ['500 12px "Atlas Mono"', 'A01 0123456789'],
      ['700 12px "Atlas Mono"', '01 0123456789'],
      ['500 12px "Space Grotesk"', 'ATLAS 0123456789'],
      ['600 12px "Space Grotesk"', 'ATLAS 0123456789'],
      ['700 12px "Space Grotesk"', '104 0123456789'],
      ['400 16px "Instrument Serif"', 'ƒ(x)Oxy'],
      ['italic 400 16px "Instrument Serif"', 'ƒ(x)Oxy']
    ];
    try {
      await Promise.all(jobs.map(([font, text]) => document.fonts.load(font, text)));
      await document.fonts.ready;
    } catch (e) { console.warn('font load', e); }
  }

  /* ---------- 海报悬浮层（可点击 / 可聚焦 / 搜索高亮） ---------- */
  function buildOverlay() {
    const frag = document.createDocumentFragment();
    for (const { card, rect } of AtlasPoster.layout.cards) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'card-hit';
      btn.dataset.id = card.id;
      btn.style.left = (rect.x / W * 100).toFixed(4) + '%';
      btn.style.top = (rect.y / H * 100).toFixed(4) + '%';
      btn.style.width = (rect.w / W * 100).toFixed(4) + '%';
      btn.style.height = (rect.h / H * 100).toFixed(4) + '%';
      btn.style.setProperty('--c', card.color);
      btn.style.setProperty('--c-soft', hexToRgba(card.color, 0.2));
      btn.setAttribute('aria-label', `${card.id} ${card.name}，点击查看大图与考点解析`);
      btn.addEventListener('click', () => openModal(card.id));
      frag.appendChild(btn);
    }
    el.overlay.appendChild(frag);
  }

  /* ---------- 搜索 ---------- */
  const searchIndex = new Map();
  function buildSearchIndex() {
    for (const c of cards) {
      const f = F[c.id];
      const text = [c.id, c.name, c.en, c.familyTitle, c.tags.join(' '), c.props.join(' '), c.note, c.domain, c.range, f ? f.tex : '']
        .join(' ').toLowerCase().replace(/\s+/g, ' ');
      searchIndex.set(c.id, text);
    }
  }
  function applySearch() {
    const raw = el.searchInput.value.trim();
    const q = raw.toLowerCase().replace(/\s+/g, ' ').trim();
    const tokens = q ? q.split(' ').filter(Boolean) : [];
    searchMatches = [];
    const hits = el.overlay.querySelectorAll('.card-hit');
    if (!tokens.length) {
      hits.forEach(b => b.classList.remove('dim', 'match'));
      el.searchCount.hidden = true;
      el.searchClear.hidden = true;
      el.searchKbd.hidden = false;
      return;
    }
    for (const b of hits) {
      const text = searchIndex.get(b.dataset.id) || '';
      const ok = tokens.every(t => text.includes(t));
      b.classList.toggle('match', ok);
      b.classList.toggle('dim', !ok);
      if (ok) searchMatches.push(b.dataset.id);
    }
    el.searchCount.hidden = false;
    el.searchClear.hidden = false;
    el.searchKbd.hidden = true;
    el.searchCount.textContent = searchMatches.length ? `${searchMatches.length} / ${cards.length}` : '0 幅';
    el.searchCount.classList.toggle('none', searchMatches.length === 0);
  }
  function clearSearch(focus) {
    el.searchInput.value = '';
    applySearch();
    if (focus) el.searchInput.focus();
  }

  /* ---------- 导出 ---------- */
  function closeMenu() {
    el.exportMenu.hidden = true;
    el.btnExport.setAttribute('aria-expanded', 'false');
  }
  function toggleMenu() {
    const willOpen = el.exportMenu.hidden;
    el.exportMenu.hidden = !willOpen;
    el.btnExport.setAttribute('aria-expanded', String(willOpen));
  }
  function downloadBlob(blob, filename) {
    const a = document.createElement('a');
    const url = URL.createObjectURL(blob);
    a.href = url; a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 1800);
  }
  async function exportPNG(scale) {
    if (exporting) return;
    exporting = true; closeMenu();
    try {
      if (scale === 2) {
        showBusy('正在导出高清 PNG…', '3360 × 5040 px · 2× 分辨率');
        await nextFrame();
        const blob = await new Promise((res, rej) => el.canvas.toBlob(b => b ? res(b) : rej(new Error('toBlob failed')), 'image/png'));
        downloadBlob(blob, '函数图鉴-高等数学-2x-3360x5040.png');
        hideBusy();
        toast('高清 PNG 已导出 · 3360 × 5040 px');
      } else {
        showBusy('正在渲染超清 PNG…', '5040 × 7560 px · 3× 分辨率，需要几秒钟');
        await nextFrame(); await nextFrame();
        const cv = document.createElement('canvas');
        await AtlasPoster.renderPoster(cv, 3);
        await nextFrame();
        const blob = await new Promise((res, rej) => cv.toBlob(b => b ? res(b) : rej(new Error('toBlob failed')), 'image/png'));
        downloadBlob(blob, '函数图鉴-高等数学-3x-5040x7560.png');
        hideBusy();
        toast('超清 PNG 已导出 · 5040 × 7560 px');
      }
    } catch (err) {
      console.error(err);
      hideBusy();
      toast('导出失败：' + (err && err.message ? err.message : '请重试'));
    } finally {
      exporting = false;
    }
  }
  async function exportPDF() {
    if (exporting) return;
    exporting = true; closeMenu();
    try {
      showBusy('正在生成 PDF 海报…', '嵌入 5040 × 7560 超清图像 · 594 × 891 mm');
      await nextFrame(); await nextFrame();
      if (!window.jspdf || !window.jspdf.jsPDF) throw new Error('PDF 组件未加载');
      const cv = document.createElement('canvas');
      await AtlasPoster.renderPoster(cv, 3);
      await nextFrame();
      const imgData = cv.toDataURL('image/jpeg', 0.94);
      const pdf = new window.jspdf.jsPDF({ orientation: 'portrait', unit: 'mm', format: [594, 891], compress: true });
      pdf.addImage(imgData, 'JPEG', 0, 0, 594, 891, undefined, 'FAST');
      pdf.save('函数图鉴-高等数学-海报-594x891mm.pdf');
      hideBusy();
      toast('PDF 已导出 · 594 × 891 mm（约 60 × 90 cm）');
    } catch (err) {
      console.error(err);
      hideBusy();
      toast('PDF 导出失败：' + (err && err.message ? err.message : '请重试'));
    } finally {
      exporting = false;
    }
  }

  /* ---------- 详情弹窗 ---------- */
  function axisInfoText(model, card) {
    if (card.plot.type === 'surface') return '三维投影 · 可拖动旋转';
    const xInside = model.yMin <= 0 && 0 <= model.yMax;
    const yInside = model.xMin <= 0 && 0 <= model.xMax;
    const xTxt = xInside ? 'x 轴在 y=0' : (model.yMin > 0 ? 'x 轴贴底边' : 'x 轴贴顶边');
    const yTxt = yInside ? 'y 轴在 x=0' : (model.xMin > 0 ? 'y 轴贴左边' : 'y 轴贴右边');
    return `计算所得：${xTxt} · ${yTxt}`;
  }
  function modalHintText(card) {
    const t = card.plot.type;
    if (t === 'surface') return '按住拖动，旋转观察曲面';
    if (t === 'explicit' || t === 'segments') return '移动鼠标，读取曲线上点的坐标';
    if (t === 'parametric') return '曲线由参数方程逐点采样计算';
    if (t === 'polar') return '曲线由极坐标方程逐点采样计算';
    if (t === 'custom') return '有理点与无理点两层稠密散点';
    return '';
  }

  function setupModalCanvas(card, fam) {
    const wrap = el.modalCanvasWrap;
    const cssW = Math.max(280, wrap.clientWidth || 560);
    const cssH = Math.round(Math.min(520, Math.max(300, cssW * 0.72)));
    const dpr = Math.min(2.5, Math.max(1, window.devicePixelRatio || 1));
    const cv = el.modalCanvas;
    cv.width = Math.round(cssW * dpr);
    cv.height = Math.round(cssH * dpr);
    cv.style.width = '100%';
    cv.style.height = 'auto';
    cv.classList.toggle('draggable', card.plot.type === 'surface');
    cv.classList.remove('dragging');
    el.plotTip.hidden = true;
    el.plotTip.textContent = '';
    modalState = {
      card, fam, cssW, cssH, dpr,
      rect: { x: 0, y: 0, w: cssW, h: cssH },
      model: null,
      hover: null,
      azim: card.plot.azim != null ? card.plot.azim : -35,
      elev: card.plot.elev != null ? card.plot.elev : 26,
      dragging: false, dragX: 0, dragY: 0, startAzim: 0, startElev: 0,
      raf: 0
    };
    drawModalBase();
  }

  function currentModalSpec() {
    const s = modalState;
    if (s.card.plot.type === 'surface') {
      return Object.assign({}, s.card.plot, { azim: s.azim, elev: s.elev });
    }
    return s.card.plot;
  }

  function drawModalBase() {
    const s = modalState;
    if (!s) return;
    const ctx = el.modalCanvas.getContext('2d');
    ctx.setTransform(s.dpr, 0, 0, s.dpr, 0, 0);
    ctx.clearRect(0, 0, s.cssW, s.cssH);
    ctx.fillStyle = CARD_PAPER;
    ctx.fillRect(0, 0, s.cssW, s.cssH);
    const spec = currentModalSpec();
    const model = AtlasPlot.prepare(spec, s.rect, { detail: true, color: s.fam.color, paper: CARD_PAPER, ink: INK });
    s.model = model;
    AtlasPlot.draw(ctx, model, { detail: true, color: s.fam.color, paper: CARD_PAPER, ink: INK });
    el.mAxisInfo.textContent = axisInfoText(model, s.card);
    if (s.hover) drawHoverOverlay(ctx, model, s.hover, s.fam.color);
  }

  function drawHoverOverlay(ctx, model, hover, color) {
    const px = model.mapX(hover.x), py = model.mapY(hover.y);
    if (!isFinite(px) || !isFinite(py)) return;
    const inner = model.inner;
    if (py < inner.y - 1 || py > inner.y + inner.h + 1) return;
    ctx.save();
    ctx.strokeStyle = 'rgba(23,20,15,0.34)';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(px, inner.y);
    ctx.lineTo(px, inner.y + inner.h);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.arc(px, py, 7, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(251,248,241,0.85)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(px, py, 4.6, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = CARD_PAPER;
    ctx.stroke();
    ctx.restore();
  }

  function scheduleSurfaceRedraw() {
    const s = modalState;
    if (!s || s.raf) return;
    s.raf = requestAnimationFrame(() => {
      s.raf = 0;
      drawModalBase();
    });
  }

  function onModalPointerDown(e) {
    const s = modalState;
    if (!s) return;
    if (s.card.plot.type === 'surface') {
      s.dragging = true;
      s.dragX = e.clientX; s.dragY = e.clientY;
      s.startAzim = s.azim; s.startElev = s.elev;
      el.modalCanvas.classList.add('dragging');
      el.modalCanvas.setPointerCapture && el.modalCanvas.setPointerCapture(e.pointerId);
      e.preventDefault();
    }
  }
  function onModalPointerMove(e) {
    const s = modalState;
    if (!s) return;
    const cv = el.modalCanvas;
    if (s.card.plot.type === 'surface') {
      if (s.dragging) {
        const dx = e.clientX - s.dragX, dy = e.clientY - s.dragY;
        s.azim = s.startAzim + dx * 0.55;
        s.elev = Math.max(8, Math.min(72, s.startElev + dy * 0.32));
        scheduleSurfaceRedraw();
      }
      return;
    }
    const t = s.card.plot.type;
    if (t !== 'explicit' && t !== 'segments') return;
    const model = s.model;
    if (!model) return;
    const r = cv.getBoundingClientRect();
    const mx = (e.clientX - r.left) * (s.cssW / r.width);
    const my = (e.clientY - r.top) * (s.cssH / r.height);
    const inner = model.inner;
    if (mx < inner.x - 2 || mx > inner.x + inner.w + 2 || my < inner.y - 2 || my > inner.y + inner.h + 2) {
      if (s.hover) { s.hover = null; el.plotTip.hidden = true; drawModalBase(); }
      return;
    }
    const xData = model.xMin + (mx - inner.x) / inner.w * (model.xMax - model.xMin);
    const y = AtlasPlot.evalAt(model, xData);
    if (typeof y !== 'number' || !isFinite(y)) {
      if (s.hover) { s.hover = null; el.plotTip.hidden = true; drawModalBase(); }
      return;
    }
    s.hover = { x: xData, y };
    el.plotTip.hidden = false;
    el.plotTip.textContent = `x = ${fmtNum(xData)}   f(x) = ${fmtNum(y)}`;
    drawModalBase();
  }
  function onModalPointerUp(e) {
    const s = modalState;
    if (!s) return;
    if (s.dragging) {
      s.dragging = false;
      el.modalCanvas.classList.remove('dragging');
      try { el.modalCanvas.releasePointerCapture && el.modalCanvas.releasePointerCapture(e.pointerId); } catch (err) {}
    }
  }
  function onModalPointerLeave() {
    const s = modalState;
    if (!s) return;
    if (s.card.plot.type === 'explicit' || s.card.plot.type === 'segments') {
      if (s.hover) { s.hover = null; el.plotTip.hidden = true; drawModalBase(); }
    }
  }

  function openModal(id) {
    const idx = cardIndex.get(id);
    if (idx == null) return;
    if (el.modal.hidden) {
      lastFocusEl = document.activeElement;
    }
    currentIndex = idx;
    const card = cards[idx];
    const fam = famByKey.get(card.family);
    const panel = el.modal.querySelector('.modal-panel');
    panel.style.setProperty('--c', fam.color);
    panel.style.setProperty('--c-soft', hexToRgba(fam.color, 0.11));
    el.mDot.style.background = fam.color;
    el.mFam.textContent = `族 ${fam.num} · ${fam.title}`;
    el.mId.textContent = card.id;
    el.mName.textContent = card.name;
    el.mEn.textContent = card.en;
    el.mBadges.innerHTML =
      `<span class="chip"><span class="dot"></span>${escapeHtml(fam.title)}</span>` +
      `<span class="chip">${escapeHtml(plotLabel(card.plot.type))}</span>` +
      (card.badge ? `<span class="chip non">${escapeHtml(card.badge)}等函数</span>` : '');
    // 公式：有完整定义时展示完整定义
    const fkey = card.texDetail ? card.id + '__detail' : card.id;
    const fobj = F[fkey] || F[card.id];
    el.mFormula.innerHTML = fobj ? fobj.svg : escapeHtml(card.tex || '');
    el.mDomain.innerHTML = formatRich(card.domain);
    el.mRange.innerHTML = formatRich(card.range);
    el.mProps.innerHTML = card.props.map(p => `<li>${formatRich(p)}</li>`).join('');
    el.mNote.innerHTML = formatRich(card.note);
    el.mTags.innerHTML = (card.tags || []).map(t => `<span>${escapeHtml(t)}</span>`).join('');
    el.mHint.textContent = modalHintText(card);
    el.mCounter.textContent = `${idx + 1} / ${cards.length}`;
    el.plotTip.hidden = true;
    el.plotTip.textContent = '';
    el.mAxisInfo.textContent = '';
    const body = el.modal.querySelector('.modal-body');
    if (body) body.scrollTop = 0;
    document.body.classList.add('modal-open');
    const topbar = document.querySelector('.topbar');
    const mainEl = document.querySelector('main');
    if (topbar) topbar.inert = true;
    if (mainEl) mainEl.inert = true;
    el.modal.hidden = false;
    el.mClose.focus({ preventScroll: true });
    // 等布局完成后按实际宽度初始化画布
    requestAnimationFrame(() => {
      if (currentIndex === idx) setupModalCanvas(card, fam);
    });
    try { history.replaceState(null, '', '#' + card.id); } catch (e) {}
  }

  function closeModal() {
    if (el.modal.hidden) return;
    el.modal.hidden = true;
    document.body.classList.remove('modal-open');
    const topbar = document.querySelector('.topbar');
    const mainEl = document.querySelector('main');
    if (topbar) topbar.inert = false;
    if (mainEl) mainEl.inert = false;
    currentIndex = -1;
    if (modalState) {
      if (modalState.raf) cancelAnimationFrame(modalState.raf);
      modalState = null;
    }
    el.plotTip.hidden = true;
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    if (lastFocusEl && document.contains(lastFocusEl) && typeof lastFocusEl.focus === 'function') {
      lastFocusEl.focus({ preventScroll: true });
    }
    lastFocusEl = null;
  }
  function stepModal(delta) {
    if (currentIndex < 0) return;
    const next = (currentIndex + delta + cards.length) % cards.length;
    openModal(cards[next].id);
  }

  /* ---------- 事件绑定 ---------- */
  function bindUI() {
    el.searchInput.addEventListener('input', applySearch);
    el.searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (searchMatches.length) openModal(searchMatches[0]);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        clearSearch(true);
      }
    });
    el.searchClear.addEventListener('click', () => clearSearch(true));

    el.btnRandom.addEventListener('click', () => {
      let i = Math.floor(Math.random() * cards.length);
      if (cards.length > 1 && i === currentIndex) i = (i + 1) % cards.length;
      openModal(cards[i].id);
    });

    el.btnExport.addEventListener('click', (e) => { e.stopPropagation(); toggleMenu(); });
    el.exportMenu.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-export]');
      if (!btn) return;
      const mode = btn.dataset.export;
      if (mode === 'png2') exportPNG(2);
      else if (mode === 'png3') exportPNG(3);
      else if (mode === 'pdf') exportPDF();
    });
    document.addEventListener('click', (e) => {
      if (!el.exportWrap.contains(e.target)) closeMenu();
    });

    el.mClose.addEventListener('click', closeModal);
    el.modal.querySelector('.modal-backdrop').addEventListener('click', closeModal);
    el.mPrev.addEventListener('click', () => stepModal(-1));
    el.mNext.addEventListener('click', () => stepModal(1));

    el.modalCanvas.addEventListener('pointerdown', onModalPointerDown);
    el.modalCanvas.addEventListener('pointermove', onModalPointerMove);
    el.modalCanvas.addEventListener('pointerup', onModalPointerUp);
    el.modalCanvas.addEventListener('pointercancel', onModalPointerUp);
    el.modalCanvas.addEventListener('pointerleave', onModalPointerLeave);

    document.addEventListener('keydown', (e) => {
      const inModal = !el.modal.hidden;
      if (inModal) {
        if (e.key === 'Escape') { e.preventDefault(); closeModal(); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); stepModal(-1); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); stepModal(1); }
        return;
      }
      const tag = (e.target && e.target.tagName || '').toLowerCase();
      const typing = tag === 'input' || tag === 'textarea' || (e.target && e.target.isContentEditable);
      if ((e.key === '/' && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        el.searchInput.focus();
        el.searchInput.select();
      } else if (e.key === 'Escape') {
        if (el.searchInput.value) clearSearch(false);
        closeMenu();
      }
    });

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      if (el.modal.hidden) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!el.modal.hidden && currentIndex >= 0) {
          const card = cards[currentIndex];
          setupModalCanvas(card, famByKey.get(card.family));
        }
      }, 160);
    });

    window.addEventListener('hashchange', () => {
      const id = decodeURIComponent(location.hash.slice(1)).toUpperCase();
      if (id && cardIndex.has(id) && id !== (currentIndex >= 0 ? cards[currentIndex].id : '')) openModal(id);
    });
  }

  /* ---------- 启动 ---------- */
  async function init() {
    buildSearchIndex();
    buildOverlay();
    bindUI();
    try {
      el.loadingText.textContent = '正在加载字体与公式…';
      await loadFonts();
      el.loadingText.textContent = '正在采样计算 104 幅函数图像…';
      await nextFrame();
      await AtlasPoster.renderPoster(el.canvas, 2);
      el.loadingText.textContent = '排版完成';
      await nextFrame();
    } catch (err) {
      console.error(err);
      el.loadingText.textContent = '渲染出现问题：' + (err && err.message ? err.message : err);
      await new Promise(r => setTimeout(r, 1600));
    }
    el.loading.classList.add('done');
    // 深链：#A01
    const id = decodeURIComponent(location.hash.slice(1)).toUpperCase();
    if (id && cardIndex.has(id)) {
      setTimeout(() => openModal(id), 240);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
