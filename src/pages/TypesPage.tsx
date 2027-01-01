import React from 'react';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import useLangContext, { useLocalizedPath, useT } from '../i18n/useLangContext';
import { FAMILIES } from '../bti/families';
import Footer from '../components/Footer';
import TypeTile from '../components/TypeTile';
import PokerChip from '../components/poker/PokerChip';
import Suit from '../components/poker/Suit';
import Seo from '../seo/Seo';
import { typesStructuredData } from '../seo/structuredData';
import { GOLD } from '../theme';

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
      <Box sx={{ bgcolor: '#fff', py: { xs: 5, md: 8 } }}>
        <Container maxWidth="lg">
          <Typography variant="h2" component="h1" sx={{ fontSize: 'clamp(2rem, 5vw, 3.4rem)', lineHeight: 1.12 }}>
            {t.types_heading}
          </Typography>
          <Typography sx={{ mt: 2.5, maxWidth: '68ch', lineHeight: 1.75, fontSize: '1.05rem' }}>
            {t.types_intro}
          </Typography>
        </Container>
      </Box>

      {FAMILIES.map((family) => {
        const copy = t.families[family.key];
        return (
          <Box component="section" key={family.key} sx={{ bgcolor: family.bg, py: { xs: 5, md: 7 } }}>
            <Container maxWidth="lg">
              <Box sx={{ color: family.on }}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <PokerChip color={family.deep} size={{ xs: 56, md: 72 }}>
                    <Suit suit={family.suit} size={24} />
                  </PokerChip>
                  <Typography variant="h3" component="h2" sx={{ fontSize: { xs: '1.5rem', md: '2.2rem' }, lineHeight: 1.25 }}>
                    {copy.guide_heading}
                  </Typography>
                </Stack>
                <Typography sx={{ mt: 2, maxWidth: '68ch', lineHeight: 1.75, fontWeight: 700 }}>
                  {copy.guide}
                </Typography>
              </Box>
              <Box
                sx={{
                  mt: { xs: 3, md: 4 },
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(4, 1fr)' },
                  gap: { xs: 1.5, md: 2.5 },
                }}
              >
                {family.types.map((code) => (
                  <TypeTile key={code} code={code} showTagline />
                ))}
              </Box>
            </Container>
          </Box>
        );
      })}

      <Box sx={{ bgcolor: GOLD, py: { xs: 6, md: 8 }, px: 2, textAlign: 'center' }}>
        <Typography variant="h3" component="h2" sx={{ fontSize: { xs: '1.6rem', md: '2.2rem' } }}>
          {t.types_cta_heading}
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
      <Footer />
    </Box>
  );
}
