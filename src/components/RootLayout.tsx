import { Outlet, ScrollRestoration } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box } from '@mui/material';
import theme from '../theme';
import Navigation from './Navigation';
import Footer from './Footer';
import WhatsAppFloatingButton from './WhatsAppFloatingButton';

export default function RootLayout() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box>
        <Navigation />
        <Outlet />
        <Footer />
        <WhatsAppFloatingButton />
        <ScrollRestoration />
      </Box>
    </ThemeProvider>
  );
}
