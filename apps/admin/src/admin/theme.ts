/**
 * Headmin Admin Theme – voll responsive, Touch-freundlich, plug-and-play.
 * Breakpoints: xs <600, sm 600+, md 900+, lg 1200+.
 * Touch-Ziele mind. 44px, kein horizontaler Overflow.
 */

import { defaultTheme } from 'react-admin';

const TOUCH_MIN = 44;
const SIDEBAR_WIDTH = 280;
const SIDEBAR_WIDTH_MOBILE = '100%';

export const theme = {
  ...defaultTheme,
  breakpoints: {
    values: { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536 },
  },
  sidebar: {
    width: SIDEBAR_WIDTH,
    closedWidth: SIDEBAR_WIDTH,
  },
  palette: {
    mode: 'light' as const,
    primary: { main: '#0f766e' },
    secondary: { main: '#64748b' },
    background: {
      default: '#f8fafc',
      paper: '#ffffff',
    },
    text: {
      primary: '#0f172a',
      secondary: '#475569',
    },
  },
  typography: {
    fontFamily: '"Inter", "Segoe UI", system-ui, sans-serif',
    h4: {
      fontWeight: 600,
      fontSize: '1.5rem',
      '@media (min-width: 600px)': { fontSize: '1.75rem' },
    },
    h6: { fontWeight: 600, letterSpacing: '0.02em' },
    body1: { fontSize: '0.9375rem', lineHeight: 1.5 },
    body2: { fontSize: '0.875rem', lineHeight: 1.5 },
  },
  shape: { borderRadius: 8 },
  components: {
    ...defaultTheme.components,
    MuiCssBaseline: {
      styleOverrides: {
        html: { overflowX: 'hidden', width: '100%', maxWidth: '100vw' },
        body: { overflowX: 'hidden', width: '100%', maxWidth: '100vw', minHeight: '100vh' },
        '#__next': { minWidth: 0, maxWidth: '100%', overflowX: 'hidden' },
      },
    },
    RaLayout: {
      styleOverrides: {
        root: {
          '& .RaLayout-appFrame': { marginTop: 0 },
          '& .RaLayout-content': {
            padding: 12,
            minWidth: 0,
            width: '100%',
            maxWidth: '100%',
            overflowX: 'hidden',
            '@media (min-width: 600px)': { padding: 20 },
            '@media (min-width: 900px)': { padding: 24 },
          },
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        root: { '@media (max-width: 599px)': { '& .MuiDrawer-paper': { width: SIDEBAR_WIDTH_MOBILE, maxWidth: 320 } } },
        paper: {
          borderRight: '1px solid',
          borderColor: 'divider',
          width: SIDEBAR_WIDTH,
          minWidth: 0,
          overflowX: 'hidden',
          overflowY: 'auto',
          '@media (max-width: 599px)': {
            width: '100%',
            maxWidth: 320,
          },
        },
      },
    },
    RaMenu: {
      styleOverrides: {
        root: {
          width: '100% !important',
          minWidth: 0,
          overflowY: 'auto',
          overflowX: 'hidden',
          paddingBottom: 16,
          '& .MuiListItemButton-root': {
            minHeight: TOUCH_MIN,
            paddingTop: 12,
            paddingBottom: 12,
            whiteSpace: 'nowrap',
            overflow: 'visible',
          },
          '& .MuiListItemText-primary': {
            overflow: 'visible',
            textOverflow: 'clip',
            whiteSpace: 'nowrap',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
          '& .MuiIconButton-root': { minWidth: TOUCH_MIN, minHeight: TOUCH_MIN },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          minHeight: TOUCH_MIN,
          paddingLeft: 20,
          paddingRight: 20,
          '@media (max-width: 599px)': { minHeight: TOUCH_MIN, paddingLeft: 16, paddingRight: 16 },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: { minWidth: TOUCH_MIN, minHeight: TOUCH_MIN },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
          borderRadius: 8,
          overflow: 'hidden',
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          '& .MuiTableCell-head': {
            fontWeight: 600,
            backgroundColor: 'rgba(0,0,0,0.02)',
            padding: '12px 16px',
            '@media (max-width: 599px)': { padding: '10px 12px', fontSize: '0.8125rem' },
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          padding: '12px 16px',
          '@media (max-width: 599px)': { padding: '10px 12px', fontSize: '0.8125rem' },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: { '& .MuiInputBase-root': { minHeight: TOUCH_MIN } },
      },
    },
    MuiInputBase: {
      styleOverrides: {
        root: { minHeight: TOUCH_MIN },
      },
    },
  },
};
