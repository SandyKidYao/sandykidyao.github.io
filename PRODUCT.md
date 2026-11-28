# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Product Purpose

SandyKid 的博客与项目网站。首页让文章与项目都能直接被发现，二者均衡呈现（用户确认）。

## Capabilities and Constraints

- 删除个人介绍，不再区分 personal 与 professional。
- 博客统一浏览；保留已有文章内容。现有技术栈为 Astro，仓库用于 GitHub Pages。
- 项目列表由 `src/data/projects.ts` 维护。
- Konbini 有独立项目页：https://sandykidyao.github.io/konbini/ 。
- 首页先展示文章卡片，再展示应用货架。亮暗主题共用布局。

## Evidence on Hand

- `src/content/blog/`：四篇中文博客文章。
- GitHub 用户 SandyKidYao 的公开仓库元数据；Xiaobai 对应 `xiaobai-skill`。
- Konbini 为 Three.js 便利店场景；Wallpaper-shift 为 Android 定时壁纸切换工具；nowly 为离线 Android 状态记录应用；a-watcher 为 macOS 菜单栏 AI 编程会话监控工具；evk 为环境变量 CLI。

## Open Decisions

- 主要读者尚未单独确认；当前内容为中文，主题涉及 AI 与软件开发。

## Confirmed Visual Preferences

- 整站采用 SKVL-1 视觉语言（2026-11-28 用户确认）：黑白灰框线为主，圆角和主色两个参数，主色只给此刻最重要的那一个；字体为 IBM Plex Sans 加思源黑体。本站参数为圆角 35、主色 #3659b5（沿用原站蓝色）。
- 文章与项目封面按 SKVL-1 重画（用户确认）：白底、墨色线、每张一个主色点，跟随亮暗主题。
- SKVL-1 规范页挂在 /skvl/，页脚“设计语言”为入口（用户要求）。
- 文章封面默认采用几何框线，纸雕浅浮层为备选。
- 应用货架在项目名称旁显示原图标。有原图标的项目用原图标，找不到原图标时使用纯文字卡片。

## Current Delivery

- 保存两套可复用提示词：`design/cover-systems/prompts/geometric-line.md` 与 `paper-relief.md`。
- `AGENTS.md` 记录新增项目的图标查找规则和文章封面规范。
- 首页、博客归档、项目页、文章页均已重做；历史文章地址保留，旧分类入口归并。

- 最新首页要求：删除开场标语与介绍，文章和项目各最多展示四个；项目区标题为“项目”；主题使用图标按钮。完整归档和项目页继续展示全部内容。
