import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#d4a574',
      light: '#e8c9a8',
      dark: '#b8935f',
    },
    secondary: {
      main: '#8b7355',
      light: '#a69275',
      dark: '#6b5740',
    },
    background: {
      default: '#faf7f2',
      paper: '#ffffff',
    },
    text: {
      primary: '#4a4a4a',
      secondary: '#6b6b6b',
    },
  },
  typography: {
    fontFamily: '"Montserrat", "Arial", sans-serif',
    h1: {
      fontFamily: '"Cormorant Garamond", serif',
      fontWeight: 400,
      lineHeight: 1.2,
    },
    h2: {
      fontFamily: '"Cormorant Garamond", serif',
      fontWeight: 500,
      lineHeight: 1.3,
    },
    h3: {
      fontFamily: '"Cormorant Garamond", serif',
      fontWeight: 500,
      lineHeight: 1.4,
    },
    body1: {
      fontSize: '1.05rem',
      lineHeight: 1.8,
    },
    body2: {
      fontSize: '0.95rem',
      lineHeight: 1.7,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '30px',
          textTransform: 'none',
          fontWeight: 500,
          padding: '12px 28px',
        },
      },
    },
    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },
    },
  },
});

export default theme;