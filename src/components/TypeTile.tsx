import React from 'react';
import { Box, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { TYPE_THUMBS } from '../assets/typeImages';
import { familyOf } from '../bti/families';
import { TypeCode } from '../bti/types';
import { useLocalizedPath, useT } from '../i18n/useLangContext';
import { INK } from '../theme';

interface TypeTileProps {
  code: TypeCode;
  showTagline?: boolean;
}

/** A small character card that opens the type's page. */
export default function TypeTile({ code, showTagline = false }: TypeTileProps) {
  const t = useT();
  const localized = useLocalizedPath();
  const family = familyOf(code);
  return (
    <Box
      component={RouterLink}
      to={localized(`/result/${code}/`)}
      data-testid={`type-tile-${code}`}
      sx={{
        display: 'block',
        bgcolor: '#fff',
        color: INK,
        textDecoration: 'none',
        borderRadius: '18px',
        p: 1,
        pb: 1.25,
        boxShadow: `0 6px 0 ${family.deep}`,
        transition: 'transform .18s ease-out',
        '&:hover, &:focus-visible': { transform: 'translateY(-8px) rotate(-1.5deg)' },
      }}
    >
      <Box
        component="img"
        src={TYPE_THUMBS[code]}
        alt=""
        loading="lazy"
        width={416}
        height={608}
        sx={{ width: '100%', height: 'auto', borderRadius: '12px', display: 'block', bgcolor: family.light }}
      />
      <Typography sx={{ mt: 1, px: 0.5, fontWeight: 800, lineHeight: 1.25, fontSize: { xs: '.9rem', sm: '1rem' } }}>
        {t.types[code].name}
      </Typography>
      <Typography sx={{ px: 0.5, fontWeight: 700, fontSize: '.85rem', color: family.deep }}>{code}</Typography>
      {showTagline && (
        <Typography sx={{ mt: 0.5, px: 0.5, fontSize: '.85rem', lineHeight: 1.45, color: 'text.secondary' }}>
          {t.types[code].tagline}
        </Typography>
      )}
    </Box>
  );
}
