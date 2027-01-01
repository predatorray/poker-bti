import { ALL_TYPE_CODES, TypeCode } from './types';

// The first two letters (how many hands × who does the betting) are poker's four
// classic styles. Each one gets a suit of the online four-colour deck.
export type FamilyKey = 'NS' | 'NC' | 'MS' | 'MC';
export type SuitKey = 'spade' | 'heart' | 'diamond' | 'club';

export interface Family {
  key: FamilyKey;
  suit: SuitKey;
  /** Backdrop. Matches scripts/art/scenes.json so pages blend with the artwork. */
  bg: string;
  /** Pale tint of the backdrop. */
  light: string;
  /** Dark shade: felt, and text on white. */
  deep: string;
  /** Text colour that stays readable on the backdrop. */
  on: string;
  types: TypeCode[];
}

const inFamily = (key: FamilyKey) => ALL_TYPE_CODES.filter((c) => c.startsWith(key));

export const FAMILIES: Family[] = [
  { key: 'NS', suit: 'spade', bg: '#7a5cff', light: '#d9cfff', deep: '#2b1687', on: '#ffffff', types: inFamily('NS') },
  { key: 'MS', suit: 'heart', bg: '#ff4d6a', light: '#ffd3d3', deep: '#7d0f35', on: '#1b1240', types: inFamily('MS') },
  { key: 'MC', suit: 'diamond', bg: '#2ea6ff', light: '#c9ecff', deep: '#0d3d8c', on: '#1b1240', types: inFamily('MC') },
  { key: 'NC', suit: 'club', bg: '#22c37b', light: '#c6f6dd', deep: '#07573a', on: '#1b1240', types: inFamily('NC') },
];

export function familyOf(code: TypeCode): Family {
  return FAMILIES.find((f) => code.startsWith(f.key))!;
}
