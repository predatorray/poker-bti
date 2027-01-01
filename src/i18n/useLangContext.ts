import { createContext, useCallback, useContext } from 'react';
import { SupportedLanguages, Translations } from './translations.type';
import { getTranslations } from './translations';
import { localizePath } from './localePath';

export interface LangContextType {
  lang: SupportedLanguages;
  setLang: (lang: SupportedLanguages) => void;
}

export const LangContext = createContext<LangContextType | undefined>(undefined);

export default function useLangContext(): LangContextType {
  const context = useContext(LangContext);
  if (context === undefined) {
    throw new Error('useLangContext must be used within a LangContext.Provider');
  }
  return context;
}

export function useT(): Translations {
  const { lang } = useLangContext();
  return getTranslations(lang);
}

/** Returns a function that turns '/test/' into the URL for the current language. */
export function useLocalizedPath(): (path: string) => string {
  const { lang } = useLangContext();
  return useCallback((path: string) => localizePath(path, lang), [lang]);
}
