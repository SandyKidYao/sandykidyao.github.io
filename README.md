# SandyKid · 博客与项目

使用 Astro 构建，部署到 GitHub Pages。首页按纵向展示博客与项目，每部分最多四项，完整列表保留在各自页面。右上角图标按钮循环切换跟随系统、亮色和暗色。

## 本地开发

```bash
npm install
npm run dev
npm run build
npm run preview
```

## 视觉语言

站点使用 SKVL-1（SandyKid Visual Language，第一代）：黑白灰的线条，加一个有颜色的点。规范和生成工具在 playground 仓库的 `experiments/visual-language/` 下，本站的参数是其中的 `sandykid` 预设：圆角 35，主色 `#3659b5`，辅色规则为分裂互补。

`src/skvl/`（tokens、图标、AI 规则、规范页）和 `public/skvl/`（规范页用的脚本和字体）都是生成的，不要手改。要调整外观，改 playground 里的预设后重新同步：

```bash
npm run skvl:sync    # 默认 playground 在 ../playground，可用 SKVL_HOME 指定
```

生成物要提交进仓库，线上构建不访问 playground。规范页挂在 [`/skvl/`](https://sandykidyao.github.io/skvl/)，页脚有“设计语言”入口。

样式只用 `--vl-*` 变量。界面图标用 `src/components/Icon.astro` 内联引用，封面用 `src/components/Cover.astro` 内联，所以都会跟随亮暗主题。设计说明见 [DESIGN.md](DESIGN.md)。

## 添加文章

在 `src/content/blog/` 新建 `YYYY-MM-slug.md`。不再区分 personal / professional；历史文件夹仅用于保留已有文章 URL。

```yaml
---
title: 文章标题
description: 简短摘要
pubDate: 2026-11-09
tags: [软件工程]
cover:
  src: /covers/example.svg
  alt: 对封面主体的简短描述
---
```

博客页按 `tags` 自动生成筛选按钮与篇数。点击文章卡片或详情页上的标签可进入 `/blog/?tag=标签`；筛选支持分享链接、刷新和浏览器前进后退。

已有 `heroImage` 仍受支持；有 `cover` 时优先显示。已有文章正文与路径不变。旧的 `/blog/personal/` 和 `/blog/professional/` 分类入口跳转至统一的 `/blog/`。

## 添加项目

先在项目仓库和官网查找原图标。在 `src/data/projects.ts` 填写 `name`、`slug`、`description`、`category` 和 `repository`。有独立项目页时填写 `website`；有原图标时保存到 `public/icons/`，并用 `icon` 指向对应路径。找不到原图标时，卡片直接显示项目名和文字。项目卡片无需制作封面。

## 生成文章封面

**默认使用 SKVL-1 几何框线风格**：白底、墨色主体线、灰色辅助线、每张恰好一个主色点。封面由脚本生成，不手写 SVG：

```bash
node design/cover-systems/skvl-covers.mjs          # 全部重新生成 SVG 和社交分享 PNG
node design/cover-systems/skvl-covers.mjs nowly    # 只生成一张
```

完整维护规则见 [AGENTS.md](AGENTS.md)。

- 默认提示词：[`design/cover-systems/prompts/geometric-line.md`](design/cover-systems/prompts/geometric-line.md)
- 纸雕备选提示词：[`design/cover-systems/prompts/paper-relief.md`](design/cover-systems/prompts/paper-relief.md)
- 生成脚本：[`design/cover-systems/skvl-covers.mjs`](design/cover-systems/skvl-covers.mjs)
- 正式封面：`public/covers/`，SVG 为 1600×900，6 单位线宽；社交分享图在 `public/covers/social/`。
- 封面登记：`design/cover-systems/cover-manifest.json`。
- 历史风格与试样：`design/cover-systems/`，不会打包到正式网站。

封面内联进页面，颜色跟随亮暗主题；社交分享图用浅色。具体布局与颜色见 [DESIGN.md](DESIGN.md)。

## 发布

推送 `main` 会触发现有 `.github/workflows/deploy.yml`，构建并部署 GitHub Pages。本地预览和构建不会自动发布。
