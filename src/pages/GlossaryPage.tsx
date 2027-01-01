import React, { useState } from 'react';
import { Box, Container, InputBase, Link, Typography } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { useContent, useContentIndex } from '../content/store';
import { sectionOf } from '../content/sections';
import { GlossaryGroup, Inline } from '../content/types';
import useScrollToHash from '../content/useScrollToHash';
import useLangContext, { useT } from '../i18n/useLangContext';
import { HTML_LANG } from '../seo/site';
import ContentPage from '../components/content/ContentPage';
import PageHeader from '../components/content/PageHeader';
import { ANCHOR_OFFSET, InlineText } from '../components/content/Prose';
import Seo from '../seo/Seo';
import { glossaryStructuredData } from '../seo/structuredData';
import { INK } from '../theme';

const SECTION = sectionOf('glossary');

function plainText(content: Inline[]): string {
  return content
    .map((node) => (typeof node === 'string' ? node : node.t === 'cards' ? node.cards.join(' ') : plainText(node.c)))
    .join('');
}

export default function GlossaryPage() {
  const t = useT();
  const { lang } = useLangContext();
  const { glossaryCount } = useContentIndex();
  const groups = useContent<GlossaryGroup[]>('glossary');
  const [query, setQuery] = useState('');
  useScrollToHash(Boolean(groups));

  const needle = query.trim().toLowerCase();
  const shown = (groups ?? [])
    .map((group) => ({
      ...group,
      terms: group.terms.filter(({ term, other, def }) =>
        `${term} ${other} ${plainText(def)}`.toLowerCase().includes(needle),
      ),
    }))
    .filter((group) => group.terms.length > 0);

  return (
    <ContentPage
      header={<PageHeader section={SECTION} title={t.glossary_heading} intro={t.glossary_intro(glossaryCount)} />}
    >
      <Seo
        title={t.seo_glossary_title(glossaryCount)}
        description={t.seo_glossary_description(glossaryCount)}
        image="glossary"
        jsonLd={glossaryStructuredData(t, lang, SECTION, groups ?? [], t.seo_glossary_description(glossaryCount))}
      />
      <Container maxWidth="lg" sx={{ py: { xs: 3.5, md: 5 } }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: 4, rowGap: 2 }}>
          <InputBase
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.glossary_filter}
            startAdornment={<SearchIcon sx={{ mr: 1 }} />}
            inputProps={{ 'aria-label': t.glossary_filter, 'data-testid': 'glossary-filter' }}
            sx={{
              width: { xs: '100%', sm: 320 },
              px: 2,
              py: 0.75,
              border: `3px solid ${INK}`,
              borderRadius: 999,
              fontWeight: 700,
              '&.Mui-focused': { boxShadow: `0 0 0 4px ${SECTION.bg}` },
              // The frame above shows the focus.
              '& input:focus-visible': { outline: 'none', boxShadow: 'none' },
              '& input::placeholder': { color: 'text.secondary', opacity: 1 },
            }}
          />
          {!needle && shown.map(({ id, name }) => (
            <Link key={id} href={`#${id}`} color="inherit" underline="hover" sx={{ fontWeight: 800 }}>{name}</Link>
          ))}
        </Box>
        <Box aria-live="polite">
          {groups && shown.length === 0 && (
            <Typography sx={{ mt: 4, fontWeight: 700 }}>{t.glossary_no_match(query.trim())}</Typography>
          )}
        </Box>
        {shown.map(({ id, name, terms }) => (
          <Box key={id} component="section" sx={{ mt: { xs: 5, md: 7 } }}>
            <Typography id={id} variant="h3" component="h2" sx={{ fontSize: { xs: '1.5rem', md: '1.9rem' }, scrollMarginTop: ANCHOR_OFFSET }}>
              {name}
            </Typography>
            <Box
              component="dl"
              sx={{ m: 0, mt: 2, display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' }, columnGap: 6 }}
            >
              {terms.map(({ id: termId, term, other, def }) => (
                <Box
                  key={termId}
                  id={termId}
                  sx={{
                    py: 2,
                    px: 1.5,
                    mx: -1.5,
                    borderRadius: '14px',
                    scrollMarginTop: ANCHOR_OFFSET,
                    '&:target': { bgcolor: SECTION.light },
                  }}
                >
                  <Box component="dt" sx={{ fontWeight: 800, fontSize: '1.1rem', lineHeight: 1.4 }}>
                    {term}
                    <Box component="span" lang={HTML_LANG[lang === 'en' ? 'zh' : 'en']} sx={{ ml: 1.25, fontSize: '.95rem', color: SECTION.deep }}>
                      {other}
                    </Box>
                  </Box>
                  <Box component="dd" sx={{ m: 0, mt: 0.5, lineHeight: 1.7, color: 'text.secondary' }}>
                    <InlineText content={def} />
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        ))}
      </Container>
    </ContentPage>
  );
}
