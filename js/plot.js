/* ==========================================================================
   plot.js — 计算绘图引擎
   所有图像均先采样计算数据范围，再由数据范围求解坐标轴、刻度与曲线的像素位置。
   支持 explicit / segments / custom / parametric / polar / surface 六类。
   ========================================================================== */
(function (root) {
  'use strict';

  const M = root.AtlasMath;
  const P = {};

  const INK = '#17140F';
  const PAPER_LIGHT = '#FBF8F1';

  function rgba(hex, a) {
    const h = hex.replace('#', '');
    const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
    const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    return `rgba(${r},${g},${b},${a})`;
  }
  P.rgba = rgba;

  function hexToRgb(hex) {
    const h = hex.replace('#', '');
    const n = parseInt(h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function mixHex(a, b, t) {
    const A = hexToRgb(a), B = hexToRgb(b);
    t = M.clamp(t, 0, 1);
    const r = Math.round(M.lerp(A[0], B[0], t));
    const g = Math.round(M.lerp(A[1], B[1], t));
    const bl = Math.round(M.lerp(A[2], B[2], t));
    return `rgb(${r},${g},${bl})`;
  }
  function shade(rgbStr, factor) {
    const m = rgbStr.match(/\d+/g);
    if (!m) return rgbStr;
    const r = M.clamp(Math.round(+m[0] * factor), 0, 255);
    const g = M.clamp(Math.round(+m[1] * factor), 0, 255);
    const b = M.clamp(Math.round(+m[2] * factor), 0, 255);
    return `rgb(${r},${g},${b})`;
  }

  function sampleX(spec, xmin, xmax, n) {
    if (typeof spec.sampler === 'function') return spec.sampler(xmin, xmax, n);
    if (spec.cluster) {
      const center = 0;
      const p = 2.35;
      const pts = [];
      if (xmin < center && xmax > center) {
        const nL = Math.floor(n / 2), nR = n - nL;
        for (let i = 1; i <= nL; i++) {
          const u = i / nL;
          pts.push(center - Math.pow(u, p) * (center - xmin));
        }
        for (let i = 1; i <= nR; i++) {
          const u = i / nR;
          pts.push(center + Math.pow(u, p) * (xmax - center));
        }
        return pts.sort((a, b) => a - b);
      }
      if (Math.abs(xmax - center) < Math.abs(xmin - center)) {
        for (let i = 1; i <= n; i++) {
          const u = i / n;
          pts.push(center + Math.pow(u, p) * (xmax - center));
        }
      } else {
        for (let i = 1; i <= n; i++) {
          const u = i / n;
          pts.push(center - Math.pow(u, p) * (center - xmin));
        }
        pts.sort((a, b) => a - b);
      }
      return pts;
    }
    const pts = [];
    for (let i = 0; i < n; i++) pts.push(xmin + (xmax - xmin) * i / (n - 1));
    return pts;
  }
  P.sampleX = sampleX;

  function niceRange(min, max, pad) {
    let span = max - min;
    if (!(span > 0)) span = Math.max(1, Math.abs(min) * 0.5 || 1);
    min -= span * pad;
    max += span * pad;
    return [min, max];
  }

  function equalizeAspect(xMin, xMax, yMin, yMax, targetAspect) {
    let xs = xMax - xMin, ys = yMax - yMin;
    const cur = xs / ys;
    if (cur < targetAspect) {
      const nxs = ys * targetAspect;
      const c = (xMin + xMax) / 2;
      xMin = c - nxs / 2; xMax = c + nxs / 2;
    } else if (cur > targetAspect) {
      const nys = xs / targetAspect;
      const c = (yMin + yMax) / 2;
      yMin = c - nys / 2; yMax = c + nys / 2;
    }
    return [xMin, xMax, yMin, yMax];
  }

  /* ---------- 准备模型：采样、求解范围、建立像素映射 ---------- */
  P.prepare = function (spec, rect, opts) {
    opts = opts || {};
    const detail = !!opts.detail;
    let pad = detail
      ? { l: 48, r: 20, t: 18, b: 32 }
      : (spec.cardPad || { l: 5, r: 8, t: 7, b: 7 });
    if (spec.type === 'surface') {
      pad = detail ? { l: 16, r: 16, t: 14, b: 14 } : { l: 4, r: 4, t: 4, b: 4 };
    }
    if (spec.squareCard && !detail) {
      // 保留接口：方形绘图区由外部传入的 rect 控制
    }
    const inner = {
      x: rect.x + pad.l,
      y: rect.y + pad.t,
      w: rect.w - pad.l - pad.r,
      h: rect.h - pad.t - pad.b
    };

    let xMin, xMax, yMin, yMax;
    let explicitY = false;
    let samples = null;

    if (spec.type === 'explicit') {
      xMin = spec.xRange[0]; xMax = spec.xRange[1];
      const N = spec.samples || (detail ? 1600 : 950);
      let xs = sampleX(spec, xMin, xMax, N);
      // 在断点两侧补采样，让分支贴近渐近线
      if (spec.breaks && spec.breaks.length) {
        const span = xMax - xMin;
        const eps = span / 3000;
        const extra = [];
        for (const b of spec.breaks) {
          if (b > xMin && b < xMax) {
            extra.push(b - eps, b + eps, b - eps * 4, b + eps * 4);
          }
        }
        xs = xs.concat(extra).filter(x => x >= xMin && x <= xMax).sort((a, b) => a - b);
      }
      const ys = new Array(xs.length);
      let lo = Infinity, hi = -Infinity;
      for (let i = 0; i < xs.length; i++) {
        let y;
        try { y = spec.f(xs[i]); } catch (e) { y = NaN; }
        ys[i] = y;
        if (typeof y === 'number' && isFinite(y)) {
          if (y < lo) lo = y;
          if (y > hi) hi = y;
        }
      }
      samples = { xs, ys };
      if (spec.yRange) {
        yMin = spec.yRange[0]; yMax = spec.yRange[1];
        explicitY = true;
      } else {
        if (!isFinite(lo) || !isFinite(hi)) { lo = -1; hi = 1; }
        [yMin, yMax] = niceRange(lo, hi, 0.08);
        if (yMin > 0 && yMin < (hi - lo) * 0.25) yMin = 0;
        if (yMax < 0 && yMax > -(hi - lo) * 0.25) yMax = 0;
      }
      if (spec.equalAspect) {
        const a = inner.w / inner.h;
        [xMin, xMax, yMin, yMax] = equalizeAspect(xMin, xMax, yMin, yMax, a);
      }
    } else if (spec.type === 'segments') {
      xMin = spec.xRange[0]; xMax = spec.xRange[1];
      yMin = spec.yRange[0]; yMax = spec.yRange[1];
      explicitY = true;
    } else if (spec.type === 'custom') {
      xMin = spec.xRange[0]; xMax = spec.xRange[1];
      yMin = spec.yRange[0]; yMax = spec.yRange[1];
      explicitY = true;
    } else if (spec.type === 'parametric' || spec.type === 'polar') {
      // 采样并自动求范围
      const curves = [];
      let loX = Infinity, hiX = -Infinity, loY = Infinity, hiY = -Infinity;
      const list = spec.type === 'parametric' ? spec.curves : spec.curves;
      for (const c of list) {
        const n = c.samples || (detail ? 1500 : 950);
        const pts = [];
        for (let i = 0; i < n; i++) {
          const t = c.t0 + (c.t1 - c.t0) * i / (n - 1);
          let x, y;
          if (spec.type === 'parametric') {
            x = c.x(t); y = c.y(t);
          } else {
            const r = c.r(t);
            x = r * Math.cos(t); y = r * Math.sin(t);
          }
          if (isFinite(x) && isFinite(y)) {
            pts.push([x, y]);
            if (x < loX) loX = x; if (x > hiX) hiX = x;
            if (y < loY) loY = y; if (y > hiY) hiY = y;
          } else {
            pts.push([NaN, NaN]);
          }
        }
        curves.push(pts);
      }
      if (spec.xRange) { xMin = spec.xRange[0]; xMax = spec.xRange[1]; }
      else {
        const p = spec.pad == null ? 0.07 : spec.pad;
        [xMin, xMax] = niceRange(loX, hiX, p);
      }
      if (spec.yRange) { yMin = spec.yRange[0]; yMax = spec.yRange[1]; }
      else {
        const p = spec.pad == null ? 0.07 : spec.pad;
        [yMin, yMax] = niceRange(loY, hiY, p);
      }
      if (spec.equalAspect !== false) {
        const a = inner.w / inner.h;
        [xMin, xMax, yMin, yMax] = equalizeAspect(xMin, xMax, yMin, yMax, a);
      }
      samples = { curves };
      explicitY = true;
    } else if (spec.type === 'surface') {
      xMin = spec.xRange[0]; xMax = spec.xRange[1];
      yMin = spec.yRange[0]; yMax = spec.yRange[1];
      explicitY = true;
    }

    if (!(xMax > xMin)) { xMax = xMin + 1; }
    if (!(yMax > yMin)) { yMax = yMin + 1; }

    const mapX = (x) => inner.x + (x - xMin) / (xMax - xMin) * inner.w;
    const mapY = (y) => inner.y + inner.h - (y - yMin) / (yMax - yMin) * inner.h;

    const model = {
      spec, rect, inner, detail, opts,
      xMin, xMax, yMin, yMax, explicitY,
      mapX, mapY, samples,
      color: opts.color || '#2453C6',
      paper: opts.paper || PAPER_LIGHT,
      ink: opts.ink || INK
    };

    if (spec.type === 'surface') model.surface = prepareSurface(spec, model);
    return model;
  };

  /* ---------- 坐标轴 / 网格 / 刻度 ---------- */
  function drawAxes(ctx, model, opts) {
    const { inner, xMin, xMax, yMin, yMax, mapX, mapY, detail, ink, color } = model;
    const lw = detail ? 1 : 0.8;
    const gridColor = rgba(ink, detail ? 0.07 : 0.055);

    // 网格
    const xt = M.ticks(xMin, xMax, detail ? 7 : 4);
    const yt = M.ticks(yMin, yMax, detail ? 5 : 3);
    ctx.save();
    ctx.lineWidth = detail ? 0.8 : 0.5;
    ctx.strokeStyle = gridColor;
    ctx.beginPath();
    for (const v of xt.values) {
      if (Math.abs(v) < 1e-12) continue;
      const px = mapX(v);
      if (px > inner.x + 0.5 && px < inner.x + inner.w - 0.5) {
        ctx.moveTo(px, inner.y); ctx.lineTo(px, inner.y + inner.h);
      }
    }
    for (const v of yt.values) {
      if (Math.abs(v) < 1e-12) continue;
      const py = mapY(v);
      if (py > inner.y + 0.5 && py < inner.y + inner.h - 0.5) {
        ctx.moveTo(inner.x, py); ctx.lineTo(inner.x + inner.w, py);
      }
    }
    ctx.stroke();
    ctx.restore();

    // 坐标轴实际像素位置：由 0 是否落在定义域/值域窗口内决定
    const axisX = mapX(M.clamp(0, xMin, xMax));
    const axisY = mapY(M.clamp(0, yMin, yMax));
    const zeroXInside = 0 >= xMin && 0 <= xMax;
    const zeroYInside = 0 >= yMin && 0 <= yMax;

    const axisColor = rgba(ink, detail ? 0.72 : 0.6);
    const arrow = detail ? 6 : 4.2;
    ctx.save();
    ctx.strokeStyle = axisColor;
    ctx.fillStyle = axisColor;
    ctx.lineWidth = detail ? 1.15 : 0.85;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // x 轴
    ctx.beginPath();
    ctx.moveTo(inner.x, axisY);
    ctx.lineTo(inner.x + inner.w, axisY);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(inner.x + inner.w, axisY);
    ctx.lineTo(inner.x + inner.w - arrow, axisY - arrow * 0.45);
    ctx.lineTo(inner.x + inner.w - arrow, axisY + arrow * 0.45);
    ctx.closePath();
    ctx.fill();

    // y 轴
    ctx.beginPath();
    ctx.moveTo(axisX, inner.y + inner.h);
    ctx.lineTo(axisX, inner.y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(axisX, inner.y);
    ctx.lineTo(axisX - arrow * 0.45, inner.y + arrow);
    ctx.lineTo(axisX + arrow * 0.45, inner.y + arrow);
    ctx.closePath();
    ctx.fill();

    // 轴名 x / y（斜体衬线）
    ctx.fillStyle = rgba(ink, 0.68);
    const labelSize = detail ? 15 : 8.6;
    ctx.font = `italic 400 ${labelSize}px "Instrument Serif", Georgia, serif`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillText('x', inner.x + inner.w - 1, axisY - (detail ? 6 : 2.5));
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('y', axisX + (detail ? 7 : 4), inner.y - (detail ? 2 : 1));

    // 原点 O
    if (zeroXInside && zeroYInside) {
      ctx.fillStyle = rgba(ink, 0.55);
      ctx.font = `italic 400 ${detail ? 14 : 7.6}px "Instrument Serif", Georgia, serif`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'top';
      ctx.fillText('O', axisX - (detail ? 5 : 2.5), axisY + (detail ? 4 : 1.5));
    }

    // 详细模式：刻度数字
    if (detail) {
      ctx.fillStyle = rgba(ink, 0.62);
      ctx.font = '500 10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      for (const v of xt.values) {
        if (Math.abs(v) < 1e-12) continue;
        const px = mapX(v);
        if (px < inner.x + 10 || px > inner.x + inner.w - 10) continue;
        ctx.fillText(formatTick(v, xt.step), px, Math.min(inner.y + inner.h + 6, axisY + 7));
      }
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      for (const v of yt.values) {
        if (Math.abs(v) < 1e-12) continue;
        const py = mapY(v);
        if (py < inner.y + 8 || py > inner.y + inner.h - 8) continue;
        ctx.fillText(formatTick(v, yt.step), Math.max(inner.x - 7, axisX - 7), py);
      }
    }
    ctx.restore();

    return { axisX, axisY };
  }

  function formatTick(v, step) {
    if (v === 0) return '0';
    const av = Math.abs(v);
    if (av >= 1e5 || av < 1e-4) return v.toExponential(1).replace('+', '');
    const decimals = Math.max(0, Math.min(4, -Math.floor(Math.log10(step)) + (step < 1 ? 0 : 0)));
    let s = v.toFixed(Math.min(3, decimals));
    s = s.replace(/\.?0+$/, '');
    return s.replace('-', '−');
  }

  /* ---------- 渐近线 ---------- */
  function drawAsymptotes(ctx, model) {
    const spec = model.spec;
    const list = spec.asymptotes;
    if (!list || !list.length) return;
    const { inner, mapX, mapY, xMin, xMax, yMin, yMax, detail, color } = model;
    ctx.save();
    ctx.beginPath();
    ctx.rect(inner.x, inner.y, inner.w, inner.h);
    ctx.clip();
    ctx.strokeStyle = rgba(color, detail ? 0.55 : 0.42);
    ctx.lineWidth = detail ? 1.2 : 0.85;
    ctx.setLineDash(detail ? [5, 4] : [3, 2.6]);
    ctx.lineCap = 'butt';
    for (const a of list) {
      if (a.type === 'v') {
        if (a.x > xMin && a.x < xMax) {
          const px = mapX(a.x);
          ctx.beginPath(); ctx.moveTo(px, inner.y); ctx.lineTo(px, inner.y + inner.h); ctx.stroke();
          if (detail && a.label) {
            ctx.save(); ctx.setLineDash([]);
            ctx.fillStyle = rgba(color, 0.9);
            ctx.font = '500 10.5px "JetBrains Mono", monospace';
            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
            ctx.fillText(a.label, px + 4, inner.y + 3);
            ctx.restore();
          }
        }
      } else if (a.type === 'h') {
        if (a.y > yMin && a.y < yMax) {
          const py = mapY(a.y);
          ctx.beginPath(); ctx.moveTo(inner.x, py); ctx.lineTo(inner.x + inner.w, py); ctx.stroke();
          if (detail && a.label) {
            ctx.save(); ctx.setLineDash([]);
            ctx.fillStyle = rgba(color, 0.9);
            ctx.font = '500 10.5px "JetBrains Mono", monospace';
            ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
            ctx.fillText(a.label, inner.x + inner.w - 4, py - 3);
            ctx.restore();
          }
        }
      } else if (a.type === 'o') {
        // y = m x + b
        const x1 = xMin, x2 = xMax;
        ctx.beginPath();
        ctx.moveTo(mapX(x1), mapY(a.m * x1 + a.b));
        ctx.lineTo(mapX(x2), mapY(a.m * x2 + a.b));
        ctx.stroke();
        if (detail && a.label) {
          const lx = xMax - (xMax - xMin) * 0.16;
          const ly = a.m * lx + a.b;
          if (ly > yMin && ly < yMax) {
            ctx.save(); ctx.setLineDash([]);
            ctx.fillStyle = rgba(color, 0.9);
            ctx.font = '500 10.5px "JetBrains Mono", monospace';
            ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
            ctx.fillText(a.label, mapX(lx) + 4, mapY(ly) - 3);
            ctx.restore();
          }
        }
      }
    }
    ctx.restore();
  }

  /* ---------- 散点 / 空心点 ---------- */
  function drawDots(ctx, model) {
    const spec = model.spec;
    const { mapX, mapY, detail, color, paper, inner } = model;
    const r = detail ? 4.2 : 2.1;
    ctx.save();
    ctx.beginPath(); ctx.rect(inner.x - 3, inner.y - 3, inner.w + 6, inner.h + 6); ctx.clip();
    const holes = spec.holes || [];
    for (const p of holes) {
      const px = mapX(p.x), py = mapY(p.y);
      ctx.beginPath(); ctx.arc(px, py, detail ? 4.4 : 2.3, 0, Math.PI * 2);
      ctx.fillStyle = paper; ctx.fill();
      ctx.lineWidth = detail ? 1.7 : 1.3; ctx.strokeStyle = color; ctx.stroke();
    }
    const pts = spec.points || [];
    for (const p of pts) {
      const px = mapX(p.x), py = mapY(p.y);
      const rr = (p.r != null ? p.r : 1) * (detail ? 4.2 : 2.1);
      ctx.beginPath(); ctx.arc(px, py, rr, 0, Math.PI * 2);
      if (p.filled === false) {
        ctx.fillStyle = paper; ctx.fill();
        ctx.lineWidth = detail ? 1.7 : 1.25; ctx.strokeStyle = color; ctx.stroke();
      } else {
        ctx.fillStyle = color; ctx.fill();
        if (detail) { ctx.lineWidth = 1; ctx.strokeStyle = paper; ctx.stroke(); }
      }
    }
    ctx.restore();
  }

  /* ---------- 显式函数曲线 ---------- */
  function drawExplicit(ctx, model) {
    const spec = model.spec;
    const { inner, samples, xMin, xMax, yMin, yMax, mapX, mapY, detail, color } = model;
    const xs = samples.xs, ys = samples.ys;
    const ySpan = yMax - yMin;
    const breaks = (spec.breaks || []).slice().sort((a, b) => a - b);
    let bi = 0;

    ctx.save();
    ctx.beginPath();
    ctx.rect(inner.x, inner.y, inner.w, inner.h);
    ctx.clip();
    ctx.strokeStyle = color;
    ctx.lineWidth = detail ? 2.2 : 1.55;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();

    let started = false;
    let prevX = NaN, prevY = NaN;
    for (let i = 0; i < xs.length; i++) {
      const x = xs[i], y = ys[i];
      // 是否跨过断点
      let crossed = false;
      if (breaks.length) {
        while (bi < breaks.length && breaks[bi] < x) {
          if (started && breaks[bi] > prevX + 1e-14) crossed = true;
          bi++;
        }
      }
      const finite = typeof y === 'number' && isFinite(y);
      if (!finite) {
        started = false; prevX = x; prevY = y;
        continue;
      }
      if (!started || crossed) {
        ctx.moveTo(mapX(x), mapY(y));
        started = true;
      } else {
        const dy = Math.abs(y - prevY);
        const signFlip = (y > 0 && prevY < 0) || (y < 0 && prevY > 0);
        const jump = (signFlip && dy > ySpan * 0.85) || dy > ySpan * 3.5;
        if (jump) {
          ctx.moveTo(mapX(x), mapY(y));
        } else {
          ctx.lineTo(mapX(x), mapY(y));
        }
      }
      prevX = x; prevY = y;
    }
    ctx.stroke();
    ctx.restore();
  }

  /* ---------- 分段 / 阶梯函数 ---------- */
  function drawSegments(ctx, model) {
    const spec = model.spec;
    const { inner, mapX, mapY, detail, color } = model;
    ctx.save();
    ctx.beginPath(); ctx.rect(inner.x, inner.y, inner.w, inner.h); ctx.clip();
    ctx.strokeStyle = color;
    ctx.lineWidth = detail ? 2.2 : 1.55;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const s of spec.segments) {
      ctx.beginPath();
      ctx.moveTo(mapX(s.x0), mapY(s.y0));
      ctx.lineTo(mapX(s.x1), mapY(s.y1));
      ctx.stroke();
    }
    ctx.restore();
  }

  /* ---------- 参数 / 极坐标曲线 ---------- */
  function drawParametric(ctx, model) {
    const { inner, samples, mapX, mapY, detail, color } = model;
    ctx.save();
    ctx.beginPath(); ctx.rect(inner.x, inner.y, inner.w, inner.h); ctx.clip();
    ctx.strokeStyle = color;
    ctx.lineWidth = detail ? 2.2 : 1.55;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    for (const pts of samples.curves) {
      ctx.beginPath();
      let started = false;
      for (const p of pts) {
        if (!isFinite(p[0])) { started = false; continue; }
        const px = mapX(p[0]), py = mapY(p[1]);
        if (!started) { ctx.moveTo(px, py); started = true; }
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  /* ---------- 自定义绘制（狄利克雷函数散点） ---------- */
  function drawCustom(ctx, model) {
    const spec = model.spec;
    if (typeof spec.draw === 'function') {
      ctx.save();
      ctx.beginPath(); ctx.rect(model.inner.x, model.inner.y, model.inner.w, model.inner.h); ctx.clip();
      spec.draw(ctx, model);
      ctx.restore();
    }
  }

  /* ---------- 3D 曲面 ---------- */
  function prepareSurface(spec, model) {
    const n = spec.grid || 24;
    const [x0, x1] = spec.xRange, [y0, y1] = spec.yRange;
    const verts = [];
    let zMin = Infinity, zMax = -Infinity;
    for (let j = 0; j <= n; j++) {
      const row = [];
      const y = y0 + (y1 - y0) * j / n;
      for (let i = 0; i <= n; i++) {
        const x = x0 + (x1 - x0) * i / n;
        let z;
        try { z = spec.f(x, y); } catch (e) { z = NaN; }
        if (!isFinite(z)) z = NaN;
        else { if (z < zMin) zMin = z; if (z > zMax) zMax = z; }
        row.push([x, y, z]);
      }
      verts.push(row);
    }
    if (!isFinite(zMin)) { zMin = 0; zMax = 1; }
    if (zMax - zMin < 1e-12) zMax = zMin + 1;
    if (spec.zRange) { zMin = spec.zRange[0]; zMax = spec.zRange[1]; }

    const theta = (spec.azim == null ? -35 : spec.azim) * Math.PI / 180;
    const phi = (spec.elev == null ? 26 : spec.elev) * Math.PI / 180;
    const ct = Math.cos(theta), st = Math.sin(theta);
    const cp = Math.cos(phi), sp = Math.sin(phi);
    const zs = spec.zScale || 1;
    function proj(x, y, z) {
      z *= zs;
      const X = x * ct - y * st;
      const Y = x * st + y * ct;
      return [X, -(z * cp + Y * sp), Y * cp - z * sp];
    }
    // 投影边界
    let pMinX = Infinity, pMaxX = -Infinity, pMinY = Infinity, pMaxY = -Infinity;
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
      const v = verts[j][i];
      if (!isFinite(v[2])) continue;
      const p = proj(v[0], v[1], v[2]);
      if (p[0] < pMinX) pMinX = p[0]; if (p[0] > pMaxX) pMaxX = p[0];
      if (p[1] < pMinY) pMinY = p[1]; if (p[1] > pMaxY) pMaxY = p[1];
    }
    const inner = model.inner;
    const triadH = model.detail ? 30 : 9;
    const padX = model.detail ? 22 : 5;
    const padTop = model.detail ? 16 : 3;
    const padBottom = model.detail ? 10 : 2;
    const availW = inner.w - padX * 2;
    const availH = inner.h - padTop - padBottom - triadH;
    const sc = Math.min(availW / Math.max(1e-9, pMaxX - pMinX), availH / Math.max(1e-9, pMaxY - pMinY));
    const cx = inner.x + inner.w / 2 - ((pMinX + pMaxX) / 2) * sc;
    const cy = inner.y + padTop + availH / 2 - ((pMinY + pMaxY) / 2) * sc;
    function project(x, y, z) {
      const p = proj(x, y, z);
      return [cx + p[0] * sc, cy + p[1] * sc, p[2]];
    }

    // 四边形面片
    const quads = [];
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const a = verts[j][i], b = verts[j][i + 1], c = verts[j + 1][i + 1], d = verts[j + 1][i];
      if (!isFinite(a[2]) || !isFinite(b[2]) || !isFinite(c[2]) || !isFinite(d[2])) continue;
      const pa = project(a[0], a[1], a[2]), pb = project(b[0], b[1], b[2]);
      const pc = project(c[0], c[1], c[2]), pd = project(d[0], d[1], d[2]);
      const depth = (pa[2] + pb[2] + pc[2] + pd[2]) / 4;
      // 法向量（数据坐标）
      const ux = c[0] - a[0], uy = c[1] - a[1], uz = (c[2] - a[2]) * zs;
      const vx = d[0] - b[0], vy = d[1] - b[1], vz = (d[2] - b[2]) * zs;
      let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      if (nz < 0) { nx = -nx; ny = -ny; nz = -nz; }
      const nl = Math.hypot(nx, ny, nz) || 1;
      nx /= nl; ny /= nl; nz /= nl;
      const light = [ -0.35, -0.5, 0.79 ];
      const ll = Math.hypot(light[0], light[1], light[2]);
      let diff = (nx * light[0] + ny * light[1] + nz * light[2]) / ll;
      diff = M.clamp(diff, 0, 1);
      const zavg = (a[2] + b[2] + c[2] + d[2]) / 4;
      const t = M.clamp((zavg - zMin) / (zMax - zMin), 0, 1);
      quads.push({ pts: [pa, pb, pc, pd], depth, t, diff });
    }
    quads.sort((q1, q2) => q2.depth - q1.depth);

    // 坐标三轴（独立的三维投影三轴，不叠加二维平面直角坐标轴）
    const originPx = model.detail
      ? [inner.x + 50, inner.y + inner.h - 26]
      : [inner.x + 17, inner.y + inner.h - 10];
    const axisLen = model.detail ? 31 : 12;
    function axisVec(dx, dy, dz) {
      const p = proj(dx, dy, dz);
      // 仅取方向，归一化到固定长度
      const l = Math.hypot(p[0], p[1]) || 1;
      return [p[0] / l * axisLen, p[1] / l * axisLen];
    }
    const triad = [
      { v: axisVec(1, 0, 0), label: 'x' },
      { v: axisVec(0, 1, 0), label: 'y' },
      { v: axisVec(0, 0, 1), label: 'z' }
    ];
    return { quads, project, triad, originPx, zMin, zMax };
  }

  function surfaceColor(t, diff, baseHex) {
    // 高度渐变色带：纸白 → 浅靛 → 家族色 → 深靛
    const stops = [
      [0.0, '#EDF1FA'],
      [0.28, '#C6D3F0'],
      [0.55, '#8CA2DB'],
      [0.8, baseHex],
      [1.0, '#1E2C63']
    ];
    let col = stops[stops.length - 1][1];
    for (let i = 0; i < stops.length - 1; i++) {
      if (t <= stops[i + 1][0]) {
        const u = (t - stops[i][0]) / (stops[i + 1][0] - stops[i][0]);
        col = mixHex(stops[i][1], stops[i + 1][1], u);
        break;
      }
    }
    const factor = 0.82 + 0.34 * diff;
    return shade(col, factor);
  }

  function drawSurface(ctx, model) {
    const { inner, detail, ink, color, surface } = model;
    if (!surface) return;
    ctx.save();
    ctx.beginPath(); ctx.rect(inner.x, inner.y, inner.w, inner.h); ctx.clip();
    // 淡淡的地面投影
    const { quads, triad, originPx } = surface;
    for (const q of quads) {
      const c = surfaceColor(q.t, q.diff, color);
      const [a, b, cc, d] = q.pts;
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(cc[0], cc[1]); ctx.lineTo(d[0], d[1]);
      ctx.closePath();
      ctx.fillStyle = c;
      ctx.fill();
      ctx.strokeStyle = rgba('#FFFFFF', detail ? 0.34 : 0.28);
      ctx.lineWidth = detail ? 0.65 : 0.38;
      ctx.stroke();
    }
    // 三轴
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const a of triad) {
      const [dx, dy] = a.v;
      ctx.strokeStyle = rgba(ink, 0.6);
      ctx.fillStyle = rgba(ink, 0.6);
      ctx.lineWidth = detail ? 1.25 : 0.8;
      ctx.beginPath();
      ctx.moveTo(originPx[0], originPx[1]);
      ctx.lineTo(originPx[0] + dx, originPx[1] + dy);
      ctx.stroke();
      // 箭头
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len, uy = dy / len;
      const ah = detail ? 5 : 3.2;
      ctx.beginPath();
      ctx.moveTo(originPx[0] + dx, originPx[1] + dy);
      ctx.lineTo(originPx[0] + dx - ux * ah - uy * ah * 0.45, originPx[1] + dy - uy * ah + ux * ah * 0.45);
      ctx.lineTo(originPx[0] + dx - ux * ah + uy * ah * 0.45, originPx[1] + dy - uy * ah - ux * ah * 0.45);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = rgba(ink, 0.65);
      ctx.font = `italic 400 ${detail ? 14 : 8}px "Instrument Serif", Georgia, serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(a.label, originPx[0] + dx * 1.32, originPx[1] + dy * 1.32);
    }
    ctx.restore();
  }

  /* ---------- 主绘制 ---------- */
  P.draw = function (ctx, model, drawOpts) {
    drawOpts = drawOpts || {};
    const spec = model.spec;
    let axes = null;
    if (spec.type !== 'surface') {
      axes = drawAxes(ctx, model, drawOpts);
      model.axisPos = axes;
    }

    if (spec.type === 'surface') {
      drawSurface(ctx, model);
    } else {
      drawAsymptotes(ctx, model);
      if (spec.type === 'explicit') {
        drawExplicit(ctx, model);
        drawDots(ctx, model);
      } else if (spec.type === 'segments') {
        drawSegments(ctx, model);
        drawDots(ctx, model);
      } else if (spec.type === 'parametric' || spec.type === 'polar') {
        drawParametric(ctx, model);
        drawDots(ctx, model);
      } else if (spec.type === 'custom') {
        drawCustom(ctx, model);
        drawDots(ctx, model);
      }
    }

    // 详细模式下的附加标注
    if (model.detail && Array.isArray(spec.annotations)) {
      ctx.save();
      ctx.font = '500 11px "Atlas Sans", sans-serif';
      for (const an of spec.annotations) {
        const px = model.mapX(an.x), py = model.mapY(an.y);
        const dx = (an.dx || 0), dy = (an.dy || 0);
        ctx.strokeStyle = rgba(model.ink, 0.35);
        ctx.lineWidth = 0.9;
        if (dx || dy) {
          ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + dx, py + dy); ctx.stroke();
        }
        ctx.beginPath(); ctx.arc(px, py, 2.4, 0, Math.PI * 2); ctx.fillStyle = model.color; ctx.fill();
        ctx.fillStyle = rgba(model.ink, 0.8);
        ctx.textAlign = dx < 0 ? 'right' : 'left';
        ctx.textBaseline = dy < 0 ? 'bottom' : 'top';
        ctx.fillText(an.text, px + dx + (dx < 0 ? -3 : 3), py + dy + (dy < 0 ? -2 : 2));
      }
      ctx.restore();
    }
  };

  P.render = function (ctx, spec, rect, opts) {
    const model = P.prepare(spec, rect, opts);
    P.draw(ctx, model, opts);
    return model;
  };

  /* ---------- 交互取值 ---------- */
  P.evalAt = function (model, xData) {
    const spec = model.spec;
    if (spec.type === 'explicit') {
      if (xData < model.xMin || xData > model.xMax) return NaN;
      try { return spec.f(xData); } catch (e) { return NaN; }
    }
    if (spec.type === 'segments') {
      for (const s of spec.segments) {
        if (xData >= Math.min(s.x0, s.x1) - 1e-12 && xData <= Math.max(s.x0, s.x1) + 1e-12) {
          const t = (xData - s.x0) / (s.x1 - s.x0 || 1);
          return s.y0 + (s.y1 - s.y0) * M.clamp(t, 0, 1);
        }
      }
      return NaN;
    }
    return NaN;
  };

  P.hexToRgb = hexToRgb;
  P.mixHex = mixHex;
  P.drawAxesFrame = drawAxes;
  P.drawExplicitCurve = drawExplicit;
  P.drawAsymptotesOnly = drawAsymptotes;
  P.drawDotsOnly = drawDots;
  root.AtlasPlot = P;
  if (typeof module !== 'undefined' && module.exports) module.exports = P;
})(typeof window !== 'undefined' ? window : globalThis);
