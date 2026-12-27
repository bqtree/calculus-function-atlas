/* ==========================================================================
   math.js — 数值计算内核
   高等数学图鉴中所有特殊函数的数值实现（纯 JavaScript，无外部依赖）
   ========================================================================== */
(function (root) {
  'use strict';

  const M = {};

  M.PI = Math.PI;
  M.E = Math.E;
  M.clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  M.lerp = (a, b, t) => a + (b - a) * t;
  M.frac = (x) => x - Math.floor(x);
  M.distInt = (x) => {
    const f = x - Math.floor(x);
    return Math.min(f, 1 - f);
  };

  /* ---------- Gamma (Lanczos, g=7, n=9) ---------- */
  const LANCZOS_G = 7;
  const LANCZOS_C = [
    0.99999999999980993, 676.5203681218851, -1259.1392167224028,
    771.32342877765313, -176.61502916214059, 12.507343278686905,
    -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7
  ];

  M.gamma = function gamma(z) {
    if (!isFinite(z)) return NaN;
    if (z < 0.5) {
      const s = Math.sin(Math.PI * z);
      if (Math.abs(s) < 1e-14) return NaN;
      return Math.PI / (s * gamma(1 - z));
    }
    z -= 1;
    let x = LANCZOS_C[0];
    for (let i = 1; i < LANCZOS_G + 2; i++) x += LANCZOS_C[i] / (z + i);
    const t = z + LANCZOS_G + 0.5;
    return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x;
  };

  M.invGamma = function invGamma(x) {
    if (!isFinite(x)) return NaN;
    // 1/Γ 为整函数，直接用 Lanczos 计算（负半轴借助反射会引入极点误差）
    if (x < 0.5) {
      // Γ(x)Γ(1-x)=π/sin(πx)  =>  1/Γ(x) = sin(πx)Γ(1-x)/π
      const s = Math.sin(Math.PI * x);
      const g = M.gamma(1 - x);
      return s * g / Math.PI;
    }
    return 1 / M.gamma(x);
  };

  M.logGamma = function logGamma(x) {
    // x > 0
    if (x <= 0) return NaN;
    const g = M.gamma(x);
    return Math.log(g);
  };

  /* ---------- Riemann zeta (Euler–Maclaurin, valid on R \ {1}) ---------- */
  const BERNOULLI_EVEN = [
    1 / 6, -1 / 30, 1 / 42, -1 / 30, 5 / 66,
    -691 / 2730, 7 / 6, -3617 / 510, 43867 / 798, -174611 / 330
  ];

  M.zeta = function zeta(s) {
    if (Math.abs(s - 1) < 1e-12) return NaN;
    const N = 16;
    const K = 10;
    let sum = 0;
    for (let n = 1; n < N; n++) sum += Math.pow(n, -s);
    sum += Math.pow(N, 1 - s) / (s - 1) + 0.5 * Math.pow(N, -s);
    let poch = 1; // (s)_{2k-2}
    let fact = 1;
    let nPow = Math.pow(N, -s - 1);
    const invN2 = 1 / (N * N);
    for (let k = 1; k <= K; k++) {
      poch *= (s + 2 * k - 2);
      fact *= (2 * k - 1) * (2 * k);
      sum += (BERNOULLI_EVEN[k - 1] / fact) * poch * nPow;
      poch *= (s + 2 * k - 1);
      nPow *= invN2;
    }
    return sum;
  };

  /* ---------- Lambert W (principal branch, x >= -1/e) ---------- */
  const INV_E = -1 / Math.E;
  M.lambertW = function lambertW(x) {
    if (x < INV_E) return NaN;
    if (Math.abs(x - INV_E) < 1e-14) return -1;
    if (x === 0) return 0;
    let w;
    if (x < 3) {
      w = Math.log(1 + x);
      if (w < 0.05) w = x * (1 - x);
    } else {
      const l1 = Math.log(x);
      const l2 = Math.log(l1);
      w = l1 - l2 + l2 / l1;
    }
    for (let i = 0; i < 40; i++) {
      const ew = Math.exp(w);
      const f = w * ew - x;
      const fp = ew * (w + 1);
      if (Math.abs(f) < 1e-14 * (1 + Math.abs(x))) break;
      let step = f / fp;
      let nw = w - step;
      if (nw < -1 || !isFinite(nw)) nw = (w - 1) * 0.5;
      if (Math.abs(nw - w) < 1e-15) { w = nw; break; }
      w = nw;
    }
    return w;
  };

  /* ---------- Bessel functions ---------- */
  M.besselJ0 = function besselJ0(x) {
    const y = (x * x) / 4;
    let term = 1;
    let sum = 1;
    for (let k = 1; k < 80; k++) {
      term *= -y / (k * k);
      sum += term;
      if (Math.abs(term) < 1e-16 * Math.max(1, Math.abs(sum))) break;
    }
    return sum;
  };

  M.besselJ1 = function besselJ1(x) {
    const y = (x * x) / 4;
    let term = x / 2;
    let sum = term;
    for (let k = 1; k < 80; k++) {
      term *= -y / (k * (k + 1));
      sum += term;
      if (Math.abs(term) < 1e-16 * Math.max(1, Math.abs(sum))) break;
    }
    return sum;
  };

  M.besselY0 = function besselY0(x) {
    if (!(x > 0)) return NaN;
    const y = (x * x) / 4;
    const j0 = M.besselJ0(x);
    const gammaE = 0.5772156649015329;
    let term = 1;
    let sum = 0;
    let harmonic = 0;
    for (let k = 1; k < 80; k++) {
      term *= -y / (k * k);
      harmonic += 1 / k;
      const t = -term * harmonic;
      sum += t;
      if (Math.abs(t) < 1e-16 * Math.max(1, Math.abs(sum))) break;
    }
    return (2 / Math.PI) * (Math.log(x / 2) + gammaE) * j0 + (2 / Math.PI) * sum;
  };

  /* ---------- Airy Ai(x) ---------- */
  const AI0 = 0.3550280538878172;
  const AI1 = 0.2588194037928068; // -Ai'(0)
  M.airyAi = function airyAi(x) {
    const x3 = x * x * x;
    let f = 1;
    let g = x;
    let tf = 1;
    let tg = x;
    for (let k = 1; k < 90; k++) {
      tf *= x3 / ((3 * k) * (3 * k - 1));
      tg *= x3 / ((3 * k) * (3 * k + 1));
      f += tf;
      g += tg;
      if (Math.abs(tf) + Math.abs(tg) < 1e-16 * (1 + Math.abs(f) + Math.abs(g))) break;
    }
    return AI0 * f - AI1 * g;
  };

  /* ---------- Sine integral Si(x) ---------- */
  M.Si = function Si(x) {
    if (x === 0) return 0;
    const sign = x < 0 ? -1 : 1;
    x = Math.abs(x);
    let term = x;
    let sum = x;
    for (let k = 1; k < 200; k++) {
      term *= -(x * x) * (2 * k - 1) / ((2 * k) * (2 * k + 1) * (2 * k + 1));
      // 等价于 (-1)^k x^{2k+1}/((2k+1)(2k+1)!)
      sum += term;
      if (Math.abs(term) < 1e-16 * Math.max(1, Math.abs(sum))) break;
    }
    return sign * sum;
  };

  /* ---------- Error function erf(x) ---------- */
  M.erf = function erf(x) {
    if (x === 0) return 0;
    const sign = x < 0 ? -1 : 1;
    x = Math.abs(x);
    let term = x;
    let sum = x;
    for (let k = 1; k < 160; k++) {
      term *= -(x * x) / k;
      const add = term / (2 * k + 1);
      sum += add;
      if (Math.abs(add) < 1e-16 * Math.max(1e-300, Math.abs(sum))) break;
    }
    return sign * (2 / Math.sqrt(Math.PI)) * sum;
  };

  /* ---------- Fresnel integrals S(x), C(x) (π t²/2 convention) ---------- */
  // 10-point Gauss–Legendre on [0,1]
  const GL_X = [
    0.1488743389816312, 0.4333953941292472, 0.6794095682990244,
    0.8650633666889845, 0.9739065285171717
  ];
  const GL_W = [
    0.2955242247147529, 0.2692667193099963, 0.2190863625159820,
    0.1494513491505806, 0.0666713443086881
  ];

  function fresnelIntegral(x, isSin) {
    if (x === 0) return 0;
    const sign = x < 0 ? -1 : 1;
    x = Math.abs(x);
    const panels = 56;
    const h = x / panels;
    let total = 0;
    for (let p = 0; p < panels; p++) {
      const a = p * h;
      const mid = a + h / 2;
      const half = h / 2;
      let local = 0;
      for (let i = 0; i < 5; i++) {
        const dx = half * GL_X[i];
        for (const s of [-1, 1]) {
          const t = mid + s * dx;
          const arg = 0.5 * Math.PI * t * t;
          local += GL_W[i] * (isSin ? Math.sin(arg) : Math.cos(arg));
        }
      }
      total += local * half;
    }
    return sign * total;
  }
  M.fresnelS = (x) => fresnelIntegral(x, true);
  M.fresnelC = (x) => fresnelIntegral(x, false);

  /* ---------- Pathological functions ---------- */
  M.cantor = function cantor(x) {
    if (x < 0 || x > 1) return NaN;
    if (x === 1) return 1;
    if (x === 0) return 0;
    let y = 0;
    let v = x;
    for (let n = 1; n <= 50; n++) {
      v *= 3;
      let d = Math.floor(v + 1e-15);
      if (d > 2) d = 2;
      v -= d;
      if (v < 0) v = 0;
      if (d === 1) {
        y += Math.pow(2, -n);
        break;
      } else if (d === 2) {
        y += Math.pow(2, -n);
      }
      if (v < 1e-14) break;
    }
    return y;
  };

  M.takagi = function takagi(x, terms) {
    const N = terms || 16;
    let sum = 0;
    let p = 0.5;
    let v = x;
    for (let n = 0; n < N; n++) {
      sum += p * M.distInt(v);
      v *= 2;
      p *= 0.5;
    }
    return sum;
  };

  M.weierstrass = function weierstrass(x, terms) {
    const N = terms || 9;
    let sum = 0;
    let a = 1;
    let b = 1;
    for (let n = 0; n < N; n++) {
      sum += a * Math.cos(b * Math.PI * x);
      a *= 0.5;
      b *= 3;
    }
    return sum;
  };

  /* ---------- Prime counting π(x) ---------- */
  M.primesUpTo = function primesUpTo(n) {
    const sieve = new Uint8Array(n + 1).fill(1);
    sieve[0] = sieve[1] = 0;
    for (let i = 2; i * i <= n; i++) {
      if (sieve[i]) for (let j = i * i; j <= n; j += i) sieve[j] = 0;
    }
    const out = [];
    for (let i = 2; i <= n; i++) if (sieve[i]) out.push(i);
    return out;
  };

  M.gcd = function gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { const t = a % b; a = b; b = t; }
    return a;
  };

  /* ---------- helpers ---------- */
  M.sinc = (x) => (x === 0 ? 1 : Math.sin(x) / x);
  M.sigmoid = (x) => 1 / (1 + Math.exp(-x));

  M.niceStep = function niceStep(span, target) {
    if (!(span > 0)) return 1;
    const raw = span / Math.max(1, target);
    const mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const norm = raw / mag;
    let step;
    if (norm < 1.5) step = 1;
    else if (norm < 3.2) step = 2;
    else if (norm < 7) step = 5;
    else step = 10;
    return step * mag;
  };

  M.ticks = function ticks(min, max, target) {
    const step = M.niceStep(max - min, target);
    const first = Math.ceil((min - 1e-12) / step) * step;
    const out = [];
    for (let v = first; v <= max + 1e-12 * Math.max(1, Math.abs(max)); v += step) {
      const val = Math.abs(v) < step * 1e-9 ? 0 : +v.toPrecision(12);
      out.push(val);
      if (out.length > 40) break;
    }
    return { step, values: out };
  };

  root.AtlasMath = M;
  if (typeof module !== 'undefined' && module.exports) module.exports = M;
})(typeof window !== 'undefined' ? window : globalThis);
