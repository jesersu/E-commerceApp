import { Box, Container, Typography, TextField, Button, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';

const HeroContainer = styled(Box)(({ theme }) => ({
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

const EmailInput = styled(TextField)(({ theme }) => ({
  backgroundColor: '#FFFFFF',
  borderRadius: '8px',
  '& .MuiOutlinedInput-root': {
    borderRadius: '8px',
    '& fieldset': {
      borderColor: theme.palette.grey[300],
    },
    '&:hover fieldset': {
      borderColor: theme.palette.primary.main,
    },
  },
}));

export default function HeroSection() {
  return (
    <HeroContainer>
      <DecorativeLeaf
        src="https://images.unsplash.com/photo-1617173944883-6ffbd35d584d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw2fHxtb25zdGVyYSUyMGxlYWYlMjB0cm9waWNhbCUyMHBsYW50fGVufDB8Mnx8Z3JlZW58MTc1OTc2MjY1Mnww&ixlib=rb-4.1.0&q=85"
        alt="Hayley Maxwell on Unsplash"
        style={{ top: '10%', right: '5%', width: '150px', height: 'auto' }}
      />
      <DecorativeLeaf
        src="https://images.unsplash.com/photo-1589998772499-f1421f6085bd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxMHx8bW9uc3RlcmElMjBsZWFmJTIwdHJvcGljYWwlMjBwbGFudHxlbnwwfDJ8fGdyZWVufDE3NTk3NjI2NTJ8MA&ixlib=rb-4.1.0&q=85"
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
              src="https://images.unsplash.com/photo-1641630376356-fb9e646b0ea4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHx0YWJsZXQlMjBpbnZpdGF0aW9uJTIwbW9ja3VwJTIwZGV2aWNlfGVufDB8MHx8fDE3NTk3NjY2MzF8MA&ixlib=rb-4.1.0&q=85"
              alt="Sahand Babali on Unsplash - Modern tablet or laptop device mockup showing an elegant invitation card"
              style={{ width: '100%', height: 'auto' }}
            />
            <Box
              component="img"
              src="https://images.unsplash.com/photo-1547782211-7032f884dcd3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxnb2xkJTIwY2xpcCUyMHN0YXRpb25lcnklMjBvZmZpY2V8ZW58MHwyfHx5ZWxsb3d8MTc1OTc2NjYzMXww&ixlib=rb-4.1.0&q=85"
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
              Make & Send Your Online Invitation
            </Typography>
            <Typography
              variant="h2"
              sx={{
                mb: 2,
                fontSize: { xs: '2rem', md: '2.75rem' },
                animation: 'fadeIn 1s ease-out 0.5s backwards',
              }}
            >
              In Minutes. Easy, Real-Time RSVP Tracking.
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
              Enjoy One-of-a-kind Designs, RSVP Tracking, & More.
            </Typography>

            <Stack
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
            </Stack>
          </Box>
        </Stack>
      </Container>
    </HeroContainer>
  );
}