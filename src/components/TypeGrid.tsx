import React from 'react';
import { Box } from '@mui/material';
import { TypeCode } from '../bti/types';
import TypeCard from './TypeCard';

interface TypeGridProps {
  codes: TypeCode[];
  showTaglines?: boolean;
}

export default function TypeGrid({ codes, showTaglines }: TypeGridProps) {
  return (
    <Box
      component="ul"
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: 'repeat(2, 1fr)',
          sm: `repeat(${Math.min(codes.length, 4)}, 1fr)`,
        },
        gap: { xs: 1.5, sm: 2 },
        listStyle: 'none',
        m: 0,
        p: 0,
      }}
    >
      {codes.map((code) => (
        <li key={code}>
          <TypeCard code={code} showTagline={showTaglines} />
        </li>
      ))}
    </Box>
  );
}
