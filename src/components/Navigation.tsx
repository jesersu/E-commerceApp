import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AppBar, Toolbar, Button, Stack, Container, IconButton, Drawer, Box } from '@mui/material';
import { styled } from '@mui/material/styles';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

const StyledAppBar = styled(AppBar, {
  shouldForwardProp: (prop) => prop !== 'isScrolled',
})<{ isScrolled: boolean }>(({ theme, isScrolled }) => ({
  backgroundColor: isScrolled ? '#FFFFFF' : 'transparent',
  boxShadow: isScrolled ? theme.shadows[2] : 'none',
  transition: 'all 0.3s ease-in-out',
  color: theme.palette.text.primary,
}));

const Logo = styled('div')(({ theme }) => ({
  fontFamily: '"Montserrat", sans-serif',
  fontWeight: 700,
  fontSize: '1.25rem',
  letterSpacing: '0.15em',
  color: theme.palette.primary.main,
  textTransform: 'uppercase',
  cursor: 'pointer',
}));

const NavButton = styled(Button)(({ theme }) => ({
  color: theme.palette.text.primary,
  fontSize: '0.95rem',
  fontWeight: 500,
  padding: '8px 16px',
  '&:hover': {
    backgroundColor: 'transparent',
    color: theme.palette.primary.main,
  },
}));

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isHome = location.pathname === '/';
  const isInvitations = location.pathname.startsWith('/invitaciones');
  const isContact = location.pathname === '/contacto';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMobileMenuToggle = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleMobileNavigate = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <StyledAppBar position="fixed" isScrolled={isScrolled}>
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between', minHeight: { xs: '64px', md: '80px' } }}>
          <Logo onClick={() => navigate('/')}>Invitaciones PRO</Logo>

          {/* Desktop Navigation */}
          <Stack
            direction="row"
            spacing={3}
            alignItems="center"
            sx={{ display: { xs: 'none', md: 'flex' } }}
          >
            <NavButton
              onClick={() => navigate('/')}
              sx={{
                color: isHome ? 'primary.main' : 'text.primary',
                fontWeight: isHome ? 600 : 500,
              }}
            >
              Home
            </NavButton>
            <NavButton
              onClick={() => navigate('/invitaciones')}
              sx={{
                color: isInvitations ? 'primary.main' : 'text.primary',
                fontWeight: isInvitations ? 600 : 500,
              }}
            >
              Invitaciones
            </NavButton>
            <NavButton
              onClick={() => navigate('/contacto')}
              sx={{
                color: isContact ? 'primary.main' : 'text.primary',
                fontWeight: isContact ? 600 : 500,
              }}
            >
              Contactanos
            </NavButton>
          </Stack>

          <Button
            variant="contained"
            sx={{
              backgroundColor: 'primary.main',
              color: 'white',
              px: { xs: 2, md: 3 },
              py: { xs: 1, md: 1.5 },
              borderRadius: '8px',
              fontWeight: 600,
              fontSize: { xs: '0.875rem', md: '1rem' },
              display: { xs: 'none', sm: 'block' },
              '&:hover': {
                backgroundColor: 'primary.dark',
              },
            }}
          >
            WhatsApp
          </Button>

          {/* Mobile Menu Button */}
          <IconButton
            onClick={handleMobileMenuToggle}
            sx={{
              display: { xs: 'block', md: 'none' },
              color: 'text.primary',
            }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileMenuOpen}
        onClose={handleMobileMenuToggle}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            width: '280px',
            pt: 2,
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
            <Logo>Invitaciones PRO</Logo>
            <IconButton onClick={handleMobileMenuToggle}>
              <CloseIcon />
            </IconButton>
          </Stack>

          <Stack spacing={2}>
            <Button
              fullWidth
              onClick={() => handleMobileNavigate('/')}
              sx={{
                justifyContent: 'flex-start',
                color: isHome ? 'primary.main' : 'text.primary',
                fontWeight: isHome ? 600 : 500,
                fontSize: '1rem',
                py: 1.5,
              }}
            >
              Home
            </Button>
            <Button
              fullWidth
              onClick={() => handleMobileNavigate('/invitaciones')}
              sx={{
                justifyContent: 'flex-start',
                color: isInvitations ? 'primary.main' : 'text.primary',
                fontWeight: isInvitations ? 600 : 500,
                fontSize: '1rem',
                py: 1.5,
              }}
            >
              Invitaciones
            </Button>
            <Button
              fullWidth
              onClick={() => handleMobileNavigate('/contacto')}
              sx={{
                justifyContent: 'flex-start',
                color: isContact ? 'primary.main' : 'text.primary',
                fontWeight: isContact ? 600 : 500,
                fontSize: '1rem',
                py: 1.5,
              }}
            >
              Contactanos
            </Button>
            <Button
              fullWidth
              variant="contained"
              sx={{
                backgroundColor: 'primary.main',
                color: 'white',
                py: 1.5,
                borderRadius: '8px',
                fontWeight: 600,
                mt: 2,
                '&:hover': {
                  backgroundColor: 'primary.dark',
                },
              }}
            >
              WhatsApp
            </Button>
          </Stack>
        </Box>
      </Drawer>
    </StyledAppBar>
  );
}
