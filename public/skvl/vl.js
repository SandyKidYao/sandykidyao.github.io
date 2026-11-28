/* SKVL-1 视觉语言核心：颜色派生、圆角换算、动效参数、图标、tokens 输出。
   这是唯一的计算源头：规范页（spec/index.html）和生成脚本（kit/build.mjs）都用它。
   无依赖。浏览器里用 <script src="vl.js"> 得到全局 VL；Node 里 require('./vl.js')。 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.VL = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const NAME = 'SKVL-1';
  const VERSION = '0.1.0';

  /* ================= 颜色：OKLCH ================= */
  const toLin = c => c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  const toGam = c => c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  function normHex(hex) {
    const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(hex).trim());
    if (!m) throw new Error(`主色必须是十六进制颜色，比如 #2f55e4，收到的是：${hex}`);
    let h = m[1].toLowerCase();
    if (h.length === 3) h = h.split('').map(c => c + c).join('');
    return '#' + h;
  }
  function hexToOklch(hex) {
    const n = parseInt(normHex(hex).slice(1), 16);
    const r = toLin((n >> 16 & 255) / 255), g = toLin((n >> 8 & 255) / 255), b = toLin((n & 255) / 255);
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    const L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s;
    const A = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s;
    const B = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s;
    let H = Math.atan2(B, A) * 180 / Math.PI; if (H < 0) H += 360;
    return { l: L, c: Math.hypot(A, B), h: H };
  }
  function oklchToLinRgb(L, C, H) {
    const a = C * Math.cos(H * Math.PI / 180), b = C * Math.sin(H * Math.PI / 180);
    const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
    const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
    const s = (L - 0.0894841775 * a - 1.2914855480 * b) ** 3;
    return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s];
  }
  const inGamut = rgb => rgb.every(v => v >= -0.0005 && v <= 1.0005);
  /* 超出 sRGB 色域时保持明度和色相，降低彩度 */
  function oklchToHex(L, C, H) {
    let rgb = oklchToLinRgb(L, C, H);
    if (!inGamut(rgb)) {
      let lo = 0, hi = C;
      for (let i = 0; i < 24; i++) { const mid = (lo + hi) / 2; if (inGamut(oklchToLinRgb(L, mid, H))) lo = mid; else hi = mid; }
      rgb = oklchToLinRgb(L, lo, H);
    }
    return '#' + rgb.map(v => Math.round(clamp(toGam(clamp(v, 0, 1)), 0, 1) * 255).toString(16).padStart(2, '0')).join('');
  }
  function lum(hex) {
    const n = parseInt(normHex(hex).slice(1), 16);
    const c = [n >> 16 & 255, n >> 8 & 255, n & 255].map(v => toLin(v / 255));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const hueGap = (a, b) => { const d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; };

  /* 辅色规则：色相偏移量 */
  const MODES = { comp: [180], split: [150, 210], triad: [120, 240] };
  const MODE_NAME = { comp: '互补', split: '分裂互补', triad: '三角' };

  /* 一种颜色的四个值：浅色主题的标记色/文字色，深色主题的标记色/文字色。
     文字色把明度压到 0.54 以下（浅色）或提到 0.78 以上（深色），保证文字对比度。 */
  function family(L, C, H, exact) {
    return {
      markL: exact || oklchToHex(L, C, H),
      inkL: L <= 0.54 && exact ? exact : oklchToHex(Math.min(L, 0.54), C, H),
      markD: oklchToHex(clamp(L, 0.66, 0.86), C, H),
      inkD: oklchToHex(Math.max(L, 0.78), Math.min(C, 0.16), H)
    };
  }
  function derive(hex, mode) {
    if (!MODES[mode]) throw new Error(`辅色规则只能是 ${Object.keys(MODES).join(' / ')}，收到的是：${mode}`);
    const h = normHex(hex), p = hexToOklch(h);
    const cS = clamp(p.c * 0.9, 0.07, 0.17), lS = clamp(p.l, 0.6, 0.78);
    return { hue: p.h, p: family(p.l, p.c, p.h, h), s: MODES[mode].map(o => family(lS, cS, (p.h + o) % 360)) };
  }

  /* ================= 固定值 ================= */
  const GRAY = {
    light: { bg: '#f4f5f5', surface: '#ffffff', fg: '#161718', muted: '#6a6f73', line: '#cdd1d3', 'line-soft': '#e5e8e9' },
    dark: { bg: '#111213', surface: '#191b1c', fg: '#e9ebec', muted: '#959b9f', line: '#3a3e41', 'line-soft': '#25282a' }
  };
  const DANGER = { markL: '#d7372b', inkL: '#b8291f', markD: '#ff6b5e', inkD: '#ff8a80' };
  const DANGER_HUE = hexToOklch(DANGER.markL).h;
  const DANGER_MIN_GAP = 40;
  const INK = { markL: GRAY.light.fg, inkL: GRAY.light.fg, markD: GRAY.dark.fg, inkD: GRAY.dark.fg };
  const FONT = {
    // 中文依次找：思源黑体（Noto Sans SC / Noto Sans CJK SC / Source Han Sans SC 是同一款字的不同名字）→ 苹方 → 微软雅黑
    sans: '"IBM Plex Sans", "Noto Sans SC", "Noto Sans CJK SC", "Source Han Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif',
    mono: '"IBM Plex Mono", ui-monospace, Menlo, monospace'
  };
  /* 字号 / 行高 / 字重 */
  const TEXT = { xs: [12, 1.5, 400], sm: [13, 1.6, 400], md: [15, 1.7, 400], lg: [18, 1.4, 500], xl: [22, 1.35, 500], '2xl': [28, 1.3, 500], '3xl': [40, 1.2, 500] };
  const SPACE = [4, 8, 12, 16, 24, 32, 48, 64];
  const STROKE = { border: 1, icon: 1.5, active: 1.75 };
  const DASH = '3 3';
  const LAYOUT = { 'content-max': 1120, 'prose-max': 680, gutter: 16, 'control-h': 36, 'control-h-compact': 32, 'row-h': 40, 'row-h-compact': 32 };
  const RADIUS = { xs: 4, sm: 8, md: 16, pill: 20 };
  const CORNER = 16;

  /* ================= 动效 ================= */
  /* 时长按动作类型固定；圆角只改变缓动曲线和拐角处的行为 */
  const T = { state: 320, pop: 420, draw: 600, stagger: 320, flow: 1500, breath: 2400, corner: 120 };
  function motion(r) {
    const K = [[0.65, 0, 0.35, 1], [0.25, 0.8, 0.25, 1], [0.34, 1.56, 0.64, 1]];
    const [a, b, t] = r <= 0.5 ? [K[0], K[1], r / 0.5] : [K[1], K[2], (r - 0.5) / 0.5];
    const c = a.map((v, i) => Math.round((v + (b[i] - v) * t) * 100) / 100);
    const flat = c.map((v, i) => i % 2 ? Math.min(v, 1) : v);
    return { c, flat, css: `cubic-bezier(${c.join(', ')})`, cssFlat: `cubic-bezier(${flat.join(', ')})`, seg: r < 0.15 };
  }
  const moodShort = r => r < 0.15 ? '果断' : r < 0.4 ? '利落' : r < 0.65 ? '顺滑' : '柔和';
  function bezier(x1, y1, x2, y2) {
    const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx, cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
    const sx = t => ((ax * t + bx) * t + cx) * t, sy = t => ((ay * t + by) * t + cy) * t;
    return x => {
      if (x <= 0) return 0; if (x >= 1) return 1;
      let lo = 0, hi = 1, t = x;
      for (let i = 0; i < 30; i++) { const v = sx(t); if (Math.abs(v - x) < 1e-5) break; if (v < x) lo = t; else hi = t; t = (lo + hi) / 2; }
      return sy(t);
    };
  }

  /* ================= 形状工具 ================= */
  const f1 = n => Math.round(n * 100) / 100;
  const joins = r => `stroke-linejoin="${r > 0.15 ? 'round' : 'miter'}" stroke-linecap="${r > 0.15 ? 'round' : 'butt'}"`;
  function corner(p0, p1, p2, rad) {
    const l1 = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), l2 = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const rr = Math.min(rad, l1 / 2, l2 / 2);
    if (rr < 0.05) return ` L${f1(p1[0])} ${f1(p1[1])}`;
    const a = [p1[0] - (p1[0] - p0[0]) / l1 * rr, p1[1] - (p1[1] - p0[1]) / l1 * rr];
    const b = [p1[0] + (p2[0] - p1[0]) / l2 * rr, p1[1] + (p2[1] - p1[1]) / l2 * rr];
    return ` L${f1(a[0])} ${f1(a[1])} Q${f1(p1[0])} ${f1(p1[1])} ${f1(b[0])} ${f1(b[1])}`;
  }
  /* 开口折线，拐角按 rad 倒圆 */
  function elbow(pts, rad) {
    let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
    for (let i = 1; i < pts.length - 1; i++) d += corner(pts[i - 1], pts[i], pts[i + 1], rad);
    const e = pts[pts.length - 1];
    return d + ` L${f1(e[0])} ${f1(e[1])}`;
  }
  /* 闭合多边形，拐角按 rad 倒圆 */
  function poly(pts, rad) {
    const n = pts.length, m = [(pts[n - 1][0] + pts[0][0]) / 2, (pts[n - 1][1] + pts[0][1]) / 2];
    let d = `M${f1(m[0])} ${f1(m[1])}`;
    for (let i = 0; i < n; i++) d += corner(pts[(i - 1 + n) % n], pts[i], pts[(i + 1) % n], rad);
    return d + ' Z';
  }
  const box = (x, y, w, h, rad) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], rad);
  /* 折线图：t=0 是折线，t=1 是完全平滑的曲线 */
  function smooth(pts, t) {
    if (t < 0.05) return 'M' + pts.map(p => `${f1(p[0])} ${f1(p[1])}`).join(' L');
    let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += ` C${f1(p1[0] + (p2[0] - p0[0]) * t / 6)} ${f1(p1[1] + (p2[1] - p0[1]) * t / 6)} ${f1(p2[0] - (p3[0] - p1[0]) * t / 6)} ${f1(p2[1] - (p3[1] - p1[1]) * t / 6)} ${f1(p2[0])} ${f1(p2[1])}`;
    }
    return d;
  }
  const rect = (x, y, w, h, rx, cls = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${f1(rx)}"${cls ? ` class="${cls}"` : ''}/>`;
  const node = (cx, cy, d, r, cls) => rect(f1(cx - d / 2), f1(cy - d / 2), d, d, r * d / 2, cls);

  /* ================= 图标：24 网格，线宽 1.5 =================
     每项：[名字, 中文名, 绘制函数(r), 是否含固定几何]
     类名：ac = 主色点，ac ring = 带底色描边的主色点，nd = 底色填充 */
  const ICONS = [
    ['search', '搜索', r => `<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.2 15.2 L20.5 20.5"/>`, true],
    ['sliders', '调节', r => `<path d="M3 7 H21 M3 17 H21"/>` + rect(13, 4.5, 5, 5, r * 2.5, 'nd') + rect(6, 14.5, 5, 5, r * 2.5, 'nd')],
    ['play', '运行', r => `<path d="${poly([[7, 4.5], [19.5, 12], [7, 19.5]], r * 3)}"/>`],
    ['pause', '暂停', r => rect(6.5, 5, 3.5, 14, r * 1.75) + rect(14, 5, 3.5, 14, r * 1.75)],
    ['stop', '停止', r => rect(6, 6, 12, 12, r * 4)],
    ['refresh', '重来', r => `<path d="${elbow([[19.5, 9.5], [19.5, 4.5], [4.5, 4.5], [4.5, 19.5], [19.5, 19.5], [19.5, 14]], r * 7.5)}"/><path d="${elbow([[17, 16.5], [19.5, 14], [22, 16.5]], r)}"/>`],
    ['plus', '添加', r => `<path d="M12 5 V19 M5 12 H19"/>`],
    ['close', '关闭', r => `<path d="M6 6 L18 18 M18 6 L6 18"/>`],
    ['check', '完成', r => `<path d="${elbow([[5, 12.5], [10, 17.5], [19, 7]], r * 3)}"/>`],
    ['file', '文件', r => `<path d="${poly([[6, 3], [14, 3], [19, 8], [19, 21], [6, 21]], r * 3)}"/><path d="${elbow([[14, 3], [14, 8], [19, 8]], r * 2)}"/><path d="M9.5 13 H15.5 M9.5 17 H13.5"/>`],
    ['folder', '文件夹', r => `<path d="${poly([[3, 5.5], [9.5, 5.5], [11.5, 8], [21, 8], [21, 19], [3, 19]], r * 3)}"/>`],
    ['message', '消息', r => `<path d="${poly([[3.5, 5], [20.5, 5], [20.5, 16.5], [11, 16.5], [7, 20], [7, 16.5], [3.5, 16.5]], r * 4)}"/>` + rect(16.5, 1.5, 6.5, 6.5, r * 3.25, 'ac ring')],
    ['user', '用户', r => `<circle cx="12" cy="7.5" r="4"/><path d="${elbow([[4.5, 20.5], [4.5, 14.5], [19.5, 14.5], [19.5, 20.5]], r * 5)}"/>`, true],
    ['clock', '时间', r => `<circle cx="12" cy="12" r="8.5"/><path d="${elbow([[12, 7.5], [12, 12], [15.5, 12]], r * 1.5)}"/>`, true],
    ['link', '链接', r => rect(2.5, 8.5, 11, 7, r * 3.5) + rect(10.5, 8.5, 11, 7, r * 3.5)],
    ['chart', '图表', r => `<path d="${elbow([[3.5, 3.5], [3.5, 20.5], [20.5, 20.5]], r * 3)}"/><path d="${smooth([[7, 16.5], [11, 11], [14.5, 13.5], [19, 7.5]], r)}"/>` + rect(17, 5.5, 4, 4, r * 2, 'ac')],
    ['graph', '流程', r => rect(3, 4.5, 6, 6, r * 3) + rect(15, 4.5, 6, 6, r * 3) + rect(15, 13.5, 6, 6, r * 3, 'ac') + `<path d="M9 7.5 H15"/><path d="${elbow([[6, 10.5], [6, 16.5], [15, 16.5]], r * 4)}"/>`],
    ['terminal', '终端', r => rect(2.5, 4.5, 19, 15, r * 4) + `<path d="${elbow([[7, 9.5], [10, 12], [7, 14.5]], r * 1.5)}"/><path d="M12.5 14.5 H17"/>`],
    ['code', '代码', r => `<path d="${elbow([[8.5, 6.5], [3.5, 12], [8.5, 17.5]], r * 2)}"/><path d="${elbow([[15.5, 6.5], [20.5, 12], [15.5, 17.5]], r * 2)}"/>`],
    ['download', '下载', r => `<path d="M12 3.5 V14.5"/><path d="${elbow([[7.5, 10.5], [12, 15], [16.5, 10.5]], r * 2)}"/><path d="${elbow([[4, 15.5], [4, 20], [20, 20], [20, 15.5]], r * 3)}"/>`],
    ['external', '外链', r => `<path d="${elbow([[11, 4.5], [4.5, 4.5], [4.5, 19.5], [19.5, 19.5], [19.5, 13]], r * 4)}"/><path d="${elbow([[14, 4], [20, 4], [20, 10]], r * 1.5)}"/><path d="M20 4 L11.5 12.5"/>`],
    ['records', '记录', r => rect(4, 3.5, 16, 4.5, r * 2.25) + rect(4, 9.75, 16, 4.5, r * 2.25) + rect(4, 16, 16, 4.5, r * 2.25)],
    ['grid', '看板', r => rect(3.5, 3.5, 7.5, 7.5, r * 3.75) + rect(13, 3.5, 7.5, 7.5, r * 3.75) + rect(3.5, 13, 7.5, 7.5, r * 3.75) + rect(13, 13, 7.5, 7.5, r * 3.75, 'ac')],
    ['brick', '零件', r => rect(3, 10, 18, 10, 0) + rect(6, 6, 4.5, 4, 0) + rect(13.5, 6, 4.5, 4, 0), true],
    ['arrow', '前往', r => `<path d="M4.5 12 H19"/><path d="${elbow([[13.5, 6.5], [19, 12], [13.5, 17.5]], r * 2)}"/>`],
    ['monitor', '跟随系统', r => rect(3, 4, 18, 12.5, r * 4) + `<path d="M8.5 20.5 H15.5 M12 16.5 V20.5"/>`],
    ['sun', '亮色', r => `<circle cx="12" cy="12" r="4"/><path d="M12 2.5 V4.5 M12 19.5 V21.5 M2.5 12 H4.5 M19.5 12 H21.5 M5.3 5.3 L6.7 6.7 M17.3 17.3 L18.7 18.7 M5.3 18.7 L6.7 17.3 M17.3 6.7 L18.7 5.3"/>`, true],
    ['moon', '暗色', r => `<path d="M20 14.2 A8.5 8.5 0 1 1 9.8 4 A6.6 6.6 0 0 0 20 14.2 Z"/>`, true]
  ];
  const ICON = Object.fromEntries(ICONS.map(([k, n, f, fx]) => [k, { n, f, fx: !!fx }]));
  /* 页面内联用：颜色走页面上的 CSS 类 */
  const iconSvg = (k, r) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" ${joins(r)}>${ICON[k].f(r)}</svg>`;

  /* 项目符号（64 网格）。类名：ln = 主线条，ln nd = 线条加底色填充，ac = 主色点 */
  const G = {
    loop: r => `<svg viewBox="0 0 64 64" fill="none" stroke-width="1.5" ${joins(r)}>${rect(12, 12, 40, 40, r * 20, 'ln')}<path d="M29 8 L33.5 12 L29 16" class="ln"/>${node(52, 32, 7, r, 'ln nd')}${node(32, 52, 7, r, 'ln nd')}${node(12, 32, 8, r, 'ac')}</svg>`,
    agent: r => `<svg viewBox="0 0 64 64" fill="none" stroke-width="1.5" ${joins(r)}>${rect(25, 25, 14, 14, r * 7, 'ln')}<path d="M32 25 V15 M39 32 H49 M32 39 V49 M25 32 H15" class="ln"/>${node(32, 11, 8, r, 'ln nd')}${node(53, 32, 8, r, 'ac')}${node(32, 53, 8, r, 'ln nd')}${node(11, 32, 8, r, 'ln nd')}</svg>`,
    lego: r => `<svg viewBox="0 0 64 64" fill="none" stroke-width="1.5" ${joins(r)}>${rect(10, 28, 44, 22, 0, 'ln')}${rect(16, 20, 10, 8, 0, 'ln')}${rect(38, 20, 10, 8, 0, 'ac')}</svg>`,
    logo: r => `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.5" ${joins(r)}>${rect(2, 2, 16, 16, r * 8, 'ln')}${node(18, 18, 7, r, 'ac')}</svg>`
  };

  /* 独立 SVG 文件：把类名换成内联样式，颜色先读页面上的 --vl-* 变量，读不到时用写死的值 */
  function inlineColors(markup, accent, surface) {
    const A = `var(--vl-accent, ${accent})`, S = `var(--vl-surface, ${surface})`;
    return markup
      .replace(/ class="ac ring"/g, ` style="fill:${A};stroke:${S};stroke-width:2"`)
      .replace(/ class="ln nd"/g, ` style="fill:${S}"`)
      .replace(/ class="ac"/g, ` style="fill:${A};stroke:${A}"`)
      .replace(/ class="nd"/g, ` style="fill:${S}"`)
      .replace(/ class="ln"/g, '');
  }
  function iconFile(k, r, accent, surface = GRAY.light.surface) {
    if (!ICON[k]) throw new Error(`没有这个图标：${k}`);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" ${joins(r)}>${inlineColors(ICON[k].f(r), accent, surface)}</svg>\n`;
  }
  function iconSprite(r, accent, surface = GRAY.light.surface) {
    const syms = ICONS.map(([k, n]) => `  <symbol id="vl-${k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" ${joins(r)}><title>${n}</title>${inlineColors(ICON[k].f(r), accent, surface)}</symbol>`).join('\n');
    return `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\n${syms}\n</svg>\n`;
  }
  function glyphFile(k, r, accent, surface = GRAY.light.surface) {
    if (!G[k]) throw new Error(`没有这个项目符号：${k}`);
    const [, attrs, body] = /^<svg([^>]*)>([\s\S]*)<\/svg>$/.exec(G[k](r));
    const size = k === 'logo' ? 24 : 64;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" stroke="currentColor"${attrs}>${inlineColors(body, accent, surface)}</svg>\n`;
  }

  /* ================= tokens ================= */
  /* radius：0–100；accent：十六进制颜色；mode：comp / split / triad */
  function tokens({ radius, accent, mode = 'split' } = {}) {
    const rv = Number(radius);
    if (!Number.isFinite(rv) || rv < 0 || rv > 100) throw new Error(`圆角必须是 0 到 100 之间的数，收到的是：${radius}`);
    const r = rv / 100, hex = normHex(accent), d = derive(hex, mode), m = motion(r);
    const gap = hueGap(d.hue, DANGER_HUE), fallback = gap < DANGER_MIN_GAP;
    const s1 = d.s[0], s2 = d.s[1] || d.s[0], dg = fallback ? INK : DANGER;
    const colors = theme => {
      const k = theme === 'light' ? ['markL', 'inkL'] : ['markD', 'inkD'];
      const out = Object.assign({}, GRAY[theme]);
      [['accent', d.p], ['second', s1], ['third', s2], ['danger', dg]].forEach(([n, c]) => { out[n] = c[k[0]]; out[`${n}-ink`] = c[k[1]]; });
      return out;
    };
    return {
      meta: { name: NAME, version: VERSION, radius: rv, accent: hex, mode, modeName: MODE_NAME[mode], secondaryCount: d.s.length },
      color: { light: colors('light'), dark: colors('dark') },
      danger: { hueGap: Math.round(gap), fallbackToInk: fallback },
      radius: { value: r, xs: f1(r * RADIUS.xs), sm: f1(r * RADIUS.sm), md: f1(r * RADIUS.md), pill: f1(r * RADIUS.pill), dot: Math.round(r * 50) },
      font: Object.assign({}, FONT),
      text: Object.fromEntries(Object.entries(TEXT).map(([k, [size, leading, weight]]) => [k, { size, leading, weight }])),
      space: SPACE.slice(),
      stroke: Object.assign({ dash: DASH }, STROKE),
      layout: Object.assign({}, LAYOUT),
      svg: { linecap: r > 0.15 ? 'round' : 'butt', linejoin: r > 0.15 ? 'round' : 'miter', smooth: r, corner: f1(r * CORNER) },
      motion: {
        duration: { state: T.state, pop: T.pop, draw: T.draw, stagger: T.stagger, flow: T.flow, breath: T.breath },
        ease: m.css, easeFlat: m.cssFlat, cornerPause: m.seg ? T.corner : 0, breath: m.seg ? 'blink' : 'pulse', mood: moodShort(r)
      }
    };
  }

  function toCSS(t) {
    const L = [];
    const colorLines = c => Object.entries(c).map(([k, v]) => `  --vl-${k}: ${v};`);
    L.push(`/* ${NAME} · tokens（kit ${t.meta.version}）`);
    L.push(`   参数：圆角 ${t.meta.radius} · 主色 ${t.meta.accent.toUpperCase()} · ${t.meta.modeName}`);
    L.push(`   由 kit/build.mjs 生成。改参数请重新生成，不要手改。 */`);
    L.push(':root {', '  color-scheme: light;', `  --vl-radius: ${t.radius.value};`, '');
    L.push('  /* 颜色（浅色） */', ...colorLines(t.color.light), '');
    L.push('  /* 圆角 */');
    ['xs', 'sm', 'md', 'pill'].forEach(k => L.push(`  --vl-r-${k}: ${t.radius[k]}px;`));
    L.push(`  --vl-r-dot: ${t.radius.dot}%;`, '');
    L.push('  /* 字体 */', `  --vl-font-sans: ${t.font.sans};`, `  --vl-font-mono: ${t.font.mono};`);
    Object.entries(t.text).forEach(([k, v]) => L.push(`  --vl-text-${k}: ${v.size}px;`, `  --vl-leading-${k}: ${v.leading};`));
    L.push('  --vl-weight-regular: 400;', '  --vl-weight-medium: 500;', '');
    L.push('  /* 间距 */');
    t.space.forEach((v, i) => L.push(`  --vl-space-${i + 1}: ${v}px;`));
    L.push('', '  /* 线 */', `  --vl-border: ${t.stroke.border}px;`, `  --vl-stroke-icon: ${t.stroke.icon}px;`, `  --vl-stroke-active: ${t.stroke.active}px;`, `  --vl-dash: ${t.stroke.dash};`, '');
    L.push('  /* 布局 */');
    Object.entries(t.layout).forEach(([k, v]) => L.push(`  --vl-${k}: ${v}px;`));
    L.push('', '  /* SVG：线头、接头、图表平滑度、连线拐角 */', `  --vl-linecap: ${t.svg.linecap};`, `  --vl-linejoin: ${t.svg.linejoin};`, `  --vl-smooth: ${t.svg.smooth};`, `  --vl-corner: ${t.svg.corner}px;`, '');
    L.push(`  /* 动效（质感：${t.motion.mood}） */`);
    Object.entries(t.motion.duration).forEach(([k, v]) => L.push(`  --vl-dur-${k}: ${v}ms;`));
    L.push(`  --vl-ease: ${t.motion.ease};`, `  --vl-ease-flat: ${t.motion.easeFlat};`, `  --vl-corner-pause: ${t.motion.cornerPause}ms;`);
    L.push('}', '');
    const dark = ['  color-scheme: dark;', ...colorLines(t.color.dark)];
    L.push('@media (prefers-color-scheme: dark) {', '  :root:not([data-theme="light"]) {', ...dark.map(s => '  ' + s), '  }', '}', '');
    L.push(':root[data-theme="dark"] {', ...dark, '}', '');
    L.push('@media (prefers-reduced-motion: reduce) {', '  :root {', ...Object.keys(t.motion.duration).map(k => `    --vl-dur-${k}: 0ms;`), '    --vl-corner-pause: 0ms;', '  }', '}', '');
    return L.join('\n');
  }

  /* 给 AI 的规则 */
  function aiRules(t) {
    const r = t.radius, m = t.motion, c = t.color.light;
    const secs = t.meta.secondaryCount === 1 ? c.second.toUpperCase() : `${c.second.toUpperCase()}、${c.third.toUpperCase()}`;
    return `# ${NAME} 视觉语言规则（给 AI，kit ${t.meta.version}）

本项目参数：圆角 ${t.meta.radius} / 主色 ${t.meta.accent.toUpperCase()} / 辅色规则 ${t.meta.modeName}
派生结果：主色文字色 ${c['accent-ink'].toUpperCase()}；辅色 ${secs}${t.danger.fallbackToInk ? '；主色接近红色，失败状态改用墨色' : ''}
所有值都在 tokens.css 里，用 var(--vl-*) 引用，不要写死颜色和尺寸。

1. 底色只用灰阶：--vl-bg / --vl-surface / --vl-fg / --vl-muted / --vl-line / --vl-line-soft。不用投影，层级靠边框、底色和留白。
2. 主色（--vl-accent，文字和细线用 --vl-accent-ink）只给“此刻最重要的那一个”：运行中的状态、当前选中项、最新数据点、标志上的点。以点、细线、下划线出现，不铺背景，不用于正文，一屏面积不超过 5%。
3. 辅色 1（--vl-second）用于等待等次要状态，辅色 2（--vl-third）用于图表对照线。辅色由规则派生，不要自己挑颜色。
4. 状态先靠形状区分：完成=墨色实心，运行中=主色实心加外环，等待=辅色 1 空心，未开始=灰色虚线，失败=警示色（--vl-danger）带叉。
5. 字体：--vl-font-sans（IBM Plex Sans + 思源黑体），代码、ID、参数用 --vl-font-mono；对齐的数字用 tabular-nums。字重只用 400 和 500。中英文之间加空格。
6. 字号用 --vl-text-xs…3xl（12 / 13 / 15 正文 / 18 / 22 / 28 / 40），行高用对应的 --vl-leading-*。间距只用 --vl-space-1…8（4 8 12 16 24 32 48 64）。
7. 线宽：边框 --vl-border（1px），图标和控件 --vl-stroke-icon（1.5px），运行中节点 --vl-stroke-active（1.75px）。实线表示已存在，虚线（--vl-dash）表示未发生。
8. 圆角：卡片 --vl-r-md（${r.md}px），按钮和标签 --vl-r-pill（${r.pill}px），输入框 --vl-r-sm（${r.sm}px），状态点 --vl-r-dot（${r.dot}%）；SVG 用 --vl-linecap / --vl-linejoin（${t.svg.linecap} / ${t.svg.linejoin}）。放大镜、头像、表盘永远是圆，乐高砖永远是直角。
9. 图标：优先把 icons/sprite.svg 放进页面，用 <svg><use href="#vl-名字"/></svg> 引用，或者直接内联 icons/ 里的 SVG，这样线条和主色点会跟随主题。不要用 <img> 引用图标：<img> 里的 SVG 读不到页面颜色，深色主题下是黑线。图标是 24 网格，线宽 1.5，只描边，最多一个主色点（表示新的或当前的）。新画的图标照规范 7.1 的检查清单。
10. 动效只在状态变化时出现：状态 --vl-dur-state，弹出 --vl-dur-pop，描线 --vl-dur-draw，流动 --vl-dur-flow，呼吸 --vl-dur-breath；缓动 --vl-ease（${m.ease}）${m.cornerPause ? `；流动在拐角停 ${m.cornerPause}ms，呼吸改为闪烁` : ''}。尊重 prefers-reduced-motion。
11. 布局：网站内容最宽 --vl-content-max，正文段落最宽 --vl-prose-max，控件高 --vl-control-h，表格行高 --vl-row-h（数据密集时用 -compact）。
12. 不要：渐变、投影、大面积主色、emoji 当图标、装饰性动画、所有东西都套卡片。
`;
  }

  return {
    NAME, VERSION, normHex, hexToOklch, oklchToHex, lum, contrast, hueGap, clamp,
    MODES, MODE_NAME, family, derive,
    GRAY, DANGER, DANGER_HUE, DANGER_MIN_GAP, INK, FONT, TEXT, SPACE, STROKE, DASH, LAYOUT, RADIUS, CORNER,
    T, motion, moodShort, bezier,
    f1, joins, corner, elbow, poly, box, smooth, rect, node,
    ICONS, ICON, iconSvg, G, inlineColors, iconFile, iconSprite, glyphFile,
    tokens, toCSS, aiRules
  };
});
