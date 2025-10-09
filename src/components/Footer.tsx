import { Box, Container, Typography, Link, Stack, IconButton } from '@mui/material';
import { styled } from '@mui/material/styles';
import LanguageOutlinedIcon from '@mui/icons-material/LanguageOutlined';
import FacebookOutlinedIcon from '@mui/icons-material/FacebookOutlined';
import PinterestIcon from '@mui/icons-material/Pinterest';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import RssFeedOutlinedIcon from '@mui/icons-material/RssFeedOutlined';

const FooterContainer = styled(Box)(({ theme }) => ({
  backgroundColor: '#2C3E50',
  color: '#FFFFFF',
  padding: theme.spacing(6, 0),
}));

const Logo = styled('div')({
  fontFamily: '"Montserrat", sans-serif',
  fontWeight: 700,
  fontSize: '1.25rem',
  letterSpacing: '0.15em',
  color: '#FFFFFF',
  textTransform: 'uppercase',
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
});

const FooterLink = styled(Link)({
  color: '#FFFFFF',
  textDecoration: 'none',
  fontSize: '0.95rem',
  '&:hover': {
    textDecoration: 'underline',
  },
});

export default function Footer() {
  return (
    <FooterContainer>
      <Container maxWidth="xl">
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'center', md: 'center' }}
          flexWrap="wrap"
          spacing={3}
          sx={{ textAlign: { xs: 'center', md: 'left' } }}
        >
          <Logo>
            <Box
              component="svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" />
            </Box>
            Invitaciones PRO
          </Logo>

          <Stack direction="row" spacing={1} alignItems="center">
            <LanguageOutlinedIcon sx={{ fontSize: '1.25rem' }} />
            <Typography variant="body2">Español</Typography>
          </Stack>

          <Stack 
            direction="row" 
            spacing={{ xs: 2, md: 3 }} 
            flexWrap="wrap"
            justifyContent={{ xs: 'center', md: 'flex-start' }}
          >
            <FooterLink href="#">Nosotros</FooterLink>
            <FooterLink href="#">Diseños</FooterLink>
            <FooterLink href="#">Blog</FooterLink>
            {/* <FooterLink href="#">Career</FooterLink> */}
            {/* <FooterLink href="#">Affiliate</FooterLink> */}
            <FooterLink href="#">Privacidad</FooterLink>
            <FooterLink href="#">Terminos y Condiciones</FooterLink>
            <FooterLink href="#">Contáctanos</FooterLink>
          </Stack>

          <Stack direction="row" spacing={1}>
            <IconButton size="small" sx={{ color: 'white' }}>
              <FacebookOutlinedIcon />
            </IconButton>
            {/* <IconButton size="small" sx={{ color: 'white' }}>
              <PinterestIcon />
            </IconButton> */}
            <IconButton size="small" sx={{ color: 'white' }}>
              <InstagramIcon />
            </IconButton>
            <IconButton size="small" sx={{ color: 'white' }}>
              <TwitterIcon />
            </IconButton>
            <IconButton size="small" sx={{ color: 'white' }}>
              <RssFeedOutlinedIcon />
            </IconButton>
          </Stack>
        </Stack>
      </Container>
    </FooterContainer>
  );
}