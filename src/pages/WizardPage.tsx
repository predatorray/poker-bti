import React, { useState } from 'react';
import { Box, Button, ButtonBase, Stack, Typography } from '@mui/material';
import { keyframes } from '@mui/system';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useNavigate } from 'react-router-dom';
import { useLocalizedPath, useT } from '../i18n/useLangContext';
import { QUESTIONS, NUM_QUESTIONS } from '../bti/questions';
import { Answers, scoreAnswers } from '../bti/scoring';
import { Card, DEALS } from '../bti/deals';
import Seo from '../seo/Seo';
import PokerChip from '../components/poker/PokerChip';
import Suit, { SUIT_COLORS } from '../components/poker/Suit';
import { DISPLAY_FONT, FELT, FELT_DEEP, GOLD, INK } from '../theme';

type QuestionId = keyof ReturnType<typeof useT>['questions'];

const CHIP_COLORS = ['#dd1a3a', '#1479e0', '#8a3ffc', '#ff8a00'];

const deal = (dx: number) => keyframes`
  from { transform: translate(${dx}px, -260px) rotate(${dx / 8}deg); opacity: 0; }
  to   { transform: none; opacity: 1; }
`;
const DEAL_LEFT = deal(160);
const DEAL_RIGHT = deal(-160);

function CardIndex({ card, flip }: { card: Card; flip?: boolean }) {
  return (
    <Box
      aria-hidden="true"
      sx={{
        position: 'absolute',
        ...(flip ? { right: 12, bottom: 12, transform: 'rotate(180deg)' } : { left: 12, top: 12 }),
        display: 'grid',
        justifyItems: 'center',
        gap: 0.5,
        color: SUIT_COLORS[card.suit],
        fontFamily: DISPLAY_FONT,
        fontSize: { xs: '1.4rem', sm: '1.9rem' },
        lineHeight: 1,
      }}
    >
      {card.rank}
      <Suit suit={card.suit} size=".8em" />
    </Box>
  );
}

