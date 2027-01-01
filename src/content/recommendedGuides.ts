import { TypeCode } from '../bti/types';

/** The guide that works on the weak spot behind each letter of a type. */
const GUIDE_FOR_LETTER: Record<string, string> = {
  N: 'bluffing',
  M: 'starting-hands',
  S: 'table-positions',
  C: 'value-betting',
  G: 'beat-player-types',
  V: 'pot-odds',
  I: 'bankroll-management',
  T: 'tilt-control',
};

export function recommendedGuides(code: TypeCode): string[] {
  return code.split('').map((letter) => GUIDE_FOR_LETTER[letter]);
}
