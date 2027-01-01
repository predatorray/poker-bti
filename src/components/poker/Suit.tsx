import React from 'react';
import { SuitKey } from '../../bti/families';

// 100×100 glyphs, same outlines as scripts/art/props.mjs.
const PATHS: Record<SuitKey, string> = {
  spade:
    'M50 4C40 24 8 40 8 63c0 14 10 22 21 22 7 0 13-3 17-9-1 9-4 15-10 20h28c-6-5-9-11-10-20 4 6 10 9 17 9 11 0 21-8 21-22C92 40 60 24 50 4Z',
  heart:
    'M50 94C40 78 6 58 6 33 6 18 17 8 30 8c9 0 16 5 20 13C54 13 61 8 70 8c13 0 24 10 24 25 0 25-34 45-44 61Z',
  diamond:
    'M50 3C60 21 74 37 88 50 74 63 60 79 50 97 40 79 26 63 12 50 26 37 40 21 50 3Z',
  club:
    'M50 5a21 21 0 0 0-17 33A21 21 0 1 0 46 70c-1 11-4 19-10 25h28c-6-6-9-14-10-25a21 21 0 1 0 13-32A21 21 0 0 0 50 5Z',
};

export const SUIT_COLORS: Record<SuitKey, string> = {
  spade: '#1b1240',
  heart: '#e8203f',
  diamond: '#1479e0',
  club: '#0b8f4d',
};

interface SuitProps {
  suit: SuitKey;
  size?: number | string;
  color?: string;
}

export default function Suit({ suit, size = '1em', color = SUIT_COLORS[suit] }: SuitProps) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true" style={{ display: 'block', flexShrink: 0 }}>
      <path d={PATHS[suit]} fill={color} />
    </svg>
  );
}
