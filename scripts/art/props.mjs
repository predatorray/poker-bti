// Vector poker props for compose.mjs: a four-colour-deck playing card and casino chips.
export const SUIT_COLORS = { s: '#1b1240', h: '#e8203f', d: '#1479e0', c: '#0b8f4d' };

// Suit glyphs on a 100x100 box.
export const SUIT_PATHS = {
  s: 'M50 4C40 24 8 40 8 63c0 14 10 22 21 22 7 0 13-3 17-9-1 9-4 15-10 20h28c-6-5-9-11-10-20 4 6 10 9 17 9 11 0 21-8 21-22C92 40 60 24 50 4Z',
  h: 'M50 94C40 78 6 58 6 33 6 18 17 8 30 8c9 0 16 5 20 13C54 13 61 8 70 8c13 0 24 10 24 25 0 25-34 45-44 61Z',
  d: 'M50 3C60 21 74 37 88 50 74 63 60 79 50 97 40 79 26 63 12 50 26 37 40 21 50 3Z',
  c: 'M50 5a21 21 0 0 0-17 33A21 21 0 1 0 46 70c-1 11-4 19-10 25h28c-6-6-9-14-10-25a21 21 0 1 0 13-32A21 21 0 0 0 50 5Z',
};

export const suit = (s, x, y, size, fill, extra = '') =>
  `<path d="${SUIT_PATHS[s]}" fill="${fill}" transform="translate(${x - size / 2} ${y - size / 2}) scale(${size / 100})" ${extra}/>`;

// card: 'As', 'Th', or 'back'. 200x280.
export function cardSvg(card, backColor = '#4b2bd6') {
  const frame = '<rect x="1.5" y="1.5" width="197" height="277" rx="18" fill="#fff" stroke="#1b1240" stroke-width="3"/>';
  if (card === 'back') {
    let pips = '';
    for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++)
      pips += suit('shdc'[(r + c) % 4], 46 + c * 36, 50 + r * 36, 20, '#ffffff', 'opacity=".55"');
    return `<svg viewBox="0 0 200 280">${frame}<rect x="14" y="14" width="172" height="252" rx="10" fill="${backColor}"/>
      <rect x="22" y="22" width="156" height="236" rx="6" fill="none" stroke="#ffd23f" stroke-width="3"/>${pips}</svg>`;
  }
  const rank = card[0] === 'T' ? '10' : card[0];
  const s = card[1];
  const fill = SUIT_COLORS[s];
  const index = `<text x="36" y="62" text-anchor="middle" font-family="Dela Gothic One" font-size="${rank === '10' ? 44 : 54}"
      letter-spacing="${rank === '10' ? -5 : 0}" fill="${fill}">${rank}</text>${suit(s, 36, 92, 38, fill)}`;
  const crown = 'KQJ'.includes(rank)
    ? `<path d="M76 104 66 62l22 18 12-30 12 30 22-18-10 42Z" fill="#ffc22e" stroke="#1b1240" stroke-width="3" stroke-linejoin="round"/>` : '';
  return `<svg viewBox="0 0 200 280">${frame}${index}<g transform="rotate(180 100 140)">${index}</g>
    ${crown}${suit(s, 100, crown ? 156 : 142, crown ? 88 : 108, fill)}</svg>`;
}

const RX = 62, RY = 25, T = 15;
const pt = (a, r = 1, dy = 0) => `${(RX * r * Math.cos(a)).toFixed(1)} ${(RY * r * Math.sin(a) + dy).toFixed(1)}`;

// One chip with its top face centred on 0,0. `turn` rotates the edge stripes.
function chip(color, turn, top) {
  let stripes = '', face = '';
  const w = 0.2;
  const spot = color === '#f2eefc' ? '#1479e0' : '#fff'; // white chips need coloured edge spots
  for (let i = 0; i < 6; i++) {
    const a = turn + (i * Math.PI) / 3;
    const [lo, hi] = [Math.max(a - w, 0), Math.min(a + w, Math.PI)];
    if (lo < hi) stripes += `<path d="M${pt(lo)}A${RX} ${RY} 0 0 1 ${pt(hi)}L${pt(hi, 1, T)}A${RX} ${RY} 0 0 0 ${pt(lo, 1, T)}Z" fill="${spot}"/>`;
    if (top) face += `<path d="M${pt(a - w)}A${RX} ${RY} 0 0 1 ${pt(a + w)}L${pt(a + w, 0.74)}A${RX * 0.74} ${RY * 0.74} 0 0 0 ${pt(a - w, 0.74)}Z" fill="${spot}"/>`;
  }
  return `<path d="M${-RX} 0v${T}A${RX} ${RY} 0 0 0 ${RX} ${T}V0Z" fill="${color}" stroke="#1b1240" stroke-width="2.5"/>
    ${stripes}<path d="M${-RX} 0v${T}A${RX} ${RY} 0 0 0 ${RX} ${T}V0Z" fill="url(#chipShade)" stroke="#1b1240" stroke-width="2.5"/>
    <ellipse rx="${RX}" ry="${RY}" fill="${color}" stroke="#1b1240" stroke-width="2.5"/>${face}
    ${top ? `<ellipse rx="${RX * 0.62}" ry="${RY * 0.62}" fill="#fff" opacity=".92"/>
    <ellipse rx="${RX * 0.54}" ry="${RY * 0.54}" fill="none" stroke="${color}" stroke-width="2"/>
    <g transform="scale(1 .42)">${suit(top, 0, 0, 44, spot === '#fff' ? color : spot)}</g>` : ''}`;
}

export const CHIP_DEFS = `<linearGradient id="chipShade"><stop offset="0" stop-color="#1b1240" stop-opacity=".38"/>
  <stop offset=".3" stop-color="#fff" stop-opacity=".18"/><stop offset=".62" stop-color="#1b1240" stop-opacity="0"/>
  <stop offset="1" stop-color="#1b1240" stop-opacity=".42"/></linearGradient>`;

// A stack standing on x,y (centre of its base). `mess` shifts chips sideways.
export function stackSvg({ x, y, colors, suitKey, scale = 1, mess = 0, rand }) {
  const n = colors.length;
  const chips = colors.map((c, i) => {
    const dx = mess ? (rand() - 0.5) * mess : 0;
    return `<g transform="translate(${dx.toFixed(1)} ${-(i + 1) * T})">${chip(c, rand() * 2, i === n - 1 ? suitKey : '')}</g>`;
  }).join('');
  return `<g transform="translate(${x} ${y}) scale(${scale})"><ellipse cx="8" cy="5" rx="${RX + 10}" ry="${RY + 5}" fill="#1b1240" opacity=".35"/>${chips}</g>`;
}

// A chip seen from an angle while it flies through the air.
export function flyingChip(x, y, color, suitKey, rot, scale, squash = 0.62) {
  let stripes = '';
  for (let i = 0; i < 6; i++) stripes += `<path d="M-9-60h18v17h-18Z" fill="#fff" transform="rotate(${i * 60})"/>`;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${scale} ${scale * squash})">
    <circle cy="16" r="60" fill="#1b1240"/><path d="M-60 0v14a60 60 0 0 0 120 0V0Z" fill="${color}" stroke="#1b1240" stroke-width="3"/>
    <circle r="60" fill="${color}" stroke="#1b1240" stroke-width="3"/>${stripes}<circle r="38" fill="#fff"/>
    <circle r="33" fill="none" stroke="${color}" stroke-width="2.5"/>${suit(suitKey, 0, 0, 40, color)}</g>`;
}
