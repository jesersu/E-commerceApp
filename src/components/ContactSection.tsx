import { useState } from 'react';
import { Box, Container, Typography, TextField, Button, Stack, Alert, Snackbar } from '@mui/material';
import { styled } from '@mui/material/styles';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import MessageOutlinedIcon from '@mui/icons-material/MessageOutlined';
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: '8px',
    backgroundColor: '#FFFFFF',
    '& fieldset': {
      borderColor: theme.palette.grey[300],
    },
    '&:hover fieldset': {
      borderColor: theme.palette.primary.main,
    },
  },
}));

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleChange = (field: string) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [field]: event.target.value });
    setErrors({ ...errors, [field]: '' });
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    
    const newErrors = {
      name: '',
      email: '',
      message: '',
    };

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    if (newErrors.name || newErrors.email || newErrors.message) {
      setErrors(newErrors);
      return;
    }

    // Simulate form submission
    setShowSuccess(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <Box sx={{ py: { xs: 6, md: 10 }, backgroundColor: '#F8F9FA' }}>
      <Container maxWidth="md">
        <Typography
          variant="h2"
          align="center"
          sx={{ 
            mb: 2, 
            fontSize: { xs: '2rem', md: '2.75rem' },
            fontWeight: 700,
          }}
        >
          Mantengamonos en Contacto
        </Typography>
        <Typography
          variant="body1"
          align="center"
          color="text.secondary"
          sx={{ mb: 6, fontSize: { xs: '1rem', md: '1.125rem' } }}
        >
          Tienes alguna pregunta o necesitas ayuda? Envíanos un mensaje y nos pondremos en contacto contigo lo antes posible.
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            backgroundColor: '#FFFFFF',
            borderRadius: '16px',
            p: { xs: 3, md: 5 },
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
          }}
        >
          <Stack spacing={3}>
            <StyledTextField
              fullWidth
              label="Tu Nombre"
              value={formData.name}
              onChange={handleChange('name')}
              error={!!errors.name}
              helperText={errors.name}
              InputProps={{
                startAdornment: <PersonOutlineOutlinedIcon sx={{ mr: 1, color: 'text.secondary' }} />,
              }}
            />

            <StyledTextField
              fullWidth
              label="Tu Direccion de Email"
              type="email"
              value={formData.email}
              onChange={handleChange('email')}
              error={!!errors.email}
              helperText={errors.email}
              InputProps={{
                startAdornment: <EmailOutlinedIcon sx={{ mr: 1, color: 'text.secondary' }} />,
              }}
            />

            <StyledTextField
              fullWidth
              label="Tu Mensaje"
              multiline
              rows={5}
              value={formData.message}
              onChange={handleChange('message')}
              error={!!errors.message}
              helperText={errors.message}
              InputProps={{
                startAdornment: <MessageOutlinedIcon sx={{ mr: 1, color: 'text.secondary', alignSelf: 'flex-start', mt: 2 }} />,
              }}
            />

            <Button
              type="submit"
              variant="contained"
              size="large"
              endIcon={<SendOutlinedIcon />}
              sx={{
                backgroundColor: 'primary.main',
                color: 'white',
                py: 1.5,
                borderRadius: '8px',
                fontWeight: 600,
                fontSize: '1rem',
                '&:hover': {
                  backgroundColor: 'primary.dark',
                },
              }}
            >
              Send Message
            </Button>
          </Stack>
        </Box>

        <Typography
          variant="h4"
          align="center"
          sx={{ 
            mt: 8, 
            mb: 2,
            fontSize: { xs: '1.5rem', md: '2rem' },
            fontWeight: 600,
          }}
        >
          O llamanos
        </Typography>
        <Typography
          variant="h5"
          align="center"
          color="primary.main"
          sx={{ 
            fontSize: { xs: '1.25rem', md: '1.75rem' },
            fontWeight: 600,
          }}
        >
          +51 997 607 135
        </Typography>
      </Container>

      <Snackbar
        open={showSuccess}
        autoHideDuration={6000}
        onClose={() => setShowSuccess(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setShowSuccess(false)}
          severity="success"
          sx={{ width: '100%' }}
        >
          Gracias por contactarnos! Te responderemos pronto.
        </Alert>
      </Snackbar>
    </Box>
  );
}