import React from 'react';
import { Box } from '@mui/material';
import { SuitKey } from '../../bti/families';
import Suit, { SUIT_COLORS } from '../poker/Suit';
import { DISPLAY_FONT } from '../../theme';

const SUITS: Record<string, { key: SuitKey; symbol: string }> = {
  s: { key: 'spade', symbol: '♠' },
  h: { key: 'heart', symbol: '♥' },
  d: { key: 'diamond', symbol: '♦' },
  c: { key: 'club', symbol: '♣' },
};

interface PlayingCardProps {
  /** Rank and suit, e.g. 'As' or '10h'. */
  card: string;
  /** Height; any CSS length. The inline form follows the text around it. */
  size?: number | string;
  inline?: boolean;
}

/** One face-up card, upright at card proportions or as a small tag inside text. */
export default function PlayingCard({ card, size = 64, inline = false }: PlayingCardProps) {
  const rank = card.slice(0, -1);
  const { key, symbol } = SUITS[card.slice(-1)];
  return (
    <Box
      component="span"
      role="img"
      aria-label={rank + symbol}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        bgcolor: '#fff',
        color: SUIT_COLORS[key],
        fontFamily: DISPLAY_FONT,
        lineHeight: 1,
        ...(inline
          ? {
              gap: '.12em',
              px: '.32em',
              py: '.2em',
              borderRadius: '.35em',
              fontSize: '.86em',
              boxShadow: '0 0 0 1.5px #cfc5ee',
            }
          : {
              flexDirection: 'column',
              gap: '.14em',
              fontSize: size,
              height: '1em',
              width: '.72em',
              borderRadius: '.13em',
              boxShadow: '0 .05em 0 rgba(27,18,64,.35), inset 0 0 0 1.5px rgba(27,18,64,.14)',
            }),
      }}
    >
      {inline ? (
        <>
          {rank}
          <Suit suit={key} size=".8em" />
        </>
      ) : (
        <>
          <Box component="span" sx={{ fontSize: '.36em', letterSpacing: rank.length > 1 ? '-.08em' : 0 }}>
            {rank}
          </Box>
          <Suit suit={key} size=".36em" />
        </>
      )}
    </Box>
  );
}
