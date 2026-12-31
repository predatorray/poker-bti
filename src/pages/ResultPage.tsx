import React, { useLayoutEffect, useState } from 'react';
import {
  Box,
  Breadcrumbs,
  Button,
  Chip,
  Link,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import ReplayIcon from '@mui/icons-material/Replay';
import ShareIcon from '@mui/icons-material/Share';
import { Link as RouterLink, useLocation, useParams } from 'react-router-dom';
import useLangContext, { useLocalizedPath, useT } from '../i18n/useLangContext';
import {
  TYPE_IMAGES,
  TYPE_IMAGE_HEIGHT,
  TYPE_IMAGE_WIDTH,
} from '../assets/typeImages';
import { ALL_TYPE_CODES, AXES, AXIS_POLES, TypeCode } from '../bti/types';
import { playStyleOf, typesInStyle } from '../bti/playStyles';
import ShareDialog from '../components/ShareDialog';
import Footer from '../components/Footer';
import TypeGrid from '../components/TypeGrid';
import Seo from '../seo/Seo';
import { typeStructuredData } from '../seo/structuredData';

export interface ResultLocationState {
  /** Set when the visitor just finished the test, as opposed to browsing types. */
  fromTest?: boolean;
}

function isValidTypeCode(code: string | undefined): code is TypeCode {
  return !!code && (ALL_TYPE_CODES as string[]).includes(code);
}

interface PlaceholderProps {
  code: TypeCode;
}

function CardPlaceholder({ code }: PlaceholderProps) {
  return (
    <Box
      sx={{
        width: '100%',
        aspectRatio: '3 / 4',
        borderRadius: 2,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 1.5,
        background:
          'linear-gradient(160deg, #0a6b3d 0%, #06532f 60%, #043b22 100%)',
        color: '#fff',
        boxShadow: 'inset 0 0 0 6px rgba(255,255,255,0.08)',
      }}
      data-testid="result-type-placeholder"
    >
      <Typography
        sx={{
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
          fontWeight: 700,
          letterSpacing: '0.15em',
          fontSize: { xs: '2.4rem', sm: '3rem' },
        }}
      >
        {code}
      </Typography>
      <Box
        sx={{
          width: 40,
          height: 2,
          bgcolor: 'rgba(255,255,255,0.4)',
          borderRadius: 1,
        }}
      />
      <Typography
        sx={{
          fontSize: '0.85rem',
          opacity: 0.8,
          letterSpacing: '0.18em',
        }}
      >
        POKER · BTI
      </Typography>
    </Box>
  );
}

function BulletList({ heading, items }: { heading: string; items: readonly string[] }) {
  return (
    <Box
      sx={{
        flex: 1,
        p: { xs: 2, sm: 2.5 },
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
      }}
    >
      <Typography component="h2" variant="subtitle1" sx={{ fontWeight: 600 }}>
        {heading}
      </Typography>
      <Box component="ul" sx={{ mt: 1, mb: 0, pl: 2.5 }}>
        {items.map((item) => (
          <Typography
            component="li"
            variant="body2"
            key={item}
            sx={{ lineHeight: 1.7, '& + &': { mt: 0.75 } }}
          >
            {item}
          </Typography>
        ))}
      </Box>
    </Box>
  );
}

function TextSection({ heading, body }: { heading: string; body: string }) {
  return (
    <Box component="section">
      <Typography component="h2" variant="subtitle1" sx={{ mb: 0.75, fontWeight: 600 }}>
        {heading}
      </Typography>
      <Typography variant="body1" sx={{ lineHeight: 1.7 }}>
        {body}
      </Typography>
    </Box>
  );
}

export default function ResultPage() {
  const { typeCode } = useParams<{ typeCode: string }>();
  const t = useT();
  const { lang } = useLangContext();
  const localized = useLocalizedPath();
  const location = useLocation();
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
  const style = playStyleOf(typeCode);
  const styleName = t[`style_${style}`];
  const image = TYPE_IMAGES[typeCode];

  const poles = typeCode.split('') as Array<typeof typeCode[number]>;

  const title = t.seo_type_title(typeInfo.name, typeCode, styleName);
  const description = t.seo_type_description(typeInfo.name, typeCode, styleName);

  return (
    <Box sx={{ flex: 1 }} data-testid="result-page">
      <Seo
        title={title}
        description={description}
        image={typeCode}
        imageAlt={`${typeInfo.name} (${typeCode})`}
        type="article"
        jsonLd={typeStructuredData(t, lang, typeCode, { title, description })}
      />
      <Stack
        spacing={{ xs: 3, sm: 5 }}
        sx={{ maxWidth: 760, mx: 'auto', width: '100%' }}
      >
        {!fromTest && (
          <Breadcrumbs
            aria-label={t.nav_breadcrumb_label}
            sx={{ fontSize: '0.8125rem' }}
            data-testid="result-breadcrumbs"
          >
            <Link component={RouterLink} to={localized('/')} underline="hover">
              {t.app_title}
            </Link>
            <Link component={RouterLink} to={localized('/types/')} underline="hover">
              {t.nav_types}
            </Link>
            <Box component="span" aria-current="page">
              {typeInfo.name}
            </Box>
          </Breadcrumbs>
        )}
        <Box textAlign="center">
          <Typography
            variant="overline"
            sx={{ color: 'text.secondary', letterSpacing: '0.18em' }}
          >
            {fromTest ? t.result_title : t.type_overline}
          </Typography>
          <Box component="h1" sx={{ m: 0 }}>
            <Typography
              component="span"
              variant="h2"
              sx={{
                display: 'block',
                mt: 1,
                fontSize: { xs: '2rem', sm: '3rem' },
                color: 'primary.main',
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                letterSpacing: '0.04em',
              }}
              data-testid="result-type-code"
            >
              {typeCode}
            </Typography>{' '}
            <Typography
              component="span"
              variant="h4"
              sx={{
                display: 'block',
                mt: 1,
                fontSize: { xs: '1.4rem', sm: '1.75rem' },
              }}
              data-testid="result-type-name"
            >
              {typeInfo.name}
            </Typography>
          </Box>
        </Box>

        <Paper
          elevation={0}
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: { xs: 3, sm: 4 },
            p: { xs: 3, sm: 4 },
            border: '1px solid',
            borderColor: 'divider',
            alignItems: { xs: 'center', sm: 'flex-start' },
          }}
        >
          <Box
            sx={{
              flexShrink: 0,
              width: { xs: '70%', sm: 240 },
              maxWidth: 280,
            }}
          >
            {image ? (
              <Box
                component="img"
                src={image}
                alt={`${typeInfo.name} (${typeCode})`}
                width={TYPE_IMAGE_WIDTH}
                height={TYPE_IMAGE_HEIGHT}
                fetchPriority="high"
                sx={{
                  width: '100%',
                  height: 'auto',
                  aspectRatio: '3 / 4',
                  objectFit: 'cover',
                  borderRadius: 2,
                  display: 'block',
                }}
                data-testid="result-type-image"
              />
            ) : (
              <CardPlaceholder code={typeCode} />
            )}
          </Box>
          <Stack spacing={2} sx={{ flex: 1 }}>
            <Typography
              component="p"
              variant="h6"
              sx={{ fontStyle: 'italic', color: 'text.secondary' }}
            >
              "{typeInfo.tagline}"
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.7 }}>
              {typeInfo.description}
            </Typography>
          </Stack>
        </Paper>

        <Box component="section">
          <Typography
            component="h2"
            variant="subtitle1"
            sx={{ mb: 1.5, fontWeight: 600 }}
          >
            {fromTest ? t.result_axes_heading : t.type_axes_heading(typeCode)}
          </Typography>
          <Stack spacing={1.5}>
            {AXES.map((axis, i) => {
              const pole = poles[i];
              const [first, second] = AXIS_POLES[axis];
              const tx = t as unknown as Record<string, string>;
              const axisLabel = tx[`axis_${axis}`];
              const axisTagline = tx[`axis_${axis}_tagline`];
              const poleLabel = tx[`pole_${pole}`];
              const poleDescription = tx[`pole_${pole}_description`];
              return (
                <Stack
                  key={axis}
                  spacing={1.25}
                  sx={{
                    p: { xs: 2, sm: 2.5 },
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 2,
                  }}
                  data-testid={`result-axis-${axis}`}
                >
                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={1.5}
                    sx={{ flexWrap: 'wrap', rowGap: 1 }}
                  >
                    <Typography
                      sx={{
                        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                        fontWeight: 700,
                        fontSize: '1.1rem',
                        minWidth: 28,
                      }}
                    >
                      {pole}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ flex: 1, color: 'text.secondary', fontWeight: 600 }}
                    >
                      {axisLabel}
                    </Typography>
                    <Chip
                      label={poleLabel}
                      size="small"
                      color={pole === first ? 'primary' : 'secondary'}
                      variant={pole === first ? 'filled' : 'outlined'}
                      sx={{ fontWeight: 600 }}
                    />
                    <Box
                      component="span"
                      sx={{ color: 'text.disabled', fontSize: '0.75rem' }}
                    >
                      {first} / {second}
                    </Box>
                  </Stack>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'text.secondary',
                      fontStyle: 'italic',
                      pl: { xs: 0, sm: 5 },
                    }}
                  >
                    {axisTagline}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      lineHeight: 1.7,
                      pl: { xs: 0, sm: 5 },
                    }}
                  >
                    {poleDescription}
                  </Typography>
                </Stack>
              );
            })}
          </Stack>
        </Box>

        {!fromTest && (
          <Typography component="h2" variant="h5" textAlign="center">
            {t.type_cta_heading}
          </Typography>
        )}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          justifyContent="center"
        >
          <Button
            component={RouterLink}
            to={localized('/test/')}
            variant="contained"
            startIcon={fromTest ? <ReplayIcon /> : undefined}
            data-testid="result-retake-button"
          >
            {fromTest ? t.result_retake : t.home_cta_start}
          </Button>
          <Button
            onClick={() => setShareOpen(true)}
            variant="outlined"
            color="inherit"
            startIcon={<ShareIcon />}
            data-testid="result-share-button"
          >
            {t.result_share}
          </Button>
        </Stack>

        <TextSection
          heading={t.type_style_heading(styleName)}
          body={t[`style_${style}_description`]}
        />

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <BulletList heading={t.type_strengths_heading} items={typeInfo.strengths} />
          <BulletList heading={t.type_leaks_heading} items={typeInfo.leaks} />
        </Stack>

        <TextSection heading={t.type_improve_heading} body={typeInfo.improve} />
        <TextSection
          heading={t.type_versus_heading(typeInfo.name)}
          body={typeInfo.versus}
        />

        <Box component="section">
          <Typography
            component="h2"
            variant="subtitle1"
            sx={{ mb: 1.5, fontWeight: 600 }}
          >
            {t.type_related_heading(styleName)}
          </Typography>
          <TypeGrid codes={typesInStyle(style).filter((code) => code !== typeCode)} />
          <Box sx={{ mt: 3, textAlign: 'center' }}>
            <Button component={RouterLink} to={localized('/types/')} color="inherit">
              {t.home_types_cta}
            </Button>
          </Box>
        </Box>
      </Stack>
      <ShareDialog
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        text={t.result_share_text(typeCode, typeInfo.name)}
      />
      <Footer />
    </Box>
  );
}
