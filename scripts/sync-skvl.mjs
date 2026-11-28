#!/usr/bin/env node
/* 从 playground 同步 SKVL-1 到本站：
   1. 用 kit 的 sandykid 预设重新生成 src/skvl/（tokens、图标、AI 规则）
   2. 把规范页改成站内版本，写到 src/skvl/spec.html（由 src/pages/skvl/index.astro 输出到 /skvl/）
   3. 复制规范页要用的 vl.js 和 IBM Plex 字体到 public/skvl/

   用法：npm run skvl:sync
   playground 默认在 ../playground，可用环境变量 SKVL_HOME 指向 experiments/visual-language 目录。
   生成物要提交进仓库：线上构建（GitHub Actions）不访问 playground。 */
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const home = resolve(process.env.SKVL_HOME || join(root, '..', 'playground', 'experiments', 'visual-language'));
if (!existsSync(join(home, 'kit', 'build.mjs'))) {
  console.error(`找不到 SKVL-1 的 kit：${home}\n请设置 SKVL_HOME 指向 playground/experiments/visual-language。`);
  process.exit(1);
}
const PRESET = 'sandykid';
const presets = JSON.parse(readFileSync(join(home, 'kit', 'presets.json'), 'utf8'));
const p = presets[PRESET];

// 1. tokens、图标、AI 规则
execFileSync(process.execPath, [join(home, 'kit', 'build.mjs'), '--preset', PRESET, '--out', join(root, 'src', 'skvl')], { stdio: 'inherit' });

// 2. 规范页
const pub = join(root, 'public', 'skvl');
mkdirSync(join(pub, 'fonts'), { recursive: true });
const FONTS = [
  ['ibm-plex-sans', 'IBM Plex Sans', 400], ['ibm-plex-sans', 'IBM Plex Sans', 500],
  ['ibm-plex-mono', 'IBM Plex Mono', 400], ['ibm-plex-mono', 'IBM Plex Mono', 500],
];
const faces = FONTS.map(([pkg, family, weight]) => {
  const file = `${pkg}-latin-${weight}-normal.woff2`;
  copyFileSync(join(root, 'node_modules', '@fontsource', pkg, 'files', file), join(pub, 'fonts', file));
  return `@font-face{font-family:'${family}';font-style:normal;font-weight:${weight};font-display:swap;src:url(/skvl/fonts/${file}) format('woff2')}`;
}).join('');
copyFileSync(join(home, 'kit', 'vl.js'), join(pub, 'vl.js'));

let html = readFileSync(join(home, 'spec', 'index.html'), 'utf8');
const replace = (from, to) => {
  const next = typeof from === 'string' ? html.replace(from, to) : html.replace(from, to);
  if (next === html) throw new Error(`规范页结构变了，同步脚本找不到：${String(from).slice(0, 60)}`);
  html = next;
};
replace(/^<!doctype html>\s*/i, '');                                               // Astro 会自己加 doctype
replace(/<link rel="preconnect"[^>]*>\s*<link rel="preconnect"[^>]*>\s*<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^>]*>/,
  `<style>${faces}</style>`);                                                      // 不连 Google Fonts，用站内字体
replace('<script src="../kit/vl.js"></script>', '<script src="/skvl/vl.js"></script>');
replace("let state = { r: 0.35, hex: '#2f55e4', mode: 'split', theme: 'system' };",
  `let state = { r: ${p.radius / 100}, hex: '${p.accent}', mode: '${p.mode}', theme: 'system' };`);   // 默认显示主页自己的参数
replace("const KEY = 'visual-language-spec';", "const KEY = 'skvl-spec-sandykid';");
replace('<span class="brand"><span data-g="logo"></span>SKVL-1 <small>v0.1</small></span>',
  '<a class="brand" href="/" title="返回 SandyKid 首页" style="text-decoration:none"><span data-g="logo"></span>SKVL-1 <small>v0.1</small></a><a href="/" style="font-size:var(--vl-text-sm);color:var(--vl-muted);text-decoration:underline;text-decoration-color:var(--vl-accent-ink);text-underline-offset:4px">返回首页</a>');
writeFileSync(join(root, 'src', 'skvl', 'spec.html'), `<!-- 由 scripts/sync-skvl.mjs 从 playground 同步生成，不要手改 -->\n${html}`);

console.log(`规范页 → src/skvl/spec.html（/skvl/），vl.js 与字体 → public/skvl/`);
