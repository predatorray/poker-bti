// Build-time entry point, bundled and called by scripts/prerender.js. It is not
// part of the browser bundle.
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import createCache from '@emotion/cache';
import { CacheProvider } from '@emotion/react';
import createEmotionServer from '@emotion/server/create-instance';
import App from './App';
import { ALL_TYPE_CODES } from './bti/types';
import { getContentIndex, preloadContent } from './content/store';
import { DEFAULT_LANGUAGE, localizePath } from './i18n/localePath';
import { SUPPORTED_LANGUAGES, SupportedLanguages } from './i18n/translations.type';
import { HTML_LANG, pageUrl } from './seo/site';

const { guides, videos, latestNews } = getContentIndex(DEFAULT_LANGUAGE);

const latest = (items: { updated: string }[]) =>
  items.reduce((max, { updated }) => (updated > max ? updated : max), '');

/** Every indexable page, with the date its content last changed where that's known. */
const PAGES: { path: string; lastmod?: string }[] = [
  { path: '/' },
  { path: '/test/' },
  { path: '/types/' },
  ...ALL_TYPE_CODES.map((code) => ({ path: `/result/${code}/` })),
  { path: '/learn/', lastmod: latest(guides) },
  ...guides.map(({ slug, updated }) => ({ path: `/learn/${slug}/`, lastmod: updated })),
  { path: '/videos/', lastmod: latest(videos) },
  ...videos.map(({ slug, updated }) => ({ path: `/videos/${slug}/`, lastmod: updated })),
  { path: '/news/', lastmod: latestNews[0].date },
  { path: '/glossary/' },
  { path: '/community/' },
];

export interface PrerenderedPage {
  /** Site-relative path, e.g. '/zh/types/'. */
  path: string;
  htmlLang: string;
  head: string;
  body: string;
}

async function renderPage(path: string, lang: SupportedLanguages): Promise<PrerenderedPage> {
  const localizedPath = localizePath(path, lang);
  await preloadContent(localizedPath);
  // Same key as Emotion's default client cache, so the styles are adopted.
  const cache = createCache({ key: 'css' });
  const { extractCriticalToChunks, constructStyleTagsFromChunks } =
    createEmotionServer(cache);

  const basename = `${process.env.PUBLIC_URL}/`;
  const html = renderToString(
    <CacheProvider value={cache}>
      <StaticRouter
        basename={basename}
        location={`${process.env.PUBLIC_URL}${localizedPath}`}
      >
        <App />
      </StaticRouter>
    </CacheProvider>,
  );

  // React emits <title>, <meta> and <link> ahead of the app's own markup.
  const headTags =
    /^(?:<title>[^<]*<\/title>|<(?:meta|link)\b[^>]*>)*/.exec(html)![0];

  return {
    path: localizedPath,
    htmlLang: HTML_LANG[lang],
    head: headTags + constructStyleTagsFromChunks(extractCriticalToChunks(html)),
    body: html.slice(headTags.length),
  };
}

export function renderPages(): Promise<PrerenderedPage[]> {
  return Promise.all(
    SUPPORTED_LANGUAGES.flatMap((lang) => PAGES.map(({ path }) => renderPage(path, lang))),
  );
}

export function renderSitemap(): string {
  const alternates = (path: string) =>
    [
      ...SUPPORTED_LANGUAGES.map((lang) => [lang, pageUrl(path, lang)]),
      ['x-default', pageUrl(path, DEFAULT_LANGUAGE)],
    ]
      .map(
        ([hreflang, href]) =>
          `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}"/>\n`,
      )
      .join('');

  const urls = SUPPORTED_LANGUAGES.flatMap((lang) =>
    PAGES.map(
      ({ path, lastmod }) =>
        `  <url>\n    <loc>${pageUrl(path, lang)}</loc>\n` +
        (lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : '') +
        `${alternates(path)}  </url>\n`,
    ),
  );

  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n' +
    '        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    urls.join('') +
    '</urlset>\n'
  );
}
