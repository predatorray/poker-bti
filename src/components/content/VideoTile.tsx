import React from 'react';
import { Box, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { sectionOf } from '../../content/sections';
import { VideoSummary } from '../../content/types';
import { useLocalizedPath } from '../../i18n/useLangContext';
import { FELT, FELT_DEEP, INK } from '../../theme';
import PlayingCard from './PlayingCard';

const { deep } = sectionOf('videos');

interface VideoTileProps {
  video: VideoSummary;
  showDescription?: boolean;
  headingLevel?: 'h2' | 'h3';
}

/** A famous hand as the cards on the felt, which also works where YouTube is blocked. */
export default function VideoTile({ video, showDescription = false, headingLevel = 'h3' }: VideoTileProps) {
  const localized = useLocalizedPath();
  return (
    <Box
      component={RouterLink}
      to={localized(`/videos/${video.slug}/`)}
      data-testid={`video-tile-${video.slug}`}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        bgcolor: '#fff',
        color: INK,
        textDecoration: 'none',
        borderRadius: '18px',
        p: 1,
        boxShadow: `0 6px 0 ${deep}`,
        transition: 'transform .18s ease-out',
        '&:hover, &:focus-visible': { transform: 'translateY(-6px)' },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: { xs: 2, sm: 2.5 },
          height: 118,
          borderRadius: '12px',
          background: `radial-gradient(ellipse at 50% 0%, #16a567, ${FELT} 45%, ${FELT_DEEP})`,
        }}
      >
        {video.players.map(({ name, cards }) => (
          <Box key={name} sx={{ display: 'flex' }}>
            {cards.map((card, i) => (
              <Box key={card} sx={{ display: 'flex', ml: i ? '-10px' : 0, transform: `rotate(${i ? 7 : -7}deg)` }}>
                <PlayingCard card={card} size={{ 2: 76, 3: 62 }[video.players.length] ?? 56} />
              </Box>
            ))}
          </Box>
        ))}
      </Box>
      <Box sx={{ p: 1.25, pt: 1.5 }}>
        <Typography sx={{ fontWeight: 800, fontSize: '.875rem', color: deep }}>
          {video.year} · {video.event}
        </Typography>
        <Typography component={headingLevel} sx={{ mt: 0.25, fontWeight: 800, fontSize: '1.1rem', lineHeight: 1.35 }}>
          {video.title}
        </Typography>
        {showDescription && (
          <Typography sx={{ mt: 1, lineHeight: 1.6, fontSize: '.95rem', color: 'text.secondary' }}>
            {video.description}
          </Typography>
        )}
      </Box>
    </Box>
  );
}
