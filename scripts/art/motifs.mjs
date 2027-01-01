// Backdrop motifs, drawn behind the character. All sit in the top ~900 px of an 832x1216 scene.
import { suit } from './props.mjs';

const INK = '#1b1240';
const range = (n) => [...Array(n).keys()];

function burst(cx, cy, points, r1, r2, fill, rot = 0, sw = 6) {
  const d = range(points * 2).map((i) => {
    const r = i % 2 ? r2 : r1 * (0.88 + 0.12 * Math.cos(i * 2.4));
    const a = rot + (i * Math.PI) / points;
    return `${(cx + r * Math.cos(a)).toFixed(0)} ${(cy + r * Math.sin(a)).toFixed(0)}`;
  }).join('L');
  return `<path d="M${d}Z" fill="${fill}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>`;
}

const star = (x, y, r, fill = '#fff', o = 1) =>
  `<path d="M${x} ${y - r}Q${x + r * 0.14} ${y - r * 0.14} ${x + r} ${y}Q${x + r * 0.14} ${y + r * 0.14} ${x} ${y + r}Q${x - r * 0.14} ${y + r * 0.14} ${x - r} ${y}Q${x - r * 0.14} ${y - r * 0.14} ${x} ${y - r}Z" fill="${fill}" opacity="${o}"/>`;

const FLAME = 'M0 0C-70-10-84-90-40-150C-36-120-22-112-14-116C-30-190 10-240 34-280C34-220 84-190 86-120C98-132 100-150 98-166C130-100 110-6 44 0Z';
function flames(rand) {
  return range(9).map((i) => {
    const x = i * 104 - 40, s = 1.7 + rand() * 1.1 + Math.abs(i - 4) * 0.22;
    return `<g transform="translate(${x} 960) scale(${s})"><path d="${FLAME}" fill="#ff5a1f" stroke="${INK}" stroke-width="3"/>
      <path d="${FLAME}" fill="#ffb400" transform="translate(9 0) scale(.66)"/><path d="${FLAME}" fill="#fff3b0" transform="translate(16 0) scale(.36)"/></g>`;
  }).join('');
}

const write = (x, y, size, rot, str, o = 0.85, fill = '#fff') =>
  `<text x="${x}" y="${y}" font-family="Dela Gothic One" font-size="${size}" fill="${fill}" opacity="${o}" transform="rotate(${rot} ${x} ${y})">${str}</text>`;
const FORMULAS = [[36, 110, 46, -8, 'EV = +2.4'], [560, 96, 42, 7, 'MDF 67%'], [24, 330, 36, -5, '9 outs'], [640, 300, 38, 6, '33% pot'],
  [20, 560, 38, 5, '4 : 1'], [660, 540, 44, -7, '35%']];

const cloud = (x, y, s, fill) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-120 40a46 46 0 0 1 6-91 62 62 0 0 1 112-22 54 54 0 0 1 90 32 42 42 0 0 1 22 81Z"
  fill="${fill}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-96-14a34 34 0 0 1 30-22M-38-58a44 44 0 0 1 40-16" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7"/></g>`;
const rain = (rand, n) => range(n).map(() => {
  const x = rand() * 860, y = 120 + rand() * 780;
  return `<path d="M${x} ${y}l-9 46" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>`;
}).join('');

