import { useEffect, useReducer, useRef } from 'react';
import { splitLocalePath } from '../i18n/localePath';
import { SupportedLanguages } from '../i18n/translations.type';
import useLangContext from '../i18n/useLangContext';
import generatedIndex from './generated/index.json';
import { ContentIndex } from './types';

const INDEX = generatedIndex as unknown as Record<SupportedLanguages, ContentIndex>;

export function getContentIndex(lang: SupportedLanguages): ContentIndex {
  return INDEX[lang];
}

export function useContentIndex(): ContentIndex {
  return getContentIndex(useLangContext().lang);
}

const cache = new Map<string, unknown>();

async function load(id: string): Promise<void> {
  if (cache.has(id)) return;
  // One chunk per file, so a reader only downloads the page they open.
  const data = await import(`./generated/${id}.json`);
  cache.set(id, data.default);
}

/** '/learn/pot-odds/' -> 'learn/pot-odds'; undefined for pages without a content file. */
function contentKey(path: string): string | undefined {
  const key = path.replace(/^\/|\/$/g, '');
  const [section, slug, ...rest] = key.split('/');
  if (rest.length) return undefined;
  if (section === 'learn') return INDEX.en.guides.some((g) => g.slug === slug) ? key : undefined;
  if (section === 'videos') return INDEX.en.videos.some((v) => v.slug === slug) ? key : undefined;
  return ['news', 'glossary', 'community'].includes(key) ? key : undefined;
}

/**
 * Loads whatever the page at this path renders from. Called before prerendering and
 * before hydrating, so both start from the same, complete markup.
 */
export async function preloadContent(pathname: string): Promise<void> {
  const { lang, path } = splitLocalePath(pathname);
  const key = contentKey(path);
  if (key) await load(`${lang}/${key}`);
}

/**
 * The page's content, or undefined while it loads after a client-side navigation.
 * After a language change the old language stays up until the new one is there, so
 * the page keeps its height and the reader keeps their place.
 */
export function useContent<T>(key: string): T | undefined {
  const id = `${useLangContext().lang}/${key}`;
  const [, rerender] = useReducer((n: number) => n + 1, 0);
  const shown = useRef<{ key: string; data: unknown }>(undefined);

  useEffect(() => {
    if (cache.has(id)) return undefined;
    let current = true;
    load(id).then(
      () => current && rerender(),
      // A new deployment removes the old chunks. The URL is already the right one,
      // so reloading gets the page's static HTML and the new bundle.
      () => current && window.location.reload(),
    );
    return () => {
      current = false;
    };
  }, [id]);

  if (cache.has(id)) shown.current = { key, data: cache.get(id) };
  return (shown.current?.key === key ? shown.current.data : undefined) as T | undefined;
}
