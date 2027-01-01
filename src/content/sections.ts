import { FAMILIES, FamilyKey, SuitKey } from '../bti/families';
import { GOLD, INK } from '../theme';

export type SectionKey = 'learn' | 'videos' | 'news' | 'glossary' | 'community';

export interface Section {
  key: SectionKey;
  path: string;
  /** Absent for the glossary, whose chip says "Aa". */
  suit?: SuitKey;
  /** Header band, its pale tint, its dark shade, and text that stays readable on it. */
  bg: string;
  light: string;
  deep: string;
  on: string;
}

const suited = (key: SectionKey, family: FamilyKey): Section => {
  const { suit, bg, light, deep, on } = FAMILIES.find((f) => f.key === family)!;
  return { key, path: `/${key}/`, suit, bg, light, deep, on };
};

/** In menu order. Four of them borrow a suit and its colours from the type families. */
export const SECTIONS: Section[] = [
  // A shade darker than the Sharks' purple: this one carries paragraphs of white text.
  { ...suited('learn', 'NS'), bg: '#6745f0' },
  suited('videos', 'MS'),
  suited('news', 'MC'),
  { key: 'glossary', path: '/glossary/', bg: GOLD, light: '#fff1bd', deep: '#6b4700', on: INK },
  suited('community', 'NC'),
];

export function sectionOf(key: SectionKey): Section {
  return SECTIONS.find((s) => s.key === key)!;
}
