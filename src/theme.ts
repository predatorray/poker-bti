import { createTheme } from '@mui/material/styles';

export const INK = '#1b1240';
export const GOLD = '#ffd23f';
export const FELT = '#0e8a55';
export const FELT_DEEP = '#07573a';

/** One colour per test dimension, in AXES order. */
export const AXIS_COLORS = ['#dd1a3a', '#1479e0', '#8a3ffc', '#0b8f4d'];

// Latin display letters come from Dela Gothic One, which ships one (very heavy) weight.
// Chinese falls through to Noto Sans SC Black, which App loads only for the zh locale.
export const DISPLAY_FONT =
  '"Dela Gothic One", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif';
const BODY_FONT =
  '"M PLUS Rounded 1c", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif';

const display = { fontFamily: DISPLAY_FONT, fontWeight: 900 };

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#dd1a3a', dark: '#a30f2b', contrastText: '#ffffff' },
    secondary: { main: '#5b3df5', contrastText: '#ffffff' },
    background: { default: GOLD, paper: '#ffffff' },
    text: { primary: INK, secondary: '#564c7d' },
    divider: '#d8d0f0',
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: BODY_FONT,
    fontWeightRegular: 500,
    h1: display,
    h2: display,
    h3: display,
    h4: display,
    h5: display,
    h6: display,
    button: { textTransform: 'none', fontWeight: 800 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 999, paddingInline: 24 },
        // Thick like a chip: it has an edge, and pressing pushes it down.
        containedPrimary: {
          boxShadow: '0 5px 0 #7d0f26',
          transition: 'transform .1s, box-shadow .1s, background-color .2s',
          '&:hover': { backgroundColor: '#ee2b4b', boxShadow: '0 5px 0 #7d0f26' },
          '&:active': { transform: 'translateY(4px)', boxShadow: '0 1px 0 #7d0f26' },
        },
      },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
  },
});

export default theme;
