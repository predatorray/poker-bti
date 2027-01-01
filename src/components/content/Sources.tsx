import React from 'react';
import { Link, Typography } from '@mui/material';
import { Source } from '../../content/types';
import { useT } from '../../i18n/useLangContext';

export default function Sources({ sources }: { sources: Source[] }) {
  const t = useT();
  return (
    <Typography sx={{ mt: 2, fontSize: '.9rem', color: 'text.secondary' }}>
      {t.content_sources}{' '}
      {sources.map(({ name, url }, i) => (
        <React.Fragment key={url}>
          {i > 0 && ', '}
          <Link href={url} target="_blank" rel="noopener" color="inherit" sx={{ fontWeight: 700 }}>{name}</Link>
        </React.Fragment>
      ))}
    </Typography>
  );
}
