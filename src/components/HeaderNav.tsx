import React, { useState } from 'react';
import { Box, Button, IconButton, Menu, MenuItem } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { SECTIONS } from '../content/sections';
import { splitLocalePath } from '../i18n/localePath';
import { useLocalizedPath, useT } from '../i18n/useLangContext';
import { GOLD } from '../theme';

/** Section links: a row on wide screens, a menu on narrow ones. The footer repeats them. */
export default function HeaderNav() {
  const t = useT();
  const localized = useLocalizedPath();
  const { path } = splitLocalePath(useLocation().pathname);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const links = [
    { key: 'types', path: '/types/', label: t.nav_types },
    ...SECTIONS.map((s) => ({ key: s.key, path: s.path, label: t[`nav_${s.key}`] })),
  ].map((link) => ({ ...link, current: path.startsWith(link.path) }));

  return (
    <>
      <Box component="nav" aria-label={t.nav_label} sx={{ display: { xs: 'none', md: 'flex' }, mr: 0.5 }}>
        {links.map(({ key, path: to, label, current }) => (
          <Button
            key={key}
            component={RouterLink}
            to={localized(to)}
            color="inherit"
            size="small"
            aria-current={current ? 'page' : undefined}
            sx={{ px: 1.25, minWidth: 0, whiteSpace: 'nowrap', ...(current && { color: GOLD }) }}
            data-testid={`header-${key}-link`}
          >
            {label}
          </Button>
        ))}
      </Box>
      <IconButton
        onClick={(e) => setAnchorEl(e.currentTarget)}
        aria-label={t.nav_menu}
        aria-haspopup="menu"
        color="inherit"
        sx={{ order: 1, mr: -1, display: { md: 'none' } }}
        data-testid="header-menu-button"
      >
        <MenuIcon />
      </IconButton>
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
        {links.map(({ key, path: to, label, current }) => (
          <MenuItem
            key={key}
            component={RouterLink}
            to={localized(to)}
            selected={current}
            onClick={() => setAnchorEl(null)}
            sx={{ minWidth: 180, fontWeight: 700 }}
            data-testid={`menu-${key}-link`}
          >
            {label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
