# Third-Party Notices

本项目源码采用 [MIT License](LICENSE)。海报图像与导出的 PNG / PDF 成品采用
[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 许可（署名—非商业性使用—相同方式共享）。

页面中使用的字体、库与构建工具归各自作者所有，其许可与版权声明如下。

## 字体（SIL Open Font License 1.1）

| 字体 | 页面内名称 | 版权 | 许可 | 许可全文 |
| --- | --- | --- | --- | --- |
| Noto Serif SC（字重 600 / 900 实例化并子集化） | Atlas Serif | © 2014–2021 Adobe (http://www.adobe.com/)，Reserved Font Name 'Source'；Noto 为 Google 商标 | SIL OFL 1.1 | [`assets/fonts/OFL-NotoSerifSC.txt`](assets/fonts/OFL-NotoSerifSC.txt) |
| Noto Sans SC（字重 400 / 500 / 700 实例化并子集化） | Atlas Sans | © 2014–2021 Adobe (http://www.adobe.com/)，Reserved Font Name 'Source'；Noto 为 Google 商标 | SIL OFL 1.1 | [`assets/fonts/OFL-NotoSansSC.txt`](assets/fonts/OFL-NotoSansSC.txt) |
| Space Grotesk（字重 500 / 600 / 700） | Space Grotesk | © 2020 The Space Grotesk Project Authors | SIL OFL 1.1 | [`assets/fonts/OFL-SpaceGrotesk.txt`](assets/fonts/OFL-SpaceGrotesk.txt) |
| Instrument Serif（Regular / Italic） | Instrument Serif | © 2022 The Instrument Serif Project Authors | SIL OFL 1.1 | [`assets/fonts/OFL-InstrumentSerif.txt`](assets/fonts/OFL-InstrumentSerif.txt) |
| JetBrains Mono（字重 400 / 500 / 700，子集化并重命名为 Atlas Mono） | Atlas Mono | © 2020 The JetBrains Mono Project Authors | SIL OFL 1.1 | [`assets/fonts/OFL-JetBrainsMono.txt`](assets/fonts/OFL-JetBrainsMono.txt) |

说明：为减小网页体积，中文字体仅保留了页面实际用到的字形（子集化），并通过 CSS `@font-face`
以 `Atlas Serif` / `Atlas Sans` 别名加载；这属于 OFL 1.1 允许的修改与再分发，原许可全文随字体文件一并提供。

## 软件与库

| 组件 | 版本/来源 | 版权 | 许可 | 说明 |
| --- | --- | --- | --- | --- |
| jsPDF | https://github.com/parallax/jsPDF | © 2010–2025 James Hall；© 2015–2025 yWorks GmbH | MIT，全文见 [`vendor/jsPDF-LICENSE.txt`](vendor/jsPDF-LICENSE.txt) | 浏览器端生成 PDF 海报（`vendor/jspdf.umd.min.js`） |
| MathJax v3 | https://github.com/mathjax/MathJax | © 2009–2024 The MathJax Consortium | Apache License 2.0 | 构建阶段用于把目录中的 TeX 公式预渲染为 SVG 路径，结果保存在 `js/formulas.js`；运行时不加载 MathJax |

## 数学内容

所有函数曲线、坐标轴位置、刻度与三维曲面均由本项目代码实时数值计算绘制；
特殊函数采用公开的数值方法（Lanczos 近似、Euler–Maclaurin 求和、牛顿迭代、幂级数、Gauss–Legendre 积分等）实现，详见 [README.md](README.md)。
