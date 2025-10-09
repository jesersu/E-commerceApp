import { Box, Container, Typography, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';
import PaletteOutlinedIcon from '@mui/icons-material/PaletteOutlined';
import PlaylistAddCheckOutlinedIcon from '@mui/icons-material/PlaylistAddCheckOutlined';
import ChatBubbleOutlinedIcon from '@mui/icons-material/ChatBubbleOutlined';
import TaskOutlinedIcon from '@mui/icons-material/TaskOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import AlarmOutlinedIcon from '@mui/icons-material/AlarmOutlined';
import VideoIcon from '@mui/icons-material/MovieOutlined';

const FeatureBox = styled(Box)(({ theme }) => ({
  textAlign: 'center',
  padding: theme.spacing(3),
  animation: 'fadeInUp 0.6s ease-out backwards',
  transition: 'transform 0.3s ease',
  '&:hover': {
    transform: 'translateY(-8px)',
    '& .icon-wrapper': {
      transform: 'scale(1.1) rotate(5deg)',
    },
  },
  '@keyframes fadeInUp': {
    from: {
      opacity: 0,
      transform: 'translateY(30px)',
    },
    to: {
      opacity: 1,
      transform: 'translateY(0)',
    },
  },
}));

const IconWrapper = styled(Box)(({ theme }) => ({
  width: '80px',
  height: '80px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  margin: '0 auto 24px',
  color: theme.palette.primary.main,
  transition: 'all 0.3s ease',
  '& svg': {
    fontSize: '3.5rem',
  },
}));

const features = [
  {
    icon: PaletteOutlinedIcon,
    title: 'Tus Fotos y Estilo',
    description: 'Danos las fotos y el estilo que deseas y nosotros nos encargamos del resto. ¡Crea una invitación única y personalizada!',
  },
  {
    icon: PlaylistAddCheckOutlinedIcon,
    title: 'Personas importantes',
    description: 'Es momento de presumir a nuestros padres y padrinos en las invitaciones. ¡Haz que se sientan especiales!',
  },
  {
    icon: ChatBubbleOutlinedIcon,
    title: 'Mensaje',
    description: 'Una forma de mandar un mensaje personalizado a nuestros invitados, haciendo que se sientan aún más especiales.',
  },
  {
    icon: TaskOutlinedIcon,
    title: 'Confirmación de Asistencia',
    description: 'Nuestros invitados podran aceptar o rechazar la invitación de manera fácil y rápida.',
  },
  // {
  //   icon: TaskOutlinedIcon,
  //   title: 'Track RSVPs',
  //   description: "View 'Yes' and 'No' responses, open rates, and survey responses in real-time. RSVP collection has never been so easy.",
  // },
  {
    icon: LocationOnOutlinedIcon,
    title: 'Google Maps',
    description: 'Incluye un mapa interactivo de Google Maps para que tus invitados puedan encontrar la ubicación del evento fácilmente.',
  },
  {
    icon: VideoIcon,
    title: 'Video',
    description: 'Algunos de nuestros disenos incluyen un espacio para que puedas agregar un video especial, como tu canción favorita o un mensaje personal.',
  },
  {
    icon: AlarmOutlinedIcon,
    title: 'Cuenta Regresiva',
    description: 'Agrega una cuenta regresiva para crear anticipación y emoción para tu evento especial.',
  },
];

export default function FeaturesSection() {
  return (
    <Box sx={{ py: { xs: 6, md: 10 }, backgroundColor: '#F8F9FA' }}>
      <Container maxWidth="xl">
        <Typography
          variant="h2"
          align="center"
          sx={{ 
            mb: 2, 
            fontSize: { xs: '2rem', md: '2.5rem' },
            animation: 'fadeIn 0.8s ease-out',
          }}
        >
          Elige Tu Estilo y Personaliza

        </Typography>
        <Typography
          variant="h2"
          align="center"
          sx={{ 
            mb: 8, 
            fontSize: { xs: '2rem', md: '2.5rem' },
            animation: 'fadeIn 1s ease-out 0.2s backwards',
          }}
        >
          Envialo Por WhatsApp o Email
        </Typography>

        <Stack
          direction="row"
          flexWrap="wrap"
          spacing={4}
          sx={{
            justifyContent: 'center',
            '& > *': {
              width: { xs: '100%', sm: 'calc(50% - 16px)', md: 'calc(25% - 24px)' },
              mb: 4,
            },
          }}
        >
          {features.map((feature, index) => (
            <FeatureBox key={index} sx={{ animationDelay: `${index * 0.1}s` }}>
              <IconWrapper className="icon-wrapper">
                <feature.icon />
              </IconWrapper>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                {feature.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                {feature.description}
              </Typography>
            </FeatureBox>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}