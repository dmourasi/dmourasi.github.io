import { createTheme, responsiveFontSizes } from '@mui/material/styles';

// Font stacks. Nexa is self-hosted (see assets/Fonts/fonts.css, imported in main.tsx);
// Inter comes from Google Fonts. Every stack ends in a font that exists on every
// platform, so nothing silently falls back to a browser default.
export const fontHeading = "'Nexa', 'Inter', 'Helvetica Neue', Arial, sans-serif";
export const fontBody = "'Inter', 'Helvetica Neue', Arial, sans-serif";

let theme = createTheme({
  palette: {
    primary: {
      main: '#232323',
    },
    secondary: {
      main: '#4f8e3e',
    },
  },
  typography: {
    fontFamily: fontBody,
    h1: { fontFamily: fontHeading },
    h2: { fontFamily: fontHeading },
    h3: { fontFamily: fontHeading },
    h4: { fontFamily: fontHeading },
  },
});

theme = responsiveFontSizes(theme);

export default theme;
