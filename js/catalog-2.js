/* ==========================================================================
   catalog-2.js — 族 E–G：分段/病态/特殊函数
   ========================================================================== */
(function () {
  'use strict';
  const A = AtlasMath;
  const C = AtlasCatalog;
  const H = C.helpers;
  const PI = Math.PI;
  const E = Math.E;
  const R = String.raw;

  C.addCards([
    /* ====================== E. 分段 · 取整 · 符号 ====================== */
    {
      id: 'E01', family: 'E', name: '绝对值函数', en: 'Absolute value', tex: R`y=|x|`,
      domain: '(-∞, +∞)', range: '[0, +∞)',
      tags: ['偶函数', '连续', '尖点'],
      props: ['偶函数，图像关于 y 轴对称，呈 V 形', '在 (-∞, 0] 上递减，在 [0, +∞) 上递增，最小值 0', '在 x = 0 处连续但不可导：左导数 -1，右导数 1'],
      note: '|x| = √(x²) 其实是初等函数，但它在 x = 0 处不可导，是分段函数与导数定义的常客。',
      plot: { type: 'explicit', f: Math.abs, xRange: [-3.2, 3.2], yRange: [-0.8, 3.4], samples: 500 }
    },
    {
      id: 'E02', family: 'E', name: '符号函数', en: 'Sign function', tex: R`y=\operatorname{sgn}x`, badge: '非初',
      domain: '(-∞, +∞)', range: '{-1, 0, 1}',
      tags: ['奇函数', '跳跃间断', '非初等'],
      props: ['奇函数；x > 0 时取 1，x < 0 时取 -1，x = 0 时取 0', '在 x = 0 处跳跃间断：左极限 -1，右极限 1', '对 x ≠ 0 有 sgn x = x / |x|；|x| = x · sgn x'],
      note: '分段函数的极简模型；sgn x 常用于把绝对值、分段表达式统一写成乘积形式。',
      plot: {
        type: 'segments', xRange: [-3, 3], yRange: [-1.7, 1.7],
        segments: [{ x0: -3, x1: 0, y0: -1, y1: -1 }, { x0: 0, x1: 3, y0: 1, y1: 1 }],
        points: [{ x: 0, y: -1, filled: false }, { x: 0, y: 1, filled: false }, { x: 0, y: 0, filled: true }]
      }
    },
    {
      id: 'E03', family: 'E', name: '取整函数', en: 'Floor function', tex: R`y=\lfloor x\rfloor`, badge: '非初',
      domain: '(-∞, +∞)', range: 'ℤ',
      tags: ['阶梯函数', '右连续', '非初等'],
      props: ['⌊x⌋ 表示不超过 x 的最大整数，值域为全体整数', '在每个整数点 k 处跳跃间断：左极限 k - 1，右极限与函数值均为 k（右连续）', '不等式 x - 1 < ⌊x⌋ ≤ x'],
      note: '常考极限 ⌊x⌋ / x（x → ∞ 时为 1）与不等式放缩；注意 x → 0 时左右极限分别为 -1 和 0。',
      plot: H.floorPlot(-3.2, 3.2, -3.8, 3.8)
    },
    {
      id: 'E04', family: 'E', name: '向上取整函数', en: 'Ceiling function', tex: R`y=\lceil x\rceil`, badge: '非初',
      domain: '(-∞, +∞)', range: 'ℤ',
      tags: ['阶梯函数', '左连续', '非初等'],
      props: ['⌈x⌉ 表示不小于 x 的最小整数，值域为全体整数', '在每个整数点 k 处跳跃间断：左极限与函数值均为 k（左连续），右极限为 k + 1', '恒等式 ⌈x⌉ = -⌊-x⌋，且 x ≤ ⌈x⌉ < x + 1'],
      note: '与取整函数互为“左右镜像”；处理分段计费、向上取整的离散问题时会用到。',
      plot: H.ceilPlot(-3.2, 3.2, -3.8, 3.8)
    },
    {
      id: 'E05', family: 'E', name: '小数部分函数', en: 'Fractional part', tex: R`y=\{x\}`, badge: '非初',
      domain: '(-∞, +∞)', range: '[0, 1)',
      tags: ['周期 1', '锯齿波', '非初等'],
      props: ['{x} = x - ⌊x⌋，表示 x 的小数部分，值域 [0, 1)', '周期为 1；在每个整数点右连续，跳跃间断（左极限 1，右极限 0）', '在区间 [k, k + 1) 上图像为斜率为 1 的线段'],
      note: '锯齿波的母版；x → 整数时左右极限不等，是判断跳跃间断点与周期性的好例子。',
      plot: H.fracPlot(-3, 3, -0.3, 1.32)
    },
    {
      id: 'E06', family: 'E', name: '正部函数', en: 'Positive part / ReLU', tex: R`y=\max\{0,x\}`,
      domain: '(-∞, +∞)', range: '[0, +∞)',
      tags: ['连续', '不可导点', '初等函数'],
      props: ['x ≤ 0 时为 0，x > 0 时为 x；可写成 x⁺ = (x + |x|) / 2', '在 (-∞, 0] 上为常数 0，在 [0, +∞) 上递增', '在 x = 0 处连续但不可导：左导数 0，右导数 1'],
      note: '它是初等函数（绝对值与一次函数的组合），也是机器学习中 ReLU 激活函数的原型。',
      plot: { type: 'explicit', f: (x) => Math.max(0, x), xRange: [-3, 3], yRange: [-0.8, 3.4], samples: 500, breaks: [0] }
    },
    {
      id: 'E07', family: 'E', name: '单位阶跃函数', en: 'Heaviside step function', tex: R`y=H(x)`, badge: '非初',
      domain: '(-∞, +∞)', range: '{0, 1}',
      tags: ['跳跃间断', '右连续', '工程常用'],
      props: ['x < 0 时 H(x) = 0，x ≥ 0 时 H(x) = 1（本图取 H(0) = 1）', '在 x = 0 处跳跃间断：左极限 0，右极限 1', '可用来表示“开关”与分段函数的统一表达式'],
      note: '部分教材取 H(0) = 0 或 1/2，取值不影响积分与极限；在拉普拉斯变换中 L{H(x)} = 1/s。',
      plot: {
        type: 'segments', xRange: [-3, 3], yRange: [-0.6, 1.65],
        segments: [{ x0: -3, x1: 0, y0: 0, y1: 0 }, { x0: 0, x1: 3, y0: 1, y1: 1 }],
        points: [{ x: 0, y: 0, filled: false }, { x: 0, y: 1, filled: true }]
      }
    },
    {
      id: 'E08', family: 'E', name: '周期方波', en: 'Square wave sign(sin x)', tex: R`y=\operatorname{sgn}(\sin x)`, badge: '非初',
      domain: '(-∞, +∞)', range: '{-1, 0, 1}',
      tags: ['奇函数', '周期 2π', '跳跃间断'],
      props: ['奇函数，周期 2π；在 sin x > 0 的区间取 1，在 sin x < 0 的区间取 -1', '在 x = kπ 处函数值取 0，左右极限分别为 1 与 -1（或相反），跳跃间断', '可视为把符号函数与正弦函数复合得到的周期方波'],
      note: '傅里叶级数的经典对象：方波可以展开为正弦级数；每个 kπ 处都是第一类跳跃间断点。',
      plot: H.signSinPlot(-2 * PI, 2 * PI, -1.7, 1.7)
    },

    /* ====================== F. 振荡 · 间断 · 病态 ====================== */
    {
      id: 'F01', family: 'F', name: '振荡间断点', en: 'sin(1/x) near zero', tex: R`y=\sin\frac{1}{x}`,
      domain: '{x | x ≠ 0}', range: '[-1, 1]',
      tags: ['奇函数', '振荡间断', '第二类间断点'],
      props: ['奇函数；在 x = 0 处无定义', 'x → 0 时 sin(1/x) 在 [-1, 1] 之间无限次振荡，极限不存在', 'x = 0 是第二类间断点中的振荡间断点'],
      note: '高等数学中最著名的振荡间断点；注意它与 x sin(1/x) 的本质区别：后者极限存在且为 0。',
      plot: { type: 'explicit', f: (x) => (x === 0 ? NaN : Math.sin(1 / x)), xRange: [-0.5, 0.5], yRange: [-1.35, 1.35], cluster: true, samples: 1800 }
    },
    {
      id: 'F02', family: 'F', name: '可去间断点', en: 'x sin(1/x)', tex: R`y=x\sin\frac{1}{x}`,
      domain: '(-∞, 0) ∪ (0, +∞)', range: '(-1, 1)',
      tags: ['奇函数', '可去间断', '无穷小乘有界'],
      props: ['奇函数；x → 0 时 x sin(1/x) → 0（无穷小量 × 有界函数）', 'x = 0 是可去间断点；补充定义 f(0) = 0 后函数在 ℝ 上连续', 'x → ±∞ 时 x sin(1/x) → 1，有水平渐近线 y = 1'],
      note: '“无穷小量乘有界变量仍是无穷小量”的标准例题；补充定义后连续，但在 x = 0 处仍不可导。',
      plot: {
        type: 'explicit', f: (x) => (x === 0 ? NaN : x * Math.sin(1 / x)), xRange: [-0.5, 0.5], yRange: [-0.52, 0.52],
        cluster: true, samples: 1800, holes: [{ x: 0, y: 0 }]
      }
    },
    {
      id: 'F03', family: 'F', name: '跳跃间断点', en: 'arctan(1/x)', tex: R`y=\arctan\frac{1}{x}`,
      domain: '{x | x ≠ 0}', range: '(-π/2, 0) ∪ (0, π/2)',
      tags: ['奇函数', '跳跃间断', '第一类间断点'],
      props: ['奇函数；x = 0 处无定义', '左极限 lim(x→0⁻) arctan(1/x) = -π/2，右极限 lim(x→0⁺) arctan(1/x) = π/2', '左右极限存在但不相等，x = 0 为跳跃间断点；水平渐近线 y = ±π/2'],
      note: '分段函数 arctan(1/x) 在 x = 0 两侧的极限不同，是讨论第一类间断点的标准例子。',
      plot: {
        type: 'explicit', f: (x) => (x === 0 ? NaN : Math.atan(1 / x)), xRange: [-2.6, 2.6], yRange: [-2.15, 2.15],
        breaks: [0], samples: 1100, holes: [{ x: 0, y: -PI / 2 }, { x: 0, y: PI / 2 }],
        asymptotes: [{ type: 'h', y: PI / 2, label: 'y=π/2' }, { type: 'h', y: -PI / 2, label: 'y=−π/2' }]
      }
    },
    {
      id: 'F04', family: 'F', name: '无穷间断（右）', en: 'exp(1/x)', tex: R`y=e^{1/x}`,
      domain: '{x | x ≠ 0}', range: '(0, 1) ∪ (1, +∞)',
      tags: ['第二类间断', '单侧无穷', '水平渐近线'],
      props: ['x → 0⁺ 时 e^{1/x} → +∞；x → 0⁻ 时 e^{1/x} → 0', 'x = 0 是第二类间断点（右侧为无穷间断，左侧极限存在）', 'x → ±∞ 时 e^{1/x} → 1，水平渐近线 y = 1'],
      note: '左右两侧“一慢一爆”的对比非常直观；注意它不是跳跃间断，因为右极限为无穷大。',
      plot: {
        type: 'explicit', f: (x) => (x === 0 ? NaN : Math.exp(1 / x)), xRange: [-3, 3], yRange: [-0.6, 8.5],
        breaks: [0], cluster: true, samples: 1800,
        asymptotes: [{ type: 'h', y: 1, label: 'y=1' }]
      }
    },
    {
      id: 'F05', family: 'F', name: '狄利克雷函数', en: 'Dirichlet function', tex: R`y=\mathbf{1}_{\mathbb{Q}}(x)`, badge: '非初',
      domain: '(-∞, +∞)', range: '{0, 1}',
      tags: ['处处不连续', '非初等', '实变函数'],
      props: ['x 为有理数时 D(x) = 1，x 为无理数时 D(x) = 0', '有理点与无理点在 ℝ 中处处稠密，因此 D(x) 在每一点都不连续', '偶函数；任何正有理数都是它的周期；在任意区间上不 Riemann 可积'],
      note: '因为无法用一条曲线画出，这里用两层散点表示：上层是有理点，下层是无理点，两层都稠密。',
      plot: H.dirichletPlot()
    },
    {
      id: 'F06', family: 'F', name: '魏尔斯特拉斯函数', en: 'Weierstrass function', tex: R`y=\sum_{n=0}^{\infty}2^{-n}\cos(3^{n}\pi x)`, badge: '非初',
      domain: '(-∞, +∞)', range: '[-2, 2]（有界）',
      tags: ['处处连续', '处处不可导', '分形'],
      props: ['由无穷多个不同频率的余弦波叠加而成：a = 1/2，b = 3', '在 (-∞, +∞) 上处处连续，但在每一点都不存在有限导数', '偶函数，周期为 2；图像具有自相似的分形结构，放大后依然粗糙'],
      note: '分析学中“连续但处处不可导”的经典反例；海报用前 9 项部分和近似绘制，已足以呈现其粗糙感。',
      plot: { type: 'explicit', f: (x) => A.weierstrass(x, 9), xRange: [-2, 2], yRange: [-2.15, 2.15], samples: 3000 }
    },
    {
      id: 'F07', family: 'F', name: '康托尔函数', en: 'Cantor function', tex: R`y=\mathcal{C}(x)`, badge: '非初',
      domain: '[0, 1]', range: '[0, 1]',
      tags: ['魔鬼阶梯', '连续', '奇异函数'],
      props: ['又称“魔鬼阶梯”：连续、单调不减，C(0) = 0，C(1) = 1', '在康托尔三分集上递增；在构造中挖去的每个开区间上取常值', '导数几乎处处为 0，却不是常数（不是绝对连续函数）'],
      note: '把康托尔集的三进制 0/2 数字映射为二进制数字即得此函数；它是实变函数中奇异函数的代表。',
      plot: { type: 'explicit', f: (x) => A.cantor(x), xRange: [-0.08, 1.08], yRange: [-0.08, 1.08], samples: 1800 }
    },
    {
      id: 'F08', family: 'F', name: '高木函数', en: 'Takagi / blancmange function', tex: R`y=\sum_{n=0}^{\infty}\frac{\operatorname{dist}(2^{n}x,\mathbb{Z})}{2^{n}}`, badge: '非初',
      domain: '(-∞, +∞)', range: '[0, 2/3]',
      tags: ['处处连续', '处处不可导', '分形'],
      props: ['dist(t, ℤ) 表示 t 到最近整数的距离；T(x) 是连续“折线”的无穷叠加', '周期为 1，偶函数；值域 [0, 2/3]', '在 (-∞, +∞) 上处处连续，但处处不可导'],
      note: '与魏尔斯特拉斯函数齐名的“连续处处不可导”例子；海报取前 16 项和近似，放大可见自相似锯齿。',
      plot: { type: 'explicit', f: (x) => A.takagi(x, 16), xRange: [-2, 2], yRange: [-0.08, 0.78], samples: 2400 }
    },

    /* ====================== G. 特殊函数 · 非初等 ====================== */
    {
      id: 'G01', family: 'G', name: '辛格函数', en: 'Sinc function', tex: R`y=\frac{\sin x}{x}`,
      domain: '{x | x ≠ 0}（x = 0 为可去间断点）', range: '[≈ -0.2172, 1]',
      tags: ['偶函数', '可去间断', '狄利克雷积分'],
      props: ['偶函数；x = 0 处无定义，但 lim(x→0) sin x / x = 1', '零点为 x = kπ（k ≠ 0）；|sin x / x| ≤ 1/|x|，振幅随 |x| 增大而衰减', '最小值 ≈ -0.2172 在 x ≈ ±4.493 处取得；最大值 1（补充定义 sinc 0 = 1）'],
      note: '反常积分 ∫_0^{+∞} sin x / x dx = π/2（狄利克雷积分）；sinc 本身是初等函数，但它的原函数 Si(x) 非初等。',
      plot: {
        type: 'explicit', f: (x) => (x === 0 ? NaN : Math.sin(x) / x), xRange: [-12, 12], yRange: [-0.35, 1.15],
        samples: 1700, holes: [{ x: 0, y: 1 }]
      }
    },
    {
      id: 'G02', family: 'G', name: '正弦积分', en: 'Sine integral', tex: R`y=\operatorname{Si}(x)`, texDetail: R`\operatorname{Si}(x)=\int_{0}^{x}\frac{\sin t}{t}\,dt`, badge: '非初',
      domain: '(-∞, +∞)', range: '[≈ -1.8519, ≈ 1.8519]',
      tags: ['奇函数', '非初等', '水平渐近线'],
      props: ['奇函数；Si′(x) = sin x / x（补充 Si′(0) = 1）', 'x → +∞ 时 Si(x) → π/2；x → -∞ 时 → -π/2（水平渐近线）', '在 x = π 处取得最大值 Si(π) ≈ 1.8519，随后围绕 π/2 振荡衰减'],
      note: '被积函数 sin t / t 的原函数不能用初等函数表示，因此 Si(x) 是标准的非初等特殊函数。',
      plot: {
        type: 'explicit', f: A.Si, xRange: [-14, 14], yRange: [-2.05, 2.15], samples: 1500,
        asymptotes: [{ type: 'h', y: PI / 2, label: 'y=π/2' }, { type: 'h', y: -PI / 2, label: 'y=−π/2' }]
      }
    },
    {
      id: 'G03', family: 'G', name: '误差函数', en: 'Error function', tex: R`y=\operatorname{erf}(x)`, texDetail: R`\operatorname{erf}(x)=\frac{2}{\sqrt{\pi}}\int_{0}^{x}e^{-t^{2}}\,dt`, badge: '非初',
      domain: '(-∞, +∞)', range: '(-1, 1)',
      tags: ['奇函数', '非初等', '水平渐近线'],
      props: ['奇函数；erf′(x) = 2/√π · e^{-x²}', '在 ℝ 上严格单调递增，值域 (-1, 1)', '水平渐近线 y = ±1；erf(1) ≈ 0.8427'],
      note: '高斯函数 e^{-t²} 的原函数不是初等函数，erf(x) 就是它的标准原函数；正态分布函数 Φ(x) = ½[1 + erf(x/√2)]。',
      plot: {
        type: 'explicit', f: A.erf, xRange: [-3, 3], yRange: [-1.25, 1.25], samples: 900,
        asymptotes: [{ type: 'h', y: 1, label: 'y=1' }, { type: 'h', y: -1, label: 'y=−1' }]
      }
    },
    {
      id: 'G04', family: 'G', name: '菲涅耳正弦积分', en: 'Fresnel sine integral', tex: R`y=S(x)`, texDetail: R`S(x)=\int_{0}^{x}\sin\frac{\pi t^{2}}{2}\,dt`, badge: '非初',
      domain: '(-∞, +∞)', range: '[≈ -0.714, ≈ 0.714]',
      tags: ['奇函数', '非初等', '振荡收敛'],
      props: ['奇函数；S′(x) = sin(πx²/2)', 'x → ±∞ 时 S(x) → ±1/2，围绕 y = ±1/2 振荡收敛', '在 x = 1 附近达到最大偏离，S(1) ≈ 0.4383，最大值约 0.714'],
      note: '被积函数 sin(πt²/2) 的原函数非初等；S(x) 与 C(x) 一起描述光的菲涅耳衍射。',
      plot: {
        type: 'explicit', f: A.fresnelS, xRange: [-4, 4], yRange: [-0.82, 0.9], samples: 1100,
        asymptotes: [{ type: 'h', y: 0.5, label: 'y=1/2' }, { type: 'h', y: -0.5, label: 'y=−1/2' }]
      }
    },
    {
      id: 'G05', family: 'G', name: '菲涅耳余弦积分', en: 'Fresnel cosine integral', tex: R`y=C(x)`, texDetail: R`C(x)=\int_{0}^{x}\cos\frac{\pi t^{2}}{2}\,dt`, badge: '非初',
      domain: '(-∞, +∞)', range: '[≈ -0.780, ≈ 0.780]',
      tags: ['奇函数', '非初等', '振荡收敛'],
      props: ['奇函数；C′(x) = cos(πx²/2)', 'x → ±∞ 时 C(x) → ±1/2，围绕 y = ±1/2 振荡收敛', 'C(1) ≈ 0.7799 为最大值；C(0) = 0'],
      note: '与 S(x) 成对出现，二者的被积函数互为“正交”的振荡项；原函数均不能由初等函数表示。',
      plot: {
        type: 'explicit', f: A.fresnelC, xRange: [-4, 4], yRange: [-0.82, 0.92], samples: 1100,
        asymptotes: [{ type: 'h', y: 0.5, label: 'y=1/2' }, { type: 'h', y: -0.5, label: 'y=−1/2' }]
      }
    },
    {
      id: 'G06', family: 'G', name: '伽马函数', en: 'Gamma function', tex: R`y=\Gamma(x)`, texDetail: R`\Gamma(x)=\int_{0}^{+\infty}t^{x-1}e^{-t}\,dt\quad(x>0)`, badge: '非初',
      domain: '(-∞, 0) ∪ (0, +∞)（x = 0, -1, -2, … 为极点）', range: '(-∞, 0) ∪ (0, +∞)',
      tags: ['阶乘推广', '极点', '非初等'],
      props: ['递推关系 Γ(x + 1) = xΓ(x)，因此 Γ(n + 1) = n!（n ∈ ℕ）', '在 x = 0, -1, -2, … 处有极点；在 (0, +∞) 上严格凸，最小值 ≈ 0.8856 在 x ≈ 1.4616 处取得', 'Γ(1/2) = √π；x > 0 时由含参反常积分定义，负半轴由递推与反射公式延拓'],
      note: '把阶乘推广到实数与复数；图像在负半轴一支比一支小，交替趋近于 0，极点处竖直渐近。',
      plot: {
        type: 'explicit', f: A.gamma, xRange: [-4.4, 4.6], yRange: [-8, 10], breaks: [-4, -3, -2, -1, 0], samples: 1500,
        asymptotes: [{ type: 'v', x: -4 }, { type: 'v', x: -3 }, { type: 'v', x: -2 }, { type: 'v', x: -1 }]
      }
    },
    {
      id: 'G07', family: 'G', name: '伽马函数倒数', en: 'Reciprocal gamma', tex: R`y=\frac{1}{\Gamma(x)}`, badge: '非初',
      domain: '(-∞, +∞)（整函数）', range: 'ℝ（负半轴各拱形振幅随 |x| 增大而无界）',
      tags: ['整函数', '零点', '非初等'],
      props: ['1/Γ(x) 是整函数：在 x = 0, -1, -2, … 处取值为 0，把 Γ 的极点“抹平”为零点', '在 (0, +∞) 上先增后减，最大值 ≈ 1.129 在 x ≈ 1.4616 处取得', '负半轴各拱形交替变号、振幅逐次增大：本图窗口内约为 [-1.13, 1.45]'],
      note: '复分析中 1/Γ(z) 是整函数的经典例子；它的零点恰好是非正整数，而负半轴上的“拱形”会越来越高。',
      plot: {
        type: 'explicit', f: A.invGamma, xRange: [-3.2, 4.6], yRange: [-1.5, 1.65], samples: 1600,
        points: [{ x: -3, y: 0, r: 0.7 }, { x: -2, y: 0, r: 0.7 }, { x: -1, y: 0, r: 0.7 }, { x: 0, y: 0, r: 0.7 }]
      }
    },
    {
      id: 'G08', family: 'G', name: '黎曼ζ函数（实变量）', en: 'Riemann zeta function', tex: R`y=\zeta(x)`, texDetail: R`\zeta(x)=\sum_{n=1}^{\infty}\frac{1}{n^{x}}\quad(x>1)`, badge: '非初',
      domain: '(-∞, 1) ∪ (1, +∞)（x = 1 为极点）', range: '(-∞, +∞)',
      tags: ['解析延拓', '平凡零点', '非初等'],
      props: ['x > 1 时由 p 级数 ∑ 1/n^x 定义；x = 1 处为调和级数，ζ(x) 有简单极点', '解析延拓后 ζ(0) = -1/2，ζ(-1) = -1/12，ζ(-2n) = 0（平凡零点）', 'x → +∞ 时 ζ(x) → 1（水平渐近线）；x → 1⁺ 时 → +∞，x → 1⁻ 时 → -∞'],
      note: '数论的核心函数：p 级数 ∑1/n^x 在 x > 1 时收敛、x ≤ 1 时发散；黎曼猜想关注的是复变量 ζ(s) 的非平凡零点。',
      plot: {
        type: 'explicit', f: A.zeta, xRange: [-6.3, 8], yRange: [-1.6, 3.4], breaks: [1], samples: 1800,
        asymptotes: [{ type: 'v', x: 1, label: 'x=1' }, { type: 'h', y: 1, label: 'y=1' }],
        points: [{ x: -6, y: 0, r: 0.7 }, { x: -4, y: 0, r: 0.7 }, { x: -2, y: 0, r: 0.7 }]
      }
    },
    {
      id: 'G09', family: 'G', name: '朗伯 W 函数', en: 'Lambert W function', tex: R`y=W(x)`, texDetail: R`W(x)\,e^{W(x)}=x`, badge: '非初',
      domain: '[-1/e, +∞)', range: '[-1, +∞)',
      tags: ['反函数', '主分支', '非初等'],
      props: ['主分支 W₀(x)：定义域 [-1/e, +∞)，值域 [-1, +∞)', 'W(-1/e) = -1，W(0) = 0，W(1) ≈ 0.5671，W(e) = 1', '在 (-1/e, +∞) 上严格单调递增；在 x = -1/e 处切线竖直'],
      note: '方程 w e^w = x 的反函数；解 x e^x = a、x^x = c 这类超越方程时，答案常要用 W 表示。',
      plot: { type: 'explicit', f: A.lambertW, xRange: [-0.42, 6], yRange: [-1.25, 1.85], samples: 1200, breaks: [-1 / E] }
    },
    {
      id: 'G10', family: 'G', name: '零阶贝塞尔函数 J0', en: 'Bessel J0', tex: R`y=J_{0}(x)`, texDetail: R`J_{0}(x)=\sum_{k=0}^{\infty}\frac{(-1)^{k}}{(k!)^{2}}\left(\frac{x}{2}\right)^{2k}`, badge: '非初',
      domain: '(-∞, +∞)', range: '[≈ -0.4028, 1]',
      tags: ['偶函数', '衰减振荡', '非初等'],
      props: ['偶函数，J₀(0) = 1；有无穷多个零点，相邻零点渐近相差 π', '振幅按 √(2/(πx)) 衰减；最小值 ≈ -0.4028 在 x ≈ 3.8317 处取得', '是贝塞尔方程 x²y″ + xy′ + x²y = 0 的有界解'],
      note: '圆形鼓膜径向振动的特征函数；J₀ 的零点决定圆膜振动的固有频率，在物理与工程中无处不在。',
      plot: { type: 'explicit', f: A.besselJ0, xRange: [-12, 12], yRange: [-0.65, 1.15], samples: 1600 }
    },
    {
      id: 'G11', family: 'G', name: '一阶贝塞尔函数 J1', en: 'Bessel J1', tex: R`y=J_{1}(x)`, texDetail: R`J_{1}(x)=\sum_{k=0}^{\infty}\frac{(-1)^{k}}{k!(k+1)!}\left(\frac{x}{2}\right)^{2k+1}`, badge: '非初',
      domain: '(-∞, +∞)', range: '[≈ -0.5819, ≈ 0.5819]',
      tags: ['奇函数', '衰减振荡', '非初等'],
      props: ['奇函数，J₁(0) = 0，J₁′(0) = 1/2', '最大值 ≈ 0.5819 在 x ≈ 1.8412 处取得；随后振荡衰减', '与 J₀ 的关系：J₀′(x) = -J₁(x)'],
      note: 'J₁ 是 J₀ 的“导数搭档”；圆膜振动、电磁波导与热传导问题中都会出现。',
      plot: { type: 'explicit', f: A.besselJ1, xRange: [-12, 12], yRange: [-0.85, 0.85], samples: 1600 }
    },
    {
      id: 'G12', family: 'G', name: '第二类贝塞尔函数 Y₀', en: 'Bessel Y0', tex: R`y=Y_{0}(x)`, texDetail: R`Y_{0}(x)=\lim_{\nu\to 0}\frac{J_{\nu}(x)\cos\nu\pi-J_{-\nu}(x)}{\sin\nu\pi}`, badge: '非初',
      domain: '(0, +∞)', range: '(-∞, ≈ 0.5104]',
      tags: ['对数奇点', '衰减振荡', '非初等'],
      props: ['x → 0⁺ 时 Y₀(x) → -∞，在原点附近具有对数型奇性', '在 (0, +∞) 上振荡衰减，零点与 J₀ 的零点交错', 'Y₀(1) ≈ 0.0883，Y₀(2) ≈ 0.5104（最大值附近）'],
      note: '贝塞尔方程与 J₀ 线性无关的第二解；由于 x = 0 处的对数奇点，通常只在 x > 0 上讨论。',
      plot: {
        type: 'explicit', f: A.besselY0, xRange: [-1.2, 12.2], yRange: [-1.5, 1.0], samples: 1600,
        sampler: (xmin, xmax, n) => {
          const out = []; const a = 0.0035, b = 12.2;
          for (let i = 0; i < n; i++) out.push(a + (b - a) * Math.pow(i / (n - 1), 3.0));
          return out;
        }
      }
    },
    {
      id: 'G13', family: 'G', name: '艾里函数', en: 'Airy function', tex: R`y=\operatorname{Ai}(x)`, texDetail: R`\operatorname{Ai}(x)=\frac{1}{\pi}\int_{0}^{\infty}\cos\left(\frac{t^{3}}{3}+xt\right)dt`, badge: '非初',
      domain: '(-∞, +∞)', range: '[≈ -0.4190, ≈ 0.5357]',
      tags: ['振荡衰减', '指数衰减', '非初等'],
      props: ['满足艾里微分方程 y″ - x y = 0，是它的有界解', 'x > 0 时指数衰减；x < 0 时振荡，振幅按 |x|^{-1/4} 衰减', 'Ai(0) ≈ 0.3550，最大值 ≈ 0.5357 在 x ≈ -1.0188 处取得'],
      note: '描述“转折点”现象的通用函数：彩虹边缘、量子势阱与光学焦散都离不开它；积分定义中的原函数非初等。',
      plot: { type: 'explicit', f: A.airyAi, xRange: [-7, 4], yRange: [-0.65, 0.75], samples: 1600 }
    },
    {
      id: 'G14', family: 'G', name: '高斯函数', en: 'Gaussian function', tex: R`y=e^{-x^{2}}`,
      domain: '(-∞, +∞)', range: '(0, 1]',
      tags: ['偶函数', '钟形曲线', '概率积分'],
      props: ['偶函数；最大值 1（x = 0），水平渐近线 y = 0', '拐点在 x = ±1/√2；图像呈钟形，是最重要的钟形曲线', '∫_{-∞}^{+∞} e^{-x²} dx = √π'],
      note: '正态分布密度函数的核；它的原函数不是初等函数，由误差函数 erf(x) 表示。',
      plot: { type: 'explicit', f: (x) => Math.exp(-x * x), xRange: [-3.2, 3.2], yRange: [-0.15, 1.2], samples: 700 }
    },
    {
      id: 'G15', family: 'G', name: '素数计数函数', en: 'Prime-counting function', tex: R`y=\pi(x)`, badge: '非初',
      domain: '[0, +∞)（本图将 x < 2 的部分取为 0）', range: 'ℕ（非负整数）',
      tags: ['阶梯函数', '数论', '非初等'],
      props: ['π(x) 表示不超过 x 的素数个数；它单调不减，在每个素数处跳跃 1', '在相邻素数之间保持常数；π(2) = 1，π(3) = 2，π(80) = 22', '素数定理：x → +∞ 时 π(x) ~ x / ln x'],
      note: '数论中最著名的阶梯函数；图中每个实心点对应一个不超过 80 的素数，共 22 个跳跃点。',
      plot: H.primePiPlot(-4, 80, -2, 24)
    },
    {
      id: 'G16', family: 'G', name: 'Logistic 函数', en: 'Logistic / sigmoid', tex: R`y=\frac{1}{1+e^{-x}}`,
      domain: '(-∞, +∞)', range: '(0, 1)',
      tags: ['S 型曲线', '中心对称', '水平渐近线'],
      props: ['在 (-∞, +∞) 上单调递增，值域 (0, 1)', '关于点 (0, 1/2) 中心对称：σ(-x) = 1 - σ(x)', 'σ′(x) = σ(x)(1 - σ(x))；水平渐近线 y = 0 与 y = 1'],
      note: '人口增长、传染病传播与神经网络激活函数的共同模型；σ(x) = ½[1 + tanh(x/2)]。',
      plot: {
        type: 'explicit', f: A.sigmoid, xRange: [-8, 8], yRange: [-0.12, 1.12], samples: 800,
        asymptotes: [{ type: 'h', y: 1, label: 'y=1' }]
      }
    }
  ]);
})();
