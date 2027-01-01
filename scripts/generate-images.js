/* eslint-disable */
// Regenerates the committed images that derive from other files:
//   - social cards (public/og/<lang>/*.jpg), from the artwork, type names, and the
//     titles in content/learn
//   - PNG/ICO icons, from public/favicon.svg
// Run it by hand after changing any of those: `npm run images`, or only the cards whose
// name starts with something: `npm run images -- learn-pot-odds`. Needs Playwright's
// Chromium. The artwork itself is drawn by scripts/art.

const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { chromium } = require('@playwright/test');
const bundle = require('./bundle');

const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const CACHE_DIR = path.join(ROOT, 'node_modules/.cache/poker-bti');

const HERO = ['NCVI', 'NSGI', 'MSGT', 'MCVI', 'NSGT'];

const fileUrl = (relative) => pathToFileURL(path.join(ROOT, relative)).href;
const escape = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const FONTS = [
  'dela-gothic-one/latin.css',
  'm-plus-rounded-1c/latin-700.css',
  'm-plus-rounded-1c/latin-800.css',
  'noto-sans-sc/700.css',
  'noto-sans-sc/900.css',
  'noto-sans-tc/700.css',
  'noto-sans-tc/900.css',
];

const page = (theme, htmlLang, css, inner) => `<!doctype html><html lang="${htmlLang}"><meta charset="utf-8">
<link rel="stylesheet" href="${fileUrl('src/index.css')}">
${FONTS.map((f) => `<link rel="stylesheet" href="${fileUrl(`node_modules/@fontsource/${f}`)}">`).join('\n')}
<style>
  * { box-sizing: border-box; margin: 0; }
  body {
    width: 1200px; height: 630px; position: relative; overflow: hidden; color: ${theme.INK};
    font: 700 30px/1.45 "M PLUS Rounded 1c", var(--chinese-display-font), sans-serif; font-synthesis: none;
  }
  h1 { font: 900 64px/1.15 ${theme.DISPLAY_FONT}; }
  ${css}
</style><body>${inner}</body>`;

function typeCard({ theme, htmlLang, t, code, family }) {
  const { name, tagline } = t.types[code];
  const chips = code
    .split('')
    .map((letter, i) => `<span style="background:${theme.AXIS_COLORS[i]}"><b>${letter}</b></span>`)
    .join('');
  return page(
    theme,
    htmlLang,
    `body { background: repeating-conic-gradient(from 3deg at 22% 46%, ${family.bg} 0 10deg, color-mix(in srgb, ${family.bg}, #fff 14%) 10deg 20deg); }
     .card { position: absolute; left: 64px; top: 38px; width: 378px; padding: 11px; background: #fff; border-radius: 24px;
             box-shadow: 0 12px 0 ${family.deep}; transform: rotate(-2.5deg); }
     .card img { display: block; width: 100%; border-radius: 14px; }
     .text { position: absolute; left: 500px; right: 52px; top: 50%; transform: translateY(-50%); padding: 44px 48px 48px;
             background: #fff; border-radius: 28px; box-shadow: 0 12px 0 ${family.deep}; }
     .brand { font-size: 24px; font-weight: 800; color: ${family.deep}; }
     h1 { margin-top: 10px; }
     .chips { display: flex; gap: 12px; margin-top: 24px; }
     .chips span { width: 76px; height: 76px; border-radius: 50%; display: grid; place-items: center; border: 4px solid ${theme.INK}; }
     .chips b { width: 52px; height: 52px; border-radius: 50%; background: #fff; display: grid; place-items: center; font: 900 26px/1 ${theme.DISPLAY_FONT}; }
     p { margin-top: 24px; }`,
    `<div class="card"><img src="${fileUrl(`src/assets/types/${code}.webp`)}"></div>
     <div class="text">
       <div class="brand">${escape(`${t.app_title} · ${t.social_card_heading}`)}</div>
       <h1>${escape(name)}</h1>
       <div class="chips">${chips}</div>
       <p>${escape(tagline)}</p>
     </div>`,
  );
}

