import React from 'react';
import { Box, Container, Link, Typography } from '@mui/material';
import { Link as RouterLink, Navigate, useParams } from 'react-router-dom';
import { useContent, useContentIndex } from '../content/store';
import { sectionOf } from '../content/sections';
import { Block, GuideBody } from '../content/types';
import useFormatDate from '../content/useFormatDate';
import useLangContext, { useLocalizedPath, useT } from '../i18n/useLangContext';
import ContentPage from '../components/content/ContentPage';
import GuideTile from '../components/content/GuideTile';
import PageHeader from '../components/content/PageHeader';
import Prose, { InlineText } from '../components/content/Prose';
import Seo from '../seo/Seo';
import { guideStructuredData } from '../seo/structuredData';

const SECTION = sectionOf('learn');

const isHeading = (b: Block): b is Extract<Block, { id: string }> => b.t === 'h2';

export default function GuidePage() {
  const { slug } = useParams<{ slug: string }>();
  const t = useT();
  const { lang } = useLangContext();
  const localized = useLocalizedPath();
  const formatDate = useFormatDate();
  const { guides } = useContentIndex();
  const index = guides.findIndex((g) => g.slug === slug);
  const body = useContent<GuideBody>(`learn/${slug}`);

  if (index < 0) return <Navigate to={localized('/learn/')} replace />;
  const guide = guides[index];
  // The next ones in reading order, starting over at the end.
  const upNext = [1, 2, 3].map((n) => guides[(index + n) % guides.length]);
  const headings = body?.blocks.filter(isHeading) ?? [];

  return (
    <ContentPage
      header={
        <PageHeader
          section={SECTION}
          nested
          title={guide.title}
          meta={`${t.guide_minutes(guide.minutes)} · ${t.content_updated(formatDate(guide.updated))}`}
        />
      }
    >
      <Seo
        title={guide.seoTitle}
        description={guide.description}
        image={`learn-${guide.slug}`}
        imageAlt={guide.title}
        type="article"
        jsonLd={guideStructuredData(t, lang, SECTION, guide)}
      />
      <Container
        maxWidth="lg"
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1fr) 260px' },
          columnGap: 8,
          py: { xs: 4, md: 7 },
        }}
      >
        <Box component="article" data-testid="guide-body">
          {body && <Prose blocks={body.blocks} tint={SECTION.light} />}
        </Box>
        {headings.length > 1 && (
          <Box
            component="nav"
            aria-labelledby="toc-heading"
            sx={{ display: { xs: 'none', md: 'block' }, position: 'sticky', top: 92, alignSelf: 'start' }}
          >
            <Typography id="toc-heading" sx={{ fontWeight: 800 }}>{t.guide_toc}</Typography>
            <Box component="ul" sx={{ m: 0, mt: 1, p: 0, listStyle: 'none' }}>
              {headings.map((h) => (
                <Box component="li" key={h.id} sx={{ py: 0.75, lineHeight: 1.45 }}>
                  <Link href={`#${h.id}`} color="text.secondary" underline="hover" sx={{ fontWeight: 700 }}>
                    <InlineText content={h.c} />
                  </Link>
                </Box>
              ))}
            </Box>
          </Box>
        )}
      </Container>
      <Box component="section" sx={{ bgcolor: SECTION.light, py: { xs: 5, md: 7 } }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: 1.5 }}>
            <Typography variant="h3" component="h2" sx={{ fontSize: { xs: '1.5rem', md: '1.9rem' } }}>{t.guide_more}</Typography>
            <Link component={RouterLink} to={localized('/learn/')} color="inherit" sx={{ fontWeight: 800 }}>{t.home_hub_all_guides}</Link>
          </Box>
          <Box sx={{ mt: 3, display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: { xs: 2.5, md: 3 } }}>
            {upNext.map((g, i) => <GuideTile key={g.slug} guide={g} label={i === 0 ? t.guide_next : undefined} />)}
          </Box>
        </Container>
      </Box>
    </ContentPage>
  );
}
