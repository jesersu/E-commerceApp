import { Box, Container, Typography, Button, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';

const HeroContainer = styled(Box)(() => ({
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  position: 'relative',
  overflow: 'hidden',
  paddingTop: '80px',
  backgroundColor: '#FFFFFF',
}));

const DecorativeLeaf = styled('img')({
  position: 'absolute',
  opacity: 0.6,
  animation: 'float 6s ease-in-out infinite',
  '@keyframes float': {
    '0%, 100%': { transform: 'translateY(0px)' },
    '50%': { transform: 'translateY(-20px)' },
  },
});

const MockupImage = styled('img')({
  width: '100%',
  maxWidth: '600px',
  height: 'auto',
  borderRadius: '16px',
  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
  animation: 'fadeInUp 1s ease-out',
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
});

// const EmailInput = styled(TextField)(({ theme }) => ({
//   backgroundColor: '#FFFFFF',
//   borderRadius: '8px',
//   '& .MuiOutlinedInput-root': {
//     borderRadius: '8px',
//     '& fieldset': {
//       borderColor: theme.palette.grey[300],
//     },
//     '&:hover fieldset': {
//       borderColor: theme.palette.primary.main,
//     },
//   },
// }));

interface HeroSectionProps {
  onNavigate?: (page: string) => void;
}

export default function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <HeroContainer>
      <DecorativeLeaf
        src="https://th.bing.com/th/id/R.d72e4f2ade1b04c03e976473db1cfb6a?rik=LoDUh08vfdy39g&riu=http%3a%2f%2fpluspng.com%2fimg-png%2fwedding-png-hd-free-download-wedding-png-hd-png-image-1775.png&ehk=qm%2fyQkYJGXIR%2bGwFGXPqN9r0P4vEpR8KmcrezQerGiE%3d&risl=&pid=ImgRaw&r=0"
        alt="Hayley Maxwell on Unsplash"
        style={{ top: '10%', right: '5%', width: '150px', height: 'auto' }}
      />
      <DecorativeLeaf
        src="https://w7.pngwing.com/pngs/815/473/png-transparent-wedding-wedding.png"
        alt="Xinyi Zhang on Unsplash"
        style={{ bottom: '15%', left: '5%', width: '120px', height: 'auto', animationDelay: '2s' }}
      />

      <Container maxWidth="xl">
        <Stack 
          direction={{ xs: 'column-reverse', md: 'row' }} 
          spacing={{ xs: 4, md: 8 }} 
          alignItems="center"
        >
          <Box sx={{ flex: 1, position: 'relative', width: '100%' }}>
            <MockupImage
              src="https://i.pinimg.com/1200x/dd/cb/28/ddcb28ad783f66cae3952007f1d49050.jpg"
              alt="Sahand Babali on Unsplash - Modern tablet or laptop device mockup showing an elegant invitation card"
              style={{ width: '100%', height: 'auto' }}
            />
            <Box
              component="img"
              src="https://th.bing.com/th/id/R.0d29a11a2e6fb6c0970906c4429d37c3?rik=j5mn2bain03Ljw&riu=http%3a%2f%2fpngimg.com%2fuploads%2fwedding%2fwedding_PNG19516.png&ehk=wrGOpFBK9BuqsxtTEk0uX5wJG0lSqC7vh3qplcLHtiQ%3d&risl=&pid=ImgRaw&r=0"
              alt="Lilibeth Bustos Linares on Unsplash"
              sx={{
                position: 'absolute',
                top: '-30px',
                right: '50px',
                width: '80px',
                height: 'auto',
                transform: 'rotate(15deg)',
                animation: 'float 4s ease-in-out infinite',
              }}
            />
          </Box>

          <Box sx={{ flex: 1, animation: 'fadeIn 1.2s ease-out', width: '100%' }}>
            <Typography
              variant="h1"
              sx={{
                mb: 3,
                fontSize: { xs: '2.5rem', md: '3.5rem' },
                animation: 'fadeIn 1s ease-out 0.3s backwards',
              }}
            >
              Elige & Envia Tu Invitacion Digital
            </Typography>
            <Typography
              variant="h2"
              sx={{
                mb: 2,
                fontSize: { xs: '2rem', md: '2.75rem' },
                animation: 'fadeIn 1s ease-out 0.5s backwards',
              }}
            >
              Personaliza tus invitacioes con tu canción favorita, fotos y más.
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{
                mb: 4,
                fontSize: '1.125rem',
                animation: 'fadeIn 1s ease-out 0.7s backwards',
              }}
            >
              Diseños modernos y elegantes para cada ocasión especial.
            </Typography>
            <Button
                variant="contained"
                size="large"
                onClick={() => onNavigate?.('invitations')}
                sx={{
                  backgroundColor: 'primary.main',
                  color: 'white',
                  px: 4,
                  py: 1.5,
                  borderRadius: '8px',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                  '&:hover': {
                    backgroundColor: 'primary.dark',
                  },
                }}
              >
                Ver Diseños
              </Button>
            {/* <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={2}
              sx={{
                animation: 'fadeIn 1s ease-out 0.9s backwards',
                '@keyframes fadeIn': {
                  from: { opacity: 0 },
                  to: { opacity: 1 },
                },
              }}
            >
              <EmailInput
                placeholder="Your Email Address"
                variant="outlined"
                fullWidth
                sx={{ maxWidth: { xs: '100%', sm: '400px' } }}
              />
              <Button
                variant="contained"
                size="large"
                sx={{
                  backgroundColor: 'primary.main',
                  color: 'white',
                  px: 4,
                  py: 1.5,
                  borderRadius: '8px',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                  '&:hover': {
                    backgroundColor: 'primary.dark',
                  },
                }}
              >
                Get Started
              </Button>
            </Stack> */}
          </Box>
        </Stack>
      </Container>
    </HeroContainer>
  );
}