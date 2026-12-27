/* ==========================================================================
   formula-img.js — 将预渲染的公式 SVG 转为可绘制图像，并缓存
   ========================================================================== */
(function (root) {
  'use strict';
  const F = root.AtlasFormulas || {};
  const cache = new Map();

  function parseInfo(svg) {
    const m = svg.match(/viewBox="([^"]+)"/);
    if (!m) return { vbW: 100, vbH: 40, aspect: 2.5 };
    const p = m[1].trim().split(/\s+/).map(Number);
    return { vbW: p[2], vbH: p[3], aspect: p[2] / p[3] };
  }

  function makeDataUrl(svg, color) {
    const info = parseInfo(svg);
    let s = svg
      .replace(/currentColor/g, color)
      .replace(/width="[^"]+"/, `width="${info.vbW}"`)
      .replace(/height="[^"]+"/, `height="${info.vbH}"`)
      .replace(/\sstyle="[^"]*"/, '');
    if (!/xmlns=/.test(s)) s = s.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
    return {
      url: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s),
      aspect: info.aspect, vbW: info.vbW, vbH: info.vbH
    };
  }

  function load(key, color) {
    color = color || '#17140F';
    const ck = key + '|' + color;
    if (cache.has(ck)) return cache.get(ck);
    const entry = F[key];
    if (!entry) return Promise.reject(new Error('Missing formula ' + key));
    const data = makeDataUrl(entry.svg, color);
    const p = new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve({ img, aspect: data.aspect, vbW: data.vbW, vbH: data.vbH });
      img.onerror = () => reject(new Error('Formula image failed: ' + key));
      img.src = data.url;
    });
    cache.set(ck, p);
    return p;
  }

  async function loadMany(keys, color) {
    await Promise.all(keys.map(k => load(k, color)));
  }

  function fitSize(entry, maxW, maxH) {
    const s = Math.min(maxW / entry.vbW, maxH / entry.vbH);
    return { w: entry.vbW * s, h: entry.vbH * s };
  }

  // 在矩形盒 (x,y,w,h) 中居中绘制，返回绘制尺寸
  async function drawCentered(ctx, key, x, y, w, h, color, maxScale) {
    const e = await load(key, color);
    let { w: dw, h: dh } = fitSize(e, w, h);
    if (maxScale) { dw *= maxScale; dh *= maxScale; }
    const dx = x + (w - dw) / 2, dy = y + (h - dh) / 2;
    ctx.drawImage(e.img, dx, dy, dw, dh);
    return { x: dx, y: dy, w: dw, h: dh };
  }

  // 左对齐绘制，按给定高度
  async function drawHeight(ctx, key, x, yCenter, height, color) {
    const e = await load(key, color);
    const dh = height, dw = height * e.aspect;
    ctx.drawImage(e.img, x, yCenter - dh / 2, dw, dh);
    return { x, y: yCenter - dh / 2, w: dw, h: dh };
  }

  async function measureHeight(key, height) {
    const e = await load(key);
    return height * e.aspect;
  }

  // 预加载后同步绘制（海报主画布使用）
  let loadedSync = new Map();
  function rememberLoaded(key, color, entry) { loadedSync.set(key + '|' + color, entry); }
  function drawCenteredSync(ctx, key, x, y, w, h, color) {
    const e = loadedSync.get(key + '|' + (color || '#17140F'));
    if (!e) return null;
    const { w: dw, h: dh } = fitSize(e, w, h);
    const dx = x + (w - dw) / 2, dy = y + (h - dh) / 2;
    ctx.drawImage(e.img, dx, dy, dw, dh);
    return { x: dx, y: dy, w: dw, h: dh };
  }
  function drawHeightSync(ctx, key, x, yCenter, height, color) {
    const e = loadedSync.get(key + '|' + (color || '#17140F'));
    if (!e) return null;
    const dh = height, dw = height * e.aspect;
    ctx.drawImage(e.img, x, yCenter - dh / 2, dw, dh);
    return { x, y: yCenter - dh / 2, w: dw, h: dh };
  }
  async function preload(keys, color) {
    color = color || '#17140F';
    await Promise.all(keys.map(k => load(k, color).then(e => rememberLoaded(k, color, e))));
  }

  root.AtlasFormulaImg = { load, loadMany, preload, drawCentered, drawHeight, drawCenteredSync, drawHeightSync, measureHeight, parseInfo };
})(window);
