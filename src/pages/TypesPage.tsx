import React from 'react';
import { Box, Container, Stack, Typography } from '@mui/material';
import useLangContext, { useT } from '../i18n/useLangContext';
import { FAMILIES } from '../bti/families';
import Footer from '../components/Footer';
import TestCta from '../components/TestCta';
import TypeTile from '../components/TypeTile';
import PokerChip from '../components/poker/PokerChip';
import Suit from '../components/poker/Suit';
import Seo from '../seo/Seo';
import { typesStructuredData } from '../seo/structuredData';

export default function TypesPage() {
  const t = useT();
  const { lang } = useLangContext();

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

      <TestCta heading={t.types_cta_heading} />
      <Footer />
    </Box>
  );
}
