import React from 'react';
import { Box } from '@mui/material';
import { useT } from '../../../i18n/useLangContext';
import { FELT, FELT_DEEP, INK } from '../../../theme';

const EARLY = '#ff4d6a';
const LATE = '#22c37b';
const BLINDS = '#ffd23f';

// Clockwise from the bottom left, the direction the action moves. Percentages of the box.
const SEATS = [
  { name: 'UTG', color: EARLY, x: 10, y: 50 },
  { name: 'HJ', color: EARLY, x: 29, y: 12 },
  { name: 'CO', color: LATE, x: 71, y: 12 },
  { name: 'BTN', color: LATE, x: 90, y: 50 },
  { name: 'SB', color: BLINDS, x: 71, y: 88 },
  { name: 'BB', color: BLINDS, x: 29, y: 88 },
];

/** A six-player table seen from above, coloured by how early each seat acts. */
export default function TableMap() {
  const t = useT();
  const legend = [
    { color: EARLY, label: t.seat_early },
    { color: LATE, label: t.seat_late },
    { color: BLINDS, label: t.seat_blinds },
  ];
  return (
    <Box component="figure" sx={{ m: 0, maxWidth: 620 }}>
      <Box sx={{ position: 'relative', aspectRatio: '2 / 1.05' }}>
        <Box
          sx={{
            position: 'absolute',
            inset: '15% 11%',
            borderRadius: '999px',
            border: `4px solid ${INK}`,
            background: `radial-gradient(ellipse at 50% 20%, #16a567, ${FELT} 40%, ${FELT_DEEP})`,
            boxShadow: `inset 0 0 0 10px #8a3f22, inset 0 0 0 13px ${INK}`,
          }}
        />
        {SEATS.map(({ name, color, x, y }) => (
          <Box
            key={name}
            sx={{
              position: 'absolute',
              left: `${x}%`,
              top: `${y}%`,
              transform: 'translate(-50%, -50%)',
              width: { xs: 54, sm: 76 },
              height: { xs: 54, sm: 76 },
              display: 'grid',
              placeItems: 'center',
              borderRadius: '50%',
              border: `4px solid ${INK}`,
              bgcolor: color,
              color: INK,
              fontWeight: 800,
              fontSize: { xs: '.95rem', sm: '1.2rem' },
              boxShadow: `0 5px 0 ${INK}`,
            }}
          >
            {name}
          </Box>
        ))}
        <Box
          role="img"
          aria-label={t.seat_dealer}
          sx={{
            position: 'absolute',
            left: '76%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            width: { xs: 24, sm: 32 },
            height: { xs: 24, sm: 32 },
            display: 'grid',
            placeItems: 'center',
            borderRadius: '50%',
            bgcolor: '#fff',
            border: `2px solid ${INK}`,
            fontWeight: 800,
            fontSize: { xs: '.8rem', sm: '1rem' },
          }}
        >
          D
        </Box>
      </Box>
      <Box component="figcaption" sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', columnGap: 3, rowGap: 0.75, lineHeight: 1.4, fontSize: '.95rem', fontWeight: 700 }}>
        {legend.map(({ color, label }) => (
          <Box key={label} component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1 }}>
            <Box component="span" sx={{ width: 18, height: 18, borderRadius: '50%', flexShrink: 0, bgcolor: color, border: `2px solid ${INK}` }} />
            {label}
          </Box>
        ))}
      </Box>
    </Box>
  );
}
