import { ALL_TYPE_CODES, TypeCode } from './types';

/**
 * The first two letters of a type are the classic tight/loose and
 * aggressive/passive axes, so they map onto the four textbook poker styles.
 */
export const PLAY_STYLES = ['NS', 'MS', 'NC', 'MC'] as const;

export type PlayStyle = typeof PLAY_STYLES[number];

export function playStyleOf(code: TypeCode): PlayStyle {
  return code.slice(0, 2) as PlayStyle;
}

export function typesInStyle(style: PlayStyle): TypeCode[] {
  return ALL_TYPE_CODES.filter((code) => playStyleOf(code) === style);
}
