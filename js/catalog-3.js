/* ==========================================================================
   catalog-3.js — 族 H–I：参数/极坐标曲线与空间曲面
   ========================================================================== */
(function () {
  'use strict';
  const C = AtlasCatalog;
  const PI = Math.PI;
  const R = String.raw;

  C.addCards([
    /* ====================== H. 参数方程 · 极坐标曲线 ====================== */
    {
      id: 'H01', family: 'H', name: '圆', en: 'Circle', tex: R`x=\cos t,\ y=\sin t`,
      domain: 't ∈ [0, 2π]', range: 'x² + y² = 1',
      tags: ['参数方程', '单位圆', '对称'],
      props: ['消去参数 t 得 x² + y² = 1，圆心在原点、半径为 1', '关于两坐标轴与原点都对称；t 表示圆心角', '所围面积 π，周长 2π'],
      note: '参数方程的标准样本；圆上动点常用 (cos t, sin t) 表示，同时也是极坐标方程 r = 1 的曲线。',
      plot: {
        type: 'parametric', pad: 0.04,
        curves: [{ x: Math.cos, y: Math.sin, t0: 0, t1: 2 * PI, samples: 720 }]
      }
    },
    {
      id: 'H02', family: 'H', name: '椭圆', en: 'Ellipse', tex: R`x=2\cos t,\ y=\sin t`,
      domain: 't ∈ [0, 2π]', range: 'x²/4 + y² = 1',
      tags: ['参数方程', '椭圆', '对称'],
      props: ['消去参数 t 得 x²/4 + y² = 1', '长半轴 a = 2（x 方向），短半轴 b = 1（y 方向）', '所围面积 πab = 2π；关于两坐标轴与原点对称'],
      note: '椭圆参数方程 x = a cos t, y = b sin t；定积分求椭圆面积与旋转体体积的常客。',
      plot: {
        type: 'parametric', pad: 0.04,
        curves: [{ x: (t) => 2 * Math.cos(t), y: Math.sin, t0: 0, t1: 2 * PI, samples: 720 }]
      }
    },
    {
      id: 'H03', family: 'H', name: '双曲线', en: 'Hyperbola', tex: R`x=\pm\cosh t,\ y=\sinh t`,
      domain: 't ∈ (-∞, +∞)', range: 'x² - y² = 1',
      tags: ['参数方程', '双曲线', '渐近线'],
      props: ['消去参数 t 得 x² - y² = 1，两支关于 y 轴对称', '顶点为 (±1, 0)，渐近线 y = ±x', '参数 t 的几何意义：双曲角；右支 x = cosh t，左支 x = -cosh t'],
      note: '参数方程 x = ±cosh t, y = sinh t 恰好给出双曲线两支；右支也可用 x = sec t, y = tan t 表示。',
      plot: {
        type: 'parametric', pad: 0.05,
        curves: [
          { x: Math.cosh, y: Math.sinh, t0: -1.9, t1: 1.9, samples: 500 },
          { x: (t) => -Math.cosh(t), y: Math.sinh, t0: -1.9, t1: 1.9, samples: 500 }
        ],
        asymptotes: [{ type: 'o', m: 1, b: 0, label: 'y=x' }, { type: 'o', m: -1, b: 0, label: 'y=−x' }]
      }
    },
    {
      id: 'H04', family: 'H', name: '抛物线', en: 'Parabola', tex: R`x=\frac{t^{2}}{2},\ y=t`,
      domain: 't ∈ (-∞, +∞)', range: 'y² = 2x',
      tags: ['参数方程', '抛物线', '焦点准线'],
      props: ['消去参数 t 得 y² = 2x，开口向右', '顶点在原点，焦点 (1/2, 0)，准线 x = -1/2', '不是 x 的函数：一个 x > 0 对应两个 y，但可用参数 t 统一表示'],
      note: '参数方程 x = t²/2, y = t 把上下两支合二为一；旋转抛物面与定积分题中经常出现。',
      plot: {
        type: 'parametric', pad: 0.06, equalAspect: false,
        curves: [{ x: (t) => t * t / 2, y: (t) => t, t0: -3.6, t1: 3.6, samples: 600 }]
      }
    },
    {
      id: 'H05', family: 'H', name: '星形线', en: 'Astroid', tex: R`x=\cos^{3}t,\ y=\sin^{3}t`,
      domain: 't ∈ [0, 2π]', range: 'x^{2/3} + y^{2/3} = 1',
      tags: ['参数方程', '尖点', '对称'],
      props: ['消去参数 t 得 x^{2/3} + y^{2/3} = 1', '关于两坐标轴与原点对称，四个尖点为 (±1, 0)、(0, ±1)', '所围面积 3π/8，全周长 6'],
      note: '圆内旋轮线（小圆半径为大圆的 1/4）的轨迹；曲线积分、弧长与面积题的常客。',
      plot: {
        type: 'parametric', pad: 0.04,
        curves: [{ x: (t) => Math.cos(t) ** 3, y: (t) => Math.sin(t) ** 3, t0: 0, t1: 2 * PI, samples: 900 }]
      }
    },
    {
      id: 'H06', family: 'H', name: '摆线（旋轮线）', en: 'Cycloid', tex: R`x=t-\sin t,\ y=1-\cos t`,
      domain: 't ∈ [0, 2π]（一拱）', range: '0 ≤ y ≤ 2, 0 ≤ x ≤ 2π',
      tags: ['参数方程', '旋轮线', '最速降线'],
      props: ['半径为 1 的圆沿 x 轴滚动时，圆周上一定点的轨迹（一拱）', '一拱最高点 (π, 2)，两端 (0, 0)、(2π, 0) 为尖点', '一拱弧长为 8，与 x 轴围成的面积为 3π'],
      note: '最速降线与等时曲线；参数方程求导得 dy/dx = cot(t/2)，一拱弧长 8 是经典结论。',
      plot: {
        type: 'parametric', pad: 0.07,
        curves: [{ x: (t) => t - Math.sin(t), y: (t) => 1 - Math.cos(t), t0: 0, t1: 2 * PI, samples: 800 }]
      }
    },
    {
      id: 'H07', family: 'H', name: '圆的渐开线', en: 'Involute of a circle', tex: R`x=\cos t+t\sin t,\ y=\sin t-t\cos t`,
      domain: 't ≥ 0（本图取 0 ≤ t ≤ 3π/2）', range: '起点 (1, 0)',
      tags: ['参数方程', '渐开线', '曲率半径'],
      props: ['把绕在单位圆上的细线拉直，线端点的轨迹（t 为展开角）', '任一点的法线恰好是与单位圆相切的切线', '曲率半径等于 t：渐开线越向外越“平缓”'],
      note: '齿轮齿廓的常用曲线；参数方程求切线、弧长与曲率是导数应用的常见题型。',
      plot: {
        type: 'parametric', pad: 0.05,
        curves: [{ x: (t) => Math.cos(t) + t * Math.sin(t), y: (t) => Math.sin(t) - t * Math.cos(t), t0: 0, t1: 1.5 * PI, samples: 900 }]
      }
    },
    {
      id: 'H08', family: 'H', name: '笛卡尔叶形线', en: 'Folium of Descartes', tex: R`x=\frac{3t}{1+t^{3}},\ y=\frac{3t^{2}}{1+t^{3}}`,
      domain: 't ∈ (-∞, +∞), t ≠ -1', range: 'x³ + y³ = 3xy',
      tags: ['参数方程', '隐函数', '斜渐近线'],
      props: ['消去参数 t 得 x³ + y³ = 3xy', '第一象限有一个环，环上最高/最右点为 (3/2, 3/2)（t = 1）', '斜渐近线 x + y + 1 = 0；t → -1 时曲线趋于无穷远'],
      note: '隐函数求导与斜渐近线的经典曲线；参数 t 把三支曲线统一表示，t → ±∞ 与 t → 0 都趋于原点。',
      plot: {
        type: 'parametric', xRange: [-3.9, 3.9], yRange: [-1.84, 1.84],
        curves: [
          { x: (t) => 3 * t / (1 + t ** 3), y: (t) => 3 * t * t / (1 + t ** 3), t0: 0, t1: 40, samples: 700 },
          { x: (t) => 3 * t / (1 + t ** 3), y: (t) => 3 * t * t / (1 + t ** 3), t0: -40, t1: -1.03, samples: 400 },
          { x: (t) => 3 * t / (1 + t ** 3), y: (t) => 3 * t * t / (1 + t ** 3), t0: -0.97, t1: -0.0001, samples: 400 }
        ],
        asymptotes: [{ type: 'o', m: -1, b: -1, label: 'x+y+1=0' }]
      }
    },
    {
      id: 'H09', family: 'H', name: '心形线', en: 'Cardioid', tex: R`r=1-\cos\theta`,
      domain: 'θ ∈ [0, 2π]', range: '-2 ≤ x ≤ 1/4, |y| ≤ 3√3/4',
      tags: ['极坐标', '心形线', '对称'],
      props: ['尖点在极点（原点），关于极轴（x 轴）对称，开口向左', '最左点 (-2, 0)（θ = π）；最右点 (1/4, 0)（cos θ = 1/2）', '所围面积 3π/2，周长 8'],
      note: '极坐标面积与弧长积分的标准曲线；r = 1 - cos θ 与 r = 1 + cos θ 关于 y 轴对称。',
      plot: {
        type: 'polar', pad: 0.045,
        curves: [{ r: (th) => 1 - Math.cos(th), t0: 0, t1: 2 * PI, samples: 900 }]
      }
    },
    {
      id: 'H10', family: 'H', name: '三叶玫瑰线', en: 'Three-petal rose', tex: R`r=\cos 3\theta`,
      domain: 'θ ∈ [0, π]（描出全部三叶）', range: 'r ∈ [-1, 1]',
      tags: ['极坐标', '玫瑰线', '三叶'],
      props: ['三片花瓣，其中一瓣沿极轴正方向；最大极径 1', '关于极轴（x 轴）对称；θ ∈ [0, π] 即可描出全部三叶，[0, 2π] 会重复一遍', '每一叶面积 π/12，总面积 π/4'],
      note: '极坐标面积公式 S = ½∫r²dθ 的标准练习题；奇数叶玫瑰 r = cos(nθ)（n 为奇数）恰有 n 片花瓣。',
      plot: {
        type: 'polar', pad: 0.04,
        curves: [{ r: (th) => Math.cos(3 * th), t0: 0, t1: PI, samples: 900 }]
      }
    },
    {
      id: 'H11', family: 'H', name: '四叶玫瑰线', en: 'Four-petal rose', tex: R`r=\cos 2\theta`,
      domain: 'θ ∈ [0, 2π]', range: 'r ∈ [-1, 1]',
      tags: ['极坐标', '玫瑰线', '四叶'],
      props: ['四片花瓣，最大极径 1', '关于两坐标轴与原点都对称；r = cos 2θ 的周期为 π', '每一叶面积 π/8，总面积 π/2'],
      note: '偶数叶玫瑰线；r = cos(nθ)（n 为偶数）有 2n 片花瓣，θ ∈ [0, 2π] 才能描出全部花瓣。',
      plot: {
        type: 'polar', pad: 0.04,
        curves: [{ r: (th) => Math.cos(2 * th), t0: 0, t1: 2 * PI, samples: 1100 }]
      }
    },
    {
      id: 'H12', family: 'H', name: '伯努利双纽线', en: 'Lemniscate of Bernoulli', tex: R`r^{2}=\cos 2\theta`,
      domain: 'θ ∈ [-π/4, π/4] ∪ [3π/4, 5π/4]', range: 'r ∈ [0, 1]',
      tags: ['极坐标', '双纽线', '双环'],
      props: ['形如“∞”，关于两坐标轴与原点都对称', '直角坐标方程：(x² + y²)² = x² - y²', '左右两环各占面积 1/2，总面积为 1'],
      note: '极坐标下 r² = cos 2θ；注意必须 cos 2θ ≥ 0 才有实数 r，两个 θ 区间分别描出左右两环。',
      plot: {
        type: 'polar', pad: 0.04,
        curves: [{ r: (th) => Math.sqrt(Math.max(0, Math.cos(2 * th))), t0: -PI, t1: PI, samples: 1800 }]
      }
    },
    {
      id: 'H13', family: 'H', name: '阿基米德螺线', en: 'Archimedean spiral', tex: R`r=\theta`,
      domain: 'θ ∈ [0, 4π]（两圈）', range: '0 ≤ r ≤ 4π',
      tags: ['极坐标', '螺线', '等速'],
      props: ['极径与极角成正比：r = θ，每转一圈极径增加 2π', '从极点出发，逆时针向外盘旋两圈', '与极轴正半轴的交点依次为 (2π, 0)、(4π, 0) 等'],
      note: '等速螺线；极坐标弧长与面积积分的经典曲线，也是凸轮轮廓的常见设计。',
      plot: {
        type: 'polar', pad: 0.035,
        curves: [{ r: (th) => th, t0: 0, t1: 4 * PI, samples: 1400 }]
      }
    },
    {
      id: 'H14', family: 'H', name: '对数螺线', en: 'Logarithmic spiral', tex: R`r=e^{\theta/5}`,
      domain: 'θ ∈ [-2π, 2π]（两圈）', range: 'e^{-2π/5} ≤ r ≤ e^{2π/5}',
      tags: ['极坐标', '螺线', '等角'],
      props: ['极径按指数规律随极角增长：r = e^{θ/5}', '与所有过极点的射线相交成相同角度（等角螺线）', '放大或缩小后与自身相似，又称“鹦鹉螺曲线”'],
      note: '鹦鹉螺壳与星系旋臂的数学模型；r = e^{aθ} 的弧长公式 ∫√(r² + r′²)dθ 十分简洁。',
      plot: {
        type: 'polar', pad: 0.04,
        curves: [{ r: (th) => Math.exp(th / 5), t0: -2 * PI, t1: 2 * PI, samples: 1200 }]
      }
    },
    {
      id: 'H15', family: 'H', name: '帕斯卡蜗线', en: 'Limaçon of Pascal', tex: R`r=1+2\cos\theta`,
      domain: 'θ ∈ [0, 2π]', range: '-1 ≤ r ≤ 3',
      tags: ['极坐标', '蜗线', '内环'],
      props: ['r = 1 + 2cos θ；常数项小于余弦系数，曲线带一个内环', '关于极轴（x 轴）对称，外环最大极径为 3', '内环在极点处自交；极点对应 cos θ = -1/2'],
      note: '极坐标曲线分类的好例子：r = a + b cos θ 中，a < b 时有内环，a = b 时为心形线，a > b 时无环。',
      plot: {
        type: 'polar', pad: 0.04,
        curves: [{ r: (th) => 1 + 2 * Math.cos(th), t0: 0, t1: 2 * PI, samples: 1000 }]
      }
    },
    {
      id: 'H16', family: 'H', name: '费马螺线', en: "Fermat's spiral", tex: R`r=\sqrt{\theta}`,
      domain: 'θ ≥ 0（本图取 0 ≤ θ ≤ 4π）', range: '0 ≤ r ≤ 2√π',
      tags: ['极坐标', '螺线', '抛物螺线'],
      props: ['r² = θ，即极径的平方与极角成正比，又称抛物螺线', '从极点出发逆时针向外盘旋，两圈后 r = 2√π ≈ 3.545', '每转一圈极径按 √(θ + 2π) 增长，圈与圈之间的间距逐渐变小'],
      note: '与阿基米德螺线 r = aθ、对数螺线 r = e^{aθ} 并列为三类基本螺线；极坐标方程 r² = a²θ（通常取 r ≥ 0, θ ≥ 0 为一支）。',
      plot: {
        type: 'polar', pad: 0.04,
        curves: [{ r: (th) => Math.sqrt(th), t0: 0, t1: 4 * PI, samples: 1400 }]
      }
    },

    /* ====================== I. 多元函数 · 空间曲面 ====================== */
    {
      id: 'I01', family: 'I', name: '椭圆抛物面', en: 'Elliptic paraboloid', tex: R`z=x^{2}+y^{2}`,
      domain: '(x, y) ∈ ℝ²', range: 'z ≥ 0',
      tags: ['二次曲面', '旋转抛物面', '极小值'],
      props: ['旋转抛物面：用 z = c（c > 0）截得圆，用 y = 0 或 x = 0 截得抛物线', '顶点在原点，开口向上；在原点处取得唯一最小值 0', '图像关于 z 轴旋转对称'],
      note: '高数下册“二次曲面”的标准模型；也是卫星天线、车灯反射面的几何形状。',
      plot: { type: 'surface', f: (x, y) => x * x + y * y, xRange: [-1.3, 1.3], yRange: [-1.3, 1.3], grid: 30, azim: -45, elev: 27 }
    },
    {
      id: 'I02', family: 'I', name: '双曲抛物面（马鞍面）', en: 'Hyperbolic paraboloid', tex: R`z=x^{2}-y^{2}`,
      domain: '(x, y) ∈ ℝ²', range: 'z ∈ ℝ',
      tags: ['二次曲面', '鞍点', '直纹面'],
      props: ['马鞍面：用 z = c 截得双曲线；用 y = 0 得 z = x²（开口向上），用 x = 0 得 z = -y²（开口向下）', '原点 (0, 0, 0) 是鞍点，不是极值点', '直纹曲面：可由两族直线生成'],
      note: '多元函数极值中“鞍点”的几何原型：f_x = f_y = 0，但沿不同方向有增有减，Hessian 判别式 AC - B² < 0。',
      plot: { type: 'surface', f: (x, y) => x * x - y * y, xRange: [-1.25, 1.25], yRange: [-1.25, 1.25], grid: 30, azim: -65, elev: 28 }
    },
    {
      id: 'I03', family: 'I', name: '上半球面', en: 'Upper hemisphere', tex: R`z=\sqrt{1-x^{2}-y^{2}}`,
      domain: 'x² + y² ≤ 1', range: '0 ≤ z ≤ 1',
      tags: ['二次曲面', '圆盘定义域', '极坐标'],
      props: ['球心在原点、半径为 1 的上半球面', '定义域是单位圆盘（不是矩形）；边界 x² + y² = 1 处 z = 0，切平面竖直', '在 (0, 0) 处取得最大值 1'],
      note: '空间曲面 z = f(x, y) 定义域为圆盘的典型；二重积分中常令 x = r cos θ, y = r sin θ 化为极坐标。',
      plot: { type: 'surface', f: (x, y) => Math.sqrt(Math.max(0, 1 - x * x - y * y)), xRange: [-1, 1], yRange: [-1, 1], grid: 30, azim: -38, elev: 24, zScale: 1.15 }
    },
    {
      id: 'I04', family: 'I', name: '上半圆锥面', en: 'Upper cone', tex: R`z=\sqrt{x^{2}+y^{2}}`,
      domain: '(x, y) ∈ ℝ²', range: 'z ≥ 0',
      tags: ['二次曲面', '不可微', '旋转对称'],
      props: ['圆锥面 z² = x² + y² 的上半支，顶点在原点，开口向上', '用 z = c（c > 0）截得半径为 c 的圆', '在原点 (0, 0) 处不可微，两个偏导数都不存在'],
      note: '多元函数可微性判定的常见反例：偏导数在原点不存在，曲面在该点出现“尖点”。',
      plot: { type: 'surface', f: (x, y) => Math.sqrt(x * x + y * y), xRange: [-1, 1], yRange: [-1, 1], grid: 28, azim: -38, elev: 24, zScale: 1.1 }
    },
    {
      id: 'I05', family: 'I', name: '水波曲面', en: 'Ripple surface', tex: R`z=\sin\sqrt{x^{2}+y^{2}}`,
      domain: '(x, y) ∈ ℝ²', range: '-1 ≤ z ≤ 1',
      tags: ['旋转曲面', '波纹', '极坐标'],
      props: ['高度只依赖极径 r = √(x² + y²)，呈同心圆波纹', '具有旋转对称性；沿任一过 z 轴的平面截得正弦曲线', '振幅不衰减，波纹一直延伸到远处'],
      note: '旋转曲面 z = f(√(x² + y²)) 的标准例子；二重积分中常用极坐标化简。',
      plot: { type: 'surface', f: (x, y) => Math.sin(Math.sqrt(x * x + y * y)), xRange: [-6.5, 6.5], yRange: [-6.5, 6.5], grid: 38, azim: -35, elev: 32, zScale: 2.4 }
    },
    {
      id: 'I06', family: 'I', name: '高斯钟形面', en: 'Gaussian bell surface', tex: R`z=e^{-(x^{2}+y^{2})}`,
      domain: '(x, y) ∈ ℝ²', range: '0 < z ≤ 1',
      tags: ['旋转曲面', '钟形', '高斯核'],
      props: ['旋转对称的钟形曲面，顶点 (0, 0, 1) 为全局最大值', '高度只依赖 r² = x² + y²，向外按 e^{-r²} 衰减', '在无穷远处趋于平面 z = 0'],
      note: '二维高斯核；曲面下的体积 ∫∫ e^{-(x²+y²)} dxdy = π 是极坐标二重积分的经典题。',
      plot: { type: 'surface', f: (x, y) => Math.exp(-(x * x + y * y)), xRange: [-2.2, 2.2], yRange: [-2.2, 2.2], grid: 30, azim: -38, elev: 25, zScale: 1.7 }
    },
    {
      id: 'I07', family: 'I', name: '猴鞍面', en: 'Monkey saddle', tex: R`z=x^{3}-3xy^{2}`,
      domain: '(x, y) ∈ ℝ²', range: 'z ∈ ℝ',
      tags: ['三次曲面', '退化鞍点', '极值判别'],
      props: ['高度可写成 r³cos 3θ，沿三个方向各有一个“下坡”，故称猴鞍面', '原点 (0, 0, 0) 是退化鞍点：一阶、二阶偏导在该点全为 0', '不是极值点：任意邻域内都有比 0 大和比 0 小的函数值'],
      note: '多元极值判别法失效时的经典反例：AC - B² = 0，必须回到极值定义判断。',
      plot: { type: 'surface', f: (x, y) => x ** 3 - 3 * x * y * y, xRange: [-1.05, 1.05], yRange: [-1.05, 1.05], grid: 32, azim: -50, elev: 26 }
    },
    {
      id: 'I08', family: 'I', name: '正弦波面（蛋托曲面）', en: 'Egg-carton surface', tex: R`z=\sin x\cos y`,
      domain: '(x, y) ∈ ℝ²', range: '-1 ≤ z ≤ 1',
      tags: ['可分离变量', '周期曲面', '鞍点'],
      props: ['在 x、y 两个方向都周期振荡，形成规则排列的“山峰”和“谷底”', '周期为 2π（x 与 y 方向相同）', 'z = 0 的等高线是两组互相垂直的直线 x = kπ 与 y = π/2 + kπ'],
      note: '可分离变量曲面 z = f(x)g(y) 的典型；在 (0, 0) 附近 z ≈ xy，是双曲抛物面的局部近似。',
      plot: { type: 'surface', f: (x, y) => Math.sin(x) * Math.cos(y), xRange: [-PI, PI], yRange: [-PI, PI], grid: 34, azim: -45, elev: 30, zScale: 1.35 }
    }
  ]);
})();
