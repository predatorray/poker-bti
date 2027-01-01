import React from 'react';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { keyframes } from '@mui/system';
import { Link as RouterLink } from 'react-router-dom';
import useLangContext, { useLocalizedPath, useT } from '../i18n/useLangContext';
import { FAMILIES } from '../bti/families';
import { AXES, AXIS_POLES } from '../bti/types';
import Footer from '../components/Footer';
import HomeHub from '../components/content/HomeHub';
import TypeTile from '../components/TypeTile';
import PokerChip from '../components/poker/PokerChip';
import Suit from '../components/poker/Suit';
import Seo from '../seo/Seo';
import { homeStructuredData } from '../seo/structuredData';
import { AXIS_COLORS, DISPLAY_FONT, FELT, FELT_DEEP, GOLD, INK } from '../theme';
import NSGI from '../assets/hero/NSGI.webp';
import NSGT from '../assets/hero/NSGT.webp';
import MSGT from '../assets/hero/MSGT.webp';
import MCVI from '../assets/hero/MCVI.webp';
import NCVI from '../assets/hero/NCVI.webp';

// Left to right around the table. Phones only have room for the middle three.
const PLAYERS = [
  { src: NCVI, phone: false, z: 1, delay: 0.3 },
  { src: NSGI, phone: true, z: 2, delay: 0.15 },
  { src: MSGT, phone: true, z: 3, delay: 0 },
  { src: MCVI, phone: true, z: 2, delay: 0.15 },
  { src: NSGT, phone: false, z: 1, delay: 0.3 },
];

const sitDown = keyframes`
  from { transform: translateY(70%); }
  65%  { transform: translateY(-4%); }
  to   { transform: none; }
`;

const OUTLINE =
  'saturate(1.28) drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(6px 5px 0 rgba(27,18,64,.25))';

const sectionHeadingSx = { fontSize: { xs: '1.7rem', md: '2.6rem' } };

