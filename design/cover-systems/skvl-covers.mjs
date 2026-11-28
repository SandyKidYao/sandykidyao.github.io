#!/usr/bin/env node
/* SKVL-1 几何框线封面生成器。
   运行：node design/cover-systems/skvl-covers.mjs        （全部）
        node design/cover-systems/skvl-covers.mjs nowly  （单张）

   规则（详见 prompts/geometric-line.md）：
   - 1600×900，满幅底色 surface，6 单位线宽；线头、接头跟随 tokens 的 svg.linecap / linejoin。
   - 主体线用 fg，辅助线用 muted，每张恰好一个主色点（accent），放在有含义的位置。
   - 结构性拐角的圆角 = 圆角参数 × 短边的一半（与规范里的节点同一公式）；圆形、乐高等固定几何不变。
   - 颜色写成 var(--vl-*, 浅色值)：内联进页面时跟随主题，单独打开或转 PNG 时用浅色值。
   输出：public/covers/{id}.svg 和 public/covers/social/{id}.png（社交分享图，浅色）。 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const T = JSON.parse(readFileSync(join(root, 'src', 'skvl', 'tokens.json'), 'utf8'));
const R = T.radius.value;
const L = T.color.light;
const f = n => Math.round(n * 10) / 10;
const C = {
  bg: `var(--vl-surface, ${L.surface})`,
  fg: `var(--vl-fg, ${L.fg})`,
  mu: `var(--vl-muted, ${L.muted})`,
  ac: `var(--vl-accent, ${L.accent})`,
};

/* 绘制工具 */
const rx = (w, h) => f(R * Math.min(w, h) / 2);
const box = (x, y, w, h, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx(w, h)}"${extra}/>`;
const muted = s => `<g style="stroke:${C.mu}">${s}</g>`;
/* 主色点：方点，圆角按状态点公式（圆角 × 50%） */
const point = (cx, cy, s = 44) => `<rect x="${f(cx - s / 2)}" y="${f(cy - s / 2)}" width="${s}" height="${s}" rx="${f(R * s / 2)}" style="fill:${C.ac};stroke:none"/>`;
/* 灰色小节点（辅助） */
const dot = (cx, cy, s = 20) => `<rect x="${f(cx - s / 2)}" y="${f(cy - s / 2)}" width="${s}" height="${s}" rx="${f(R * s / 2)}" style="fill:${C.mu};stroke:none"/>`;

