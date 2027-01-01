import { Box, Link, Stack, Typography } from '@mui/material';
import React, { ReactNode } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import useLangContext, { useLocalizedPath, useT } from '../i18n/useLangContext';
import { getTranslations } from '../i18n/translations';
import { SUPPORTED_LANGUAGES } from '../i18n/translations.type';
import { localizePath } from '../i18n/localePath';
import { setLanguagePreference } from '../i18n/LocalLanguagePreference';
import { HTML_LANG } from '../seo/site';
import { SECTIONS } from '../content/sections';
import { INK } from '../theme';

function ExternalLink({ children, href }: { href: string; children?: ReactNode }) {
  return (
    <Link href={href} target="_blank" underline="hover" rel="noopener" color="inherit">
      {children}
    </Link>
  );
}

function InternalLink({ children, to }: { to: string; children?: ReactNode }) {
  return (
    <Link component={RouterLink} to={to} underline="hover" color="inherit">
      {children}
    </Link>
  );
}

export default function Footer() {
  const t = useT();
  const { lang } = useLangContext();
  const localized = useLocalizedPath();
  const { pathname } = useLocation();

  const rowSx = { columnGap: { xs: 3, sm: 4 }, rowGap: 1.5, flexWrap: 'wrap', justifyContent: 'center' };

  return (
    <Box component="footer" sx={{ bgcolor: INK, color: '#fff', px: 2, py: 3.5, fontSize: 14, fontWeight: 700 }}>
      <Stack direction="row" useFlexGap sx={rowSx}>
        <InternalLink to={localized('/')}>{t.nav_home}</InternalLink>
        <InternalLink to={localized('/types/')}>{t.nav_types}</InternalLink>
        {SECTIONS.map(({ key, path }) => (
          <InternalLink key={key} to={localized(path)}>{t[`nav_${key}`]}</InternalLink>
        ))}
      </Stack>
      <Stack direction="row" useFlexGap sx={{ ...rowSx, mt: 2 }}>
        {/* Plain links, so crawlers can reach the other languages: the header menu
            only renders its items once opened. */}
        {SUPPORTED_LANGUAGES.filter((l) => l !== lang).map((l) => (
          <Link
            key={l}
            component={RouterLink}
            to={localizePath(pathname, l)}
            hrefLang={l}
            lang={HTML_LANG[l]}
            onClick={() => setLanguagePreference(l)}
            underline="hover"
            color="inherit"
            data-testid={`footer-language-${l}`}
          >
            {getTranslations(l).lang}
          </Link>
        ))}
        <ExternalLink href="https://www.predatorray.me">{t.footer_author}</ExternalLink>
        <ExternalLink href="https://github.com/predatorray/poker-bti">{t.footer_source}</ExternalLink>
      </Stack>
      <Typography sx={{ mt: 2.5, mx: 'auto', maxWidth: '72ch', textAlign: 'center', fontSize: 13, lineHeight: 1.6, color: '#c9c0ea' }}>
        {t.footer_note}
      </Typography>
    </Box>
  );
}
