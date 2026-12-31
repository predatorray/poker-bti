import { Container, Divider, Link, Stack } from '@mui/material';
import React, { ReactNode } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import useLangContext, { useLocalizedPath, useT } from '../i18n/useLangContext';
import { getTranslations } from '../i18n/translations';
import { SUPPORTED_LANGUAGES } from '../i18n/translations.type';
import { localizePath } from '../i18n/localePath';
import { setLanguagePreference } from '../i18n/LocalLanguagePreference';
import { HTML_LANG } from '../seo/site';

function ExternalLink({ children, href }: { href: string; children?: ReactNode }) {
  return (
    <Link href={href} target="_blank" underline="hover" rel="noopener">
      {children}
    </Link>
  );
}

function InternalLink({ children, to }: { to: string; children?: ReactNode }) {
  return (
    <Link component={RouterLink} to={to} underline="hover">
      {children}
    </Link>
  );
}

export default function Footer() {
  const t = useT();
  const { lang } = useLangContext();
  const localized = useLocalizedPath();
  const { pathname } = useLocation();

  return (
    <Container
      component="footer"
      sx={{
        mt: 8,
        fontSize: 12,
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Stack
        direction="row"
        divider={<Divider orientation="vertical" flexItem />}
        spacing={2}
        useFlexGap
        sx={{ my: 2, justifyContent: 'center', flexWrap: 'wrap' }}
      >
        <InternalLink to={localized('/')}>{t.nav_home}</InternalLink>
        <InternalLink to={localized('/types/')}>{t.nav_types}</InternalLink>
        {/* Plain links, so crawlers can reach the other language: the header
            menu only renders its items once opened. */}
        {SUPPORTED_LANGUAGES.filter((l) => l !== lang).map((l) => (
          <Link
            key={l}
            component={RouterLink}
            to={localizePath(pathname, l)}
            hrefLang={l}
            lang={HTML_LANG[l]}
            onClick={() => setLanguagePreference(l)}
            underline="hover"
            data-testid={`footer-language-${l}`}
          >
            {getTranslations(l).lang}
          </Link>
        ))}
        <ExternalLink href="https://www.predatorray.me">{t.footer_author}</ExternalLink>
        <ExternalLink href="https://github.com/predatorray/poker-bti">{t.footer_source}</ExternalLink>
      </Stack>
    </Container>
  );
}
