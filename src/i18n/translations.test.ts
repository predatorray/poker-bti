import en from './locales/en';
import zh from './locales/zh';
import { ALL_TYPE_CODES } from '../bti/types';
import { QUESTIONS } from '../bti/questions';
import { PLAY_STYLES, playStyleOf } from '../bti/playStyles';

const LOCALES = { en, zh };

describe('translations', () => {
  test.each(Object.entries(LOCALES))('all 16 types are translated in %s', (_name, locale) => {
    for (const code of ALL_TYPE_CODES) {
      expect(locale.types[code]).toBeDefined();
      expect(locale.types[code].name).toBeTruthy();
      expect(locale.types[code].description).toBeTruthy();
      expect(locale.types[code].strengths).toHaveLength(3);
      expect(locale.types[code].leaks).toHaveLength(3);
      expect(locale.types[code].improve).toBeTruthy();
      expect(locale.types[code].versus).toBeTruthy();
    }
  });

  test('every type belongs to one of the four play styles', () => {
    for (const code of ALL_TYPE_CODES) {
      expect(PLAY_STYLES).toContain(playStyleOf(code));
    }
  });

  // Longer ones get cut off in search results.
  test('English titles and descriptions fit a search snippet', () => {
    const titles: string[] = [en.seo_home_title, en.seo_test_title, en.seo_types_title];
    const descriptions: string[] = [
      en.seo_home_description,
      en.seo_test_description,
      en.seo_types_description,
    ];
    for (const code of ALL_TYPE_CODES) {
      const { name } = en.types[code];
      const style = en[`style_${playStyleOf(code)}` as const];
      titles.push(en.seo_type_title(name, code, style));
      descriptions.push(en.seo_type_description(name, code, style));
    }
    for (const title of titles) expect(title.length).toBeLessThanOrEqual(65);
    for (const d of descriptions) expect(d.length).toBeLessThanOrEqual(160);
  });

  test.each(Object.entries(LOCALES))('all questions are translated in %s with two options', (_name, locale) => {
    for (const q of QUESTIONS) {
      const qt = (locale.questions as any)[q.id];
      expect(qt).toBeDefined();
      expect(qt.question).toBeTruthy();
      expect(qt.options).toHaveLength(2);
    }
  });
});