function homeCard({ theme, htmlLang, t }) {
  return page(
    theme,
    htmlLang,
    `body { background: repeating-conic-gradient(from 4deg at 50% 46%, ${theme.GOLD} 0 10deg, #ffe078 10deg 20deg); }
     .players { position: absolute; inset: 24px 0 auto; display: flex; justify-content: center; align-items: flex-end; height: 370px; }
     .players img { height: 350px; margin: 0 -6px; position: relative;
                    filter: drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 -3px 0 #fff); }
     .players img:nth-child(3) { height: 380px; z-index: 1; }
     .table { position: absolute; z-index: 2; left: 50%; top: 318px; width: 1500px; height: 1300px; transform: translateX(-50%);
              border-radius: 50% / 24%; border: 5px solid ${theme.INK}; background: radial-gradient(ellipse at 50% 8%, #16a567, ${theme.FELT} 30%, ${theme.FELT_DEEP} 75%);
              box-shadow: inset 0 0 0 18px #8a3f22, inset 0 0 0 23px ${theme.INK}; }
     .text { position: absolute; z-index: 3; left: 0; right: 0; top: 376px; text-align: center; color: #fff; }
     h1 { font-size: 104px; line-height: 1; text-shadow: 0 7px 0 ${theme.INK}; -webkit-text-stroke: 3px ${theme.INK}; paint-order: stroke fill; }
     .sub { margin-top: 20px; font-size: 38px; font-weight: 800; color: ${theme.GOLD}; }
     .note { margin-top: 2px; font-size: 26px; }`,
    `<div class="players">${HERO.map((c) => `<img src="${fileUrl(`src/assets/hero/${c}.webp`)}">`).join('')}</div>
     <div class="table"></div>
     <div class="text">
       <h1>${escape(t.app_title)}</h1>
       <div class="sub">${escape(t.social_card_heading)}</div>
       <div class="note">${escape(t.home_footnote)}</div>
     </div>`,
  );
}

const SUITS = { s: ['spade', '♠'], h: ['heart', '♥'], d: ['diamond', '♦'], c: ['club', '♣'] };
const SUIT_COLORS = { s: '#1b1240', h: '#e8203f', d: '#1479e0', c: '#0b8f4d' };

// Decoration for guides and sections: a good hand in the section's own suit.
const FAN = { spade: 'As Ks Qs', heart: 'Ah Kh Qh', diamond: 'Ad Kd Qd', club: 'Ac Kc Qc', none: 'As Kh Qd' };

/** Guides and section pages: the title beside three fanned cards. */
function sectionCard({ theme, htmlLang, t, section, title, note }) {
  const cards = FAN[section.suit || 'none'].split(' ').map((card, i) => {
    const suit = card.slice(-1);
    return `<div class="playing" style="color:${SUIT_COLORS[suit]}; transform: rotate(${(i - 1) * 14}deg); z-index:${i}">
      <b>${card.slice(0, -1)}</b><i>${SUITS[suit][1]}</i></div>`;
  });
  return page(
    theme,
    htmlLang,
    `body { background: repeating-conic-gradient(from 3deg at 84% 60%, ${section.bg} 0 10deg, color-mix(in srgb, ${section.bg}, #fff 14%) 10deg 20deg); }
     .text { position: absolute; left: 64px; width: 670px; top: 50%; transform: translateY(-50%); padding: 46px 50px 50px;
             background: #fff; border-radius: 28px; box-shadow: 0 12px 0 ${section.deep}; }
     .brand { font-size: 26px; font-weight: 800; color: ${section.deep}; }
     h1 { margin-top: 14px; font-size: 70px; text-wrap: balance; }
     p { margin-top: 20px; font-size: 27px; }
     .fan { position: absolute; right: 92px; top: 150px; width: 260px; height: 340px; transform: scale(.86); }
     .playing { position: absolute; left: 20px; top: 0; width: 220px; height: 308px; border-radius: 26px; background: #fff; transform-origin: 50% 150%;
                box-shadow: 0 0 0 4px ${theme.INK}, 0 12px 0 4px ${section.deep}; padding: 18px 20px; }
     .playing b { display: block; width: 52px; text-align: center; font: 900 54px/1 ${theme.DISPLAY_FONT}; }
     .playing i { display: block; width: 52px; text-align: center; font: normal 54px/1.05 "DejaVu Sans", sans-serif; }`,
    `<div class="text">
       <div class="brand">${escape(`${t.app_title} · ${t[`nav_${section.key}`]}`)}</div>
       <h1>${escape(title)}</h1>
       ${note ? `<p>${escape(note)}</p>` : ''}
     </div>
     <div class="fan">${cards.join('')}</div>`,
  );
}

