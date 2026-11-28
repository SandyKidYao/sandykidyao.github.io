# SKVL-1 视觉语言规则（给 AI，kit 0.1.0）

本项目参数：圆角 35 / 主色 #3659B5 / 辅色规则 分裂互补
派生结果：主色文字色 #3659B5；辅色 #BC671C、#7E8901
所有值都在 tokens.css 里，用 var(--vl-*) 引用，不要写死颜色和尺寸。

1. 底色只用灰阶：--vl-bg / --vl-surface / --vl-fg / --vl-muted / --vl-line / --vl-line-soft。不用投影，层级靠边框、底色和留白。
2. 主色（--vl-accent，文字和细线用 --vl-accent-ink）只给“此刻最重要的那一个”：运行中的状态、当前选中项、最新数据点、标志上的点。以点、细线、下划线出现，不铺背景，不用于正文，一屏面积不超过 5%。
3. 辅色 1（--vl-second）用于等待等次要状态，辅色 2（--vl-third）用于图表对照线。辅色由规则派生，不要自己挑颜色。
4. 状态先靠形状区分：完成=墨色实心，运行中=主色实心加外环，等待=辅色 1 空心，未开始=灰色虚线，失败=警示色（--vl-danger）带叉。
5. 字体：--vl-font-sans（IBM Plex Sans + 思源黑体），代码、ID、参数用 --vl-font-mono；对齐的数字用 tabular-nums。字重只用 400 和 500。中英文之间加空格。
6. 字号用 --vl-text-xs…3xl（12 / 13 / 15 正文 / 18 / 22 / 28 / 40），行高用对应的 --vl-leading-*。间距只用 --vl-space-1…8（4 8 12 16 24 32 48 64）。
7. 线宽：边框 --vl-border（1px），图标和控件 --vl-stroke-icon（1.5px），运行中节点 --vl-stroke-active（1.75px）。实线表示已存在，虚线（--vl-dash）表示未发生。
8. 圆角：卡片 --vl-r-md（5.6px），按钮和标签 --vl-r-pill（7px），输入框 --vl-r-sm（2.8px），状态点 --vl-r-dot（18%）；SVG 用 --vl-linecap / --vl-linejoin（round / round）。放大镜、头像、表盘永远是圆，乐高砖永远是直角。
9. 图标：优先把 icons/sprite.svg 放进页面，用 <svg><use href="#vl-名字"/></svg> 引用，或者直接内联 icons/ 里的 SVG，这样线条和主色点会跟随主题。不要用 <img> 引用图标：<img> 里的 SVG 读不到页面颜色，深色主题下是黑线。图标是 24 网格，线宽 1.5，只描边，最多一个主色点（表示新的或当前的）。新画的图标照规范 7.1 的检查清单。
10. 动效只在状态变化时出现：状态 --vl-dur-state，弹出 --vl-dur-pop，描线 --vl-dur-draw，流动 --vl-dur-flow，呼吸 --vl-dur-breath；缓动 --vl-ease（cubic-bezier(0.37, 0.56, 0.28, 1)）。尊重 prefers-reduced-motion。
11. 布局：网站内容最宽 --vl-content-max，正文段落最宽 --vl-prose-max，控件高 --vl-control-h，表格行高 --vl-row-h（数据密集时用 -compact）。
12. 不要：渐变、投影、大面积主色、emoji 当图标、装饰性动画、所有东西都套卡片。
