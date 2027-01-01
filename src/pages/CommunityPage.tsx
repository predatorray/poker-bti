import React from 'react';
import { Box, Button, Container, Link, Typography } from '@mui/material';
import { useContent } from '../content/store';
import { sectionOf } from '../content/sections';
import { CommunityGroup } from '../content/types';
import useLangContext, { useT } from '../i18n/useLangContext';
import ContentPage from '../components/content/ContentPage';
import PageHeader from '../components/content/PageHeader';
import { InlineText } from '../components/content/Prose';
import Seo from '../seo/Seo';
import { hubStructuredData } from '../seo/structuredData';
import { INK } from '../theme';

const SECTION = sectionOf('community');
const ISSUES_URL = 'https://github.com/predatorray/poker-bti/issues/new';

export default function CommunityPage() {
  const t = useT();
  const { lang } = useLangContext();
  const groups = useContent<CommunityGroup[]>('community');
  return (
    <ContentPage header={<PageHeader section={SECTION} title={t.community_heading} intro={t.community_intro} />}>
      <Seo
        title={t.seo_community_title}
        description={t.seo_community_description}
        image="community"
        jsonLd={hubStructuredData(t, lang, SECTION, {
          title: t.community_heading,
          description: t.seo_community_description,
          items: (groups ?? []).map(({ id, name }) => ({ name, path: `/community/#${id}` })),
        })}
      />
      {groups?.map(({ id, name, intro, items }, i) => (
        <Box key={id} component="section" id={id} sx={{ bgcolor: i % 2 ? SECTION.light : '#fff', py: { xs: 5, md: 7 }, scrollMarginTop: 56 }}>
          <Container
            maxWidth="lg"
            sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '300px minmax(0, 1fr)' }, columnGap: 7, rowGap: 3 }}
          >
            <Box>
              <Typography variant="h3" component="h2" sx={{ fontSize: { xs: '1.5rem', md: '1.9rem' }, lineHeight: 1.25, textWrap: 'balance' }}>{name}</Typography>
              <Typography sx={{ mt: 1.5, lineHeight: 1.7, maxWidth: '60ch' }}><InlineText content={intro} /></Typography>
            </Box>
            <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none' }}>
              {items.map(({ name: item, url, note }) => (
                <Box
                  component="li"
                  key={item}
                  sx={{ py: 1.75, lineHeight: 1.65, borderTop: '2px solid rgba(27,18,64,.12)', '&:first-of-type': { borderTop: { md: 0 }, pt: { md: 0.5 } } }}
                >
                  <Box sx={{ fontWeight: 800, fontSize: '1.1rem' }}>
                    {url ? <Link href={url} target="_blank" rel="noopener" color="secondary">{item}</Link> : item}
                  </Box>
                  <Box sx={{ color: 'text.secondary' }}><InlineText content={note} /></Box>
                </Box>
              ))}
            </Box>
          </Container>
        </Box>
      ))}
      <Box component="section" sx={{ bgcolor: SECTION.bg, color: SECTION.on, py: { xs: 5, md: 7 } }}>
        <Container maxWidth="lg">
          <Typography variant="h3" component="h2" sx={{ fontSize: { xs: '1.5rem', md: '1.9rem' } }}>{t.community_suggest_heading}</Typography>
          <Typography sx={{ mt: 1.5, maxWidth: '60ch', lineHeight: 1.7, fontWeight: 700 }}>{t.community_suggest_body}</Typography>
          <Button href={ISSUES_URL} target="_blank" rel="noopener" variant="outlined" color="inherit" size="large" sx={{ mt: 2.5, borderWidth: 3, borderColor: INK }}>
            {t.community_suggest_cta}
          </Button>
        </Container>
      </Box>
    </ContentPage>
  );
}
