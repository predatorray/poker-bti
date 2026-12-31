import React from 'react';
import { Box, Button, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import useLangContext, { useLocalizedPath, useT } from '../i18n/useLangContext';
import { ALL_TYPE_CODES, AXES } from '../bti/types';
import Footer from '../components/Footer';
import TypeGrid from '../components/TypeGrid';
import Seo from '../seo/Seo';
import { homeStructuredData } from '../seo/structuredData';

const sectionHeadingSx = { fontSize: { xs: '1.4rem', sm: '1.75rem' } };
const sectionBodySx = { mt: 1.5, lineHeight: 1.7, maxWidth: 680 };

export default function HomePage() {
  const t = useT();
  const { lang } = useLangContext();
  const localized = useLocalizedPath();

  return (
    <>
      <Seo
        title={t.seo_home_title}
        description={t.seo_home_description}
        jsonLd={homeStructuredData(t, lang)}
      />
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          // Fills the first screen but leaves the next heading peeking in.
          minHeight: { xs: 'calc(100vh - 160px)', sm: 'calc(100vh - 200px)' },
          '@supports (min-height: 100svh)': {
            minHeight: { xs: 'calc(100svh - 160px)', sm: 'calc(100svh - 200px)' },
          },
          py: { xs: 4, sm: 6 },
        }}
      >
        <Stack spacing={4} alignItems="center" sx={{ maxWidth: 560, width: '100%' }}>
          <Box textAlign="center">
            <Typography
              variant="overline"
              sx={{ color: 'text.secondary', letterSpacing: '0.18em' }}
            >
              {t.app_subtitle}
            </Typography>
            <Typography
              component="h1"
              variant="h2"
              sx={{
                mt: 1,
                fontSize: { xs: '2.25rem', sm: '3rem' },
                lineHeight: 1.15,
              }}
            >
              {t.app_title}{' '}
              <Box
                component="span"
                sx={{
                  display: 'block',
                  mt: 1,
                  fontSize: { xs: '1.25rem', sm: '1.5rem' },
                  fontWeight: 600,
                  letterSpacing: 0,
                }}
              >
                {t.home_heading}
              </Box>
            </Typography>
          </Box>

          <Typography
            variant="body1"
            textAlign="center"
            sx={{ color: 'text.secondary', maxWidth: 460 }}
          >
            {t.app_description}
          </Typography>

          <Button
            component={RouterLink}
            to={localized('/test/')}
            variant="contained"
            size="large"
            sx={{ px: 5, py: 1.25, fontSize: '1rem' }}
            data-testid="start-test-button"
          >
            {t.home_cta_start}
          </Button>

          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {t.home_footnote}
          </Typography>
        </Stack>
      </Box>

      <Stack spacing={{ xs: 6, sm: 8 }}>
        <Box component="section">
          <Typography component="h2" variant="h4" sx={sectionHeadingSx}>
            {t.home_how_heading}
          </Typography>
          <Typography variant="body1" sx={sectionBodySx}>
            {t.home_how_body}
          </Typography>
          <Box
            sx={{
              mt: 3,
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
              gap: 2,
            }}
          >
            {AXES.map((axis) => (
              <Box
                key={axis}
                sx={{
                  p: { xs: 2, sm: 2.5 },
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 2,
                  bgcolor: 'background.paper',
                }}
              >
                <Typography component="h3" variant="subtitle1" sx={{ fontWeight: 600 }}>
                  {t[`axis_${axis}`]}
                </Typography>
                <Typography variant="body2" sx={{ mt: 0.5, color: 'text.secondary' }}>
                  {t[`axis_${axis}_tagline`]}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <Box component="section">
          <Typography component="h2" variant="h4" sx={sectionHeadingSx}>
            {t.home_types_heading}
          </Typography>
          <Typography variant="body1" sx={{ ...sectionBodySx, mb: 3 }}>
            {t.home_types_body}
          </Typography>
          <TypeGrid codes={ALL_TYPE_CODES} />
          <Box sx={{ mt: 3, textAlign: 'center' }}>
            <Button
              component={RouterLink}
              to={localized('/types/')}
              variant="outlined"
              data-testid="all-types-button"
            >
              {t.home_types_cta}
            </Button>
          </Box>
        </Box>

        <Box component="section">
          <Typography component="h2" variant="h4" sx={sectionHeadingSx}>
            {t.home_faq_heading}
          </Typography>
          <Stack spacing={3} sx={{ mt: 2.5, maxWidth: 680 }}>
            {t.faq.map(({ question, answer }) => (
              <Box key={question}>
                <Typography component="h3" variant="subtitle1" sx={{ fontWeight: 600 }}>
                  {question}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ mt: 0.5, color: 'text.secondary', lineHeight: 1.7 }}
                >
                  {answer}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Box>
      </Stack>
      <Footer />
    </>
  );
}
