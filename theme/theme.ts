'use client';

import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#DC0A2D', // Pokedex red
      light: '#FF5350',
      dark: '#A00020',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#3B4CCA', // Pokemon blue
      light: '#6F7CFF',
      dark: '#002898',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#F5F5F5',
      paper: '#FFFFFF',
    },
  },
  typography: {
    fontFamily: 'var(--font-geist-sans), sans-serif',
  },
});

export default theme;
