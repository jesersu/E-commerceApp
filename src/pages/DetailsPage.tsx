import { Container, Stack, Typography, Button, Box, Chip } from '@mui/material';
import { styled } from '@mui/material/styles';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { useParams } from 'react-router-dom';

const GalleryImage = styled('img')({
  width: '100%',
  maxWidth: '400px',
  height: 'auto',
  borderRadius: '16px',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
});

const ColorDot = styled('button')<{ color: string }>(({ color }) => ({
  width: '32px',
  height: '32px',
  borderRadius: '50%',
  backgroundColor: color,
  border: '2px solid #E9ECEF',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'scale(1.1)',
    borderColor: '#5FB381',
  },
}));

const invitationData = {
  wedding: {
    title: 'Wedding Invitations',
    description:
      'Be inspired and fall in love with our timeless wedding invitations. Peruse designs by your favorite independent artist, season, color, or theme.',
    samples: [
      {
        name: 'Seaside',
        artist: 'LNZart',
        image:
          'https://images.unsplash.com/photo-1647470224848-d4d69f7e2f90?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwzfHx3ZWRkaW5nJTIwaW52aXRhdGlvbiUyMHdhdGVyY29sb3IlMjBlbGVnYW50fGVufDB8MXx8fDE3NTk3NjI2NTJ8MA&ixlib=rb-4.1.0&q=85',
        colors: ['#B8D4E8', '#F4D4D4', '#D4E8D4'],
      },
      {
        name: 'Sophisticated Frame',
        artist: 'Claudia Owen',
        image:
          'https://images.unsplash.com/photo-1700267642917-0df52f004f86?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw0fHx3ZWRkaW5nJTIwaW52aXRhdGlvbiUyMGdvbGQlMjBmcmFtZSUyMGx1eHVyeXxlbnwwfDF8fHwxNzU5NzYyNjUyfDA&ixlib=rb-4.1.0&q=85',
        colors: ['#D4AF37', '#FFFFFF', '#8B7355'],
      },
      {
        name: 'Foil Brush Strokes',
        artist: 'M. Taylor Design Co.',
        image:
          'https://images.unsplash.com/photo-1582547761271-aceb4f029b99?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwaW52aXRhdGlvbiUyMG1pbmltYWxpc3QlMjBnb2xkJTIwbW9kZXJufGVufDB8MXx8YmxhY2tfYW5kX3doaXRlfDE3NTk3NjI2NTd8MA&ixlib=rb-4.1.0&q=85',
        colors: ['#000000', '#FFFFFF', '#D4AF37'],
      },
    ],
  },
};

export default function DetailsPage() {
  const { type } = useParams<{ type: string }>();
  const data = invitationData[type as keyof typeof invitationData] || invitationData.wedding;

  const handleWhatsAppOrder = (sampleName: string) => {
    const message = encodeURIComponent(
      `Hi! I'm interested in ordering the "${sampleName}" ${data.title.toLowerCase()}. Can you provide more details?`
    );
    window.open(`https://wa.me/?text=${message}`, '_blank');
  };

  return (
    <Box sx={{ pt: { xs: 10, sm: 12 }, pb: { xs: 6, sm: 8 } }}>
      <Container maxWidth="xl">
        <Stack spacing={{ xs: 4, md: 6 }}>
          {/* Header */}
          <Stack spacing={2} alignItems="center" textAlign="center" sx={{ px: { xs: 2, sm: 0 } }}>
            <Typography variant="h2" sx={{ fontWeight: 700, fontSize: { xs: '1.5rem', sm: '2rem', md: '2.75rem' } }}>
              {data.title}
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ maxWidth: '900px', fontSize: { xs: '0.9375rem', sm: '1rem', md: '1.125rem' }, lineHeight: 1.7 }}
            >
              {data.description}
            </Typography>
          </Stack>

          {/* Gallery */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, 1fr)',
                md: 'repeat(3, 1fr)',
              },
              gap: { xs: 3, sm: 3.5, md: 4 },
            }}
          >
            {data.samples.map((sample, index) => (
              <Stack key={index} spacing={{ xs: 1.5, md: 2 }} alignItems="center">
                <Box sx={{ position: 'relative', width: '100%' }}>
                  <Chip
                    label="Backside supported"
                    size="small"
                    sx={{
                      position: 'absolute',
                      top: { xs: 12, sm: 16 },
                      left: { xs: 12, sm: 16 },
                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                      fontWeight: 600,
                      fontSize: { xs: '0.6875rem', sm: '0.75rem' },
                    }}
                  />
                  <GalleryImage
                    src={sample.image}
                    alt={`${sample.name} invitation design`}
                  />
                </Box>

                <Stack spacing={1} alignItems="center" sx={{ width: '100%' }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, fontSize: { xs: '0.9375rem', sm: '1rem' } }}>
                    {sample.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic', fontSize: { xs: '0.8125rem', sm: '0.875rem' } }}>
                    {sample.artist}
                  </Typography>

                  <Stack direction="row" spacing={1} sx={{ py: 1 }}>
                    {sample.colors.map((color, colorIndex) => (
                      <ColorDot key={colorIndex} color={color} />
                    ))}
                  </Stack>

                  <Stack spacing={1} sx={{ width: '100%', mt: { xs: 1, md: 2 } }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, fontSize: { xs: '0.8125rem', sm: '0.875rem' } }}>
                      Customization Options:
                    </Typography>
                    <Stack spacing={0.5} sx={{ pl: 2 }}>
                      <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.8125rem', sm: '0.875rem' } }}>
                        • Upload your own pictures
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.8125rem', sm: '0.875rem' } }}>
                        • Add Google Maps location
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.8125rem', sm: '0.875rem' } }}>
                        • Countdown to the event
                      </Typography>
                    </Stack>

                    <Button
                      variant="contained"
                      startIcon={<WhatsAppIcon />}
                      fullWidth
                      sx={{
                        mt: { xs: 1.5, md: 2 },
                        backgroundColor: '#25D366',
                        fontSize: { xs: '0.875rem', sm: '1rem' },
                        py: { xs: 1, sm: 1.5 },
                        '&:hover': {
                          backgroundColor: '#1DA851',
                        },
                      }}
                      onClick={() => handleWhatsAppOrder(sample.name)}
                    >
                      Order via WhatsApp
                    </Button>
                  </Stack>
                </Stack>
              </Stack>
            ))}
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}