const panel = (x, y, w, h, body) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="16" fill="${INK}" opacity=".82"/>
  <rect width="${w}" height="${h}" rx="16" fill="none" stroke="#7df3ff" stroke-width="4"/>${body}</g>`;
const bars = (vals, w, h) => vals.map((v, i) => `<rect x="${18 + i * ((w - 36) / vals.length)}" y="${h - 18 - v}" width="${(w - 36) / vals.length - 8}" height="${v}" rx="4" fill="${['#7df3ff', '#ffd23f', '#ff6b8b'][i % 3]}"/>`).join('');
const line = (pts) => `<polyline points="${pts}" fill="none" stroke="#7dffb0" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`;
const rangeGrid = (x, y, cell) => `<g transform="translate(${x} ${y})">${range(49).map((i) => {
  const r = Math.floor(i / 7), c = i % 7;
  return `<rect x="${c * cell}" y="${r * cell}" width="${cell - 4}" height="${cell - 4}" rx="4" fill="${r + c < 4 ? '#ffd23f' : r + c < 7 ? '#7df3ff' : '#fff'}" opacity="${r + c < 7 ? 0.9 : 0.3}"/>`;
}).join('')}</g>`;

const MOTIFS = {
  circuit: () => `<g fill="none" stroke="#fff" stroke-width="5" opacity=".8">${[[0, 180, 150, 90], [0, 420, 110, -70], [0, 660, 130, 80]].map(([x, y, w, k]) =>
    `<path d="M${x} ${y}h${w}l${Math.abs(k) / 2} ${k / 2}v${k}"/><path d="M${832 - x} ${y + 40}h-${w}l-${Math.abs(k) / 2} ${k / 2}v${k}"/>`).join('')}</g>
    ${[[195, 315], [145, 315], [170, 780], [637, 355], [687, 355], [662, 820]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#7df3ff" stroke="${INK}" stroke-width="4"/>`).join('')}
    ${rangeGrid(28, 40, 24)}${rangeGrid(640, 40, 24)}`,
  quant: (f, r) => flames(r) + FORMULAS.slice(0, 4).map((a) => write(...a)).join(''),
  scope: () => `<g fill="none" stroke="#fff" stroke-width="7" opacity=".9"><circle cx="416" cy="390" r="330"/><circle cx="416" cy="390" r="240" stroke-width="4" stroke-dasharray="18 14"/>
    <path d="M416 10v130M416 640v130M36 390h130M666 390h130"/></g>${range(24).map((i) => `<path d="M416 60v${i % 6 ? 16 : 30}" stroke="#fff" stroke-width="5" transform="rotate(${i * 15} 416 390)"/>`).join('')}`,
  hero: () => burst(416, 400, 16, 520, 350, '#ffd23f', 0.1) + burst(416, 400, 16, 420, 290, '#fff', 0.25, 0),
  formulas: () => FORMULAS.map((a) => write(...a)).join(''),
  rain: (f, r) => cloud(160, 130, 1.1, '#cfe3ea') + cloud(690, 110, 1, '#e6f1f4') + rain(r, 46),
  halo: () => `<circle cx="416" cy="360" r="330" fill="#ffd23f" stroke="${INK}" stroke-width="6"/><circle cx="416" cy="360" r="270" fill="#ffe88a"/>
    ${range(16).map((i) => `<path d="M416-30q26 40 0 74q-26-34 0-74Z" fill="#fff" stroke="${INK}" stroke-width="4" transform="rotate(${i * 22.5} 416 360)"/>`).join('')}`,
  storm: (f, r) => rain(r, 60) + cloud(300, 120, 1.7, '#8f86c9') + cloud(610, 110, 1.4, '#aaa2de')
    + `<path d="M92 330l-56 130h50l-38 120 118-164h-56l44-86Z" fill="#ffd23f" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`,
  hud: () => panel(24, 60, 210, 170, bars([40, 96, 64, 118, 84], 210, 170)) + panel(600, 90, 208, 150, line('18,120 60,84 96,98 134,52 188,24'))
    + panel(20, 470, 170, 150, line('16,40 50,90 88,64 124,112 154,76')) + panel(650, 470, 160, 180, bars([50, 110, 80, 130], 160, 180)),
  inferno: (f, r) => flames(r) + range(16).map(() => `<circle cx="${r() * 832}" cy="${r() * 560}" r="${4 + r() * 9}" fill="#ffd23f"/>`).join(''),
  sunset: () => `<circle cx="416" cy="420" r="350" fill="#ffb400" stroke="${INK}" stroke-width="6"/><circle cx="416" cy="420" r="290" fill="#ffd968"/>
    <path d="M-10 960V690h110v-80h130v80h90v270ZM842 960V640H730v-70H600v110h-80v280Z" fill="#a3143a" stroke="${INK}" stroke-width="5"/>`,
  explosion: () => burst(416, 430, 18, 640, 400, '#ff8a00', 0.05) + burst(416, 430, 16, 510, 330, '#ffd23f', 0.2) + burst(416, 430, 14, 400, 270, '#fff', 0.1, 0),
  blackboard: () => `<rect x="40" y="50" width="752" height="690" rx="18" fill="#c98a4b" stroke="${INK}" stroke-width="6"/><rect x="66" y="76" width="700" height="638" rx="8" fill="#14523f"/>
    ${write(84, 140, 33, -3, 'pot odds', 0.9)}${write(560, 150, 42, 3, '3 : 1', 0.9)}${write(90, 330, 40, -3, 'call', 0.9, '#ffd23f')}${write(600, 300, 40, 4, 'call', 0.9, '#ffd23f')}
    ${write(84, 520, 40, 4, 'call?', 0.9, '#ff9db0')}${write(610, 500, 40, -4, 'call!', 0.9, '#7df3ff')}`,
  galaxy: (f, r) => `<circle cx="416" cy="390" r="360" fill="#2a1466" stroke="${INK}" stroke-width="6"/>
    ${range(5).map((i) => `<ellipse cx="416" cy="390" rx="${330 - i * 52}" ry="${118 - i * 18}" fill="${['#5b2bd6', '#8a3ffc', '#d94fd8', '#ff8ad0', '#fff'][i]}" opacity="${0.5 + i * 0.1}" transform="rotate(-24 416 390)"/>`).join('')}
    ${range(34).map(() => star(r() * 832, r() * 820, 7 + r() * 24, r() > 0.6 ? '#ffd23f' : '#fff')).join('')}`,
  ocean: () => `<circle cx="738" cy="330" r="84" fill="#ffd23f" stroke="${INK}" stroke-width="6"/>${[[560, '#8fe0ff'], [660, '#4cc3ff'], [770, '#1e9bff']].map(([y, c], k) =>
    `<path d="M-60 ${y}${range(8).map(() => 'q32-52 64 0t64 0').join('')}V1000H-60Z" fill="${c}" stroke="${INK}" stroke-width="5" transform="translate(${-k * 34} 0)"/>`).join('')}
    ${[[96, 480, 1, -28], [752, 540, -0.85, -24]].map(([x, y, s, rot]) => `<g transform="translate(${x} ${y}) scale(${s} ${Math.abs(s)}) rotate(${rot})"><path d="M-62 0q-38-30-44-40 2 40 0 80 8-12 44-40Z" fill="#ff8a00" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M-70 0Q-10-58 66 0Q-10 58-70 0Z" fill="#ff6b2c" stroke="${INK}" stroke-width="5"/><path d="M-8-29q16 29 0 58" stroke="#fff" stroke-width="9" fill="none"/><circle cx="38" cy="-6" r="6" fill="${INK}"/></g>`).join('')}`,
  party: (f, r) => burst(416, 420, 20, 560, 410, '#ffd23f', 0.12) + range(44).map(() => {
    const x = r() * 832, y = r() * 860, c = ['#ff3b5c', '#12b76a', '#8a3ffc', '#fff', '#1e9bff'][Math.floor(r() * 5)];
    return `<rect x="${x}" y="${y}" width="26" height="12" rx="3" fill="${c}" stroke="${INK}" stroke-width="2.5" transform="rotate(${r() * 180} ${x} ${y})"/>`;
  }).join(''),
};

export const motif = (name, fam, rand) => MOTIFS[name](fam, rand) + (name === 'galaxy' ? suit(fam.suit, 90, 120, 60, '#fff') : '');
