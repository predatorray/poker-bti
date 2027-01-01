import React, { ReactNode } from 'react';
import { Box, Button, Container, Link, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useContentIndex } from '../../content/store';
import useFormatDate from '../../content/useFormatDate';
import { useLocalizedPath, useT } from '../../i18n/useLangContext';
import { GOLD } from '../../theme';
import VideoTile from './VideoTile';

const GUIDES = ['how-to-play', 'hand-rankings', 'starting-hands', 'pot-odds', 'bluffing', 'tilt-control'];

function Block({ heading, more, to, children }: { heading: string; more: string; to: string; children: ReactNode }) {
  const localized = useLocalizedPath();
  return (
    <Box>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', columnGap: 3, rowGap: 0.5 }}>
        <Typography variant="h4" component="h3" sx={{ fontSize: { xs: '1.35rem', md: '1.6rem' } }}>{heading}</Typography>
        <Link component={RouterLink} to={localized(to)} sx={{ fontWeight: 800, color: GOLD, textDecorationColor: 'currentColor' }}>{more}</Link>
      </Box>
      {children}
    </Box>
  );
}

/** The home page's way into everything that isn't the test. */
export default function HomeHub() {
  const t = useT();
  const localized = useLocalizedPath();
  const formatDate = useFormatDate();
  const { guides, videos, latestNews, glossaryCount } = useContentIndex();
  const rowSx = {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: 2,
    py: 1.4,
    borderTop: '2px solid rgba(255,255,255,.16)',
    lineHeight: 1.45,
  };
  const noteSx = { flexShrink: 0, fontSize: '.875rem', fontWeight: 700, color: '#cfc5ee' };

  return (
    <Box component="section" sx={{ bgcolor: '#2c1f63', color: '#fff', py: { xs: 6, md: 9 } }} data-testid="home-hub">
      <Container maxWidth="lg">
        <Typography variant="h3" component="h2" sx={{ fontSize: { xs: '1.7rem', md: '2.6rem' } }}>{t.home_hub_heading}</Typography>
        <Typography sx={{ mt: 1.5, mb: { xs: 4, md: 5 }, maxWidth: '60ch', lineHeight: 1.7, fontSize: '1.05rem' }}>{t.home_hub_intro}</Typography>

        <Block heading={t.home_hub_videos} more={t.home_hub_all_videos} to="/videos/">
          <Box sx={{ mt: 2.5, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' }, gap: { xs: 2.5, md: 3 } }}>
            {videos.slice(0, 3).map((video) => <VideoTile key={video.slug} video={video} headingLevel="h3" />)}
          </Box>
        </Block>

        <Box sx={{ mt: { xs: 5, md: 7 }, display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' }, columnGap: 8, rowGap: 5 }}>
          <Block heading={t.home_hub_guides} more={t.home_hub_all_guides} to="/learn/">
            <Box component="ul" sx={{ m: 0, mt: 2, p: 0, listStyle: 'none' }}>
              {GUIDES.map((slug) => guides.find((g) => g.slug === slug)!).map(({ slug, title, minutes }) => (
                <Box component="li" key={slug} sx={rowSx}>
                  <Link component={RouterLink} to={localized(`/learn/${slug}/`)} color="inherit" underline="hover" sx={{ fontWeight: 800 }}>{title}</Link>
                  <Box component="span" sx={noteSx}>{t.guide_minutes(minutes)}</Box>
                </Box>
              ))}
            </Box>
          </Block>
          <Block heading={t.home_hub_news} more={t.home_hub_all_news} to="/news/">
            <Box component="ul" sx={{ m: 0, mt: 2, p: 0, listStyle: 'none' }}>
              {latestNews.map(({ id, title, date }) => (
                <Box component="li" key={id} sx={rowSx}>
                  <Link component={RouterLink} to={localized(`/news/#${id}`)} color="inherit" underline="hover" sx={{ fontWeight: 800 }}>{title}</Link>
                  <Box component="time" dateTime={date} sx={noteSx}>{formatDate(date)}</Box>
                </Box>
              ))}
            </Box>
          </Block>
        </Box>

        <Box sx={{ mt: { xs: 5, md: 6 }, display: 'flex', flexWrap: 'wrap', gap: 2 }}>
          {[
            { to: '/glossary/', label: t.home_hub_glossary(glossaryCount) },
            { to: '/community/', label: t.community_heading },
          ].map(({ to, label }) => (
            <Button
              key={to}
              component={RouterLink}
              to={localized(to)}
              variant="outlined"
              color="inherit"
              size="large"
              sx={{ borderWidth: 3, borderColor: '#fff' }}
            >
              {label}
            </Button>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
