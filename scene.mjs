// Draws the Bosphorus scene. `node scene.mjs` writes the README banners and fills index.html.
import fs from 'node:fs';

const PAL = {
  day: { s1:'#63bccd', s2:'#bfe3df', s3:'#ffe9c9', sun:'#fffaf0', hill1:'#a5d3cf', hill2:'#7fbcb9', b1:'#e07a52', b2:'#f7e6cb', b3:'#2a8287', b4:'#eba78c', shade:'#0b3b45', roof:'#b9502f', win:'#2f5f68', dome:'#5f9ea0', stone:'#efd9b8', steel:'#c8412f', cable:'#8f3a2e', w1:'#2a93a0', w2:'#0d5866', glint:'#d6f3ee', ink:'#08303a', hull:'#ffffff', hull2:'#17333b', gull:'#ffffff' },
  night: { s1:'#06212c', s2:'#17545d', s3:'#f2946a', sun:'#ffe3b8', hill1:'#2f656a', hill2:'#1f4d54', b1:'#1b3f49', b2:'#24505a', b3:'#143640', b4:'#2b5a62', shade:'#031319', roof:'#0f2c35', win:'#ffd68a', dome:'#1a4650', stone:'#2f6068', steel:'#ef7f5b', cable:'#c8674c', w1:'#1d5c65', w2:'#041a22', glint:'#ffb98a', ink:'#fff3e2', hull:'#f6ead8', hull2:'#0a1f27', gull:'#cfe3e2' },
};
const v = (k) => `var(--${k})`;
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const n = (x) => +x.toFixed(1);
const SEA = 330;

