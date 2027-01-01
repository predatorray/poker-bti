import React from 'react';
import { Box } from '@mui/material';
import { RANKS, Tier, shareOfHands, tierOf } from '../../../content/startingHands';
import { useT } from '../../../i18n/useLangContext';
import { INK } from '../../../theme';

const COLORS: Record<Tier, { bg: string; on: string }> = {
  early: { bg: '#2b1687', on: '#fff' },
  cutoff: { bg: '#6745f0', on: '#fff' },
  button: { bg: '#d9cfff', on: INK },
};
const FOLD = { bg: '#f4f1fb', on: '#6f6692' };

/** 13×13 grid: pairs on the diagonal, suited hands above it, offsuit below. */
export default function StartingHandChart() {
  const t = useT();
  const legend: { tier?: Tier; label: string }[] = [
    { tier: 'early', label: t.chart_early },
    { tier: 'cutoff', label: t.chart_cutoff },
    { tier: 'button', label: t.chart_button },
    { label: t.chart_fold },
  ];

  return (
    <Box component="figure" sx={{ m: 0 }}>
      <Box component="figcaption" sx={{ fontWeight: 800 }}>{t.chart_caption}</Box>
      <Box sx={{ mt: 1.5, display: 'flex', flexWrap: 'wrap', columnGap: 3, rowGap: 1.25, lineHeight: 1.35, fontSize: '.95rem' }}>
        {legend.map(({ tier, label }) => (
          <Box key={label} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ width: 24, height: 24, flexShrink: 0, borderRadius: '7px', bgcolor: (tier ? COLORS[tier] : FOLD).bg, border: tier ? 0 : '2px solid #ddd5f3' }} />
            <span>
              <strong>{label}</strong>
              {tier && (
                <Box sx={{ fontSize: '.85rem', color: 'text.secondary' }}>
                  {t.chart_share(`${Math.round(shareOfHands(tier) * 100)}%`)}
                </Box>
              )}
            </span>
          </Box>
        ))}
      </Box>
      <Box
        sx={{
          mt: 2,
          maxWidth: 720,
          display: 'grid',
          gridTemplateColumns: 'repeat(13, minmax(0, 1fr))',
          gap: { xs: '2px', sm: '4px' },
        }}
      >
        {RANKS.flatMap((row, r) =>
          RANKS.map((column, c) => {
            const suited = c > r;
            const [high, low] = suited ? [row, column] : [column, row];
            const tier = tierOf(high, low, suited);
            const { bg, on } = tier ? COLORS[tier] : FOLD;
            return (
              <Box
                key={row + column}
                data-tier={tier ?? 'fold'}
                sx={{
                  aspectRatio: '1',
                  display: 'grid',
                  placeItems: 'center',
                  borderRadius: { xs: '4px', sm: '8px' },
                  bgcolor: bg,
                  color: on,
                  fontWeight: 800,
                  lineHeight: 1,
                  fontSize: { xs: 'clamp(.5rem, 2.5vw, .8rem)', sm: '.85rem' },
                }}
              >
                {high + low + (high === low ? '' : suited ? 's' : 'o')}
              </Box>
            );
          }),
        )}
      </Box>
    </Box>
  );
}
