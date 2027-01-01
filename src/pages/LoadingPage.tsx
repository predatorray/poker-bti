import React, { useEffect, useState } from 'react';
import { Box, Stack, Typography } from '@mui/material';
import { keyframes } from '@mui/system';
import { useNavigate, useParams } from 'react-router-dom';
import { useLocalizedPath, useT } from '../i18n/useLangContext';
import { TYPE_IMAGES } from '../assets/typeImages';
import { ALL_TYPE_CODES, TypeCode } from '../bti/types';
import PokerChip from '../components/poker/PokerChip';
import Suit from '../components/poker/Suit';
import { FELT, FELT_DEEP, GOLD, INK } from '../theme';
import Seo from '../seo/Seo';
import { ResultLocationState } from './ResultPage';

const MIN_DURATION_MS = 1800;
const MESSAGE_INTERVAL_MS = 600;

const CARDS = [0, 1, 2, 3, 4];
const shuffle = keyframes`
  0%, 100% { transform: rotate(var(--fan)) translateX(0); }
  45%      { transform: rotate(0deg) translateX(var(--cut)); }
  70%      { transform: rotate(0deg) translateX(0); }
`;

function ShufflingDeck() {
  return (
    <Box aria-hidden="true" sx={{ position: 'relative', width: 120, height: 168 }}>
      {CARDS.map((i) => (
        <Box
          key={i}
          sx={{
            '--fan': `${(i - 2) * 13}deg`,
            '--cut': `${i % 2 ? 78 : -78}px`,
            position: 'absolute',
            inset: 0,
            display: 'grid',
            placeItems: 'center',
            borderRadius: '14px',
            border: `3px solid ${INK}`,
            bgcolor: '#5b3df5',
            boxShadow: `inset 0 0 0 6px #fff, inset 0 0 0 9px ${GOLD}`,
            transformOrigin: '50% 120%',
            transform: 'rotate(var(--fan))',
            animation: `${shuffle} 1.2s ease-in-out infinite`,
          }}
        >
          <Suit suit="spade" size={48} color={GOLD} />
        </Box>
      ))}
    </Box>
  );
}

function isValidTypeCode(code: string | undefined): code is TypeCode {
  return !!code && (ALL_TYPE_CODES as string[]).includes(code);
}

export default function LoadingPage() {
  const { typeCode } = useParams<{ typeCode: string }>();
  const t = useT();
  const localized = useLocalizedPath();
  const navigate = useNavigate();
  const [messageIndex, setMessageIndex] = useState(0);

  const messages = t.loading_messages;
  const totalMessages = messages.length;
  const messageDuration = Math.max(MIN_DURATION_MS / totalMessages, MESSAGE_INTERVAL_MS);

  useEffect(() => {
    if (!isValidTypeCode(typeCode)) {
      navigate(localized('/'), { replace: true });
      return;
    }

    const startedAt = Date.now();
    const imageSrc = TYPE_IMAGES[typeCode];

    const imageReady = new Promise<void>((resolve) => {
      if (!imageSrc) {
        resolve();
        return;
      }
      const img = new Image();
      img.src = imageSrc;
      if (img.complete) {
        resolve();
        return;
      }
      img.onload = () => resolve();
      img.onerror = () => resolve();
    });

    const minDelay = new Promise<void>((resolve) => {
      const elapsed = Date.now() - startedAt;
      window.setTimeout(resolve, Math.max(MIN_DURATION_MS - elapsed, 0));
    });

    let cancelled = false;
    Promise.all([imageReady, minDelay]).then(() => {
      if (cancelled) return;
      const state: ResultLocationState = { fromTest: true };
      navigate(localized(`/result/${typeCode}/`), { replace: true, state });
    });

    return () => {
      cancelled = true;
    };
  }, [typeCode, navigate, localized]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setMessageIndex((i) => (i + 1) % totalMessages);
    }, messageDuration);
    return () => window.clearInterval(timer);
  }, [totalMessages, messageDuration]);

  return (
    <Box
      sx={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        py: { xs: 6, sm: 10 },
        overflow: 'hidden',
        color: '#fff',
        background: `radial-gradient(ellipse at 50% 40%, #16a567, ${FELT} 45%, ${FELT_DEEP})`,
      }}
      data-testid="loading-page"
    >
      <Seo title={t.app_title} description={t.app_description} noindex />
      <Stack spacing={5} alignItems="center">
        <ShufflingDeck />
        <Typography
          variant="h6"
          sx={{
            textAlign: 'center',
            minHeight: '2.5em',
            transition: 'opacity 0.3s',
          }}
          data-testid="loading-message"
          key={messageIndex}
        >
          {messages[messageIndex]}
        </Typography>
        <Stack direction="row" spacing={1.25}>
          {messages.map((_, i) => (
            <PokerChip
              key={i}
              color="#dd1a3a"
              size={30}
              sx={{ opacity: i <= messageIndex ? 1 : 0.25, transition: 'opacity .3s' }}
            />
          ))}
        </Stack>
      </Stack>
    </Box>
  );
}
