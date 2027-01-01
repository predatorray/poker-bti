/* eslint-disable */
// Runs after `react-scripts build`. Renders every indexable route to a static
// <route>/index.html with its full markup, styles and head tags, so crawlers
// that don't run JavaScript still get the content; the browser then hydrates it.
// Also writes sitemap.xml and 404.html.

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const bundle = require('./bundle');

const BUILD_DIR = path.resolve(__dirname, '..', 'build');

function replaceOnce(html, pattern, replacement) {
  if (!pattern.test(html)) {
    throw new Error(`prerender: ${pattern} not found in build/index.html`);
  }
  return html.replace(pattern, () => replacement);
}

/**
 * Maps source images to their hashed URLs by content. asset-manifest.json can't do
 * it: its keys are bare filenames, and hero/, types/ and types/thumbs/ share them.
 */
function assetResolver(publicUrl) {
  const digest = (file) =>
    crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
  const mediaDir = path.join(BUILD_DIR, 'static/media');
  const urls = new Map(
    fs
      .readdirSync(mediaDir)
      .map((name) => [digest(path.join(mediaDir, name)), `${publicUrl}/static/media/${name}`]),
  );
  return (file) => {
    const url = urls.get(digest(file));
    if (!url) throw new Error(`prerender: ${file} is missing from build/static/media`);
    return url;
  };
}

async function main() {
  const template = fs.readFileSync(path.join(BUILD_DIR, 'index.html'), 'utf8');
  if (!template.includes('<div id="root"></div>')) {
    throw new Error('prerender: build/index.html is already prerendered; rebuild first');
  }

  const { files } = JSON.parse(
    fs.readFileSync(path.join(BUILD_DIR, 'asset-manifest.json'), 'utf8'),
  );
  const publicUrl = files['main.js'].slice(0, files['main.js'].indexOf('/static/'));

  const { renderPages, renderSitemap } = await bundle('src/prerender.tsx', {
    publicUrl,
    resolveAsset: assetResolver(publicUrl),
  });

  // GitHub Pages serves this for paths without a file, such as a reload on
  // /loading/<code>/. The app boots from the empty root and routes as usual.
  fs.writeFileSync(path.join(BUILD_DIR, '404.html'), template);

  const pages = await renderPages();
  for (const page of pages) {
    let html = replaceOnce(template, /<html lang="[^"]*"/, `<html lang="${page.htmlLang}"`);
    html = replaceOnce(html, /<\/head>/, `${page.head}</head>`);
    html = replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${page.body}</div>`);

    const dir = path.join(BUILD_DIR, page.path);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), html);
  }

  fs.writeFileSync(path.join(BUILD_DIR, 'sitemap.xml'), renderSitemap());

  console.log(`prerender: wrote ${pages.length} pages, 404.html and sitemap.xml`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