export default function HomePage() {
  const t = useT();
  const { lang } = useLangContext();
  const localized = useLocalizedPath();

  return (
    <>
      <Seo
        title={t.seo_home_title}
        description={t.seo_home_description}
        jsonLd={homeStructuredData(t, lang)}
      />

      <Box
        component="section"
        sx={{
          position: 'relative',
          overflow: 'hidden',
          background: `repeating-conic-gradient(from 4deg at 50% 46%, ${GOLD} 0 10deg, #ffe078 10deg 20deg)`,
        }}
      >
        <Box
          aria-hidden="true"
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-end',
            height: { xs: 250, sm: 300, md: 320 },
            pt: 2,
          }}
        >
          {PLAYERS.map(({ src, phone, z, delay }) => (
            <Box
              key={src}
              component="img"
              src={src}
              alt=""
              sx={{
                display: { xs: phone ? 'block' : 'none', sm: 'block' },
                position: 'relative',
                zIndex: z,
                height: { xs: 285, sm: 330, md: z === 3 ? 385 : 355 },
                mx: { xs: '-34px', sm: '-42px', md: '-14px' },
                mb: { xs: '-64px', md: '-84px' },
                filter: OUTLINE,
                animation: `${sitDown} .6s ${delay}s cubic-bezier(.2,.8,.3,1) both`,
              }}
            />
          ))}
        </Box>

        {/* The table: an oversized ellipse, rail outside, felt inside. */}
        <Box
          sx={{
            position: 'relative',
            zIndex: 4,
            px: 2,
            pt: { xs: 7, md: 8 },
            pb: { xs: 6, md: 7 },
            color: '#fff',
            textAlign: 'center',
            '&::before': {
              content: '""',
              position: 'absolute',
              zIndex: -1,
              top: 0,
              left: '50%',
              width: 'max(118vw, 760px)',
              height: '240%',
              transform: 'translateX(-50%)',
              borderRadius: '50% / 22%',
              border: '5px solid #1b1240',
              background: `radial-gradient(ellipse at 50% 8%, #16a567, ${FELT} 30%, ${FELT_DEEP} 75%)`,
              boxShadow: 'inset 0 0 0 20px #8a3f22, inset 0 0 0 25px #1b1240, inset 0 0 0 46px rgba(255,255,255,.07)',
            },
          }}
        >
          <Stack alignItems="center" spacing={2.25} sx={{ maxWidth: 620, mx: 'auto' }}>
            <Box component="h1" sx={{ m: 0 }}>
              <Typography
                component="span"
                variant="h2"
                sx={{
                  display: 'block',
                  fontSize: 'clamp(2.9rem, 11vw, 5.25rem)',
                  lineHeight: 1,
                  textShadow: `0 6px 0 ${INK}`,
                  WebkitTextStroke: `2px ${INK}`,
                  paintOrder: 'stroke fill',
                }}
              >
                {t.app_title}
              </Typography>{' '}
              <Typography component="span" sx={{ display: 'block', mt: 1.75, fontWeight: 800, fontSize: { xs: '1rem', sm: '1.2rem' }, color: GOLD }}>
                {t.app_subtitle}
              </Typography>
            </Box>
            <Typography sx={{ maxWidth: 520, fontWeight: 700, fontSize: '1.05rem', lineHeight: 1.6, textWrap: 'balance' }}>
              {t.app_description}
            </Typography>
            <Button
              component={RouterLink}
              to={localized('/test/')}
              variant="contained"
              size="large"
              sx={{ px: 6, py: 1.75, fontSize: '1.25rem' }}
              data-testid="start-test-button"
            >
              {t.home_cta_start}
            </Button>
            <Typography sx={{ fontSize: '.95rem', fontWeight: 700 }}>{t.home_footnote}</Typography>
          </Stack>
        </Box>
      </Box>

      <Box component="section" sx={{ bgcolor: '#fff', pt: { xs: 6, md: 9 } }}>
        <Container maxWidth="lg">
          <Typography variant="h3" component="h2" sx={sectionHeadingSx}>
            {t.home_gallery_heading}
          </Typography>
          <Typography sx={{ mt: 1.5, mb: { xs: 4, md: 6 }, maxWidth: 560, color: 'text.secondary', fontSize: '1.05rem' }}>
            {t.home_gallery_hint}
          </Typography>
        </Container>
        {FAMILIES.map((family) => {
          const copy = t.families[family.key];
          return (
            <Box key={family.key} sx={{ bgcolor: family.bg, py: { xs: 4, md: 5 } }}>
              <Container
                maxWidth="lg"
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', md: '240px 1fr' },
                  gap: { xs: 2.5, md: 4 },
                  alignItems: 'center',
                }}
              >
                <Box sx={{ color: family.on }}>
                  <Stack direction={{ xs: 'row', md: 'column' }} spacing={1.5} alignItems={{ xs: 'center', md: 'flex-start' }}>
                    <PokerChip color={family.deep} size={{ xs: 56, md: 84 }}>
                      <Suit suit={family.suit} size={26} />
                    </PokerChip>
                    <Typography variant="h4" component="h3" sx={{ fontSize: { xs: '1.5rem', md: '1.75rem' } }}>
                      {copy.name}
                    </Typography>
                  </Stack>
                  <Typography sx={{ mt: 1.25, fontWeight: 800 }}>{copy.style}</Typography>
                  <Typography sx={{ fontWeight: 700 }}>{copy.summary}</Typography>
                </Box>
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(4, 1fr)' }, gap: { xs: 1.5, md: 2.5 } }}>
                  {family.types.map((code) => (
                    <TypeTile key={code} code={code} />
                  ))}
                </Box>
              </Container>
            </Box>
          );
        })}
      </Box>

      <Box sx={{ bgcolor: '#fff', py: { xs: 6, md: 9 } }}>
        <Container maxWidth="lg" component="section">
          <Typography variant="h3" component="h2" sx={sectionHeadingSx}>
            {t.home_how_heading}
          </Typography>
          <Typography sx={{ mt: 2, maxWidth: '68ch', lineHeight: 1.75, fontSize: '1.05rem' }}>
            {t.home_how_body}
          </Typography>
          <Box
            sx={{
              mt: { xs: 3.5, md: 5 },
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
              columnGap: 7,
              rowGap: { xs: 3.5, md: 4.5 },
            }}
          >
            {AXES.map((axis, i) => (
              <Box key={axis}>
                <Typography component="h3" sx={{ display: 'flex', alignItems: 'center', gap: 1.5, fontWeight: 800, fontSize: '1.1rem' }}>
                  {AXIS_POLES[axis].map((pole) => (
                    <PokerChip key={pole} color={AXIS_COLORS[i]} size={44}>
                      <Box component="span" sx={{ fontFamily: DISPLAY_FONT, fontSize: '1rem' }}>{pole}</Box>
                    </PokerChip>
                  ))}
                  <span>{t[`axis_${axis}`]}</span>
                </Typography>
                <Typography sx={{ mt: 1.25, color: 'text.secondary', lineHeight: 1.7 }}>
                  {t[`axis_${axis}_tagline`]}
                </Typography>
              </Box>
            ))}
          </Box>
          <Button
            component={RouterLink}
            to={localized('/types/')}
            variant="outlined"
            size="large"
            color="inherit"
            sx={{ mt: { xs: 4, md: 5 }, borderWidth: 3, borderColor: INK }}
            data-testid="all-types-button"
          >
            {t.home_types_cta}
          </Button>
        </Container>
      </Box>

      <HomeHub />

      <Box sx={{ bgcolor: GOLD, py: { xs: 6, md: 9 } }}>
        <Container maxWidth="lg" component="section">
          <Typography variant="h3" component="h2" sx={sectionHeadingSx}>
            {t.home_faq_heading}
          </Typography>
          <Box
            sx={{
              mt: { xs: 3.5, md: 5 },
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
              columnGap: 7,
              rowGap: { xs: 3.5, md: 4.5 },
            }}
          >
            {t.faq.map(({ question, answer }) => (
              <Box key={question}>
                <Typography component="h3" sx={{ fontWeight: 800, fontSize: '1.15rem' }}>
                  {question}
                </Typography>
                <Typography sx={{ mt: 1, lineHeight: 1.75 }}>{answer}</Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>
      <Footer />
    </>
  );
}
