import React, { ReactNode } from 'react';
import { Box, SxProps, Theme } from '@mui/material';

interface PokerChipProps {
  color: string;
  size: number | string | Record<string, number>;
  children?: ReactNode;
  sx?: SxProps<Theme>;
}

/** A casino chip seen from above, with whatever you pass printed on its centre. */
export default function PokerChip({ color, size, children, sx }: PokerChipProps) {
  return (
    <Box
      component="span"
      sx={[
        { position: 'relative', display: 'inline-grid', placeItems: 'center', width: size, height: size, flexShrink: 0 },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <svg viewBox="-52 -52 104 108" width="100%" height="100%" aria-hidden="true" style={{ position: 'absolute', inset: 0 }}>
        <circle cy="4" r="50" fill="#1b1240" />
        <circle r="49" fill={color} stroke="#1b1240" strokeWidth="3" />
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <rect key={a} x="-8" y="-47.5" width="16" height="13" fill="#fff" transform={`rotate(${a})`} />
        ))}
        <circle r="32" fill="#fff" />
        <circle r="28.5" fill="none" stroke={color} strokeWidth="2" />
      </svg>
      <Box component="span" sx={{ position: 'relative', display: 'grid', placeItems: 'center', lineHeight: 1 }}>
        {children}
      </Box>
    </Box>
  );
}
