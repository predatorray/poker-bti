import React from 'react';
import { Box, Container, Typography } from '@mui/material';
import { useContent } from '../content/store';
import { sectionOf } from '../content/sections';
import { NewsItem } from '../content/types';
import useFormatDate from '../content/useFormatDate';
import useScrollToHash from '../content/useScrollToHash';
import useLangContext, { useT } from '../i18n/useLangContext';
import ContentPage from '../components/content/ContentPage';
import PageHeader from '../components/content/PageHeader';
import Prose, { ANCHOR_OFFSET } from '../components/content/Prose';
import Sources from '../components/content/Sources';
import Seo from '../seo/Seo';
import { hubStructuredData } from '../seo/structuredData';

const SECTION = sectionOf('news');

export default function NewsPage() {
  const t = useT();
  const { lang } = useLangContext();
  const formatDate = useFormatDate();
  const news = useContent<NewsItem[]>('news');
  useScrollToHash(Boolean(news));
  return (
    <ContentPage header={<PageHeader section={SECTION} title={t.news_heading} intro={t.news_intro} />}>
      <Seo
        title={t.seo_news_title}
        description={t.seo_news_description}
        image="news"
        jsonLd={hubStructuredData(t, lang, SECTION, {
          title: t.news_heading,
          description: t.seo_news_description,
          items: (news ?? []).map(({ id, title }) => ({ name: title, path: `/news/#${id}` })),
        })}
      />
      <Container maxWidth="lg" sx={{ py: { xs: 1, md: 3 } }}>
        {news?.map(({ id, date, title, body, sources }) => (
          <Box
            key={id}
            id={id}
            component="article"
            sx={{
              scrollMarginTop: ANCHOR_OFFSET - 20,
              display: 'grid',
              gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '180px minmax(0, 1fr)' },
              columnGap: 5,
              rowGap: 0.5,
              py: { xs: 3.5, md: 5 },
              '& + &': { borderTop: '2px solid', borderColor: 'divider' },
            }}
          >
            <Typography component="time" dateTime={date} sx={{ pt: { md: 0.75 }, fontWeight: 800, color: SECTION.deep }}>
              {formatDate(date)}
            </Typography>
            <Box>
              <Typography variant="h4" component="h2" sx={{ mb: 1.5, fontSize: { xs: '1.35rem', md: '1.6rem' }, lineHeight: 1.3, textWrap: 'balance' }}>
                {title}
              </Typography>
              <Prose blocks={body} tint={SECTION.light} />
              <Sources sources={sources} />
            </Box>
          </Box>
        ))}
      </Container>
    </ContentPage>
  );
}
