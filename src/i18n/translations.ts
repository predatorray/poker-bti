import {
  SUPPORTED_LANGUAGES,
  SupportedLanguages,
  Translations,
  supportLanguage,
} from './translations.type';
import en from './locales/en';
import zh from './locales/zh';
import zhHant from './locales/zh-hant';
import { getLanguagePreference } from './LocalLanguagePreference';
import { DEFAULT_LANGUAGE } from './localePath';

const TranslationsPerLang: Record<SupportedLanguages, Translations> = {
  en,
  zh,
  'zh-hant': zhHant,
};

/**
 * Picks the language a visitor should see, given the language of the URL they
 * landed on. A localized URL (/zh/...) is always respected; the unprefixed
 * default URLs adapt to the saved preference, then to the browser languages.
 */
export function detectPreferredLocale(
  urlLang: SupportedLanguages,
): SupportedLanguages {
  const langParam = new URLSearchParams(window.location.search).get('lang');
  const requested = langParam && supportLanguage(langParam);
  if (requested) return requested;

  if (urlLang !== DEFAULT_LANGUAGE) return urlLang;

  const stored = getLanguagePreference();
  const preferred = stored && supportLanguage(stored);
  if (preferred) return preferred;

  const browserLanguages = navigator.languages || [navigator.language];
  for (const lang of browserLanguages) {
    const matched = supportLanguage(lang);
    if (matched) return matched;
  }

  return DEFAULT_LANGUAGE;
}

export { SUPPORTED_LANGUAGES };

export function getTranslations(locale: SupportedLanguages): Translations {
  return TranslationsPerLang[locale];
}
