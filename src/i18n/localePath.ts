import { SupportedLanguages, SUPPORTED_LANGUAGES } from './translations.type';

/** The language served at unprefixed URLs. Every other one lives under /<lang>/. */
export const DEFAULT_LANGUAGE: SupportedLanguages = 'en';

function withTrailingSlash(path: string): string {
  return path.endsWith('/') ? path : `${path}/`;
}

/** '/zh/test/' -> { lang: 'zh', path: '/test/' }; '/test' -> { lang: 'en', path: '/test' } */
export function splitLocalePath(pathname: string): {
  lang: SupportedLanguages;
  path: string;
} {
  for (const lang of SUPPORTED_LANGUAGES) {
    if (lang === DEFAULT_LANGUAGE) continue;
    if (pathname === `/${lang}` || pathname.startsWith(`/${lang}/`)) {
      return { lang, path: pathname.slice(lang.length + 1) || '/' };
    }
  }
  return { lang: DEFAULT_LANGUAGE, path: pathname };
}

/**
 * Prefixes a language-neutral path with its locale. The result always ends in a
 * slash: GitHub Pages serves <route>/index.html and 301-redirects the slashless
 * form, so links, canonicals and the sitemap must all use this one.
 */
export function localizePath(path: string, lang: SupportedLanguages): string {
  const [pathname, hash] = path.split('#');
  const normalized = withTrailingSlash(pathname) + (hash ? `#${hash}` : '');
  return lang === DEFAULT_LANGUAGE ? normalized : `/${lang}${normalized}`;
}