function building(x, w, h, col) {
  const y = SEA - h; let s = `<path fill="${v(col)}" d="M${x} ${SEA}V${y}h${w}V${SEA}z"/><path fill="${v('shade')}" opacity=".2" d="M${n(x + w * .68)} ${SEA}V${y}h${n(w * .32)}V${SEA}z"/>`;
  if (rnd() < .55) s += `<path fill="${v('roof')}" d="M${x - 2} ${y}l${n(w / 2 + 2)} -${n(6 + w * .16)}l${n(w / 2 + 2)} ${n(6 + w * .16)}z"/>`;
  else s += `<path fill="${v('roof')}" d="M${x - 1} ${y}h${w + 2}v4h-${w + 2}z"/>`;
  const cols = Math.max(2, Math.floor((w - 6) / 9)), gap = (w - cols * 4) / (cols + 1);
  let d = '', tw = '';
  for (let yy = y + 11; yy < SEA - 12; yy += 12) for (let c = 0; c < cols; c++) {
    if (rnd() < .28) continue;
    const p = `M${n(x + gap + c * (4 + gap))} ${n(yy)}h4v6h-4z`; if (rnd() < .07) tw += p; else d += p;
  }
  return s + `<path fill="${v('win')}" d="${d}"/>` + (tw ? `<path class="tw" style="animation-delay:-${n(rnd() * 9)}s" fill="${v('win')}" d="${tw}"/>` : '');
}
function row(from, to, lo, hi) {
  let s = '', x = from, k = Math.floor(rnd() * 4); const cs = ['b1', 'b2', 'b3', 'b4'];
  while (x < to) { const w = Math.round(22 + rnd() * 20); k = (k + 1 + Math.floor(rnd() * 3)) % 4; s += building(x, w, Math.round(lo + rnd() * (hi - lo)), cs[k]); x += w; }
  return s;
}
function mosque(cx, base, r, c = 'stone') {
  const dome = (x, y, q) => `M${n(x - q)} ${y}a${q} ${n(q * .86)} 0 0 1 ${2 * q} 0z`;
  const min = (x, h) => `<path fill="${v(c)}" d="M${n(x - 2.6)} ${base}V${base - h}h5.2V${base}z"/><path fill="${v(c)}" d="M${n(x - 4.4)} ${n(base - h * .72)}h8.8v3.4h-8.8z"/><path fill="${v('dome')}" d="M${n(x - 3.2)} ${base - h}L${x} ${base - h - 17}l3.2 17z"/>`;
  return min(cx - r * 2, r * 3.1) + min(cx + r * 2, r * 3.1) +
    `<path fill="${v(c)}" d="M${cx - r * 1.65} ${base}v-${n(r * .8)}h${r * 3.3}v${n(r * .8)}z"/>` +
    `<path fill="${v('dome')}" d="${dome(cx - r * 1.1, n(base - r * .8), n(r * .5))}${dome(cx + r * 1.1, n(base - r * .8), n(r * .5))}"/>` +
    `<path fill="${v(c)}" d="M${cx - r} ${base - n(r * .8)}v-${n(r * .45)}h${2 * r}v${n(r * .45)}z"/>` +
    `<path fill="${v('dome')}" d="${dome(cx, n(base - r * 1.25), r)}"/><path fill="${v('shade')}" opacity=".16" d="M${cx} ${n(base - r * 2.11)}a${r} ${n(r * .86)} 0 0 1 ${r} ${n(r * .86)}h-${n(r * .55)}q0 -${n(r * .5)} -${n(r * .45)} -${n(r * .86)}z"/>` +
    `<path stroke="${v('dome')}" stroke-width="1.6" d="M${cx} ${n(base - r * 2.1)}v-9"/>`;
}
function galata(cx) {
  const b = SEA - 40, w = 19;
  return `<path fill="${v('stone')}" d="M${cx - w - 2} ${SEA}L${cx - w} ${b - 92}h${2 * w}L${cx + w + 2} ${SEA}z"/><path fill="${v('shade')}" opacity=".18" d="M${cx + 6} ${SEA}V${b - 92}h${w - 6}l2 132z"/>` +
    `<path fill="${v('stone')}" d="M${cx - w - 5} ${b - 92}h${2 * w + 10}v-7h-${2 * w + 10}z"/><path fill="${v('stone')}" d="M${cx - w + 1} ${b - 99}h${2 * w - 2}v-19h-${2 * w - 2}z"/>` +
    `<path fill="${v('roof')}" d="M${cx - w - 2} ${b - 118}L${cx} ${b - 166}L${cx + w + 2} ${b - 118}z"/><path stroke="${v('roof')}" stroke-width="2" d="M${cx} ${b - 164}v-14"/>` +
    `<path fill="${v('win')}" d="${[-13, -5, 3, 11].map((d) => `M${cx + d} ${b - 104}v-6a2.5 2.5 0 0 1 5 0v6z`).join('')}${[-60, -32, -4].map((d) => `M${cx - 8} ${b + d}h5v9h-5zM${cx + 4} ${b + d}h5v9h-5z`).join('')}"/>`;
}
function bridge() {
  const L = 800, R = 1110, top = 128, deck = 268; let s = '', h = '';
  const cable = (x) => { const t = (x - (L + R) / 2) / ((R - L) / 2); return deck - 14 - (deck - 14 - top) * t * t; };
  for (let x = L + 15; x < R; x += 15.5) h += `M${n(x)} ${n(cable(x))}V${deck}`;
  for (let i = 1; i < 9; i++) { h += `M${n(L - i * 15.5)} ${n(top + (deck - top) * (i / 9))}V${deck}`; h += `M${n(R + i * 15.5)} ${n(top + (deck - top) * (i / 9))}V${deck}`; }
  s += `<path stroke="${v('cable')}" stroke-width="1" opacity=".75" d="${h}"/>`;
  s += `<path fill="none" stroke="${v('cable')}" stroke-width="3" d="M${L - 140} ${deck}L${L} ${top}Q${(L + R) / 2} ${2 * (deck - 14) - top} ${R} ${top}L${R + 140} ${deck}"/>`;
  s += `<path fill="${v('steel')}" d="M600 ${deck}H1280v7H600z"/><path fill="${v('shade')}" opacity=".35" d="M600 ${deck + 5}H1280v3H600z"/>`;
  for (const x of [L, R]) s += `<path fill="${v('steel')}" d="M${x - 9} ${SEA + 8}V${top - 6}h6V${SEA + 8}zM${x + 3} ${SEA + 8}V${top - 6}h6V${SEA + 8}zM${x - 9} ${top + 2}h18v6h-18zM${x - 9} ${top + 58}h18v6h-18zM${x - 9} ${deck + 24}h18v6h-18z"/><path fill="${v('stone')}" d="M${x - 17} ${SEA + 10}h34v-11h-34z"/>`;
  return s;
}
const ferry = `<g class="ferry"><path fill="${v('shade')}" opacity=".3" d="M4 44q70 12 152 0l-10 9H18z"/><path fill="${v('hull')}" d="M22 8h104v12H22zM10 20h132v13H10z"/><path fill="${v('hull2')}" d="M0 31h158l-14 15H15z"/><path fill="${v('steel')}" d="M2 33.500h153l-2 2.500H4z"/><path fill="${v('win')}" d="${Array.from({ length: 13 }, (_, i) => `M${17 + i * 9.4} 23h6v5h-6z`).join('')}${Array.from({ length: 10 }, (_, i) => `M${28 + i * 9.4} 11h6v5h-6z`).join('')}"/><path fill="${v('hull')}" d="M34 1h20v7H34z"/><path fill="#f3b63f" d="M74 -14h15V8H74z"/><path fill="${v('hull2')}" d="M74 -14h15v6H74z"/></g>`;
const gull = (x, y, s, d) => `<path class="gull" style="animation-delay:-${d}s" fill="none" stroke="${v('gull')}" stroke-width="2.200" stroke-linecap="round" d="M${x} ${y}q${6 * s} -${7 * s} ${11 * s} 0q${5 * s} -${7 * s} ${11 * s} 0"/>`;

