import React, { ComponentType, ReactNode } from 'react';
import { Box, Link } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { Block, Inline, WidgetName } from '../../content/types';
import { useLocalizedPath } from '../../i18n/useLangContext';
import { DISPLAY_FONT } from '../../theme';
import PlayingCard from './PlayingCard';
import HandRankings from './widgets/HandRankings';
import StartingHandChart from './widgets/StartingHandChart';
import TableMap from './widgets/TableMap';

/** Room for the sticky header above whatever a #link jumps to. */
export const ANCHOR_OFFSET = 84;

const WIDGETS: Record<WidgetName, ComponentType> = {
  'hand-rankings': HandRankings,
  'starting-hand-chart': StartingHandChart,
  'table-map': TableMap,
};

/** Text with links, emphasis and cards, without a surrounding element. */
export function InlineText({ content }: { content: Inline[] }) {
  const localized = useLocalizedPath();
  return (
    <>
      {content.map((node, i) => {
        if (typeof node === 'string') return node;
        switch (node.t) {
          case 'b':
            return <strong key={i}><InlineText content={node.c} /></strong>;
          case 'i':
            return <em key={i}><InlineText content={node.c} /></em>;
          case 'cards':
            return (
              <Box key={i} component="span" sx={{ display: 'inline-flex', flexWrap: 'wrap', gap: '.25em', verticalAlign: '-.12em' }}>
                {node.cards.map((card, j) => <PlayingCard key={j} card={card} inline />)}
              </Box>
            );
          default:
            return node.href.startsWith('/') ? (
              <Link key={i} component={RouterLink} to={localized(node.href)} color="secondary" sx={{ fontWeight: 700 }}>
                <InlineText content={node.c} />
              </Link>
            ) : (
              <Link key={i} href={node.href} target="_blank" rel="noopener" color="secondary" sx={{ fontWeight: 700 }}>
                <InlineText content={node.c} />
              </Link>
            );
        }
      })}
    </>
  );
}

function renderBlock(block: Block, tint: string): ReactNode {
  switch (block.t) {
    case 'h2':
    case 'h3':
      return <Box component={block.t} id={block.id}><InlineText content={block.c} /></Box>;
    case 'p':
      return <p><InlineText content={block.c} /></p>;
    case 'ul':
    case 'ol':
      return (
        <Box component={block.t}>
          {block.items.map((item, i) => <li key={i}><InlineText content={item} /></li>)}
        </Box>
      );
    case 'table':
      return (
        <Box className="wide" sx={{ overflowX: 'auto' }} tabIndex={0}>
          <table>
            <thead>
              <tr>{block.head.map((cell, i) => <th key={i} scope="col"><InlineText content={cell} /></th>)}</tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i}>{row.map((cell, j) => <td key={j}><InlineText content={cell} /></td>)}</tr>
              ))}
            </tbody>
          </table>
        </Box>
      );
    case 'note':
      return (
        <Box sx={{ bgcolor: tint, borderRadius: '18px', px: { xs: 2.5, sm: 3 }, py: 2.25, fontWeight: 700, '& p + p': { mt: 1.25 } }}>
          {block.c.map((paragraph, i) => <p key={i}><InlineText content={paragraph} /></p>)}
        </Box>
      );
    case 'widget': {
      const Widget = WIDGETS[block.name];
      return <Box className="wide"><Widget /></Box>;
    }
  }
}

interface ProseProps {
  blocks: Block[];
  /** Background of highlighted notes; the section's pale tint. */
  tint: string;
}

/** Renders compiled Markdown from content/. */
export default function Prose({ blocks, tint }: ProseProps) {
  return (
    <Box
      sx={{
        fontSize: '1.0625rem',
        lineHeight: 1.8,
        // :where keeps the resets weaker than the spacing below them.
        '& :where(p, ul, ol, h2, h3)': { m: 0 },
        '& > *': { maxWidth: '66ch' },
        '& > .wide': { maxWidth: 'none' },
        '& > * + *': { mt: 2.25 },
        '& h2, & h3': { scrollMarginTop: ANCHOR_OFFSET, lineHeight: 1.3, textWrap: 'balance' },
        '& > h2': { fontFamily: DISPLAY_FONT, fontWeight: 900, fontSize: { xs: '1.4rem', md: '1.65rem' } },
        '& > h3': { fontSize: '1.15rem', fontWeight: 800 },
        '& > h2 + *, & > h3 + *': { mt: 1.5 },
        '& > * + h2': { mt: 5.5 },
        '& > * + h3': { mt: 4 },
        '& ul, & ol': { pl: 3 },
        '& li + li': { mt: 1 },
        '& li::marker': { fontWeight: 800 },
        '& strong': { fontWeight: 800 },
        '& table': { borderCollapse: 'collapse', width: '100%', lineHeight: 1.5 },
        '& th, & td': { textAlign: 'left', py: 1.1, pr: 2.5, borderBottom: '2px solid', borderColor: 'divider', verticalAlign: 'top' },
        '& th': { fontWeight: 800, whiteSpace: 'nowrap' },
      }}
    >
      {blocks.map((block, i) => <React.Fragment key={i}>{renderBlock(block, tint)}</React.Fragment>)}
    </Box>
  );
}
