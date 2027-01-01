import React from 'react';
import { Box, Button, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useLocalizedPath, useT } from '../i18n/useLangContext';
import { GOLD } from '../theme';

/** Closes a page by sending readers to the personality test. */
export default function TestCta({ heading }: { heading?: string }) {
  const t = useT();
  const localized = useLocalizedPath();
  return (
    <Box component="section" sx={{ bgcolor: GOLD, py: { xs: 6, md: 8 }, px: 2, textAlign: 'center' }}>
      <Typography variant="h3" component="h2" sx={{ fontSize: { xs: '1.6rem', md: '2.2rem' } }}>
        {heading ?? t.test_cta_heading}
      </Typography>
      <Button
        component={RouterLink}
        to={localized('/test/')}
        variant="contained"
        size="large"
        sx={{ mt: 3, px: 6, py: 1.75, fontSize: '1.25rem' }}
      >
        {t.home_cta_start}
      </Button>
    </Box>
  );
}