function scene() {
  seed = 7; let g = '';
  for (let i = 0; i < 46; i++) { const y = SEA + 14 + rnd() * 100, w = 14 + rnd() * 60 * (y - SEA) / 60; g += `M${n(rnd() * 1280)} ${n(y)}h${n(w)}`; }
  let refl = ''; for (let i = 0; i < 9; i++) { const w = 34 + i * 9; refl += `M${n(965 - w / 2 + (i % 2 ? 7 : -7))} ${SEA + 8 + i * 11}h${w}`; }
  return `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${v('s1')}"/><stop offset=".58" stop-color="${v('s2')}"/><stop offset="1" stop-color="${v('s3')}"/></linearGradient><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${v('w1')}"/><stop offset="1" stop-color="${v('w2')}"/></linearGradient></defs>` +
    `<path fill="url(#sky)" d="M0 -400H1280V${SEA}H0z"/><circle cx="965" cy="212" r="46" fill="${v('sun')}"/>` +
    `<path fill="${v('hill1')}" d="M0 ${SEA}V262Q120 226 260 250T560 244T840 262T1090 236T1280 252V${SEA}z"/><path fill="${v('hill2')}" d="M0 ${SEA}V286Q170 258 330 282T700 284Q800 306 880 316T1040 312Q1160 262 1280 280V${SEA}z"/>` +
    mosque(250, 268, 26) + bridge() +
    row(-10, 500, 44, 104) + galata(560) + row(588, 742, 30, 70) + row(1148, 1290, 34, 92) + row(494, 536, 34, 60) +
    `<path fill="${v('shade')}" opacity=".5" d="M0 ${SEA - 4}H752l14 8H0zM1140 ${SEA - 4}H1280v8H1128z"/>` +
    `<path fill="url(#sea)" d="M0 ${SEA}H1280V440H0z"/><path stroke="${v('sun')}" stroke-width="3" stroke-linecap="round" opacity=".7" d="${refl}"/><path stroke="${v('glint')}" stroke-width="1.600" stroke-linecap="round" opacity=".35" d="${g}"/>` +
    ferry + gull(690, 92, 1, 0) + gull(728, 110, .7, 2) + gull(652, 124, .6, 4);
}
const MOTION = `.ferry{transform:translate(610px,352px);animation:f 90s linear infinite}@keyframes f{0%{transform:translate(610px,352px)}38%{transform:translate(1300px,352px)}38.010%{transform:translate(-180px,352px)}100%{transform:translate(610px,352px)}}.gull{animation:g 7s ease-in-out infinite}@keyframes g{50%{transform:translate(10px,-7px)}}.tw{animation:t 9s steps(1) infinite}@keyframes t{0%{opacity:1}55%{opacity:.15}80%{opacity:1}}@media(prefers-reduced-motion:reduce){.ferry,.gull,.tw{animation:none}}`;
const vars = (p) => Object.entries(PAL[p]).map(([k, c]) => `--${k}:${c}`).join(';');

const here = new URL('.', import.meta.url).pathname;
const font = fs.readFileSync(here + 'assets/name.woff2').toString('base64');
const out = process.argv[2];
if (out) for (const p of ['day', 'night']) fs.writeFileSync(`${out}/bosphorus-${p}.svg`,
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 440" role="img" aria-label="Eren Özdemir, DevOps and backend engineer in İstanbul. A drawing of the Bosphorus."><style>@font-face{font-family:N;src:url(data:font/woff2;base64,${font})}:root{${vars(p)}}text{font-family:N,system-ui,sans-serif;fill:var(--ink)}${MOTION}</style>${scene()}<text x="60" y="98" font-size="68" letter-spacing="-1.500">Eren Özdemir</text><text x="63" y="138" font-size="25">DevOps and backend engineer in İstanbul</text></svg>`);
const tpl = fs.readFileSync(here + 'index.src.html', 'utf8');
fs.writeFileSync(here + 'index.html', tpl.replace('/*DAY*/', vars('day')).replaceAll('/*NIGHT*/', vars('night')).replace('/*MOTION*/', MOTION).replace('<!--SCENE-->', scene()));
