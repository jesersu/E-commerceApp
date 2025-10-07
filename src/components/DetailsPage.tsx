import { Box, Container, Typography, Card, CardMedia, CardContent, Button, Stack, Chip, Link } from '@mui/material';
import { styled } from '@mui/material/styles';
import AddCircleOutlineOutlinedIcon from '@mui/icons-material/AddCircleOutlineOutlined';

const InvitationCard = styled(Card)(({ theme }) => ({
  borderRadius: '12px',
  overflow: 'hidden',
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: theme.shadows[6],
  },
}));

const AddDesignCard = styled(Card)(({ theme }) => ({
  borderRadius: '12px',
  border: `2px dashed ${theme.palette.primary.main}`,
  backgroundColor: 'transparent',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '400px',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  '&:hover': {
    backgroundColor: theme.palette.grey[50],
    borderColor: theme.palette.primary.dark,
  },
}));

const invitations = [
  {
    image: 'https://images.unsplash.com/photo-1581985673473-0784a7a44e39?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHx3YXRlcmNvbG9yJTIwaW52aXRhdGlvbiUyMGJsdWUlMjBwaW5rJTIwYWJzdHJhY3R8ZW58MHwxfHxibHVlfDE3NTk3NjY2MzJ8MA&ixlib=rb-4.1.0&q=85',
    title: 'Seaside',
    artist: 'LNZart',
    colors: ['#B8D4E8'],
    alt: 'Pawel Czerwinski on Unsplash',
  },
  {
    image: 'https://images.unsplash.com/photo-1712686421179-7ba1eb583d06?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHxlbGVnYW50JTIwaW52aXRhdGlvbiUyMGdvbGQlMjBmcmFtZSUyMG9ybmF0ZXxlbnwwfDF8fHllbGxvd3wxNzU5NzY2NjM1fDA&ixlib=rb-4.1.0&q=85',
    title: 'Sophisticated Frame',
    artist: 'Claudia Owen',
    colors: ['#F4D4D4', '#E8D4B8', '#B8C4D4', '#8B7355', '#6B8BA8'],
    alt: 'Art Institute of Chicago on Unsplash',
  },
  {
    image: 'https://images.unsplash.com/photo-1582547761271-aceb4f029b99?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw3fHxtb2Rlcm4lMjBpbnZpdGF0aW9uJTIwZ29sZCUyMGZvaWwlMjBicnVzaHxlbnwwfDF8fGJsYWNrX2FuZF93aGl0ZXwxNzU5NzY2NjM1fDA&ixlib=rb-4.1.0&q=85',
    title: 'Foil Brush Strokes',
    artist: 'M. Taylor Design Co.',
    colors: ['#FFFFFF', '#E8E8E8', '#2C3E50', '#8B6F47', '#4A5F6E', '#000000'],
    alt: 'Laura Chouette on Unsplash',
  },
];

export default function DetailsPage() {
  const handleWhatsAppOrder = (invitationType: string) => {
    const message = encodeURIComponent(`Hi! I'm interested in ordering the ${invitationType} invitation design.`);
    window.open(`https://wa.me/?text=${message}`, '_blank');
  };

  return (
    <Box sx={{ py: 10, backgroundColor: '#FFFFFF' }}>
      <Container maxWidth="xl">
        <Typography variant="h2" sx={{ mb: 2, fontSize: { xs: '2rem', md: '2.75rem' } }}>
          Wedding Invitations
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 6, maxWidth: '900px' }}>
          Be inspired and fall in love with our timeless wedding invitations. Peruse designs by your favorite independent artist, season, color, or theme. With wedding invitation templates & collections ranging from rustic & natural to modern & chic, tailor your wedding invitations and stationery suite to your distinct style.{' '}
          <Link href="#" sx={{ color: 'primary.main', textDecoration: 'none', fontWeight: 600 }}>
            Learn more about wedding invitations
          </Link>
        </Typography>

        <Stack
          direction="row"
          flexWrap="wrap"
          spacing={4}
          sx={{
            '& > *': {
              width: { xs: '100%', sm: 'calc(50% - 16px)', md: 'calc(33.333% - 21.333px)' },
              mb: 4,
            },
          }}
        >
          {invitations.map((invitation, index) => (
            <InvitationCard key={index}>
              <Box sx={{ position: 'relative' }}>
                <Typography
                  variant="caption"
                  sx={{
                    position: 'absolute',
                    top: 16,
                    left: 16,
                    backgroundColor: 'white',
                    px: 2,
                    py: 0.5,
                    borderRadius: '4px',
                    fontWeight: 600,
                  }}
                >
                  Backside supported
                </Typography>
                <CardMedia
                  component="img"
                  height="500"
                  image={invitation.image}
                  alt={invitation.alt}
                  sx={{ objectFit: 'cover' }}
                />
              </Box>
              <CardContent sx={{ textAlign: 'center', py: 3 }}>
                <Typography variant="h6" sx={{ mb: 0.5, fontWeight: 600 }}>
                  {invitation.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontStyle: 'italic' }}>
                  {invitation.artist}
                </Typography>
                <Stack direction="row" spacing={1} justifyContent="center" sx={{ mb: 2 }}>
                  {invitation.colors.map((color, idx) => (
                    <Box
                      key={idx}
                      sx={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        backgroundColor: color,
                        border: '1px solid',
                        borderColor: 'grey.300',
                      }}
                    />
                  ))}
                </Stack>
                <Button
                  variant="contained"
                  fullWidth
                  sx={{
                    backgroundColor: 'primary.main',
                    color: 'white',
                    py: 1.5,
                    borderRadius: '8px',
                    fontWeight: 600,
                    '&:hover': {
                      backgroundColor: 'primary.dark',
                    },
                  }}
                  onClick={() => handleWhatsAppOrder(invitation.title)}
                >
                  Order via WhatsApp
                </Button>
              </CardContent>
            </InvitationCard>
          ))}

          <AddDesignCard>
            <Box sx={{ textAlign: 'center', p: 4 }}>
              <AddCircleOutlineOutlinedIcon
                sx={{ fontSize: '4rem', color: 'primary.main', mb: 2 }}
              />
              <Typography variant="h5" color="primary.main" sx={{ fontWeight: 600 }}>
                Add my own
              </Typography>
              <Typography variant="h5" color="primary.main" sx={{ fontWeight: 600 }}>
                design here
              </Typography>
            </Box>
          </AddDesignCard>
        </Stack>
      </Container>
    </Box>
  );
}