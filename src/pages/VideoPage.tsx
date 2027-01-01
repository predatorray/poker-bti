import React from 'react';
import { Box, Container, Link, Typography } from '@mui/material';
import { Link as RouterLink, Navigate, useParams } from 'react-router-dom';
import { useContent, useContentIndex } from '../content/store';
import { sectionOf } from '../content/sections';
import { VideoBody, VideoSummary } from '../content/types';
import useLangContext, { useLocalizedPath, useT } from '../i18n/useLangContext';
import ContentPage from '../components/content/ContentPage';
import PageHeader from '../components/content/PageHeader';
import PlayingCard from '../components/content/PlayingCard';
import Prose from '../components/content/Prose';
import Sources from '../components/content/Sources';
import VideoTile from '../components/content/VideoTile';
import Seo from '../seo/Seo';
import { videoStructuredData } from '../seo/structuredData';
import { FELT, FELT_DEEP, GOLD, INK } from '../theme';

const SECTION = sectionOf('videos');

/** Five across still fit on the narrowest phones. */
const CARD_SIZE = 'clamp(54px, 18vw, 74px)';

/** Everybody's hole cards and the board, laid out on the felt. */
function Table({ video }: { video: VideoSummary }) {
  const t = useT();
  return (
    <Box
      sx={{
        color: '#fff',
        borderRadius: '24px',
        p: { xs: 2.5, sm: 3 },
        background: `radial-gradient(ellipse at 50% 0%, #16a567, ${FELT} 45%, ${FELT_DEEP})`,
        boxShadow: `inset 0 0 0 3px ${INK}`,
        display: 'flex',
        flexWrap: 'wrap',
        columnGap: 5,
        rowGap: 3,
      }}
      data-testid="video-table"
    >
      {video.players.map(({ name, cards, won }) => (
        <Box key={name}>
          <Typography sx={{ fontWeight: 800, lineHeight: 1.3 }}>{name}</Typography>
          <Box sx={{ mt: 1, display: 'flex', alignItems: 'center', gap: 0.75 }}>
            {cards.map((card) => <PlayingCard key={card} card={card} size={CARD_SIZE} />)}
            {won && (
              <Typography sx={{ ml: 0.75, px: 1.25, py: 0.5, borderRadius: 999, bgcolor: GOLD, color: INK, fontWeight: 800, fontSize: '.85rem', lineHeight: 1.3 }}>
                {t.video_won}
              </Typography>
            )}
          </Box>
        </Box>
      ))}
      {video.board.length > 0 && (
        <Box>
          <Typography sx={{ fontWeight: 800, lineHeight: 1.3 }}>{t.video_board}</Typography>
          <Box sx={{ mt: 1, display: 'flex', gap: 0.75 }}>
            {video.board.map((card, i) => (
              // The flop sits together; the turn and river come later.
              <Box key={card} sx={{ display: 'flex', ml: i > 2 ? 0.75 : 0 }}>
                <PlayingCard card={card} size={CARD_SIZE} />
              </Box>
            ))}
          </Box>
        </Box>
      )}
      {video.pot && (
        <Box>
          <Typography sx={{ fontWeight: 800, lineHeight: 1.3 }}>{t.video_pot}</Typography>
          <Typography variant="h4" component="p" sx={{ mt: 1.5, fontSize: '1.6rem', color: GOLD }}>{video.pot}</Typography>
        </Box>
      )}
    </Box>
  );
}

export default function VideoPage() {
  const { slug } = useParams<{ slug: string }>();
  const t = useT();
  const { lang } = useLangContext();
  const localized = useLocalizedPath();
  const { videos } = useContentIndex();
  const index = videos.findIndex((v) => v.slug === slug);
  const body = useContent<VideoBody>(`videos/${slug}`);

  if (index < 0) return <Navigate to={localized('/videos/')} replace />;
  const video = videos[index];
  const more = [1, 2, 3].map((n) => videos[(index + n) % videos.length]);
  const headingSx = { fontSize: { xs: '1.4rem', md: '1.65rem' }, mb: 1.5 };

  return (
    <ContentPage
      header={<PageHeader section={SECTION} nested title={video.title} meta={`${video.year} · ${video.event}`} />}
    >
      <Seo
        title={video.seoTitle}
        description={video.description}
        image="videos"
        imageAlt={t.videos_heading}
        type="article"
        jsonLd={videoStructuredData(t, lang, SECTION, video)}
      />
      <Container maxWidth="md" sx={{ py: { xs: 3, md: 6 } }}>
        <Box
          component="iframe"
          // Keyed so that moving to another hand doesn't add a step to the history.
          key={video.youtube}
          src={`https://www.youtube-nocookie.com/embed/${video.youtube}`}
          title={t.video_play(video.title)}
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          // YouTube refuses to play when it can't see which site embeds it.
          referrerPolicy="strict-origin-when-cross-origin"
          sx={{ display: 'block', width: '100%', aspectRatio: '16 / 9', border: 0, borderRadius: '18px', bgcolor: INK }}
        />
        <Typography sx={{ mt: 1.5, mb: 3, lineHeight: 1.6 }}>
          <Link href={`https://www.youtube.com/watch?v=${video.youtube}`} target="_blank" rel="noopener" color="secondary" sx={{ fontWeight: 800 }}>
            {t.video_watch_on(video.channel)}
          </Link>
          {' · '}
          <Box component="span" sx={{ color: 'text.secondary' }}>{t.video_fallback}</Box>
        </Typography>
        <Table video={video} />
        <Box component="article" sx={{ mt: { xs: 4, md: 5 } }} data-testid="video-body">
          {body && (
            <>
              <Typography variant="h4" component="h2" sx={headingSx}>{t.video_story_heading}</Typography>
              <Prose blocks={body.story} tint={SECTION.light} />
              <Typography variant="h4" component="h2" sx={{ ...headingSx, mt: 5 }}>{t.video_lesson_heading}</Typography>
              <Prose blocks={body.lesson} tint={SECTION.light} />
              <Sources sources={[video.source]} />
            </>
          )}
        </Box>
      </Container>
      <Box component="section" sx={{ bgcolor: SECTION.light, py: { xs: 5, md: 7 } }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: 1.5 }}>
            <Typography variant="h3" component="h2" sx={{ fontSize: { xs: '1.5rem', md: '1.9rem' } }}>{t.video_more}</Typography>
            <Link component={RouterLink} to={localized('/videos/')} color="inherit" sx={{ fontWeight: 800 }}>{t.home_hub_all_videos}</Link>
          </Box>
          <Box sx={{ mt: 3, display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: { xs: 2.5, md: 3 } }}>
            {more.map((v) => <VideoTile key={v.slug} video={v} />)}
          </Box>
        </Container>
      </Box>
    </ContentPage>
  );
}