/** An ICO file is a small directory followed by the PNG data. */
function pngToIco(png, size) {
  const header = Buffer.alloc(22);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  header.writeUInt8(size, 6);
  header.writeUInt8(size, 7);
  header.writeUInt16LE(1, 10);
  header.writeUInt16LE(32, 12);
  header.writeUInt32LE(png.length, 14);
  header.writeUInt32LE(22, 18);
  return Buffer.concat([header, png]);
}

async function main() {
  const only = process.argv[2] || '';
  const [{ SUPPORTED_LANGUAGES, getTranslations }, { HTML_LANG }, { FAMILIES }, theme, { SECTIONS }] = await Promise.all([
    bundle('src/i18n/translations.ts'),
    bundle('src/seo/site.ts'),
    bundle('src/bti/families.ts'),
    bundle('src/theme.ts'),
    bundle('src/content/sections.ts'),
  ]);
  const contentIndex = require('../src/content/generated/index.json');
  const browser = await chromium.launch();

  // A page loaded from disk may use the fonts and artwork on disk; setContent may not.
  const cards = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  const htmlFile = path.join(CACHE_DIR, 'card.html');
  for (const lang of SUPPORTED_LANGUAGES) {
    const t = getTranslations(lang);
    const htmlLang = HTML_LANG[lang];
    const dir = path.join(PUBLIC_DIR, 'og', lang);
    fs.mkdirSync(dir, { recursive: true });
    const jobs = [['home', homeCard({ theme, htmlLang, t })]];
    for (const family of FAMILIES) {
      for (const code of family.types) jobs.push([code, typeCard({ theme, htmlLang, t, code, family })]);
    }
    for (const section of SECTIONS) {
      jobs.push([section.key, sectionCard({ theme, htmlLang, t, section, title: t[`${section.key}_heading`] })]);
    }
    for (const { slug, title } of contentIndex[lang].guides) {
      const section = SECTIONS.find((s) => s.key === 'learn');
      jobs.push([`learn-${slug}`, sectionCard({ theme, htmlLang, t, section, title })]);
    }
    for (const [name, html] of jobs.filter(([name]) => name.startsWith(only))) {
      fs.writeFileSync(htmlFile, html);
      await cards.goto(pathToFileURL(htmlFile).href, { waitUntil: 'load' });
      await cards.evaluate(() => document.fonts.ready);
      await cards.screenshot({ path: path.join(dir, `${name}.jpg`), type: 'jpeg', quality: 80 });
    }
  }

  if (only) {
    await browser.close();
    return;
  }

  const svg = fs.readFileSync(path.join(PUBLIC_DIR, 'favicon.svg'), 'utf8');
  const renderIcon = async (size, { background = 'transparent', padding = 0 } = {}) => {
    const icon = await browser.newPage({ viewport: { width: size, height: size } });
    await icon.setContent(
      `<style>body{margin:0;padding:${padding}px;background:${background}}svg{display:block}</style>${svg}`,
    );
    const png = await icon.screenshot({ omitBackground: true });
    await icon.close();
    return png;
  };
  const write = (file, data) => fs.writeFileSync(path.join(PUBLIC_DIR, file), data);
  write('favicon.ico', pngToIco(await renderIcon(48), 48));
  write('icon-192.png', await renderIcon(192));
  write('icon-512.png', await renderIcon(512));
  // iOS shows transparency as black and rounds the corners itself.
  write('apple-touch-icon.png', await renderIcon(180, { background: theme.GOLD, padding: 16 }));

  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
