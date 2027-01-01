import React, { ReactNode, useEffect, useState } from 'react';
import { AppBar, Box, IconButton, Toolbar, Tooltip, Typography } from '@mui/material';
import ShareIcon from '@mui/icons-material/Share';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import LanguageMenu from '../i18n/LanguageMenu';
import { useT } from '../i18n/useLangContext';
import { INK } from '../theme';
import PokerChip from './poker/PokerChip';
import Suit from './poker/Suit';
import ShareDialog from './ShareDialog';

interface LayoutProps {
  children: ReactNode;
}

// Pages are full-bleed and bring their own colour, so there is no container here.
export default function Layout({ children }: LayoutProps) {
  const t = useT();
  const [shareOpen, setShareOpen] = useState(false);
  const { pathname } = useLocation();

  // Type tiles sit far down the page, so a new page must not inherit their scroll position.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        '@supports (min-height: 100dvh)': { minHeight: '100dvh' },
      }}
    >
      <AppBar position="sticky" elevation={0} sx={{ bgcolor: INK, color: '#fff' }}>
        <Toolbar sx={{ minHeight: { xs: 56, sm: 60 } }}>
          <Typography
            variant="h6"
            component={RouterLink}
            to="/"
            sx={{
              mr: 'auto',
              display: 'flex',
              alignItems: 'center',
              gap: 1.25,
              color: 'inherit',
              textDecoration: 'none',
              fontSize: '1.1rem',
            }}
          >
            <PokerChip color="#dd1a3a" size={34}>
              <Suit suit="spade" size={13} />
            </PokerChip>
            {t.app_title}
          </Typography>
          <Tooltip title={t.share_button}>
            <IconButton
              onClick={() => setShareOpen(true)}
              aria-label={t.share_button}
              color="inherit"
              size="small"
              data-testid="header-share-button"
              sx={{ mr: 0.5 }}
            >
              <ShareIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <LanguageMenu />
        </Toolbar>
      </AppBar>
      <ShareDialog open={shareOpen} onClose={() => setShareOpen(false)} />
      <Box component="main" sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {children}
      </Box>
    </Box>
  );
}
