import React from 'react';
import { Box, Container } from '@mui/material';
import { useContentIndex } from '../content/store';
import { sectionOf } from '../content/sections';
import useLangContext, { useT } from '../i18n/useLangContext';
import ContentPage from '../components/content/ContentPage';
import PageHeader from '../components/content/PageHeader';
import VideoTile from '../components/content/VideoTile';
import Seo from '../seo/Seo';
import { hubStructuredData } from '../seo/structuredData';

const SECTION = sectionOf('videos');

export default function VideosPage() {
  const t = useT();
  const { lang } = useLangContext();
  const { videos } = useContentIndex();
  return (
    <ContentPage header={<PageHeader section={SECTION} title={t.videos_heading} intro={t.videos_intro} />}>
      <Seo
        title={t.seo_videos_title(videos.length)}
        description={t.seo_videos_description}
        image="videos"
        jsonLd={hubStructuredData(t, lang, SECTION, {
          title: t.videos_heading,
          description: t.seo_videos_description,
          items: videos.map(({ slug, title }) => ({ name: title, path: `/videos/${slug}/` })),
        })}
      />
      <Box sx={{ bgcolor: SECTION.light, py: { xs: 4, md: 7 } }}>
        <Container
          maxWidth="lg"
          sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 2.5, md: 4 } }}
        >
          {videos.map((video) => <VideoTile key={video.slug} video={video} showDescription headingLevel="h2" />)}
        </Container>
      </Box>
    </ContentPage>
  );
}
