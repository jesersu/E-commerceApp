import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Box, Container, Typography, Button, Stack, IconButton } from '@mui/material';
import { styled } from '@mui/material/styles';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import CheckCircleOutlineOutlinedIcon from '@mui/icons-material/CheckCircleOutlineOutlined';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { getInvitationBySlug } from '../data/invitations';

const PhoneMockup = styled(Box)(() => ({
  width: '100%',
  maxWidth: '320px',
  height: '640px',
  backgroundColor: '#000000',
  borderRadius: '36px',
  padding: '12px',
  margin: '0 auto',
  position: 'relative',
  boxShadow: '0 12px 40px rgba(0,0,0,0.4)',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: '24px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '140px',
    height: '5px',
    backgroundColor: '#333333',
    borderRadius: '3px',
    zIndex: 2,
  },
}));

const PhoneScreen = styled(Box)(() => ({
  width: '100%',
  height: '100%',
  backgroundColor: '#ffffff',
  borderRadius: '28px',
  overflow: 'hidden',
  position: 'relative',
  backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23f0f0f0' fill-opacity='0.4'%3E%3Cpath d='M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z'/%3E%3C/g%3E%3C/svg%3E")`,
}));

const SliderContainer = styled(Box)(() => ({
  position: 'relative',
  width: '100%',
  height: '100%',
  overflow: 'hidden',
}));

const SliderImage = styled(Box)<{ image: string; translateX: number }>(({ image, translateX }) => ({
  position: 'absolute',
  width: '100%',
  height: '100%',
  backgroundImage: `url(${image})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  transform: `translateX(${translateX * 100}%)`,
  transition: 'transform 0.5s ease-in-out',
  left: 0,
  top: 0,
}));

const NavigationButton = styled(IconButton)(() => ({
  position: 'absolute',
  top: '50%',
  transform: 'translateY(-50%)',
  backgroundColor: 'rgba(255, 255, 255, 0.8)',
  color: '#333',
  width: '44px',
  height: '44px',
  zIndex: 3,
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
}));

const LeftButton = styled(NavigationButton)(() => ({
  left: '16px',
}));

const RightButton = styled(NavigationButton)(() => ({
  right: '16px',
}));

interface SliderProps {
  images: string[];
}

const PhoneImageSlider: React.FC<SliderProps> = ({ images }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (images.length > 1) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [images.length]);

  const goToPrevious = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  return (
    <PhoneMockup>
      <PhoneScreen>
        <SliderContainer>
          {images.map((image, index) => (
            <SliderImage
              key={index}
              image={image}
              translateX={index - currentImageIndex}
            />
          ))}
        </SliderContainer>
        {images.length > 1 && (
          <>
            <LeftButton onClick={goToPrevious} size="small">
              <ArrowBackIosNewIcon fontSize="small" />
            </LeftButton>
            <RightButton onClick={goToNext} size="small">
              <ArrowForwardIosIcon fontSize="small" />
            </RightButton>
          </>
        )}
      </PhoneScreen>
    </PhoneMockup>
  );
};

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const entry = slug ? getInvitationBySlug(slug) : undefined;

  if (!entry) {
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
        <Typography variant="h4" sx={{ mb: 2, fontWeight: 600 }}>
          Invitación no encontrada
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          El diseño que buscas no existe o fue removido.
        </Typography>
        <Button component={Link} to="/invitaciones" variant="contained" size="large">
          Ver todas las invitaciones
        </Button>
      </Box>
    );
  }

  const { item: invitation } = entry;

  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent(
      `Hi! I'm interested in ordering the ${invitation.title} invitation design. Price: ${invitation.precio}`
    );
    window.open(`https://wa.me/?text=${message}`, '_blank');
  };

  return (
    <Box sx={{ py: { xs: 6, md: 10 }, backgroundColor: '#FFFFFF', minHeight: '100vh', mt: { xs: '64px', md: '80px' } }}>
      <Container maxWidth="xl">
        <Button
          startIcon={<ArrowBackIosNewIcon />}
          onClick={() => navigate(-1)}
          sx={{
            mb: { xs: 3, md: 4 },
            color: 'text.secondary',
            fontSize: { xs: '0.875rem', md: '1rem' },
            '&:hover': {
              color: 'primary.main',
              backgroundColor: 'transparent',
            },
          }}
        >
          Regresar a Invitaciones
        </Button>

        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={{ xs: 4, md: 6 }}
          alignItems="flex-start"
        >
          {/* Left Side - Phone Mockup Slider */}
          <Box sx={{ flex: 1, width: '100%' }}>
            <PhoneImageSlider images={invitation.images} />
          </Box>

          {/* Right Side - Description */}
          <Box sx={{ flex: 1, width: '100%' }}>
            <Typography variant="h2" sx={{ mb: 1, fontSize: { xs: '2rem', md: '2.5rem' } }}>
              {invitation.title}
            </Typography>

            <Typography variant="body1" sx={{ mb: 4, lineHeight: 1.8 }}>
              Invitación digital personalizable con características premium incluidas.
            </Typography>

            <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
              Características Editables:
            </Typography>

            <Stack spacing={2} sx={{ mb: 4 }}>
              {invitation.editable.map((feature, index) => (
                <Stack key={index} direction="row" spacing={2} alignItems="center">
                  <CheckCircleOutlineOutlinedIcon sx={{ color: 'primary.main' }} />
                  <Typography variant="body1">{feature}</Typography>
                </Stack>
              ))}
            </Stack>

            <Typography variant="h4" sx={{ mb: 2, fontWeight: 700, color: 'primary.main' }}>
              {invitation.precio}
            </Typography>

            <Button
              variant="contained"
              size="large"
              fullWidth
              startIcon={<WhatsAppIcon />}
              onClick={handleWhatsAppOrder}
              sx={{
                backgroundColor: '#25D366',
                color: 'white',
                py: 2,
                borderRadius: '8px',
                fontWeight: 600,
                fontSize: '1.1rem',
                '&:hover': {
                  backgroundColor: '#1EBE57',
                },
              }}
            >
              Ordenar por WhatsApp
            </Button>

            <Typography
              variant="body2"
              color="text.secondary"
              align="center"
              sx={{ mt: 2 }}
            >
              También puedes contactarnos por email si lo prefieres. invitaciones-pro@gmail.com
            </Typography>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
