import React from 'react';
import { Box, Container, Typography } from '@mui/material';
import { useContentIndex } from '../content/store';
import { sectionOf } from '../content/sections';
import { GuideCategory } from '../content/types';
import useLangContext, { useT } from '../i18n/useLangContext';
import ContentPage from '../components/content/ContentPage';
import GuideTile from '../components/content/GuideTile';
import PageHeader from '../components/content/PageHeader';
import Seo from '../seo/Seo';
import { hubStructuredData } from '../seo/structuredData';

const SECTION = sectionOf('learn');
const CATEGORIES: GuideCategory[] = ['basics', 'strategy', 'mindset'];

export default function LearnPage() {
  const t = useT();
  const { lang } = useLangContext();
  const { guides } = useContentIndex();
  return (
    <ContentPage header={<PageHeader section={SECTION} title={t.learn_heading} intro={t.learn_intro} />}>
      <Seo
        title={t.seo_learn_title}
        description={t.seo_learn_description}
        image="learn"
        jsonLd={hubStructuredData(t, lang, SECTION, {
          title: t.learn_heading,
          description: t.seo_learn_description,
          items: guides.map(({ slug, title }) => ({ name: title, path: `/learn/${slug}/` })),
        })}
      />
      {CATEGORIES.map((category, i) => (
        <Box key={category} component="section" sx={{ bgcolor: i % 2 ? '#fff' : SECTION.light, py: { xs: 5, md: 7 } }}>
          <Container maxWidth="lg">
            <Typography variant="h3" component="h2" sx={{ fontSize: { xs: '1.6rem', md: '2.2rem' } }}>
              {t.learn_categories[category].name}
            </Typography>
            <Typography sx={{ mt: 1, maxWidth: '64ch', lineHeight: 1.7, fontWeight: 700 }}>
              {t.learn_categories[category].summary}
            </Typography>
            <Box
              sx={{
                mt: { xs: 3, md: 4 },
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' },
                gap: { xs: 2.5, md: 3 },
                // White tiles on the white band need an outline of their own.
                ...(i % 2 ? { '& > a': { outline: `2px solid ${SECTION.light}` } } : {}),
              }}
            >
              {guides.filter((g) => g.category === category).map((guide) => (
                <GuideTile
                  key={guide.slug}
                  guide={guide}
                  label={guide === guides[0] ? t.learn_start_here : undefined}
                />
              ))}
            </Box>
          </Container>
        </Box>
      ))}
    </ContentPage>
  );
}
