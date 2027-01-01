import React, { useLayoutEffect, useState } from 'react';
import { Box, Breadcrumbs, Button, Container, Link, Stack, Typography } from '@mui/material';
import { keyframes } from '@mui/system';
import ReplayIcon from '@mui/icons-material/Replay';
import ShareIcon from '@mui/icons-material/Share';
import { Link as RouterLink, useLocation, useParams } from 'react-router-dom';
import useLangContext, { useLocalizedPath, useT } from '../i18n/useLangContext';
import { TYPE_IMAGES } from '../assets/typeImages';
import { Family, familyOf } from '../bti/families';
import { ALL_TYPE_CODES, AXES, AXIS_POLES, TypeCode } from '../bti/types';
import { recommendedGuides } from '../content/recommendedGuides';
import { useContentIndex } from '../content/store';
import ShareDialog from '../components/ShareDialog';
import Footer from '../components/Footer';
import GuideTile from '../components/content/GuideTile';
import TypeTile from '../components/TypeTile';
import PokerChip from '../components/poker/PokerChip';
import Suit from '../components/poker/Suit';
import Seo from '../seo/Seo';
import { typeStructuredData } from '../seo/structuredData';
import { AXIS_COLORS, DISPLAY_FONT, INK } from '../theme';

export interface ResultLocationState {
  /** Set when the visitor just finished the test, as opposed to browsing types. */
  fromTest?: boolean;
}

const reveal = keyframes`
  from { transform: rotateY(100deg) rotate(-8deg); }
  60%  { transform: rotateY(-12deg) rotate(-1deg); }
  to   { transform: rotate(-2.5deg); }
`;

const primaryAction = { variant: 'contained' } as const;
const secondaryAction = {
  variant: 'outlined',
  color: 'inherit',
  sx: { borderWidth: 3, borderColor: INK },
} as const;

function isValidTypeCode(code: string | undefined): code is TypeCode {
  return !!code && (ALL_TYPE_CODES as string[]).includes(code);
}

function CardPlaceholder({ code, family }: { code: TypeCode; family: Family }) {
  return (
    <Box
      sx={{
        width: '100%',
        aspectRatio: '832 / 1216',
        borderRadius: '14px',
        display: 'grid',
        placeContent: 'center',
        justifyItems: 'center',
        gap: 2,
        bgcolor: family.deep,
        color: '#fff',
      }}
      data-testid="result-type-placeholder"
    >
      <Suit suit={family.suit} size={72} color="#fff" />
      <Typography sx={{ fontFamily: DISPLAY_FONT, fontSize: '2.4rem' }}>{code}</Typography>
    </Box>
  );
}

function BulletCard({ heading, items, family }: { heading: string; items: readonly string[]; family: Family }) {
  return (
    <Box sx={{ bgcolor: '#fff', borderRadius: '24px', p: { xs: 3, sm: 4 }, boxShadow: `0 8px 0 ${family.deep}` }}>
      <Typography variant="h5" component="h3" sx={{ fontSize: { xs: '1.2rem', md: '1.4rem' } }}>
        {heading}
      </Typography>
      <Box component="ul" sx={{ m: 0, mt: 2, p: 0, listStyle: 'none', display: 'grid', gap: 1.5 }}>
        {items.map((item) => (
          <Box component="li" key={item} sx={{ display: 'flex', gap: 1.5, lineHeight: 1.65 }}>
            <Box component="span" sx={{ mt: '.35em', color: family.deep }}>
              <Suit suit={family.suit} size=".95em" color="currentColor" />
            </Box>
            {item}
          </Box>
        ))}
      </Box>
    </Box>
  );
}

function Advice({ heading, body }: { heading: string; body: string }) {
  return (
    <Box>
      <Typography variant="h5" component="h3" sx={{ fontSize: { xs: '1.2rem', md: '1.4rem' } }}>
        {heading}
      </Typography>
      <Typography sx={{ mt: 1.25, lineHeight: 1.75 }}>{body}</Typography>
    </Box>
  );
}

