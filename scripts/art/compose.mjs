// Composite each cut-out character with a vector backdrop, a poker table, exactly two hole
// cards and real casino chips. Needs Playwright's Chromium (npm run e2e:install).
//
// usage: node scripts/art/compose.mjs [CODE ...]
// -> src/assets/types/<CODE>.webp (832x1216), src/assets/types/thumbs/<CODE>.webp (416x608),
//    src/assets/hero/<CODE>.webp for the characters listed in scenes.json "hero"
import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CHIP_DEFS, cardSvg, flyingChip, stackSvg, suit } from './props.mjs';
import { motif } from './motifs.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const W = 832, H = 1216;
const { families, scenes, hero } = JSON.parse(fs.readFileSync(path.join(HERE, 'scenes.json'), 'utf8'));

// Small seeded generator so a re-run gives the same picture.
function seeded(str) {
  let h = 2166136261;
  for (const ch of str) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507) + 0x6d2b79f5 | 0;
    return ((h ^ (h >>> 13)) >>> 0) / 4294967296;
  };
}

const CHIP = { w: '#f2eefc', r: '#e8203f', b: '#1479e0', g: '#0b8f4d', k: '#2b2150', p: '#8a3ffc', y: '#ffb400' };
const dataUrl = (file, mime) => `data:${mime};base64,${fs.readFileSync(file).toString('base64')}`;
const FONT = dataUrl(
  path.join(ROOT, 'node_modules/@fontsource/dela-gothic-one/files/dela-gothic-one-latin-400-normal.woff2'), 'font/woff2');

function checkHand(code, cards) {
  if (cards.length !== 2) throw new Error(`${code}: a hold'em hand has exactly two cards`);
  if (cards[0] !== 'back' && cards[0] === cards[1]) throw new Error(`${code}: duplicate card ${cards[0]}`);
}

