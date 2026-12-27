<h1 align="center">函数图鉴 · 高等数学</h1>

<p align="center"><b>104 幅函数图像 · 9 大族 · 6 类计算绘图引擎 · 一张可交互、可导出的海报</b></p>

<p align="center">
  <a href="https://bqtree.github.io/calculus-function-atlas/"><img src="https://img.shields.io/badge/Live_Demo-bqtree.github.io-D7492B?style=for-the-badge&logo=githubpages&logoColor=white" alt="在线网页 Live Demo"></a>
  <a href="https://github.com/bqtree/calculus-function-atlas/releases/tag/v1.0.0"><img src="https://img.shields.io/badge/Download-Releases-17140F?style=for-the-badge&logo=github&logoColor=white" alt="下载海报 Releases"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-2453C6?style=for-the-badge" alt="MIT License"></a>
  <a href="https://bqtree.github.io/calculus-function-atlas/"><img src="https://img.shields.io/badge/Functions-104-4E7B21?style=for-the-badge" alt="104 Functions"></a>
</p>

<h2 align="center">🌐 <a href="https://bqtree.github.io/calculus-function-atlas/">点击进入在线网页 · bqtree.github.io/calculus-function-atlas</a></h2>

<p align="center">
  <a href="https://bqtree.github.io/calculus-function-atlas/">
    <img src="docs/preview.jpg" width="760" alt="函数图鉴海报预览（点击打开在线网页）">
  </a>
</p>
<p align="center"><sub>点击海报预览，直接打开在线交互网页</sub></p>

> 从幂函数、三角函数到 Γ 函数、黎曼 ζ 函数与魏尔斯特拉斯函数——所有曲线都由浏览器实时采样计算绘制。
> **坐标轴、刻度与原点位置不是写死的，而是由每个函数的定义域与值域窗口求解得出。**

---

## 🚀 在线体验与下载

