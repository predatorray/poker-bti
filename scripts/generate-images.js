/* eslint-disable */
// Regenerates the committed images that derive from other files:
//   - WebP artwork and 420x560 thumbnails, from src/assets/types/*.jpg
//   - social cards (public/og/<lang>/*.jpg), from the artwork and type names
//   - PNG/ICO icons, from public/favicon.svg
// Run it by hand after changing any of those: `npm run images`. Needs Playwright's
// Chromium and, for the Chinese cards, a CJK font.

const fs = require('fs');
const path = require('path');
const { chromium } = require('@playwright/test');
const bundle = require('./bundle');

const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const ART_DIR = path.join(ROOT, 'src/assets/types');

const HOME_ART = ['NSGI', 'MSVT', 'NCVI', 'MCVI'];

const escape = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const artUrl = (code) =>
  `data:image/jpeg;base64,${fs.readFileSync(path.join(ART_DIR, `${code}.jpg`), 'base64')}`;

const CSS = `
  * { box-sizing: border-box; margin: 0; }
  body {
    width: 1200px; height: 630px; display: flex; overflow: hidden; color: #fff;
    background: linear-gradient(150deg, #0a6b3d 0%, #06532f 60%, #043b22 100%);
    font-family: Inter, -apple-system, 'Segoe UI', Roboto, 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif;
  }
  .text { flex: 1; padding: 64px 56px; display: flex; flex-direction: column; justify-content: center; }
  .brand { font-size: 28px; font-weight: 600; opacity: .8; }
  .code { font: 700 104px/1 ui-monospace, Menlo, 'DejaVu Sans Mono', monospace; letter-spacing: .06em; margin-top: 28px; }
  h1 { font-size: 60px; line-height: 1.15; font-weight: 700; margin-top: 20px; }
  p { font-size: 32px; line-height: 1.45; opacity: .9; margin-top: 24px; }
  .art { height: 630px; width: 420px; object-fit: cover; }
  .strip { display: grid; grid-template-columns: 250px 250px; grid-template-rows: 315px 315px; }
  .strip img { width: 250px; height: 315px; object-fit: cover; object-position: 50% 20%; }
`;

const page = (inner) => `<!doctype html><style>${CSS}</style><body>${inner}</body>`;

function typeCard(t, code) {
  const { name, tagline } = t.types[code];
  return page(`
    <div class="text">
      <div class="brand">${escape(`${t.app_title} · ${t.home_heading}`)}</div>
      <div class="code">${code}</div>
      <h1>${escape(name)}</h1>
      <p>${escape(tagline)}</p>
    </div>
    <img class="art" src="${artUrl(code)}">`);
}

function homeCard(t) {
  return page(`
    <div class="text">
      <div class="brand">${escape(t.app_title)}</div>
      <h1>${escape(t.home_heading)}</h1>
      <p>${escape(t.app_description)}</p>
    </div>
    <div class="strip">${HOME_ART.map((c) => `<img src="${artUrl(c)}">`).join('')}</div>`);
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

/** Center-crops the artwork to 3:4 when `crop` is set, then encodes it as WebP. */
async function encodeWebp(tab, code, { width, crop, quality }) {
  const base64 = await tab.evaluate(
    async ({ src, width, crop, quality }) => {
      const img = new Image();
      img.src = src;
      await img.decode();
      const sourceHeight = crop ? (img.width * 4) / 3 : img.height;
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = Math.round((width * sourceHeight) / img.width);
      const ctx = canvas.getContext('2d');
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(
        img,
        0, (img.height - sourceHeight) / 2, img.width, sourceHeight,
        0, 0, canvas.width, canvas.height,
      );
      return canvas.toDataURL('image/webp', quality).split(',')[1];
    },
    { src: artUrl(code), width, crop, quality },
  );
  return Buffer.from(base64, 'base64');
}

async function main() {
  const { SUPPORTED_LANGUAGES, getTranslations } = await bundle('src/i18n/translations.ts');
  const browser = await chromium.launch();

  const codes = Object.keys(getTranslations('en').types);
  const encoder = await browser.newPage();
  fs.mkdirSync(path.join(ART_DIR, 'thumbs'), { recursive: true });
  for (const code of codes) {
    fs.writeFileSync(
      path.join(ART_DIR, `${code}.webp`),
      await encodeWebp(encoder, code, { width: 832, crop: false, quality: 0.8 }),
    );
    fs.writeFileSync(
      path.join(ART_DIR, 'thumbs', `${code}-thumb.webp`),
      await encodeWebp(encoder, code, { width: 420, crop: true, quality: 0.76 }),
    );
  }

  const cards = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const lang of SUPPORTED_LANGUAGES) {
    const t = getTranslations(lang);
    const dir = path.join(PUBLIC_DIR, 'og', lang);
    fs.mkdirSync(dir, { recursive: true });
    const jobs = [['home', homeCard(t)]].concat(
      codes.map((code) => [code, typeCard(t, code)]),
    );
    for (const [name, html] of jobs) {
      await cards.setContent(html, { waitUntil: 'load' });
      await cards.screenshot({ path: path.join(dir, `${name}.jpg`), type: 'jpeg', quality: 80 });
    }
  }

  const svg = fs.readFileSync(path.join(PUBLIC_DIR, 'favicon.svg'), 'utf8');
  const renderIcon = async (size, { square = false } = {}) => {
    const icon = await browser.newPage({ viewport: { width: size, height: size } });
    const source = square ? svg.replace(/ rx="\d+"/, '') : svg;
    await icon.setContent(
      `<style>body{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${source}`,
    );
    const png = await icon.screenshot({ omitBackground: true });
    await icon.close();
    return png;
  };
  const write = (file, data) => fs.writeFileSync(path.join(PUBLIC_DIR, file), data);
  write('favicon.ico', pngToIco(await renderIcon(48), 48));
  write('icon-192.png', await renderIcon(192));
  write('icon-512.png', await renderIcon(512));
  // iOS rounds the corners itself and shows transparency as black.
  write('apple-touch-icon.png', await renderIcon(180, { square: true }));

  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
