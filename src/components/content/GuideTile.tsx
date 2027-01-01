import React from 'react';
import { Box, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { sectionOf } from '../../content/sections';
import { GuideSummary } from '../../content/types';
import { useLocalizedPath, useT } from '../../i18n/useLangContext';
import { INK } from '../../theme';

const { deep } = sectionOf('learn');

interface GuideTileProps {
  guide: GuideSummary;
  /** Shown above the title, e.g. "Start here". */
  label?: string;
  headingLevel?: 'h2' | 'h3';
}

export default function GuideTile({ guide, label, headingLevel = 'h3' }: GuideTileProps) {
  const t = useT();
  const localized = useLocalizedPath();
  return (
    <Box
      component={RouterLink}
      to={localized(`/learn/${guide.slug}/`)}
      data-testid={`guide-tile-${guide.slug}`}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        bgcolor: '#fff',
        color: INK,
        textDecoration: 'none',
        borderRadius: '18px',
        p: 2.5,
        boxShadow: `0 6px 0 ${deep}`,
        transition: 'transform .18s ease-out',
        '&:hover, &:focus-visible': { transform: 'translateY(-6px)' },
      }}
    >
      {label && <Typography sx={{ mb: 0.5, fontWeight: 800, fontSize: '.9rem', color: 'primary.main' }}>{label}</Typography>}
      <Typography component={headingLevel} sx={{ fontWeight: 800, fontSize: '1.15rem', lineHeight: 1.35 }}>
        {guide.title}
      </Typography>
      <Typography sx={{ mt: 1, mb: 1.5, lineHeight: 1.6, fontSize: '.95rem', color: 'text.secondary' }}>
        {guide.description}
      </Typography>
      <Typography sx={{ mt: 'auto', fontWeight: 800, fontSize: '.875rem', color: deep }}>
        {t.guide_minutes(guide.minutes)}
      </Typography>
    </Box>
  );
}
