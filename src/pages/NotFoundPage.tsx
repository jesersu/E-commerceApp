import { Box, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '60vh',
        textAlign: 'center',
        py: 8,
        mt: { xs: '64px', md: '80px' },
      }}
    >
      <Typography variant="h1" sx={{ fontSize: { xs: '4rem', md: '6rem' }, fontWeight: 700, color: 'text.secondary' }}>
        404
      </Typography>
      <Typography variant="h4" sx={{ mb: 2, fontWeight: 600 }}>
        Página no encontrada
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: '480px' }}>
        La página que buscas no existe o fue movida.
      </Typography>
      <Button component={Link} to="/" variant="contained" size="large">
        Volver al inicio
      </Button>
    </Box>
  );
}