export default function WizardPage() {
  const t = useT();
  const localized = useLocalizedPath();
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});

  const question = QUESTIONS[index];
  const qContent = t.questions[question.id as QuestionId];
  const selected = answers[question.id];
  const isLast = index === NUM_QUESTIONS - 1;

  function handleSelect(choice: 0 | 1) {
    setAnswers((prev) => ({ ...prev, [question.id]: choice }));
  }

  function handlePrev() {
    if (index > 0) setIndex(index - 1);
  }

  function handleNext() {
    if (selected === undefined) return;
    if (isLast) {
      const code = scoreAnswers({ ...answers, [question.id]: selected });
      navigate(localized(`/loading/${code}/`));
    } else {
      setIndex(index + 1);
    }
  }

  return (
    <Box
      sx={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        color: '#fff',
        background: `radial-gradient(ellipse at 50% 30%, #16a567, ${FELT} 45%, ${FELT_DEEP})`,
      }}
    >
      <Seo title={t.seo_test_title} description={t.seo_test_description} />
      <Box
        sx={{
          flex: 1,
          width: '100%',
          maxWidth: 820,
          mx: 'auto',
          px: { xs: 2, sm: 3 },
          py: { xs: 2.5, sm: 3 },
          display: 'flex',
          flexDirection: 'column',
          gap: { xs: 2.5, sm: 2.75 },
        }}
      >
        <Box>
          {/* One chip per question, paid into the pot as you go. */}
          <Box aria-hidden="true" sx={{ display: 'grid', gridTemplateColumns: `repeat(${NUM_QUESTIONS}, minmax(0, 1fr))`, gap: { xs: 0.5, sm: 1 } }}>
            {QUESTIONS.map((q, i) => (
              <Box
                key={q.id}
                sx={{
                  display: 'grid',
                  aspectRatio: '1',
                  maxWidth: 40,
                  width: '100%',
                  mx: 'auto',
                  borderRadius: '50%',
                  border: i <= index ? 'none' : '2px dashed rgba(255,255,255,.5)',
                }}
              >
                {i <= index && (
                  <PokerChip color={i === index ? '#ffb400' : CHIP_COLORS[Math.floor(i / 3)]} size="100%" />
                )}
              </Box>
            ))}
          </Box>
          <Typography sx={{ mt: 1.25, fontWeight: 800, textAlign: 'center' }} data-testid="wizard-progress-text">
            {t.wizard_progress(index + 1, NUM_QUESTIONS)}
          </Typography>
        </Box>

        <Box sx={{ textAlign: 'center' }}>
          <Typography
            variant="h4"
            component="h1"
            sx={{
              fontSize: { xs: '1.3rem', sm: '1.75rem' },
              lineHeight: 1.4,
              minHeight: { xs: '4.2em', sm: '2.8em' },
              display: 'grid',
              placeItems: 'center',
              textWrap: 'balance',
            }}
            data-testid="wizard-question-text"
          >
            {qContent.question}
          </Typography>
          <Typography sx={{ mt: 1, color: GOLD, fontWeight: 700 }}>{t.wizard_pick_hint}</Typography>
        </Box>

        <Box
          key={question.id}
          sx={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: { xs: 1.5, sm: 4 },
            maxWidth: 540,
            width: '100%',
            mx: 'auto',
            pt: 1,
          }}
        >
          {qContent.options.map((label, i) => {
            const isSelected = selected === (i as 0 | 1);
            const card = DEALS[index][i];
            return (
              <Box key={i} sx={{ animation: `${i ? DEAL_RIGHT : DEAL_LEFT} .32s ${i * 0.09}s ease-out both` }}>
                <ButtonBase
                  onClick={() => handleSelect(i as 0 | 1)}
                  aria-pressed={isSelected}
                  disableRipple
                  sx={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    minHeight: { xs: 300, sm: 330 },
                    px: { xs: 1.75, sm: 4 },
                    py: { xs: 9, sm: 10 },
                    borderRadius: '18px',
                    bgcolor: '#fff',
                    color: INK,
                    border: `3px solid ${INK}`,
                    fontFamily: 'inherit',
                    fontSize: { xs: '1rem', sm: '1.2rem' },
                    fontWeight: 700,
                    lineHeight: 1.45,
                    transform: `rotate(${i ? 2 : -2}deg)`,
                    boxShadow: '0 10px 0 rgba(0,0,0,.28)',
                    transition: 'transform .16s ease-out, box-shadow .16s ease-out',
                    '&:hover': { transform: `translateY(-6px) rotate(${i ? 1 : -1}deg)` },
                    ...(isSelected && {
                      '&, &:hover': { transform: 'translateY(-10px)' },
                      boxShadow: `0 0 0 7px ${GOLD}, 0 20px 0 rgba(0,0,0,.28)`,
                    }),
                  }}
                  data-testid={`wizard-option-${i}`}
                >
                  <CardIndex card={card} />
                  {label}
                  <CardIndex card={card} flip />
                  {isSelected && (
                    <PokerChip
                      color="#dd1a3a"
                      size={{ xs: 52, sm: 72 }}
                      sx={{ position: 'absolute', left: '50%', bottom: 0, transform: 'translate(-50%, 35%)' }}
                    >
                      <Suit suit={card.suit} size={22} />
                    </PokerChip>
                  )}
                </ButtonBase>
              </Box>
            );
          })}
        </Box>

        <Stack direction="row" justifyContent="space-between" sx={{ mt: 'auto', pt: 2, pb: 1 }}>
          <Button
            onClick={handlePrev}
            disabled={index === 0}
            startIcon={<ArrowBackIcon />}
            color="inherit"
            size="large"
            sx={{ '&.Mui-disabled': { color: 'rgba(255,255,255,.55)' } }}
            data-testid="wizard-prev-button"
          >
            {t.wizard_prev}
          </Button>
          <Button
            onClick={handleNext}
            disabled={selected === undefined}
            variant="contained"
            size="large"
            endIcon={!isLast ? <ArrowForwardIcon /> : undefined}
            sx={{ px: 4, '&.Mui-disabled': { bgcolor: 'rgba(0,0,0,.25)', color: 'rgba(255,255,255,.65)', boxShadow: 'none' } }}
            data-testid="wizard-next-button"
          >
            {isLast ? t.wizard_finish : t.wizard_next}
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
