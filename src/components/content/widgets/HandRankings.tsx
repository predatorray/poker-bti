import React from 'react';
import { Box } from '@mui/material';
import { HAND_RANKINGS, SEVEN_CARD_HANDS } from '../../../content/handRankings';
import { useT } from '../../../i18n/useLangContext';
import PlayingCard from '../PlayingCard';

/** Three significant digits, without trailing zeros: 0.00323%, 2.6%, 43.8%. */
const percent = (share: number) => `${Number((share * 100).toPrecision(3))}%`;

/** 30,940 -> '31,000'; 21.3 -> '21'. Grouped by hand so every browser agrees. */
function oneIn(share: number): string {
  const n = 1 / share;
  const rounded = n >= 100 ? Number(n.toPrecision(2)) : n >= 10 ? Math.round(n) : Number(n.toFixed(1));
  return String(rounded).replace(/\B(?=(\d{3})+$)/g, ',');
}

/** The ten hands from best to worst, with how often each turns up by the river. */
export default function HandRankings() {
  const t = useT();
  return (
    <Box
      component="table"
      sx={{
        '& td': { verticalAlign: 'middle !important' },
        '& th': { whiteSpace: 'normal !important' },
        // The example moves under the name on phones, where three columns don't fit.
        '& .example': { display: { xs: 'none', sm: 'table-cell' } },
      }}
    >
      <thead>
        <tr>
          <th scope="col">{t.hands_column_hand}</th>
          <th scope="col" className="example">{t.hands_column_example}</th>
          <th scope="col">{t.hands_column_chance}</th>
        </tr>
      </thead>
      <tbody>
        {HAND_RANKINGS.map(({ cards, count }, i) => {
          const hand = (
            <Box component="span" sx={{ display: 'inline-flex', gap: { xs: '3px', sm: '5px' } }}>
              {cards.map((card) => <PlayingCard key={card} card={card} size="clamp(40px, 13vw, 52px)" />)}
            </Box>
          );
          return (
            <tr key={cards.join()}>
              <td>
                <strong>{`${i + 1}. ${t.hand_names[i]}`}</strong>
                <Box sx={{ display: { xs: 'block', sm: 'none' }, mt: 1 }}>{hand}</Box>
              </td>
              <td className="example">{hand}</td>
              <td>
                {percent(count / SEVEN_CARD_HANDS)}
                <Box sx={{ fontSize: '.9rem', color: 'text.secondary' }}>{t.hands_one_in(oneIn(count / SEVEN_CARD_HANDS))}</Box>
              </td>
            </tr>
          );
        })}
      </tbody>
    </Box>
  );
}
