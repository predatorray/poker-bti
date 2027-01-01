import pkg from '../../package.json';
import { SupportedLanguages } from '../i18n/translations.type';
import { localizePath } from '../i18n/localePath';

export const SITE_NAME = 'Poker BTI';

/** Public base URL without a trailing slash; `homepage` in package.json. */
export const SITE_URL = pkg.homepage.replace(/\/$/, '');

export const AUTHOR = { name: 'predatorray', url: 'https://www.predatorray.me' };

/** Used for <html lang>. */
export const HTML_LANG: Record<SupportedLanguages, string> = {
  en: 'en',
  zh: 'zh-CN',
  'zh-hant': 'zh-Hant',
};

export const OG_LOCALE: Record<SupportedLanguages, string> = {
  en: 'en_US',
  zh: 'zh_CN',
  'zh-hant': 'zh_TW',
};

export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

export function pageUrl(path: string, lang: SupportedLanguages): string {
  return SITE_URL + localizePath(path, lang);
}

/** Social cards live in public/og, one per type plus `home`, per language. */
export function ogImageUrl(name: string, lang: SupportedLanguages): string {
  return `${SITE_URL}/og/${lang}/${name}.jpg`;
}
