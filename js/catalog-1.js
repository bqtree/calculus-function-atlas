/* ==========================================================================
   catalog-1.js — 族 A–D：幂/指对/三角/反三角与双曲
   ========================================================================== */
(function () {
  'use strict';
  const A = AtlasMath;
  const C = AtlasCatalog;
  const PI = Math.PI;
  const R = String.raw;
  const E = Math.E;

  C.addCards([
    /* ====================== A. 幂函数 · 根式 · 有理 ====================== */
    {
      id: 'A01', family: 'A', name: '二次函数', en: 'Quadratic function', tex: R`y=x^{2}`,
      domain: '(-∞, +∞)', range: '[0, +∞)',
      tags: ['偶函数', '抛物线', '初等函数'],
      props: ['图像关于 y 轴对称，顶点在原点 (0, 0)', '在 (-∞, 0] 上单调递减，在 [0, +∞) 上单调递增', '开口向上，是二次函数 y = ax² + bx + c 的母版'],
      note: '配方求最值、判别式讨论、抛物线开口与对称轴，全都从这条曲线出发。',
      plot: { type: 'explicit', f: (x) => x * x, xRange: [-3, 3], yRange: [-1, 10], samples: 500 }
    },
    {
      id: 'A02', family: 'A', name: '三次函数', en: 'Cubic function', tex: R`y=x^{3}`,
      domain: '(-∞, +∞)', range: '(-∞, +∞)',
      tags: ['奇函数', '单调递增', '初等函数'],
      props: ['图像关于原点对称，过 (0, 0)', '在 (-∞, +∞) 上严格单调递增', '在 x = 0 处切线水平，是拐点'],
      note: '奇函数的基本模型；一般三次函数的单调性、极值与拐点由一、二阶导数判定。',
      plot: { type: 'explicit', f: (x) => x * x * x, xRange: [-2.2, 2.2], yRange: [-11, 11], samples: 500 }
    },
    {
      id: 'A03', family: 'A', name: '四次函数', en: 'Quartic function', tex: R`y=x^{4}`,
      domain: '(-∞, +∞)', range: '[0, +∞)',
      tags: ['偶函数', '极小值', '初等函数'],
      props: ['偶函数，图像关于 y 轴对称', '在 (-∞, 0] 上递减，在 [0, +∞) 上递增', '在 x = 0 处取得最小值 0，底部比 x² 更平坦'],
      note: '偶次幂函数 y = xⁿ（n 为偶数）都是偶函数；第一象限内 n 越大，曲线在 x > 1 后越陡。',
      plot: { type: 'explicit', f: (x) => x * x * x * x, xRange: [-2, 2], yRange: [-1, 17], samples: 500 }
    },
    {
      id: 'A04', family: 'A', name: '算术平方根', en: 'Square root function', tex: R`y=\sqrt{x}`,
      domain: '[0, +∞)', range: '[0, +∞)',
      tags: ['非奇非偶', '单调递增', '初等函数'],
      props: ['图像是抛物线 y = x² 在 x ≥ 0 时的一半（关于 y = x 对称）', '在 [0, +∞) 上单调递增', '在 x = 0 处切线竖直，右导数不存在'],
      note: '幂函数 x^{1/2}；导数公式 (√x)′ = 1/(2√x) 在 x = 0 处失效，是导数定义题的常客。',
      plot: { type: 'explicit', f: (x) => Math.sqrt(x), xRange: [-0.6, 6.5], yRange: [-0.7, 3.0], samples: 500, breaks: [0] }
    },
    {
      id: 'A05', family: 'A', name: '立方根', en: 'Cube root function', tex: R`y=\sqrt[3]{x}`,
      domain: '(-∞, +∞)', range: '(-∞, +∞)',
      tags: ['奇函数', '单调递增', '初等函数'],
      props: ['奇函数，图像关于原点对称', '在 (-∞, +∞) 上单调递增', '在 x = 0 处切线竖直；与 y = x³ 互为反函数'],
      note: 'x^{1/3} 的定义域是全体实数，这一点与 √x 不同；也是幂函数指数小于 1 时的典型。',
      plot: { type: 'explicit', f: (x) => Math.cbrt(x), xRange: [-3, 3], yRange: [-2, 2], samples: 600 }
    },
    {
      id: 'A06', family: 'A', name: '幂函数 x^(2/3)', en: 'Power function x^(2/3)', tex: R`y=x^{2/3}`,
      domain: '(-∞, +∞)', range: '[0, +∞)',
      tags: ['偶函数', '尖点', '初等函数'],
      props: ['偶函数：x^{2/3} = (x^{1/3})²，图像关于 y 轴对称', '在 (-∞, 0] 上递减，在 [0, +∞) 上递增', '在 x = 0 处出现尖点，导数不存在'],
      note: '有理指数幂 x^{p/q}：p 偶 q 奇时为偶函数；尖点与竖直切线是导数不存在的两类典型。',
      plot: { type: 'explicit', f: (x) => Math.pow(Math.abs(x), 2 / 3), xRange: [-3.2, 3.2], yRange: [-0.5, 2.6], samples: 600 }
    },
    {
      id: 'A07', family: 'A', name: '反比例函数', en: 'Reciprocal function', tex: R`y=\frac{1}{x}`,
      domain: '{x | x ≠ 0}', range: '{y | y ≠ 0}',
      tags: ['奇函数', '双曲线', '渐近线'],
      props: ['奇函数，图像为等轴双曲线', '在 (-∞, 0) 与 (0, +∞) 内分别单调递减', '垂直渐近线 x = 0，水平渐近线 y = 0'],
      note: '分式函数与渐近线的入门；两个单调递减区间不能用并集连接。',
      plot: { type: 'explicit', f: (x) => 1 / x, xRange: [-4, 4], yRange: [-4, 4], breaks: [0], samples: 800 }
    },
    {
      id: 'A08', family: 'A', name: '负二次幂', en: 'Inverse square', tex: R`y=\frac{1}{x^{2}}`,
      domain: '{x | x ≠ 0}', range: '(0, +∞)',
      tags: ['偶函数', '渐近线', '无界'],
      props: ['偶函数，图像关于 y 轴对称，始终在 x 轴上方', '在 (-∞, 0) 上递增，在 (0, +∞) 上递减', '渐近线 x = 0 与 y = 0；x → 0 时 y → +∞'],
      note: 'x^{-2} 是偶函数且恒正；x → 0 时的发散速度是无穷大比较的常用标尺。',
      plot: { type: 'explicit', f: (x) => 1 / (x * x), xRange: [-4, 4], yRange: [-1, 6.5], breaks: [0], samples: 900 }
    },
    {
      id: 'A09', family: 'A', name: '对勾函数', en: 'Check-mark function', tex: R`y=x+\frac{1}{x}`,
      domain: '{x | x ≠ 0}', range: '(-∞, -2] ∪ [2, +∞)',
      tags: ['奇函数', '斜渐近线', '最值'],
      props: ['奇函数；x = 1 时取极小值 2，x = -1 时取极大值 -2', '在 (-∞, -1] 与 [1, +∞) 上递增，在 [-1, 0) 与 (0, 1] 上递减', '垂直渐近线 x = 0，斜渐近线 y = x'],
      note: '均值不等式 x + 1/x ≥ 2（x > 0）的几何版本；斜渐近线 y = x 也是常考对象。',
      plot: {
        type: 'explicit', f: (x) => x + 1 / x, xRange: [-4, 4], yRange: [-5.5, 5.5], breaks: [0], samples: 900,
        asymptotes: [{ type: 'o', m: 1, b: 0, label: 'y=x' }]
      }
    },
    {
      id: 'A10', family: 'A', name: '有界奇分式', en: 'Bounded odd rational', tex: R`y=\frac{x}{x^{2}+1}`,
      domain: '(-∞, +∞)', range: '[-1/2, 1/2]',
      tags: ['奇函数', '有界', '水平渐近线'],
      props: ['奇函数，图像关于原点对称', '在 [-1, 1] 上递增，在 (-∞, -1] 与 [1, +∞) 上递减', '最大值 1/2（x = 1），最小值 -1/2（x = -1）；水平渐近线 y = 0'],
      note: '典型有界函数：|x/(x²+1)| ≤ 1/2；求最值可用导数、判别式或均值不等式。',
      plot: { type: 'explicit', f: (x) => x / (x * x + 1), xRange: [-5, 5], yRange: [-0.8, 0.8], samples: 700 }
    },
    {
      id: 'A11', family: 'A', name: '三次函数的极值', en: 'Cubic with extrema', tex: R`y=x^{3}-3x`,
      domain: '(-∞, +∞)', range: '(-∞, +∞)',
      tags: ['奇函数', '极值', '零点'],
      props: ['奇函数；极大值 f(-1) = 2，极小值 f(1) = -2', '在 (-∞, -1] 与 [1, +∞) 上递增，在 [-1, 1] 上递减', '三个零点：-√3、0、√3'],
      note: '导数应用的样板：f′(x) = 3(x² - 1)，单调区间、极值与零点个数一步到位。',
      plot: { type: 'explicit', f: (x) => x * x * x - 3 * x, xRange: [-2.2, 2.2], yRange: [-4.5, 4.5], samples: 600 }
    },
    {
      id: 'A12', family: 'A', name: '双极点分式', en: 'Rational with two poles', tex: R`y=\frac{1}{x^{2}-1}`,
      domain: '{x | x ≠ ±1}', range: '(-∞, -1] ∪ (0, +∞)',
      tags: ['偶函数', '两条垂直渐近线', '初等函数'],
      props: ['偶函数，图像关于 y 轴对称', '在 (-∞, -1) 与 (-1, 0] 上递增，在 [0, 1) 与 (1, +∞) 上递减', '垂直渐近线 x = ±1，水平渐近线 y = 0；f(0) = -1'],
      note: 'x = ±1 两侧函数值分别趋向 ±∞，是判断无穷间断点与垂直渐近线的标准图形。',
      plot: {
        type: 'explicit', f: (x) => 1 / (x * x - 1), xRange: [-3.5, 3.5], yRange: [-5, 5], breaks: [-1, 1], samples: 1100,
        asymptotes: [{ type: 'v', x: -1, label: 'x=−1' }, { type: 'v', x: 1, label: 'x=1' }]
      }
    },
    {
      id: 'A13', family: 'A', name: '斜渐近线分式', en: 'Rational with oblique asymptote', tex: R`y=\frac{x^{2}}{x-1}`,
      domain: '{x | x ≠ 1}', range: '(-∞, 0] ∪ [4, +∞)',
      tags: ['斜渐近线', '垂直渐近线', '最值'],
      props: ['x²/(x - 1) = x + 1 + 1/(x - 1)', '在 (-∞, 0] 与 [2, +∞) 上递增，在 [0, 1) 与 (1, 2] 上递减', '极大值 f(0) = 0，极小值 f(2) = 4；垂直渐近线 x = 1，斜渐近线 y = x + 1'],
      note: '斜渐近线的求法：分子除以分母拆成“一次式 + 真分式”，一次式就是斜渐近线。',
      plot: {
        type: 'explicit', f: (x) => x * x / (x - 1), xRange: [-4, 6], yRange: [-8, 10], breaks: [1], samples: 1000,
        asymptotes: [{ type: 'v', x: 1, label: 'x=1' }, { type: 'o', m: 1, b: 1, label: 'y=x+1' }]
      }
    },
    {
      id: 'A14', family: 'A', name: '钟形有理函数', en: 'Witch of Agnesi (local)', tex: R`y=\frac{1}{1+x^{2}}`,
      domain: '(-∞, +∞)', range: '(0, 1]',
      tags: ['偶函数', '钟形曲线', '水平渐近线'],
      props: ['偶函数；在 (-∞, 0] 上递增，在 [0, +∞) 上递减', '最大值 1（x = 0），水平渐近线 y = 0', '与 e^{-x²}、sin x / x 同属经典钟形曲线'],
      note: '常考旋转体体积与反常积分；∫_{-∞}^{+∞} dx/(1+x²) = π。',
      plot: { type: 'explicit', f: (x) => 1 / (1 + x * x), xRange: [-4, 4], yRange: [-0.2, 1.25], samples: 700 }
    },
    {
      id: 'A15', family: 'A', name: '反正弦导数型', en: 'Derivative of arcsin', tex: R`y=\frac{1}{\sqrt{1-x^{2}}}`,
      domain: '(-1, 1)', range: '[1, +∞)',
      tags: ['偶函数', '垂直渐近线', '反常积分'],
      props: ['偶函数；在 (-1, 0] 上递减，在 [0, 1) 上递增', '最小值 1（x = 0）；垂直渐近线 x = ±1', '是 y = arcsin x 的导数'],
      note: '∫_{-1}^{1} dx/√(1 - x²) = π 是收敛的反常积分；x → ±1 时被积函数趋于 +∞。',
      plot: {
        type: 'explicit', f: (x) => 1 / Math.sqrt(1 - x * x), xRange: [-1.5, 1.5], yRange: [-0.5, 6], breaks: [-1, 1], samples: 1100,
        asymptotes: [{ type: 'v', x: -1, label: 'x=−1' }, { type: 'v', x: 1, label: 'x=1' }]
      }
    },
    {
      id: 'A16', family: 'A', name: '上半圆', en: 'Upper semicircle', tex: R`y=\sqrt{1-x^{2}}`,
      domain: '[-1, 1]', range: '[0, 1]',
      tags: ['偶函数', '半圆', '定积分几何意义'],
      props: ['偶函数，图像是单位圆 x² + y² = 1 的上半支', '在 [-1, 0] 上递增，在 [0, 1] 上递减', '在 x = ±1 处切线竖直，端点单侧导数不存在'],
      note: '定积分的几何意义：∫_{-1}^{1} √(1 - x²) dx = π/2，恰好是上半单位圆的面积。',
      plot: { type: 'explicit', f: (x) => (Math.abs(x) <= 1 ? Math.sqrt(Math.max(0, 1 - x * x)) : NaN), xRange: [-1, 1], yRange: [-0.25, 1.15], equalAspect: true, samples: 700 }
    },

    /* ====================== B. 指数 · 对数 ====================== */
    {
      id: 'B01', family: 'B', name: '自然指数函数', en: 'Natural exponential', tex: R`y=e^{x}`,
      domain: '(-∞, +∞)', range: '(0, +∞)',
      tags: ['单调递增', '水平渐近线', '初等函数'],
      props: ['在 (-∞, +∞) 上严格单调递增，过 (0, 1)', '水平渐近线 y = 0（x → -∞ 时 e^x → 0）', '导数等于自身：(e^x)′ = e^x；与 y = ln x 互为反函数'],
      note: '等价无穷小 e^x - 1 ~ x（x → 0）；第二重要极限的极限值正是 e。',
      plot: { type: 'explicit', f: (x) => Math.exp(x), xRange: [-3, 2.1], yRange: [-1, 8.5], samples: 600 }
    },
    {
      id: 'B02', family: 'B', name: '指数函数 (a > 1)', en: 'Exponential, base 2', tex: R`y=2^{x}`,
      domain: '(-∞, +∞)', range: '(0, +∞)',
      tags: ['单调递增', '底数大于 1', '初等函数'],
      props: ['在 (-∞, +∞) 上单调递增，过 (0, 1) 与 (1, 2)', '水平渐近线 y = 0', '与 y = (1/2)^x 的图像关于 y 轴对称'],
      note: 'a > 1 时指数函数单调递增；比较大小、解指数不等式都要先看底数。',
      plot: { type: 'explicit', f: (x) => Math.pow(2, x), xRange: [-3, 3], yRange: [-1, 9], samples: 600 }
    },
    {
      id: 'B03', family: 'B', name: '衰减指数函数 (0 < a < 1)', en: 'Exponential decay', tex: R`y=\left(\frac{1}{2}\right)^{x}`,
      domain: '(-∞, +∞)', range: '(0, +∞)',
      tags: ['单调递减', '底数介于 0 与 1', '初等函数'],
      props: ['在 (-∞, +∞) 上单调递减，过 (0, 1) 与 (-1, 2)', '水平渐近线 y = 0', '与 y = 2^x 关于 y 轴对称'],
      note: '0 < a < 1 时指数函数单调递减；注意 y = (1/2)^x = 2^{-x}。',
      plot: { type: 'explicit', f: (x) => Math.pow(0.5, x), xRange: [-3, 3], yRange: [-1, 9], samples: 600 }
    },
    {
      id: 'B04', family: 'B', name: '自然对数函数', en: 'Natural logarithm', tex: R`y=\ln x`,
      domain: '(0, +∞)', range: '(-∞, +∞)',
      tags: ['单调递增', '垂直渐近线', '反函数'],
      props: ['在 (0, +∞) 上严格单调递增，过 (1, 0)', '垂直渐近线 x = 0（x → 0⁺ 时 ln x → -∞）', '与 y = e^x 互为反函数，图像关于 y = x 对称'],
      note: '等价无穷小 ln(1 + x) ~ x（x → 0）；对数求导法处理幂指函数与连乘连除。',
      plot: { type: 'explicit', f: (x) => Math.log(x), xRange: [-0.8, 5.5], yRange: [-2.6, 2.2], breaks: [0], samples: 800 }
    },
    {
      id: 'B05', family: 'B', name: '对数函数 (a > 1)', en: 'Logarithm, base 2', tex: R`y=\log_{2}x`,
      domain: '(0, +∞)', range: '(-∞, +∞)',
      tags: ['单调递增', '底数大于 1', '反函数'],
      props: ['在 (0, +∞) 上单调递增，过 (1, 0) 与 (2, 1)', '垂直渐近线 x = 0', '与 y = 2^x 互为反函数'],
      note: 'a > 1 时对数函数单调递增；比较 log 大小先看底数与真数范围。',
      plot: { type: 'explicit', f: (x) => Math.log(x) / Math.log(2), xRange: [-0.6, 4.5], yRange: [-2.6, 2.6], breaks: [0], samples: 800 }
    },
    {
      id: 'B06', family: 'B', name: '递减对数函数 (0 < a < 1)', en: 'Logarithm, base 1/2', tex: R`y=\log_{1/2}x`,
      domain: '(0, +∞)', range: '(-∞, +∞)',
      tags: ['单调递减', '底数介于 0 与 1', '对称'],
      props: ['在 (0, +∞) 上单调递减，过 (1, 0) 与 (1/2, 1)', '垂直渐近线 x = 0', '与 y = log₂ x 关于 x 轴对称'],
      note: 'log_{1/2} x = -log₂ x；底数在 (0, 1) 内时对数函数单调递减。',
      plot: { type: 'explicit', f: (x) => -Math.log(x) / Math.log(2), xRange: [-0.6, 4.5], yRange: [-2.6, 2.6], breaks: [0], samples: 800 }
    },
    {
      id: 'B07', family: 'B', name: '幂指函数', en: 'Power-exponential x^x', tex: R`y=x^{x}`,
      domain: '(0, +∞)', range: '[e^{-1/e}, +∞) ≈ [0.692, +∞)',
      tags: ['幂指函数', '最小值', '可去间断'],
      props: ['改写为 x^x = e^{x ln x}（x > 0）', '在 (0, 1/e) 上递减，在 (1/e, +∞) 上递增；最小值 e^{-1/e} ≈ 0.692 在 x = 1/e 处取得', 'x → 0⁺ 时 x^x → 1，但 x = 0 不在定义域内'],
      note: '幂指函数求导用对数恒等式；x → 0⁺ 时 x^x → 1 是极限常考题，图像在原点处有一个空心点。',
      plot: {
        type: 'explicit', f: (x) => (x > 0 ? Math.pow(x, x) : NaN), xRange: [-0.35, 2.35], yRange: [-1, 9], samples: 700,
        holes: [{ x: 0, y: 1 }]
      }
    },
    {
      id: 'B08', family: 'B', name: '重要极限函数', en: 'Sequence-to-e function', tex: R`y=\left(1+\frac{1}{x}\right)^{x}`,
      domain: '(-∞, -1) ∪ (0, +∞)', range: '(1, e) ∪ (e, +∞)',
      tags: ['重要极限', '水平渐近线', '垂直渐近线'],
      props: ['在 (0, +∞) 上递增，值域为 (1, e)；在 (-∞, -1) 上递增，值域为 (e, +∞)', '水平渐近线 y = e，垂直渐近线 x = -1', 'x → 0⁺ 时函数值 → 1（原点右侧为空心点）；在 (-1, 0] 上无实数值'],
      note: '第二重要极限：x → ∞ 时 (1 + 1/x)^x → e；x → -1⁻ 时 → +∞，x → 0⁺ 时 → 1。',
      plot: {
        type: 'explicit',
        f: (x) => (x > 0 || x < -1 ? Math.pow(1 + 1 / x, x) : NaN),
        xRange: [-8, 6], yRange: [-0.4, 4.4], breaks: [-1, 0], samples: 1400,
        asymptotes: [{ type: 'v', x: -1, label: 'x=−1' }, { type: 'h', y: E, label: 'y=e' }],
        holes: [{ x: 0, y: 1 }]
      }
    },

    /* ====================== C. 三角函数 ====================== */
    {
      id: 'C01', family: 'C', name: '正弦函数', en: 'Sine', tex: R`y=\sin x`,
      domain: '(-∞, +∞)', range: '[-1, 1]',
      tags: ['奇函数', '周期 2π', '有界'],
      props: ['奇函数，周期 2π，值域 [-1, 1]', '在 [-π/2 + 2kπ, π/2 + 2kπ] 上递增，在 [π/2 + 2kπ, 3π/2 + 2kπ] 上递减', '零点为 x = kπ；在 x = 0 处切线斜率为 1'],
      note: '第一个重要极限 sin x / x → 1（x → 0）的载体；有界、周期、奇函数的典型代表。',
      plot: {
        type: 'explicit', f: Math.sin, xRange: [-2 * PI, 2 * PI], yRange: [-1.6, 1.6], samples: 1000
      }
    },
    {
      id: 'C02', family: 'C', name: '余弦函数', en: 'Cosine', tex: R`y=\cos x`,
      domain: '(-∞, +∞)', range: '[-1, 1]',
      tags: ['偶函数', '周期 2π', '有界'],
      props: ['偶函数，周期 2π，值域 [-1, 1]', '在 [-π + 2kπ, 2kπ] 上递增，在 [2kπ, π + 2kπ] 上递减', '过 (0, 1)，零点为 x = π/2 + kπ'],
      note: 'cos x = sin(x + π/2)；求导 (cos x)′ = -sin x，二阶导又回到自身。',
      plot: {
        type: 'explicit', f: Math.cos, xRange: [-2 * PI, 2 * PI], yRange: [-1.6, 1.6], samples: 1000
      }
    },
    {
      id: 'C03', family: 'C', name: '正切函数', en: 'Tangent', tex: R`y=\tan x`,
      domain: '{x | x ≠ π/2 + kπ, k ∈ ℤ}', range: '(-∞, +∞)',
      tags: ['奇函数', '周期 π', '垂直渐近线'],
      props: ['奇函数，周期 π', '在每个区间 (-π/2 + kπ, π/2 + kπ) 内单调递增', '垂直渐近线 x = π/2 + kπ；零点 x = kπ'],
      note: '无界周期函数；渐近线两侧分别趋向 +∞ 与 -∞，是无穷间断点的典型。',
      plot: {
        type: 'explicit', f: Math.tan, xRange: [-5.2, 5.2], yRange: [-5.5, 5.5],
        breaks: [-1.5 * PI, -0.5 * PI, 0.5 * PI, 1.5 * PI], samples: 1500,
        asymptotes: [{ type: 'v', x: -1.5 * PI }, { type: 'v', x: -0.5 * PI }, { type: 'v', x: 0.5 * PI }, { type: 'v', x: 1.5 * PI }]
      }
    },
    {
      id: 'C04', family: 'C', name: '余切函数', en: 'Cotangent', tex: R`y=\cot x`,
      domain: '{x | x ≠ kπ, k ∈ ℤ}', range: '(-∞, +∞)',
      tags: ['奇函数', '周期 π', '垂直渐近线'],
      props: ['奇函数，周期 π', '在每个区间 (kπ, (k+1)π) 内单调递减', '垂直渐近线 x = kπ；零点 x = π/2 + kπ'],
      note: 'cot x = cos x / sin x = 1 / tan x；与 tan x 满足 cot x = tan(π/2 - x)。',
      plot: {
        type: 'explicit', f: (x) => 1 / Math.tan(x), xRange: [-5.2, 5.2], yRange: [-5.5, 5.5],
        breaks: [-PI, 0, PI], samples: 1400,
        asymptotes: [{ type: 'v', x: -PI }, { type: 'v', x: PI }]
      }
    },
    {
      id: 'C05', family: 'C', name: '正割函数', en: 'Secant', tex: R`y=\sec x`,
      domain: '{x | x ≠ π/2 + kπ, k ∈ ℤ}', range: '(-∞, -1] ∪ [1, +∞)',
      tags: ['偶函数', '周期 2π', '无界'],
      props: ['偶函数，周期 2π；值域 (-∞, -1] ∪ [1, +∞)', '在 (0, π/2) 与 (π/2, π) 上均递增；在 (-π, -π/2) 与 (-π/2, 0) 上均递减', '垂直渐近线 x = π/2 + kπ；在 x = 2kπ 处取最小值 1'],
      note: 'sec x = 1 / cos x；(sec x)′ = sec x tan x；定义域挖去 cos x = 0 的点。',
      plot: {
        type: 'explicit', f: (x) => 1 / Math.cos(x), xRange: [-2 * PI, 2 * PI], yRange: [-5, 5],
        breaks: [-1.5 * PI, -0.5 * PI, 0.5 * PI, 1.5 * PI], samples: 1600,
        asymptotes: [{ type: 'v', x: -1.5 * PI }, { type: 'v', x: -0.5 * PI }, { type: 'v', x: 0.5 * PI }, { type: 'v', x: 1.5 * PI }]
      }
    },
    {
      id: 'C06', family: 'C', name: '余割函数', en: 'Cosecant', tex: R`y=\csc x`,
      domain: '{x | x ≠ kπ, k ∈ ℤ}', range: '(-∞, -1] ∪ [1, +∞)',
      tags: ['奇函数', '周期 2π', '无界'],
      props: ['奇函数，周期 2π；值域 (-∞, -1] ∪ [1, +∞)', '在 (0, π/2) 上递减，在 (π/2, π) 上递增', '垂直渐近线 x = kπ；在 x = π/2 + 2kπ 处取最小值 1'],
      note: 'csc x = 1 / sin x；(csc x)′ = -csc x cot x；与 sec x 的图像相差一个平移。',
      plot: {
        type: 'explicit', f: (x) => 1 / Math.sin(x), xRange: [-2 * PI, 2 * PI], yRange: [-5, 5],
        breaks: [-PI, 0, PI], samples: 1600,
        asymptotes: [{ type: 'v', x: -PI }, { type: 'v', x: PI }]
      }
    },
    {
      id: 'C07', family: 'C', name: '正弦平方', en: 'Sine squared', tex: R`y=\sin^{2}x`,
      domain: '(-∞, +∞)', range: '[0, 1]',
      tags: ['偶函数', '周期 π', '降幂公式'],
      props: ['偶函数，周期 π（由 2π 减半）', 'sin²x = (1 - cos 2x) / 2，值域 [0, 1]', '在 [kπ, π/2 + kπ] 上递增，在 [π/2 + kπ, π + kπ] 上递减'],
      note: '二倍角降幂公式的几何版本；在积分与傅里叶级数中频繁出现。',
      plot: {
        type: 'explicit', f: (x) => Math.sin(x) * Math.sin(x), xRange: [-2 * PI, 2 * PI], yRange: [-0.25, 1.3], samples: 900
      }
    },
    {
      id: 'C08', family: 'C', name: '绝对值正弦', en: 'Absolute sine', tex: R`y=|\sin x|`,
      domain: '(-∞, +∞)', range: '[0, 1]',
      tags: ['偶函数', '周期 π', '尖点不可导'],
      props: ['偶函数，周期 π；图像把 y = sin x 的负半波翻折到 x 轴上方', '值域 [0, 1]，可写成 √(sin²x)', '在 x = kπ 处连续但不可导，出现尖点'],
      note: '周期由 2π 变为 π；x = 0 处左右导数分别为 ±1，是导数不存在的常考反例。',
      plot: {
        type: 'explicit', f: (x) => Math.abs(Math.sin(x)), xRange: [-2 * PI, 2 * PI], yRange: [-0.25, 1.3], samples: 1400
      }
    },

    /* ====================== D. 反三角 · 双曲 ====================== */
    {
      id: 'D01', family: 'D', name: '反正弦函数', en: 'Arcsine', tex: R`y=\arcsin x`,
      domain: '[-1, 1]', range: '[-π/2, π/2]',
      tags: ['奇函数', '单调递增', '反函数'],
      props: ['奇函数，在 [-1, 1] 上单调递增，值域 [-π/2, π/2]', '过原点，在 x = ±1 处切线竖直', '与 y = sin x（x ∈ [-π/2, π/2]）互为反函数'],
      note: '主值区间必须记牢：arcsin x ∈ [-π/2, π/2]；(arcsin x)′ = 1/√(1 - x²)。',
      plot: { type: 'explicit', f: Math.asin, xRange: [-1.5, 1.5], yRange: [-2.0, 2.0], breaks: [-1, 1], samples: 900 }
    },
    {
      id: 'D02', family: 'D', name: '反余弦函数', en: 'Arccosine', tex: R`y=\arccos x`,
      domain: '[-1, 1]', range: '[0, π]',
      tags: ['单调递减', '非奇非偶', '反函数'],
      props: ['在 [-1, 1] 上单调递减，值域 [0, π]', '过 (0, π/2)，在 x = ±1 处切线竖直', 'arcsin x + arccos x = π/2'],
      note: '值域是 [0, π]；恒等式 arcsin x + arccos x = π/2 是常考结论。',
      plot: { type: 'explicit', f: Math.acos, xRange: [-1.5, 1.5], yRange: [-0.7, 3.7], breaks: [-1, 1], samples: 900 }
    },
    {
      id: 'D03', family: 'D', name: '反正切函数', en: 'Arctangent', tex: R`y=\arctan x`,
      domain: '(-∞, +∞)', range: '(-π/2, π/2)',
      tags: ['奇函数', '单调递增', '水平渐近线'],
      props: ['奇函数，在 (-∞, +∞) 上单调递增', '值域 (-π/2, π/2)，水平渐近线 y = ±π/2', '过原点，在 x = 0 处切线斜率为 1'],
      note: 'x → ±∞ 时 arctan x → ±π/2；(arctan x)′ = 1/(1 + x²)；与 arctan(1/x) 的分段关系是间断点常考题型。',
      plot: {
        type: 'explicit', f: Math.atan, xRange: [-5, 5], yRange: [-2.0, 2.0], samples: 800,
        asymptotes: [{ type: 'h', y: PI / 2, label: 'y=π/2' }, { type: 'h', y: -PI / 2, label: 'y=−π/2' }]
      }
    },
    {
      id: 'D04', family: 'D', name: '反余切函数', en: 'Arccotangent', tex: R`y=\operatorname{arccot}x`,
      domain: '(-∞, +∞)', range: '(0, π)',
      tags: ['单调递减', '水平渐近线', '主值 (0,π)'],
      props: ['在 (-∞, +∞) 上单调递减，值域 (0, π)', '过 (0, π/2)，水平渐近线 y = 0 与 y = π', 'arctan x + arccot x = π/2（x ∈ ℝ）'],
      note: '主值区间取 (0, π)；注意 arccot x 与 arctan(1/x) 在 x < 0 时相差 π。',
      plot: {
        type: 'explicit', f: (x) => Math.atan2(1, x), xRange: [-5, 5], yRange: [-0.7, 3.8], samples: 900,
        asymptotes: [{ type: 'h', y: PI, label: 'y=π' }]
      }
    },
    {
      id: 'D05', family: 'D', name: '反正割函数', en: 'Arcsecant', tex: R`y=\operatorname{arcsec}x`,
      domain: '(-∞, -1] ∪ [1, +∞)', range: '[0, π/2) ∪ (π/2, π]',
      tags: ['双分支', '水平渐近线', '反函数'],
      props: ['arcsec x = arccos(1/x)，定义域 |x| ≥ 1', 'x ≥ 1 时取值 [0, π/2)；x ≤ -1 时取值 (π/2, π]', '水平渐近线 y = π/2；过 (1, 0) 与 (-1, π)'],
      note: '两条分支分别位于第一、第二象限；不要把它与 arccos x 的定义域混淆。',
      plot: {
        type: 'explicit', f: (x) => Math.acos(1 / x), xRange: [-4.2, 4.2], yRange: [-0.5, 3.8], breaks: [-1, 1], samples: 1000,
        asymptotes: [{ type: 'h', y: PI / 2, label: 'y=π/2' }]
      }
    },
    {
      id: 'D06', family: 'D', name: '反余割函数', en: 'Arccosecant', tex: R`y=\operatorname{arccsc}x`,
      domain: '(-∞, -1] ∪ [1, +∞)', range: '[-π/2, 0) ∪ (0, π/2]',
      tags: ['奇函数', '双分支', '水平渐近线'],
      props: ['arccsc x = arcsin(1/x)，定义域 |x| ≥ 1', '奇函数；x ≥ 1 时取值 (0, π/2]，x ≤ -1 时取值 [-π/2, 0)', '水平渐近线 y = 0；过 (1, π/2) 与 (-1, -π/2)'],
      note: 'arccsc x = arcsin(1/x)；值域不含 0，x 轴上是一条水平渐近线。',
      plot: {
        type: 'explicit', f: (x) => Math.asin(1 / x), xRange: [-4.2, 4.2], yRange: [-2.0, 2.0], breaks: [-1, 1], samples: 1000
      }
    },
    {
      id: 'D07', family: 'D', name: '双曲正弦', en: 'Hyperbolic sine', tex: R`y=\sinh x`,
      domain: '(-∞, +∞)', range: '(-∞, +∞)',
      tags: ['奇函数', '单调递增', '双曲函数'],
      props: ['奇函数，在 (-∞, +∞) 上单调递增', 'sinh x = (e^x - e^{-x}) / 2', '导数 (sinh x)′ = cosh x；x → +∞ 时 sinh x ~ e^x / 2'],
      note: '双曲函数由指数函数拼装而成，满足 cosh²x - sinh²x = 1。',
      plot: { type: 'explicit', f: Math.sinh, xRange: [-2.5, 2.5], yRange: [-6.5, 6.5], samples: 600 }
    },
    {
      id: 'D08', family: 'D', name: '双曲余弦（悬链线）', en: 'Hyperbolic cosine', tex: R`y=\cosh x`,
      domain: '(-∞, +∞)', range: '[1, +∞)',
      tags: ['偶函数', '悬链线', '最小值'],
      props: ['偶函数；在 (-∞, 0] 上递减，在 [0, +∞) 上递增', '最小值 1（x = 0）；cosh x = (e^x + e^{-x}) / 2', '图像是悬链线，与 y = a cosh(x/a) 形状相同'],
      note: '悬链线方程 y = a cosh(x/a) 描述两端悬挂的链条；也是双曲函数的“余弦”母版。',
      plot: { type: 'explicit', f: Math.cosh, xRange: [-2.5, 2.5], yRange: [-0.5, 6.8], samples: 600 }
    },
    {
      id: 'D09', family: 'D', name: '双曲正切', en: 'Hyperbolic tangent', tex: R`y=\tanh x`,
      domain: '(-∞, +∞)', range: '(-1, 1)',
      tags: ['奇函数', '有界', '水平渐近线'],
      props: ['奇函数，在 (-∞, +∞) 上单调递增，值域 (-1, 1)', '水平渐近线 y = ±1', 'tanh x = (e^{2x} - 1) / (e^{2x} + 1)'],
      note: '有界奇函数，常出现在 Logistic 型增长与神经网络激活函数中。',
      plot: {
        type: 'explicit', f: Math.tanh, xRange: [-4, 4], yRange: [-1.4, 1.4], samples: 700,
        asymptotes: [{ type: 'h', y: 1, label: 'y=1' }, { type: 'h', y: -1, label: 'y=−1' }]
      }
    },
    {
      id: 'D10', family: 'D', name: '双曲余切', en: 'Hyperbolic cotangent', tex: R`y=\coth x`,
      domain: '{x | x ≠ 0}', range: '(-∞, -1) ∪ (1, +∞)',
      tags: ['奇函数', '垂直渐近线', '水平渐近线'],
      props: ['奇函数；在 (-∞, 0) 与 (0, +∞) 内分别单调递减', '垂直渐近线 x = 0，水平渐近线 y = ±1', 'coth x = cosh x / sinh x'],
      note: '与 tanh x 互为倒数；x → 0 时趋于 ±∞，|x| → ∞ 时趋于 ±1。',
      plot: {
        type: 'explicit', f: (x) => 1 / Math.tanh(x), xRange: [-3, 3], yRange: [-5, 5], breaks: [0], samples: 1000,
        asymptotes: [{ type: 'h', y: 1, label: 'y=1' }, { type: 'h', y: -1, label: 'y=−1' }]
      }
    },
    {
      id: 'D11', family: 'D', name: '双曲正割', en: 'Hyperbolic secant', tex: R`y=\operatorname{sech}x`,
      domain: '(-∞, +∞)', range: '(0, 1]',
      tags: ['偶函数', '钟形曲线', '最大值'],
      props: ['偶函数；在 (-∞, 0] 上递增，在 [0, +∞) 上递减', '最大值 1（x = 0），值域 (0, 1]', 'sech x = 1 / cosh x；水平渐近线 y = 0'],
      note: '钟形曲线之一；sech x 与高斯函数 e^{-x²} 形状相近，常作孤立波解。',
      plot: { type: 'explicit', f: (x) => 1 / Math.cosh(x), xRange: [-4, 4], yRange: [-0.15, 1.25], samples: 700 }
    },
    {
      id: 'D12', family: 'D', name: '双曲余割', en: 'Hyperbolic cosecant', tex: R`y=\operatorname{csch}x`,
      domain: '{x | x ≠ 0}', range: '(-∞, 0) ∪ (0, +∞)',
      tags: ['奇函数', '垂直渐近线', '无界'],
      props: ['奇函数；在 (-∞, 0) 与 (0, +∞) 内分别单调递减', 'csch x = 1 / sinh x', '垂直渐近线 x = 0，水平渐近线 y = 0'],
      note: 'x → 0 时趋于 ±∞；与 sech x 不同，csch x 在原点处有垂直渐近线。',
      plot: { type: 'explicit', f: (x) => 1 / Math.sinh(x), xRange: [-3.2, 3.2], yRange: [-5.5, 5.5], breaks: [0], samples: 1000 }
    },
    {
      id: 'D13', family: 'D', name: '反双曲正弦', en: 'Inverse hyperbolic sine', tex: R`y=\operatorname{arsinh}x`,
      texDetail: R`y=\operatorname{arsinh}x=\ln\left(x+\sqrt{x^{2}+1}\right)`,
      domain: '(-∞, +∞)', range: '(-∞, +∞)',
      tags: ['奇函数', '对数表示', '单调递增'],
      props: ['奇函数，在 (-∞, +∞) 上单调递增', '对数表达式：arsinh x = ln(x + √(x² + 1))', '过原点，在 x = 0 处切线斜率为 1；等价无穷小 arsinh x ~ x（x → 0）'],
      note: '反双曲正弦是奇函数，定义域为全体实数；其对数表达式由 sinh 的定义反解得到。',
      plot: { type: 'explicit', f: Math.asinh, xRange: [-3.5, 3.5], yRange: [-2.4, 2.4], samples: 700 }
    },
    {
      id: 'D14', family: 'D', name: '反双曲余弦', en: 'Inverse hyperbolic cosine', tex: R`y=\operatorname{arcosh}x`,
      texDetail: R`y=\operatorname{arcosh}x=\ln\left(x+\sqrt{x^{2}-1}\right)`,
      domain: '[1, +∞)', range: '[0, +∞)',
      tags: ['单调递增', '对数表示', '反函数'],
      props: ['定义域 [1, +∞)，值域 [0, +∞)，单调递增', '对数表达式：arcosh x = ln(x + √(x² - 1))', '过 (1, 0)，在 x = 1 处切线竖直'],
      note: '是 cosh x 在 [0, +∞) 上的反函数，主值取非负支；x < 1 时无实数值。',
      plot: { type: 'explicit', f: Math.acosh, xRange: [-0.6, 6.2], yRange: [-0.7, 3.0], breaks: [1], samples: 800 }
    },
    {
      id: 'D15', family: 'D', name: '反双曲正切', en: 'Inverse hyperbolic tangent', tex: R`y=\operatorname{artanh}x`,
      texDetail: R`y=\operatorname{artanh}x=\tfrac{1}{2}\ln\frac{1+x}{1-x}`,
      domain: '(-1, 1)', range: '(-∞, +∞)',
      tags: ['奇函数', '垂直渐近线', '单调递增'],
      props: ['奇函数，在 (-1, 1) 上单调递增', 'artanh x = ½ ln((1 + x)/(1 - x))', '垂直渐近线 x = ±1；过原点，在 x = 0 处切线斜率为 1'],
      note: '与积分公式 ∫ dx/(1 - x²) = artanh x + C 对应；值域为全体实数。',
      plot: {
        type: 'explicit', f: Math.atanh, xRange: [-1.45, 1.45], yRange: [-3.2, 3.2], breaks: [-1, 1], samples: 1100,
        asymptotes: [{ type: 'v', x: -1, label: 'x=−1' }, { type: 'v', x: 1, label: 'x=1' }]
      }
    },
    {
      id: 'D16', family: 'D', name: '反双曲余切', en: 'Inverse hyperbolic cotangent', tex: R`y=\operatorname{arccoth}x`,
      texDetail: R`y=\operatorname{arccoth}x=\tfrac{1}{2}\ln\frac{x+1}{x-1}`,
      domain: '(-∞, -1) ∪ (1, +∞)', range: '(-∞, 0) ∪ (0, +∞)',
      tags: ['奇函数', '双分支', '垂直渐近线'],
      props: ['奇函数；在 (-∞, -1) 与 (1, +∞) 内分别单调递减', 'arccoth x = ½ ln((x + 1)/(x - 1))', '垂直渐近线 x = ±1，水平渐近线 y = 0'],
      note: '两条分支分别位于第一、三象限；x = ±1 为垂直渐近线，x 轴为水平渐近线。',
      plot: {
        type: 'explicit', f: (x) => 0.5 * Math.log((x + 1) / (x - 1)), xRange: [-4.5, 4.5], yRange: [-3.3, 3.3], breaks: [-1, 1], samples: 1200,
        asymptotes: [{ type: 'v', x: -1, label: 'x=−1' }, { type: 'v', x: 1, label: 'x=1' }]
      }
    }
  ]);
})();
