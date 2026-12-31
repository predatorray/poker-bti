import React from 'react';
import { Box, Card, CardActionArea, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useLocalizedPath, useT } from '../i18n/useLangContext';
import {
  TYPE_THUMBNAILS,
  TYPE_THUMBNAIL_HEIGHT,
  TYPE_THUMBNAIL_WIDTH,
} from '../assets/typeImages';
import { TypeCode } from '../bti/types';

interface TypeCardProps {
  code: TypeCode;
  showTagline?: boolean;
}

export default function TypeCard({ code, showTagline = false }: TypeCardProps) {
  const t = useT();
  const localized = useLocalizedPath();
  const { name, tagline } = t.types[code];

  return (
    <Card variant="outlined" sx={{ height: '100%' }}>
      <CardActionArea
        component={RouterLink}
        to={localized(`/result/${code}/`)}
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
          justifyContent: 'flex-start',
        }}
        data-testid={`type-card-${code}`}
      >
        <Box
          component="img"
          src={TYPE_THUMBNAILS[code]}
          alt=""
          width={TYPE_THUMBNAIL_WIDTH}
          height={TYPE_THUMBNAIL_HEIGHT}
          loading="lazy"
          sx={{ width: '100%', height: 'auto', display: 'block' }}
        />
        <Box sx={{ p: 1.5 }}>
          <Typography
            component="span"
            variant="caption"
            sx={{
              display: 'block',
              color: 'primary.main',
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
              fontWeight: 700,
              letterSpacing: '0.08em',
            }}
          >
            {code}
          </Typography>
          <Typography
            component="span"
            variant="subtitle2"
            sx={{ display: 'block', lineHeight: 1.35 }}
          >
            {name}
          </Typography>
          {showTagline && (
            <Typography
              component="span"
              variant="caption"
              sx={{ display: 'block', mt: 0.5, color: 'text.secondary' }}
            >
              {tagline}
            </Typography>
          )}
        </Box>
      </CardActionArea>
    </Card>
  );
}
