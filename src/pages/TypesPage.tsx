import React from 'react';
import { Box, Button, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import useLangContext, { useLocalizedPath, useT } from '../i18n/useLangContext';
import { PLAY_STYLES, typesInStyle } from '../bti/playStyles';
import Footer from '../components/Footer';
import TypeGrid from '../components/TypeGrid';
import Seo from '../seo/Seo';
import { typesStructuredData } from '../seo/structuredData';

export default function TypesPage() {
  const t = useT();
  const { lang } = useLangContext();
  const localized = useLocalizedPath();

  return (
    <Box data-testid="types-page">
      <Seo
        title={t.seo_types_title}
        description={t.seo_types_description}
        jsonLd={typesStructuredData(t, lang)}
      />
      <Typography
        component="h1"
        variant="h3"
        sx={{ fontSize: { xs: '1.9rem', sm: '2.5rem' } }}
      >
        {t.types_heading}
      </Typography>
      <Typography
        variant="body1"
        sx={{ mt: 2, color: 'text.secondary', lineHeight: 1.7, maxWidth: 680 }}
      >
        {t.types_intro}
      </Typography>

      {PLAY_STYLES.map((style) => (
        <Box component="section" key={style} sx={{ mt: { xs: 5, sm: 7 } }}>
          <Typography
            component="h2"
            variant="h4"
            sx={{ fontSize: { xs: '1.4rem', sm: '1.75rem' } }}
          >
            {t[`style_${style}_heading`]}
          </Typography>
          <Typography
            variant="body1"
            sx={{ mt: 1, mb: 3, lineHeight: 1.7, maxWidth: 680 }}
          >
            {t[`style_${style}_description`]}
          </Typography>
          <TypeGrid codes={typesInStyle(style)} showTaglines />
        </Box>
      ))}

      <Stack spacing={2} alignItems="center" sx={{ mt: { xs: 6, sm: 8 } }}>
        <Typography component="h2" variant="h5" textAlign="center">
          {t.types_cta_heading}
        </Typography>
        <Button
          component={RouterLink}
          to={localized('/test/')}
          variant="contained"
          size="large"
        >
          {t.home_cta_start}
        </Button>
      </Stack>
      <Footer />
    </Box>
  );
}