| 方式 | 链接 | 规格 |
| --- | --- | --- |
| 🌐 **在线交互网页** | **[打开 GitHub Pages →](https://bqtree.github.io/calculus-function-atlas/)** | 搜索、点击卡片看大图、实时导出 |
| 🖼️ 高清 PNG | [下载 2× PNG](https://github.com/bqtree/calculus-function-atlas/releases/download/v1.0.0/calculus-function-atlas-2x-3360x5040.png) | 3360 × 5040 px · 约 6.8 MB |
| 🖼️ 超清 PNG | [下载 3× PNG](https://github.com/bqtree/calculus-function-atlas/releases/download/v1.0.0/calculus-function-atlas-3x-5040x7560.png) | 5040 × 7560 px · 约 17.9 MB |
| 📄 PDF 海报 | [下载 PDF](https://github.com/bqtree/calculus-function-atlas/releases/download/v1.0.0/calculus-function-atlas-poster-594x891mm.pdf) | 594 × 891 mm（约 60 × 90 cm）· 约 5.4 MB |

也可以把仓库 clone 到本地，直接双击 `index.html` 使用——**完全离线、无需构建、无需联网**。

---

## 🖼️ 界面预览

<p align="center">
  <img src="docs/detail.jpg" width="860" alt="伽马函数详情弹窗：悬停读数、完整公式与计算所得坐标轴位置">
</p>
<p align="center"><sub>点击任意卡片：按真实窗口重绘带刻度的坐标图，鼠标读取曲线坐标，并显示「计算所得：x 轴在 y=0 · y 轴在 x=0」</sub></p>

---

## ✨ 功能特性

- **真正的计算绘图**：104 幅图像全部由浏览器数值采样生成，没有一张预存曲线图片；坐标轴位置、刻度、渐近线、断点与空心点均由算法求解。
- **六类绘制引擎**：显式函数、分段阶梯、自定义散点、参数方程、极坐标曲线、三维曲面。
- **非初等函数数值实现**：Γ / 1/Γ、ζ(x)、Lambert W、贝塞尔 J₀/J₁/Y₀、艾里 Ai(x)、正弦积分 Si(x)、误差函数 erf(x)、菲涅耳 S/C、康托尔函数、高木函数、魏尔斯特拉斯函数、素数计数 π(x) 等。
- **详情弹窗**：完整公式（含积分/级数定义）、定义域/值域、关键性质、考点说明与标签；移动鼠标实时显示 `(x, f(x))`。
- **空间曲面可旋转**：8 幅多元函数曲面采用正交投影 + 画家算法排序 + 高度色带 + 法向量光照，弹窗内按住拖动即可旋转观察。
- **搜索高亮**：输入「间断点」「Gamma」「摆线」「非初等」等关键词，匹配卡片高亮、其余淡出；`/` 或 `Ctrl/⌘ + K` 聚焦搜索。
- **一键导出海报**：PNG 2×、PNG 3×、PDF（594 × 891 mm，内嵌 3× 超清渲染图）。
- **离线可用**：字体、公式、PDF 组件全部本地化；双击 `index.html` 即可运行。

### 键盘快捷键

| 按键 | 作用 |
| --- | --- |
| `/` 或 `Ctrl/⌘ + K` | 聚焦搜索框 |
| `Enter`（搜索框内） | 打开第一幅匹配结果 |
| `←` / `→`（弹窗内） | 上一幅 / 下一幅 |
| `Esc` | 关闭弹窗 / 清空搜索 |

---

## 📚 收录清单（104 幅 / 9 族）

| 族 | 主题 | 数量 | 收录函数 |
| --- | --- | --- | --- |
| 01 | 幂函数 · 根式 · 有理函数 | 16 | x²、x³、x⁴、√x、∛x、x^(2/3)、1/x、1/x²、x+1/x、x/(x²+1)、x³−3x、1/(x²−1)、x²/(x−1)、1/(1+x²)、1/√(1−x²)、√(1−x²) |
| 02 | 指数函数 · 对数函数 | 8 | e^x、2^x、(1/2)^x、ln x、log₂x、log₁/₂x、x^x、(1+1/x)^x |
| 03 | 三角函数 | 8 | sin x、cos x、tan x、cot x、sec x、csc x、sin²x、\|sin x\| |
| 04 | 反三角 · 双曲函数 | 16 | arcsin、arccos、arctan、arccot、arcsec、arccsc、sinh、cosh、tanh、coth、sech、csch、arsinh、arcosh、artanh、arccoth |
| 05 | 分段 · 取整 · 符号函数 | 8 | \|x\|、sgn x、⌊x⌋、⌈x⌉、{x}、max{0,x}、H(x)、sgn(sin x) |
| 06 | 振荡 · 间断 · 病态函数 | 8 | sin(1/x)、x sin(1/x)、arctan(1/x)、e^(1/x)、狄利克雷函数、魏尔斯特拉斯函数、康托尔函数、高木函数 |
| 07 | 特殊函数 · 非初等 | 16 | sinc x、Si(x)、erf(x)、菲涅耳 S(x)/C(x)、Γ(x)、1/Γ(x)、ζ(x)、Lambert W、J₀、J₁、Y₀、Ai(x)、e^(−x²)、π(x)、Logistic 函数 |
| 08 | 参数方程 · 极坐标曲线 | 16 | 圆、椭圆、双曲线、抛物线、星形线、摆线、圆的渐开线、笛卡尔叶形线、心形线、三叶/四叶玫瑰线、伯努利双纽线、阿基米德螺线、对数螺线、帕斯卡蜗线、费马螺线 |
| 09 | 多元函数 · 空间曲面 | 8 | 椭圆抛物面、双曲抛物面（马鞍面）、上半球面、上半圆锥面、水波曲面、高斯钟形面、猴鞍面、正弦波面（蛋托曲面） |

> 「104 幅」是对高等数学课程与考研常考函数图像的系统性精选，而非数学意义上“所有函数”的穷举；每一幅都配有定义域/参数范围、值域/坐标范围、关键性质与考点说明。

---

## 🧮 计算与绘制说明

### 坐标轴位置如何计算

引擎先确定数据窗口 `[xMin, xMax] × [yMin, yMax]`，建立线性映射 `mapX / mapY`：

- 水平坐标轴（x 轴）位于 `mapY(clamp(0, yMin, yMax))`；
- 垂直坐标轴（y 轴）位于 `mapX(clamp(0, xMin, xMax))`。

当 `0` 落在窗口内时，坐标轴位于真实零点；否则贴合最近边界（如 `π(x)` 的 x 轴贴底边、`√x` 的 y 轴靠左）。参数方程与极坐标曲线由采样点自动求解包围盒，再按 1:1 比例适配画布。刻度由 `niceStep` 计算，弹窗中显示“计算所得：x 轴在 y=0 · y 轴在 x=0”等结果。

### 六类绘制引擎

| 类型 | 用途 | 代表函数 |
| --- | --- | --- |
| `explicit` | 显式函数 y=f(x)，断点分段、极点两侧补采样、跳变检测、空心/实心点、渐近线 | 初等函数、Γ、ζ、sinc、贝塞尔等 |
| `segments` | 精确分段/阶梯，水平线段 + 实心/空心端点 | 取整、符号、方波、π(x) |
| `custom` | 自定义散点绘制 | 狄利克雷函数（有理点 y=1、无理点 y=0） |
| `parametric` | 参数方程逐点采样，自动求范围并保持 1:1 比例 | 圆、椭圆、摆线、星形线、渐开线 |
| `polar` | 极坐标 r(θ) 采样为参数点，自动适配 | 心形线、玫瑰线、双纽线、三种螺线 |
| `surface` | 正交投影 + 画家算法 + 高度色带 + 法向量光照 + 可旋转三轴 | 8 幅空间曲面 |

### 数值函数实现（`js/math.js`）

- **Γ / 1/Γ**：Lanczos 近似（g=7, n=9），负半轴用反射公式；
- **ζ(x)**：Euler–Maclaurin 求和（N=16，前 10 个伯努利数），适用于实轴解析延拓；
- **Lambert W**：牛顿迭代 + 分支点初值；
- **J₀ / J₁ / Y₀**：幂级数；**Ai(x)**：艾里级数；
- **Si(x)、erf(x)**：幂级数；**菲涅耳 S/C**：10 点 Gauss–Legendre 复合积分；
- **康托尔函数**：三进制数字映射；**高木函数**：距离整数函数级数；**魏尔斯特拉斯函数**：前 9 项部分和；
- **素数计数 π(x)**：埃拉托色尼筛法（≤ 80，共 22 个跳跃点）。

### 公式与字体

- 公式由 MathJax v3 预渲染为自包含 SVG（`js/formulas.js`），运行时不加载 MathJax；
- 中文使用 Noto Serif SC / Noto Sans SC 子集，西文使用 Space Grotesk、Instrument Serif、JetBrains Mono，全部随站点本地加载。

---

## 🚀 本地运行

```bash
git clone https://github.com/bqtree/calculus-function-atlas.git
cd calculus-function-atlas
# 方式一：直接双击 index.html
# 方式二：起一个静态服务器
python -m http.server 8123
# 打开 http://127.0.0.1:8123/
```

没有构建步骤、没有运行时依赖，也不需要联网。

---

## 🗂️ 项目结构

```text
calculus-function-atlas/
├─ index.html                 页面入口
├─ css/style.css              视觉样式与响应式布局
├─ js/
│  ├─ math.js                 特殊函数与数值工具
│  ├─ plot.js                 六类绘制引擎 + 坐标轴/刻度求解
│  ├─ catalog-base.js         九大族定义与分段函数构造工具
│  ├─ catalog-1.js            族 A–D（52 幅）
│  ├─ catalog-2.js            族 E–G（32 幅）
│  ├─ catalog-3.js            族 H–I（20 幅）
│  ├─ formulas.js             MathJax 预渲染公式 SVG
│  ├─ formula-img.js          公式 SVG → 画布图像缓存
│  ├─ poster.js               海报主画布排版与渲染
│  └─ app.js                  搜索、弹窗、交互与导出
├─ assets/fonts/              本地字体子集与 OFL 许可全文
├─ vendor/
│  ├─ jspdf.umd.min.js        PDF 导出
│  └─ jsPDF-LICENSE.txt
├─ docs/
│  ├─ preview.jpg             README 海报预览图
│  ├─ detail.jpg              README 详情弹窗截图
│  └─ social-preview.jpg      仓库 Social Preview 图（1280 × 640）
├─ exports/                   本地导出的成品（已 gitignore，成品见 Releases）
├─ LICENSE                    MIT（源码）
├─ THIRD_PARTY_NOTICES.md     第三方字体/库许可说明
├─ .nojekyll                  跳过 GitHub Pages 的 Jekyll 处理
└─ README.md
```

---

## 🖨️ 导出规格

| 格式 | 尺寸 | 适用场景 |
| --- | --- | --- |
| PNG 2× | 3360 × 5040 px | 屏幕分享、A2 左右打印 |
| PNG 3× | 5040 × 7560 px | 约 215 DPI @ 60 × 90 cm，大幅面打印 |
| PDF | 594 × 891 mm（2:3，约 60 × 90 cm） | 内嵌 3× 超清图像，可按比例缩放打印 |

网页右上角「导出海报」会实时重新渲染并下载对应文件；`exports/` 目录不进入 Git 历史，成品通过 [GitHub Releases](https://github.com/bqtree/calculus-function-atlas/releases/tag/v1.0.0) 分发。

---

## 📄 License

- **源码**（HTML / CSS / JavaScript）：[MIT License](LICENSE)
- **海报图像与导出的 PNG / PDF 成品**：[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- **第三方字体与库**：详见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)（Noto Serif/Sans SC、Space Grotesk、Instrument Serif、JetBrains Mono 为 SIL OFL 1.1；jsPDF 为 MIT；MathJax 为 Apache-2.0）