function sceneHtml(code) {
  const sc = scenes[code];
  checkHand(code, sc.cards);
  const fam = families[code.slice(0, 2)];
  const rand = seeded(code);
  const cx = 416, cy = 430;
  let rays = '';
  for (let i = 0; i < 18; i++) {
    const a = (i * Math.PI * 2) / 18 + 0.06, b = a + Math.PI / 18;
    rays += `<path d="M${cx} ${cy}L${cx + 1400 * Math.cos(a)} ${cy + 1400 * Math.sin(a)}L${cx + 1400 * Math.cos(b)} ${cy + 1400 * Math.sin(b)}Z"/>`;
  }
  let pattern = '';
  for (let r = 0; r < 9; r++) for (let c = 0; c < 7; c++)
    pattern += suit(fam.suit, 20 + c * 138 + (r % 2) * 69, 40 + r * 120, 34, '#fff', 'opacity=".16"');

  const stacks = sc.stacks.map((s) => stackSvg({
    ...s, colors: [...s.chips].map((k) => CHIP[k]), suitKey: fam.suit, rand, scale: s.scale ?? 1.15,
  })).join('');
  const flying = (sc.flying ?? []).map(([x, y, k, rot, scale]) => flyingChip(x, y, CHIP[k], fam.suit, rot, scale)).join('');
  const [k1, k2] = sc.cards;
  const at = sc.cardsAt ?? [416, 1060];
  const c = sc.char ?? {};
  const scale = c.scale ?? 1;

  return `<!doctype html><style>
  @font-face{font-family:"Dela Gothic One";src:url(${FONT})}
  *{margin:0;box-sizing:border-box} body{width:${W}px;height:${H}px;overflow:hidden;position:relative;background:${fam.bg}}
  .layer{position:absolute;inset:0;width:${W}px;height:${H}px}
  .char{position:absolute;left:${(W - W * scale) / 2 + (c.dx ?? 0)}px;top:${c.dy ?? 0}px;width:${W * scale}px;
    filter:saturate(1.28) contrast(1.04) drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(14px 12px 0 ${fam.deep}66)}
  .hand{position:absolute;left:${at[0]}px;top:${at[1]}px;width:0;height:0;perspective:900px}
  .card{position:absolute;width:186px;left:-93px;top:-130px;filter:drop-shadow(5px 9px 3px rgba(20,8,50,.5))}
  .card svg{display:block;width:100%}
  .one{transform:translateX(-66px) rotateX(38deg) rotate(-11deg)} .two{transform:translateX(66px) rotateX(38deg) rotate(9deg)}
  </style>
  <svg class="layer" viewBox="0 0 ${W} ${H}"><defs>
      <radialGradient id="glow" cx="50%" cy="34%" r="62%"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".45" stop-color="${fam.light}" stop-opacity=".55"/><stop offset="1" stop-color="${fam.bg}" stop-opacity="0"/></radialGradient></defs>
    <g fill="${fam.light}" opacity=".42">${rays}</g>${pattern}<rect width="${W}" height="${H}" fill="url(#glow)"/>
    ${motif(sc.motif, fam, rand)}</svg>
  <img class="char" src="${dataUrl(path.join(HERE, 'cutouts', `${code}.webp`), 'image/webp')}">
  <svg class="layer" viewBox="0 0 ${W} ${H}"><defs>${CHIP_DEFS}
      <radialGradient id="felt" cx="50%" cy="20%" r="85%"><stop offset="0" stop-color="${fam.felt}"/><stop offset="1" stop-color="${fam.deep}"/></radialGradient>
      <linearGradient id="rail" x2="0" y2="1"><stop offset="0" stop-color="#a8552f"/><stop offset=".22" stop-color="#8a3f22"/><stop offset="1" stop-color="#4a1d12"/></linearGradient></defs>
    <path d="M-40 1216V960Q416 830 872 960V1216Z" fill="#1b1240" opacity=".28" transform="translate(0 -12)"/>
    <path d="M-40 1230V962Q416 836 872 962V1230Z" fill="url(#rail)" stroke="#1b1240" stroke-width="5"/>
    <path d="M-40 974Q416 850 872 974" fill="none" stroke="#e9a47c" stroke-width="5" opacity=".75"/>
    <path d="M-40 1230V1008Q416 884 872 1008V1230Z" fill="url(#felt)" stroke="#1b1240" stroke-width="5"/>
    <path d="M-40 1044Q416 920 872 1044" fill="none" stroke="#fff" stroke-width="3" opacity=".4"/>
    ${stacks}</svg>
  <div class="hand"><div class="card one">${cardSvg(k1, fam.deep)}</div><div class="card two">${cardSvg(k2, fam.deep)}</div></div>
  <svg class="layer" viewBox="0 0 ${W} ${H}">${flying}</svg>`;
}

async function toWebp(page, png, width, file, quality) {
  const b64 = await page.evaluate(async ([src, width, quality]) => {
    const img = new Image();
    img.src = src;
    await img.decode();
    const c = Object.assign(document.createElement('canvas'), { width, height: Math.round((img.height * width) / img.width) });
    const g = c.getContext('2d');
    g.imageSmoothingQuality = 'high';
    g.drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL('image/webp', quality).split(',')[1];
  }, [png, width, quality]);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, Buffer.from(b64, 'base64'));
}

const only = process.argv.slice(2);
const codes = Object.keys(scenes).filter((c) => (!only.length || only.includes(c))
  && fs.existsSync(path.join(HERE, 'cutouts', `${c}.webp`)));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H } });
const out = path.join(ROOT, 'src/assets');
for (const code of codes) {
  await page.setContent(sceneHtml(code), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const png = `data:image/png;base64,${(await page.screenshot()).toString('base64')}`;
  await toWebp(page, png, W, path.join(out, 'types', `${code}.webp`), 0.86);
  await toWebp(page, png, W / 2, path.join(out, 'types/thumbs', `${code}.webp`), 0.82);
  if (hero.includes(code)) {
    await toWebp(page, dataUrl(path.join(HERE, 'cutouts', `${code}.webp`), 'image/webp'), 560,
      path.join(out, 'hero', `${code}.webp`), 0.86);
  }
  console.log('composed', code, scenes[code].cards.join(' '));
}
await browser.close();
