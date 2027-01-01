import React, { useState } from 'react';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { keyframes } from '@mui/system';
import ReplayIcon from '@mui/icons-material/Replay';
import ShareIcon from '@mui/icons-material/Share';
import { Link as RouterLink, useNavigate, useParams } from 'react-router-dom';
import { useT } from '../i18n/useLangContext';
import { TYPE_IMAGES } from '../assets/typeImages';
import { Family, familyOf } from '../bti/families';
import { ALL_TYPE_CODES, AXES, AXIS_POLES, TypeCode } from '../bti/types';
import ShareDialog from '../components/ShareDialog';
import Footer from '../components/Footer';
import TypeTile from '../components/TypeTile';
import PokerChip from '../components/poker/PokerChip';
import Suit from '../components/poker/Suit';
import { DISPLAY_FONT, INK } from '../theme';

// One chip colour per axis, used for the code and repeated in the axis list below it.
const AXIS_COLORS = ['#dd1a3a', '#1479e0', '#8a3ffc', '#0b8f4d'];

const reveal = keyframes`
  from { transform: rotateY(100deg) rotate(-8deg); }
  60%  { transform: rotateY(-12deg) rotate(-1deg); }
  to   { transform: rotate(-2.5deg); }
`;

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

export default function ResultPage() {
  const { typeCode } = useParams<{ typeCode: string }>();
  const t = useT();
  const navigate = useNavigate();
  const [shareOpen, setShareOpen] = useState(false);

  if (!isValidTypeCode(typeCode)) {
    return (
      <Box sx={{ textAlign: 'center', py: 6 }}>
        <Typography variant="h5" gutterBottom>
          Unknown type
        </Typography>
        <Button component={RouterLink} to="/" variant="contained">
          {t.result_retake}
        </Button>
      </Box>
    );
  }

  const typeInfo = t.types[typeCode as keyof typeof t.types];
  const image = TYPE_IMAGES[typeCode];
  const family = familyOf(typeCode);
  const familyCopy = t.families[family.key];

  const pageTitle = `${typeInfo.name} (${typeCode}) — ${t.app_title}`;
  const pageDescription = `${typeInfo.tagline} ${typeInfo.description}`;

  return (
    <Box sx={{ flex: 1, bgcolor: '#fff' }} data-testid="result-page">
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />

      <Box
        sx={{
          overflow: 'hidden',
          background: `repeating-conic-gradient(from 3deg at 30% 42%, ${family.bg} 0 10deg, color-mix(in srgb, ${family.bg}, #fff 14%) 10deg 20deg)`,
        }}
      >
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
                  alt={typeInfo.name}
                  width={832}
                  height={1216}
                  sx={{ width: '100%', height: 'auto', borderRadius: '14px', display: 'block' }}
                  data-testid="result-type-image"
                />
              ) : (
                <CardPlaceholder code={typeCode} family={family} />
              )}
            </Box>
          </Box>

          <Box sx={{ bgcolor: '#fff', borderRadius: '24px', p: { xs: 3, sm: 5 }, boxShadow: `0 10px 0 ${family.deep}` }}>
            <Typography sx={{ fontWeight: 800, color: family.deep, fontSize: '1.1rem' }}>{t.result_title}</Typography>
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
              <Button
                onClick={() => setShareOpen(true)}
                variant="contained"
                size="large"
                startIcon={<ShareIcon />}
                data-testid="result-share-button"
              >
                {t.result_share}
              </Button>
              <Button
                onClick={() => navigate('/test')}
                variant="outlined"
                size="large"
                color="inherit"
                startIcon={<ReplayIcon />}
                sx={{ borderWidth: 3, borderColor: INK }}
                data-testid="result-retake-button"
              >
                {t.result_retake}
              </Button>
            </Stack>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" component="section" sx={{ py: { xs: 5, md: 8 } }}>
        <Typography variant="h3" component="h2" sx={{ fontSize: { xs: '1.6rem', md: '2.2rem' }, mb: { xs: 3, md: 5 } }}>
          {t.result_axes_heading}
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

      <Box component="section" sx={{ bgcolor: family.bg, py: { xs: 5, md: 7 } }}>
        <Container
          maxWidth="lg"
          sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '320px 1fr' }, gap: { xs: 3, md: 5 }, alignItems: 'center' }}
        >
          <Typography variant="h3" component="h2" sx={{ fontSize: { xs: '1.6rem', md: '2.2rem' }, lineHeight: 1.25, color: family.on }}>
            {t.result_family_heading(familyCopy.name)}
          </Typography>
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
      />
      <Footer />
    </Box>
  );
}
