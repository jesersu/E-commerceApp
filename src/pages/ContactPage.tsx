import { Box } from '@mui/material';
import ContactSection from '../components/ContactSection';

export default function ContactPage() {
  return (
    <Box sx={{ minHeight: '100vh', mt: { xs: '64px', md: '80px' } }}>
      <ContactSection />
    </Box>
  );
}