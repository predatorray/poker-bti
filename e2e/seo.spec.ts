import { test, expect, Page } from '@playwright/test';
import { readFileSync, readdirSync } from 'fs';
import path from 'path';

// These tests read the prerendered files as a crawler would, without running
// JavaScript, then check that hydration leaves the head tags alone.

const SITE_URL: string = JSON.parse(
  readFileSync(path.join(__dirname, '../package.json'), 'utf8'),
).homepage.replace(/\/$/, '');

const CONTENT = path.join(__dirname, '../content');
const GUIDES = readdirSync(path.join(CONTENT, 'learn')).filter((f) => f.endsWith('.en.md')).length;
const HANDS = readFileSync(path.join(CONTENT, 'videos.yaml'), 'utf8').match(/^- slug:/gm)!.length;

interface HeadTags {
  titles: string[];
  descriptions: string[];
  canonicals: string[];
  alternates: Record<string, string>;
  ogImages: string[];
}

function readHead(page: Page): Promise<HeadTags> {
  return page.evaluate(() => {
    const attrs = (selector: string, name: string) =>
      Array.from(document.querySelectorAll(selector)).map((e) => e.getAttribute(name) || '');
    return {
      titles: Array.from(document.querySelectorAll('title')).map((e) => e.textContent || ''),
      descriptions: attrs('meta[name="description"]', 'content'),
      canonicals: attrs('link[rel="canonical"]', 'href'),
      alternates: Object.fromEntries(
        Array.from(document.querySelectorAll('link[rel="alternate"]')).map((e) => [
          e.getAttribute('hreflang'),
          e.getAttribute('href'),
        ]),
      ),
      ogImages: attrs('meta[property="og:image"]', 'content'),
    };
  });
}

async function sitemapPaths(page: Page): Promise<string[]> {
  const xml = await (await page.request.get('/sitemap.xml')).text();
  return Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g)).map(([, url]) => {
    expect(url.startsWith(SITE_URL)).toBe(true);
    return url.slice(SITE_URL.length);
  });
}

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('every sitemap URL is a complete, self-canonical page', async ({ page }) => {
    const paths = await sitemapPaths(page);
    // Home, test, types, 16 results, five section pages, and each guide and hand.
    expect(paths).toHaveLength(3 * (3 + 16 + 5 + GUIDES + HANDS));

    const titles = new Set<string>();
    const descriptions = new Set<string>();
    for (const p of paths) {
      expect(p, 'GitHub Pages redirects the slashless form').toMatch(/\/$/);
      const response = await page.goto(p);
      expect(response!.status(), p).toBe(200);

      const head = await readHead(page);
      const neutral = p.replace(/^\/zh(-hant)?\//, '/');
      expect(head.titles, p).toHaveLength(1);
      expect(head.descriptions, p).toHaveLength(1);
      expect(head.canonicals, p).toEqual([SITE_URL + p]);
      expect(head.alternates, p).toEqual({
        en: SITE_URL + neutral,
        zh: `${SITE_URL}/zh${neutral}`,
        'zh-hant': `${SITE_URL}/zh-hant${neutral}`,
        'x-default': SITE_URL + neutral,
      });
      titles.add(head.titles[0]);
      descriptions.add(head.descriptions[0]);

      const image = await page.request.get(head.ogImages[0].slice(SITE_URL.length));
      expect(image.status(), head.ogImages[0]).toBe(200);

      await expect(page.locator('html')).toHaveAttribute(
        'lang',
        p.startsWith('/zh-hant/') ? 'zh-Hant' : p.startsWith('/zh/') ? 'zh-CN' : 'en',
      );
      await expect(page.locator('h1'), p).toHaveCount(1);
      for (const json of await page.locator('script[type="application/ld+json"]').allTextContents()) {
        expect(JSON.parse(json)['@graph'].length).toBeGreaterThan(0);
      }
    }
    expect(titles.size).toBe(paths.length);
    expect(descriptions.size).toBe(paths.length);
  });

  test('every page is reachable by following links from the home page', async ({ page }) => {
    const seen = new Set<string>();
    const queue = ['/'];
    while (queue.length) {
      const p = queue.shift()!;
      if (seen.has(p)) continue;
      seen.add(p);
      await page.goto(p);
      const hrefs = await page
        .locator('a[href^="/"]')
        .evaluateAll((links) => links.map((a) => a.getAttribute('href')!.split('#')[0]));
      queue.push(...hrefs);
    }
    expect(Array.from(seen).sort()).toEqual((await sitemapPaths(page)).sort());
  });
});

test('hydration reuses the prerendered markup and head tags', async ({ page }) => {
  const problems: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) problems.push(m.text());
  });
  page.on('pageerror', (e) => problems.push(e.message));

  const paths = [
    '/',
    '/test/',
    '/types/',
    '/result/NSGI/',
    '/learn/',
    '/learn/hand-rankings/',
    '/learn/starting-hands/',
    '/learn/table-positions/',
    '/videos/',
    '/videos/dwan-wesley-2023/',
    '/news/',
    '/glossary/',
    '/community/',
    '/zh/',
    '/zh/result/MCVT/',
    '/zh/learn/pot-odds/',
    '/zh/videos/moneymaker-farha-2003/',
    '/zh/news/',
    '/zh/glossary/',
    '/zh-hant/',
    '/zh-hant/result/MCVT/',
    '/zh-hant/learn/starting-hands/',
    '/zh-hant/videos/dwan-wesley-2023/',
    '/zh-hant/news/',
    '/zh-hant/glossary/',
  ];
  for (const p of paths) {
    await page.goto(p);
    await page.getByTestId('header-share-button').click();
    await expect(page.getByTestId('share-dialog')).toBeVisible();
    const head = await readHead(page);
    expect(head.titles, p).toHaveLength(1);
    expect(head.descriptions, p).toHaveLength(1);
    expect(head.canonicals, p).toEqual([SITE_URL + p]);
  }
  expect(problems).toEqual([]);
});

test('head tags follow client-side navigation', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('all-types-button').click();
  await expect(page).toHaveTitle(/^16 Types of Poker Players/);
  await page.getByTestId('type-tile-MSVT').click();
  await expect(page).toHaveTitle(/^The Maniac \(MSVT\)/);

  const head = await readHead(page);
  expect(head.titles).toHaveLength(1);
  expect(head.descriptions).toHaveLength(1);
  expect(head.canonicals).toEqual([`${SITE_URL}/result/MSVT/`]);
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
});

test('unknown paths get a 404 and /loading/ survives a reload', async ({ page }) => {
  expect((await page.request.get('/nope/')).status()).toBe(404);

  await page.goto('/loading/NSGI/');
  await expect(page.getByTestId('result-type-code')).toHaveText('NSGI');
});
