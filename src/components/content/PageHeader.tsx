import React, { ReactNode } from 'react';
import { Box, Breadcrumbs, Container, Link, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { Section } from '../../content/sections';
import { useLocalizedPath, useT } from '../../i18n/useLangContext';
import { DISPLAY_FONT, INK } from '../../theme';
import PokerChip from '../poker/PokerChip';
import Suit from '../poker/Suit';

interface PageHeaderProps {
  section: Section;
  title: string;
  intro?: string;
  /** Small print under the title, e.g. reading time. */
  meta?: ReactNode;
  /** True for a page inside the section, which then links back to the hub. */
  nested?: boolean;
}

/** The coloured band that opens every content page. */
export default function PageHeader({ section, title, intro, meta, nested = false }: PageHeaderProps) {
  const t = useT();
  const localized = useLocalizedPath();
  const { suit, bg, deep, on } = section;
  return (
    <Box
      sx={{
        color: on,
        background: `repeating-conic-gradient(from 3deg at 88% 60%, ${bg} 0 10deg, color-mix(in srgb, ${bg}, ${on === INK ? '#fff' : '#000'} 9%) 10deg 20deg)`,
      }}
    >
      <Container maxWidth="lg" sx={{ pt: 2, pb: { xs: 4.5, md: 6 } }}>
        <Breadcrumbs aria-label={t.nav_breadcrumb_label} sx={{ color: on, fontSize: '.9rem', fontWeight: 700 }}>
          <Link component={RouterLink} to={localized('/')} color="inherit" underline="hover">
            {t.app_title}
          </Link>
          {nested ? (
            <Link component={RouterLink} to={localized(section.path)} color="inherit" underline="hover">
              {t[`nav_${section.key}`]}
            </Link>
          ) : (
            <span aria-current="page">{t[`nav_${section.key}`]}</span>
          )}
        </Breadcrumbs>
        <Stack direction="row" useFlexGap spacing={{ xs: 2, md: 3 }} alignItems="center" sx={{ mt: { xs: 3, md: 4 } }}>
          <PokerChip color={deep} size={{ xs: 56, md: 84 }} sx={{ display: { xs: nested ? 'none' : 'inline-grid', sm: 'inline-grid' } }}>
            {suit ? (
              <Suit suit={suit} size={26} />
            ) : (
              <Box component="span" sx={{ color: deep, fontFamily: DISPLAY_FONT, fontSize: { xs: '.95rem', md: '1.35rem' } }}>Aa</Box>
            )}
          </PokerChip>
          <Typography variant="h2" component="h1" sx={{ fontSize: 'clamp(1.9rem, 4.6vw, 3.2rem)', lineHeight: 1.15, textWrap: 'balance' }}>
            {title}
          </Typography>
        </Stack>
        {intro && (
          <Typography sx={{ mt: 2.5, maxWidth: '64ch', lineHeight: 1.7, fontSize: '1.05rem', fontWeight: 700 }}>
            {intro}
          </Typography>
        )}
        {meta && <Typography component="div" sx={{ mt: 2, fontWeight: 800 }}>{meta}</Typography>}
      </Container>
    </Box>
  );
}
