/* ==========================================================================
   catalog-base.js — 图谱总目与基础工具
   ========================================================================== */
(function (root) {
  'use strict';
  const A = root.AtlasMath;
  const PI = Math.PI;

  const families = [
    {
      key: 'A', num: '01', color: '#2453C6',
      title: '幂函数 · 根式 · 有理函数',
      en: 'POWERS, RADICALS & RATIONAL FUNCTIONS',
      desc: '多项式、根式与分式：渐近线、奇偶性与单调性的起点'
    },
    {
      key: 'B', num: '02', color: '#0A7C6C',
      title: '指数函数 · 对数函数',
      en: 'EXPONENTIALS & LOGARITHMS',
      desc: '增长与衰减的两种速度，以及幂指函数与重要极限'
    },
    {
      key: 'C', num: '03', color: '#D7492B',
      title: '三角函数',
      en: 'TRIGONOMETRIC FUNCTIONS',
      desc: '周期性、有界性与无界分支：六个基本三角函数'
    },
    {
      key: 'D', num: '04', color: '#7238B5',
      title: '反三角 · 双曲函数',
      en: 'INVERSE TRIGONOMETRIC & HYPERBOLIC FUNCTIONS',
      desc: '反函数的镜像、双曲函数的指数本质与反双曲对数表示'
    },
    {
      key: 'E', num: '05', color: '#AD6900',
      title: '分段 · 取整 · 符号函数',
      en: 'PIECEWISE, FLOOR & SIGN FUNCTIONS',
      desc: '跳跃、台阶与孤立点：分段函数的典型样本'
    },
    {
      key: 'F', num: '06', color: '#AE2A5F',
      title: '振荡 · 间断 · 病态函数',
      en: 'OSCILLATION, DISCONTINUITY & PATHOLOGY',
      desc: '三类间断点、处处连续处处不可导与分形曲线'
    },
    {
      key: 'G', num: '07', color: '#4E7B21',
      title: '特殊函数 · 非初等',
      en: 'SPECIAL & NON-ELEMENTARY FUNCTIONS',
      desc: '积不出来、算不完、却极其重要的函数'
    },
    {
      key: 'H', num: '08', color: '#1B7FA8',
      title: '参数方程 · 极坐标曲线',
      en: 'PARAMETRIC & POLAR CURVES',
      desc: '圆、摆线、星形线、玫瑰线与螺线：积分的几何舞台'
    },
    {
      key: 'I', num: '09', color: '#33478C',
      title: '多元函数 · 空间曲面',
      en: 'SURFACES OF TWO VARIABLES',
      desc: 'z = f(x, y) 的三维图像：投影、遮挡与高度着色'
    }
  ];

  const cards = [];
  function addCards(list) {
    for (const c of list) {
      const fam = families.find(f => f.key === c.family);
      c.color = fam.color;
      c.familyTitle = fam.title;
      c.familyNum = fam.num;
      cards.push(c);
    }
  }

  /* ---------- 分段函数构造工具 ---------- */
  function floorPlot(xMin, xMax, yMin, yMax) {
    const segs = [], pts = [];
    for (let k = Math.floor(xMin) - 1; k <= Math.floor(xMax) + 1; k++) {
      if (k + 1 <= xMin || k >= xMax) continue;
      segs.push({ x0: k, x1: k + 1, y0: k, y1: k });
      if (k >= xMin) pts.push({ x: k, y: k, filled: true });
      if (k + 1 <= xMax) pts.push({ x: k + 1, y: k, filled: false });
    }
    return { type: 'segments', xRange: [xMin, xMax], yRange: [yMin, yMax], segments: segs, points: pts };
  }
  function ceilPlot(xMin, xMax, yMin, yMax) {
    const segs = [], pts = [];
    for (let k = Math.floor(xMin) - 1; k <= Math.floor(xMax) + 2; k++) {
      if (k <= xMin || k - 1 >= xMax) continue;
      segs.push({ x0: k - 1, x1: k, y0: k, y1: k });
      if (k - 1 >= xMin) pts.push({ x: k - 1, y: k, filled: false });
      if (k <= xMax) pts.push({ x: k, y: k, filled: true });
    }
    return { type: 'segments', xRange: [xMin, xMax], yRange: [yMin, yMax], segments: segs, points: pts };
  }
  function fracPlot(xMin, xMax, yMin, yMax) {
    const segs = [], pts = [];
    for (let k = Math.floor(xMin) - 1; k <= Math.floor(xMax) + 1; k++) {
      if (k + 1 <= xMin || k >= xMax) continue;
      segs.push({ x0: k, x1: k + 1, y0: 0, y1: 1 });
      if (k >= xMin) pts.push({ x: k, y: 0, filled: true });
      if (k + 1 <= xMax) pts.push({ x: k + 1, y: 1, filled: false });
    }
    return { type: 'segments', xRange: [xMin, xMax], yRange: [yMin, yMax], segments: segs, points: pts };
  }
  function signSinPlot(xMin, xMax, yMin, yMax) {
    const segs = [], pts = [];
    const k0 = Math.floor(xMin / PI), k1 = Math.ceil(xMax / PI);
    for (let k = k0; k < k1; k++) {
      const a = k * PI, b = (k + 1) * PI;
      const sign = ((k % 2) + 2) % 2 === 0 ? 1 : -1;
      segs.push({ x0: a, x1: b, y0: sign, y1: sign });
    }
    for (let k = k0; k <= k1; k++) {
      const x = k * PI;
      pts.push({ x, y: 1, filled: false });
      pts.push({ x, y: -1, filled: false });
      pts.push({ x, y: 0, filled: true });
    }
    return { type: 'segments', xRange: [xMin, xMax], yRange: [yMin, yMax], segments: segs, points: pts };
  }
  function primePiPlot(xMin, xMax, yMin, yMax) {
    const primes = A.primesUpTo(100).filter(p => p <= xMax);
    const segs = [], pts = [];
    let curX = xMin, curY = 0;
    for (let i = 0; i < primes.length; i++) {
      const p = primes[i];
      segs.push({ x0: curX, x1: p, y0: curY, y1: curY });
      curY = i + 1;
      curX = p;
      const next = i + 1 < primes.length ? primes[i + 1] : xMax;
      segs.push({ x0: p, x1: next, y0: curY, y1: curY });
      pts.push({ x: p, y: curY, filled: true, r: 0.85 });
      curX = next;
      if (next >= xMax) break;
    }
    return { type: 'segments', xRange: [xMin, xMax], yRange: [yMin, yMax], segments: segs, points: pts };
  }

  /* ---------- 狄利克雷函数：有理点与无理点两层散点 ---------- */
  function dirichletPlot() {
    const rationals = [];
    for (let q = 1; q <= 8; q++) {
      for (let p = -2 * q; p <= 2 * q; p++) {
        if (A.gcd(p, q) !== 1) continue;
        const x = p / q;
        if (x >= -2 && x <= 2) rationals.push(x);
      }
    }
    rationals.sort((a, b) => a - b);
    const irrationals = [];
    const phi = 0.6180339887498949;
    for (let i = 1; i <= 72; i++) {
      const v = (i * phi + 0.137) % 1;
      irrationals.push(-2 + 4 * v);
    }
    return {
      type: 'custom', xRange: [-2, 2], yRange: [-0.35, 1.35],
      draw(ctx, model) {
        const { mapX, mapY, detail, color, ink } = model;
        const r1 = detail ? 2.7 : 1.05, r2 = detail ? 2.3 : 0.95;
        ctx.fillStyle = color;
        // 有理点：y = 1
        for (const x of rationals) {
          ctx.beginPath();
          ctx.arc(mapX(x), mapY(1), r1, 0, Math.PI * 2);
          ctx.fill();
        }
        // 无理点：y = 0
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.72;
        for (const x of irrationals) {
          ctx.beginPath();
          ctx.arc(mapX(x), mapY(0), r2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        if (detail) {
          ctx.fillStyle = ink;
          ctx.font = '500 12px "Atlas Sans", sans-serif';
          ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
          ctx.fillText('x ∈ ℚ  →  y = 1', mapX(1.9), mapY(1) - 12);
          ctx.textBaseline = 'top';
          ctx.fillText('x ∉ ℚ  →  y = 0', mapX(1.9), mapY(0) + 12);
        }
      }
    };
  }

  root.AtlasCatalog = {
    families, cards, addCards,
    helpers: { floorPlot, ceilPlot, fracPlot, signSinPlot, primePiPlot, dirichletPlot }
  };
})(window);
