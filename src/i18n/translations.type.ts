import en_US from './locales/en';

/**
 * Also the URL prefixes. `zh` is Simplified Chinese: it was the only Chinese when its
 * URLs were published, so it keeps them.
 */
export const SUPPORTED_LANGUAGES = ['en', 'zh', 'zh-hant'] as const;

export type SupportedLanguages = typeof SUPPORTED_LANGUAGES[number];

/**
 * Matches a language tag such as 'en-US' or 'zh-Hant-HK' to a language we have. An
 * explicit script wins over the region, so 'zh-Hans-HK' is Simplified.
 */
export function supportLanguage(tag: string): SupportedLanguages | undefined {
  const normalized = tag.toLowerCase();
  if (/^zh-(hant|tw|hk|mo)\b/.test(normalized)) return 'zh-hant';
  const [primary] = normalized.split('-');
  return SUPPORTED_LANGUAGES.find((lang) => lang === primary);
}

type TranslationSchema<T> = T extends (...args: infer A) => any
  ? (...args: A) => string
  : T extends readonly any[]
    ? { [K in keyof T]: TranslationSchema<T[K]> }
    : T extends object
      ? { readonly [K in keyof T]: TranslationSchema<T[K]> }
      : string;

export type Translations = TranslationSchema<typeof en_US>;