export default function ResultPage() {
  const { typeCode } = useParams<{ typeCode: string }>();
  const t = useT();
  const { lang } = useLangContext();
  const localized = useLocalizedPath();
  const location = useLocation();
  const { guides } = useContentIndex();
  const [shareOpen, setShareOpen] = useState(false);

  // The static HTML is written for people arriving from search or a link. The
  // history state survives a reload, so it can't be read while hydrating.
  const [fromTest, setFromTest] = useState(false);
  useLayoutEffect(() => {
    setFromTest(Boolean((location.state as ResultLocationState | null)?.fromTest));
  }, [location.state]);

  if (!isValidTypeCode(typeCode)) {
    return (
      <Box sx={{ textAlign: 'center', py: 6 }}>
        <Seo title={t.app_title} description={t.app_description} noindex />
        <Typography variant="h5" gutterBottom>
          Unknown type
        </Typography>
        <Button component={RouterLink} to={localized('/')} variant="contained">
          {t.result_retake}
        </Button>
      </Box>
    );
  }

  const typeInfo = t.types[typeCode];
  const image = TYPE_IMAGES[typeCode];
  const family = familyOf(typeCode);
  const familyCopy = t.families[family.key];

  const title = t.seo_type_title(typeInfo.name, typeCode, familyCopy.style);
  const description = t.seo_type_description(typeInfo.name, typeCode, familyCopy.style);

  const shareButton = (
    <Button
      key="share"
      onClick={() => setShareOpen(true)}
      size="large"
      startIcon={<ShareIcon />}
      {...(fromTest ? primaryAction : secondaryAction)}
      data-testid="result-share-button"
    >
      {t.result_share}
    </Button>
  );
  const testButton = (
    <Button
      key="test"
      component={RouterLink}
      to={localized('/test/')}
      size="large"
      startIcon={fromTest ? <ReplayIcon /> : undefined}
      {...(fromTest ? secondaryAction : primaryAction)}
      data-testid="result-retake-button"
    >
      {fromTest ? t.result_retake : t.home_cta_start}
    </Button>
  );

  return (
    <Box sx={{ flex: 1, bgcolor: '#fff' }} data-testid="result-page">
      <Seo
        title={title}
        description={description}
        image={typeCode}
        imageAlt={`${typeInfo.name} (${typeCode})`}
        type="article"
        jsonLd={typeStructuredData(t, lang, typeCode, { title, description })}
      />

      <Box
        sx={{
          overflow: 'hidden',
          background: `repeating-conic-gradient(from 3deg at 30% 42%, ${family.bg} 0 10deg, color-mix(in srgb, ${family.bg}, #fff 14%) 10deg 20deg)`,
        }}
      >
        {!fromTest && (
          <Container maxWidth="lg" sx={{ pt: 2, mb: { xs: 0, md: -3 } }}>
            <Breadcrumbs
              aria-label={t.nav_breadcrumb_label}
              sx={{ color: family.on, fontSize: '.9rem', fontWeight: 700 }}
              data-testid="result-breadcrumbs"
            >
              <Link component={RouterLink} to={localized('/')} color="inherit" underline="hover">
                {t.app_title}
              </Link>
              <Link component={RouterLink} to={localized('/types/')} color="inherit" underline="hover">
                {t.nav_types}
              </Link>
              <span aria-current="page">{typeInfo.name}</span>
            </Breadcrumbs>
          </Container>
        )}
        <Container
          maxWidth="lg"
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '400px 1fr' },
            gap: { xs: 3.5, md: 8 },
            alignItems: 'center',
            py: { xs: 4, md: 7 },
          }}
        >
          <Box sx={{ width: '100%', maxWidth: { xs: 320, md: 400 }, mx: 'auto', perspective: 1200 }}>
            <Box
              key={typeCode}
              sx={{
                p: 1.5,
                bgcolor: '#fff',
                borderRadius: '24px',
                boxShadow: `0 14px 0 ${family.deep}`,
                transform: 'rotate(-2.5deg)',
                animation: `${reveal} .7s cubic-bezier(.2,.7,.3,1) both`,
              }}
            >
              {image ? (
                <Box
                  component="img"
                  src={image}
                  alt={`${typeInfo.name} (${typeCode})`}
                  width={832}
                  height={1216}
                  fetchPriority="high"
                  sx={{ width: '100%', height: 'auto', borderRadius: '14px', display: 'block' }}
                  data-testid="result-type-image"
                />
              ) : (
                <CardPlaceholder code={typeCode} family={family} />
              )}
            </Box>
          </Box>

          <Box sx={{ bgcolor: '#fff', borderRadius: '24px', p: { xs: 3, sm: 5 }, boxShadow: `0 10px 0 ${family.deep}` }}>
            <Typography sx={{ fontWeight: 800, color: family.deep, fontSize: '1.1rem' }}>
              {fromTest ? t.result_title : t.type_overline}
            </Typography>
            <Typography
              variant="h2"
              component="h1"
              sx={{ mt: 0.5, fontSize: 'clamp(2rem, 5vw, 3.4rem)', lineHeight: 1.12 }}
              data-testid="result-type-name"
            >
              {typeInfo.name}
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 2.5 }} data-testid="result-type-code">
              {typeCode.split('').map((letter, i) => (
                <PokerChip key={AXES[i]} color={AXIS_COLORS[i]} size={{ xs: 58, sm: 72 }}>
                  <Box component="span" sx={{ fontFamily: DISPLAY_FONT, fontSize: { xs: '1.25rem', sm: '1.55rem' } }}>
                    {letter}
                  </Box>
                </PokerChip>
              ))}
            </Stack>
            <Typography sx={{ mt: 3, fontSize: { xs: '1.15rem', sm: '1.3rem' }, fontWeight: 800, lineHeight: 1.45 }}>
              {typeInfo.tagline}
            </Typography>
            <Typography sx={{ mt: 1.5, lineHeight: 1.75, color: 'text.secondary', maxWidth: '62ch' }}>
              {typeInfo.description}
            </Typography>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 2.5, color: family.deep }}>
              <Suit suit={family.suit} size={22} />
              <Typography sx={{ fontWeight: 800 }}>
                {familyCopy.name}: {familyCopy.summary}
              </Typography>
            </Stack>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 3.5 }}>
              {/* The main action comes first: share a fresh result, or take the test. */}
              {fromTest ? [shareButton, testButton] : [testButton, shareButton]}
            </Stack>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" component="section" sx={{ py: { xs: 5, md: 8 } }}>
        <Typography variant="h3" component="h2" sx={{ fontSize: { xs: '1.6rem', md: '2.2rem' }, mb: { xs: 3, md: 5 } }}>
          {fromTest ? t.result_axes_heading : t.type_axes_heading(typeCode)}
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, columnGap: 7, rowGap: { xs: 4.5, md: 6 } }}>
          {AXES.map((axis, i) => {
            const pole = typeCode[i];
            const tx = t as unknown as Record<string, string>;
            return (
              <Box key={axis} data-testid={`result-axis-${axis}`}>
                {/* Both ends of the axis; the one you landed on is filled. */}
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    borderRadius: 999,
                    p: 0.5,
                    bgcolor: `color-mix(in srgb, ${AXIS_COLORS[i]}, #fff 82%)`,
                  }}
                >
                  {AXIS_POLES[axis].map((p) => (
                    <Typography
                      key={p}
                      sx={{
                        py: 1,
                        px: 1.5,
                        borderRadius: 999,
                        textAlign: 'center',
                        fontWeight: 800,
                        lineHeight: 1.3,
                        ...(p === pole ? { bgcolor: AXIS_COLORS[i], color: '#fff' } : { color: 'text.secondary' }),
                      }}
                    >
                      <Box component="span" sx={{ fontFamily: DISPLAY_FONT, mr: 1 }}>{p}</Box>
                      {tx[`pole_${p}`]}
                    </Typography>
                  ))}
                </Box>
                <Typography sx={{ mt: 2, fontWeight: 800 }}>{tx[`axis_${axis}_tagline`]}</Typography>
                <Typography sx={{ mt: 0.75, lineHeight: 1.75, color: 'text.secondary' }}>
                  {tx[`pole_${pole}_description`]}
                </Typography>
              </Box>
            );
          })}
        </Box>
      </Container>

      <Box component="section" sx={{ bgcolor: family.light, py: { xs: 5, md: 8 } }}>
        <Container maxWidth="lg">
          <Typography variant="h3" component="h2" sx={{ fontSize: { xs: '1.6rem', md: '2.2rem' } }}>
            {t.type_style_heading(familyCopy.style)}
          </Typography>
          <Typography sx={{ mt: 2, lineHeight: 1.75, maxWidth: '68ch' }}>{familyCopy.guide}</Typography>
          <Box
            sx={{
              mt: { xs: 3.5, md: 5 },
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
              columnGap: { md: 5 },
              rowGap: { xs: 3.5, md: 5 },
            }}
          >
            <BulletCard heading={t.type_strengths_heading} items={typeInfo.strengths} family={family} />
            <BulletCard heading={t.type_leaks_heading} items={typeInfo.leaks} family={family} />
            <Advice heading={t.type_improve_heading} body={typeInfo.improve} />
            <Advice heading={t.type_versus_heading(typeInfo.name)} body={typeInfo.versus} />
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" component="section" sx={{ py: { xs: 5, md: 8 } }} data-testid="result-guides">
        <Typography variant="h3" component="h2" sx={{ fontSize: { xs: '1.6rem', md: '2.2rem' } }}>
          {t.result_read_heading(typeInfo.name)}
        </Typography>
        <Box
          sx={{
            mt: { xs: 3, md: 4 },
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' },
            gap: { xs: 2.5, md: 3 },
            '& > a': { outline: `2px solid ${family.light}` },
          }}
        >
          {recommendedGuides(typeCode).map((slug) => (
            <GuideTile key={slug} guide={guides.find((g) => g.slug === slug)!} />
          ))}
        </Box>
      </Container>

      <Box component="section" sx={{ bgcolor: family.bg, py: { xs: 5, md: 7 } }}>
        <Container
          maxWidth="lg"
          sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '320px 1fr' }, gap: { xs: 3, md: 5 }, alignItems: 'center' }}
        >
          <Box sx={{ color: family.on }}>
            <Typography variant="h3" component="h2" sx={{ fontSize: { xs: '1.6rem', md: '2.2rem' }, lineHeight: 1.25 }}>
              {t.result_family_heading(familyCopy.name)}
            </Typography>
            <Link
              component={RouterLink}
              to={localized('/types/')}
              color="inherit"
              sx={{ display: 'inline-block', mt: 1.5, fontWeight: 800 }}
            >
              {t.home_types_cta}
            </Link>
          </Box>
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: { xs: 1.25, sm: 3 } }}>
            {family.types.filter((c) => c !== typeCode).map((c) => (
              <TypeTile key={c} code={c} />
            ))}
          </Box>
        </Container>
      </Box>

      <ShareDialog
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        text={t.result_share_text(typeCode, typeInfo.name)}
        image={typeCode}
      />
      <Footer />
    </Box>
  );
}