const COVERS = {
  'agent-safety': {
    title: '层层防护包围的核心：AI Agent 安全与防护策略',
    body: () => box(590, 240, 420, 420) + box(650, 300, 300, 300) + `<circle cx="800" cy="450" r="64"/>` +
      muted(`<path d="M290 450H590M1010 450H1310M800 110V240M800 660V790"/>`) +
      dot(360, 450) + dot(1240, 450) + dot(800, 160) + dot(800, 740) + point(800, 450),
  },
  'ai-hardware': {
    title: '芯片与四向接口，其中一个接口点亮：AI Agent 与硬件',
    body: () => box(610, 260, 380, 380) + box(685, 335, 230, 230) +
      muted([322, 386, 450, 514, 578].map(v => `<path d="M530 ${v}H610M990 ${v}H1070M${v + 350} 180V260M${v + 350} 640V720"/>`).join('')) +
      point(1090, 450, 40),
  },
  'ai-workflow': {
    title: '三个等距检查节点，前两步完成、第三步进行中：AI 编程工作流',
    body: () => muted(`<path d="M490 450H700M900 450H1110"/>`) +
      box(290, 350, 200, 200) + `<path d="m352 450 27 27 50-54"/>` +
      box(700, 350, 200, 200) + `<path d="m762 450 27 27 50-54"/>` +
      box(1110, 350, 200, 200) + point(1210, 450, 56),
  },
  'cheap-code': {
    title: '镜像代码括号与中央结构：当代码越来越便宜',
    body: () => `<path d="m530 300-150 150 150 150m540-300 150 150-150 150"/>` + muted(`<path d="M720 580l160-260"/>`) + point(800, 450),
  },
  default: {
    title: 'SKVL-1 几何框线封面',
    body: () => box(610, 260, 380, 380) + `<circle cx="800" cy="450" r="80"/>` + point(800, 450),
  },
  'a-watcher': {
    title: '会话窗口中的活动信号，最新读数点亮：a-watcher',
    body: () => box(380, 270, 840, 360) + muted(`<path d="M380 335H1220"/>`) + dot(430, 302, 14) + dot(460, 302, 14) + dot(490, 302, 14) +
      `<path d="M475 485H600L640 440L690 535L745 405L800 485L855 405L910 535L960 440L1000 485H1100"/>` + point(1125, 485, 40),
  },
  baner: {
    title: '同页分块书写，正在编辑中间一块：Baner',
    body: () => box(480, 150, 640, 600) + box(540, 210, 520, 120) + box(540, 390, 520, 120) + box(540, 570, 520, 120) +
      muted(`<path d="M600 250H1000M600 290H900M600 430H1000M600 650H900M600 610H1000"/><path d="M800 330V390M800 510V570"/>`) +
      `<path d="M600 470H880"/>` + point(912, 470, 32),
  },
  blogbuddy: {
    title: '文稿与页边旁注，AI 在页边回应：BlogBuddy',
    body: () => box(560, 210, 480, 480) + muted(`<path d="M640 310H960M640 370H960M640 430H880M640 530H960M640 590H960"/>`) +
      box(320, 370, 160, 160) + box(1120, 370, 160, 160) +
      muted(`<path d="M480 450H560M1040 450H1120M360 430H440M360 470H410M1160 470H1210"/>`) + point(1240, 430, 32),
  },
  evk: {
    title: '两个配置容器双向同步：evk',
    body: () => box(390, 300, 300, 300) + box(910, 300, 300, 300) +
      muted(`<path d="M475 390H605M475 450H605M475 510H565M995 390H1125M995 450H1125M995 510H1085"/>`) +
      `<path d="M690 420H760M840 420H910M875 395l35 25-35 25M910 480H840M760 480H690M725 455l-35 25 35 25"/>` + point(800, 450, 40),
  },
  konbini: {
    title: '对称的便利店立面，招牌灯亮着：Konbini',
    body: () => `<path d="M480 650V330H1120V650M440 650H1160"/>` + box(450, 270, 700, 60) +
      muted(`<path d="M480 390H1120"/>` + [520, 640, 760, 880, 1000].map(x => `<path d="M${x} 330V365Q${x + 40} 405 ${x + 80} 365V330"/>`).join('')) +
      box(720, 440, 160, 210) + muted(`<path d="M800 440V650"/>`) + box(520, 440, 140, 120) + box(940, 440, 140, 120) + point(800, 300, 32),
  },
  nowly: {
    title: '以此刻为中心的同心圆：nowly',
    body: () => `<circle cx="800" cy="450" r="190"/><circle cx="800" cy="450" r="125"/>` +
      muted(`<path d="M800 190V230M800 670V710M540 450H580M1020 450H1060"/>`) + dot(440, 450) + dot(1160, 450) + point(800, 450, 48),
  },
  'wallpaper-shift': {
    title: '清晨、白天与夜晚三个等宽风景框，白天的太阳点亮：Wallpaper-shift',
    body: () => [300, 660, 1020].map(x => box(x, 270, 280, 360) +
      muted(`<path d="M${x + 28} 510Q${x + 140} 450 ${x + 252} 510M${x + 28} 555Q${x + 140} 495 ${x + 252} 555"/>`)).join('') +
      `<path d="M384 449A56 56 0 0 1 496 449M378 449H502"/>` +
      `<circle cx="800" cy="390" r="52"/>` + muted(`<path d="M800 310V324M800 456V470M720 390H734M866 390H880"/>`) +
      `<path d="M1178 334A58 58 0 1 0 1238 394A49 49 0 0 1 1178 334Z"/>` + muted(`<path d="M580 450H660M940 450H1020"/>`) + point(800, 390, 36),
  },
  xiaobai: {
    title: '人与 AI 两侧框线，通过三个等距节点协作：Xiaobai',
    body: () => {
      const q = f(R * 120);   // 外框拐角，按圆角参数换算
      const q2 = f(R * 80);
      return `<path d="M560 250H${370 + q}Q370 250 370 ${250 + q}V${650 - q}Q370 650 ${370 + q} 650H560M1040 250H${1230 - q}Q1230 250 1230 ${250 + q}V${650 - q}Q1230 650 ${1230 - q} 650H1040"/>` +
        muted(`<path d="M525 310H${430 + q2}Q430 310 430 ${310 + q2}V${590 - q2}Q430 590 ${430 + q2} 590H525M1075 310H${1170 - q2}Q1170 310 1170 ${310 + q2}V${590 - q2}Q1170 590 ${1170 - q2} 590H1075"/>`) +
        muted(`<path d="M430 450H565M685 450H740M860 450H915M1035 450H1170"/>`) +
        `<circle cx="625" cy="450" r="60"/><circle cx="800" cy="450" r="60"/><circle cx="975" cy="450" r="60"/>` + point(800, 450, 36);
    },
  },
};

function svg(id) {
  const c = COVERS[id];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900"><title>${c.title}</title>` +
    `<rect width="1600" height="900" style="fill:${C.bg}"/>` +
    `<g fill="none" style="stroke:${C.fg}" stroke-width="6" stroke-linecap="${T.svg.linecap}" stroke-linejoin="${T.svg.linejoin}">${c.body()}</g></svg>\n`;
}
/* 转 PNG 前把 var(--vl-x, #hex) 换成写死的浅色值：渲染器不一定支持 CSS 变量 */
const resolveVars = s => s.replace(/var\(--vl-[a-z-]+, (#[0-9a-fA-F]{6})\)/g, '$1');

const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(COVERS);
mkdirSync(join(root, 'public', 'covers', 'social'), { recursive: true });
for (const id of ids) {
  if (!COVERS[id]) throw new Error(`没有这张封面：${id}`);
  const out = svg(id);
  if ((out.match(/--vl-accent/g) || []).length !== 1) throw new Error(`${id} 必须恰好有一个主色点`);
  writeFileSync(join(root, 'public', 'covers', `${id}.svg`), out);
  await sharp(Buffer.from(resolveVars(out))).png().toFile(join(root, 'public', 'covers', 'social', `${id}.png`));
  console.log(`${id}.svg + social/${id}.png`);
}
