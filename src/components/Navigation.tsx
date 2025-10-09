import { useState, useEffect } from 'react';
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

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  const handleMobileNavigate = (page: string) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <StyledAppBar position="fixed" isScrolled={isScrolled}>
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between', minHeight: { xs: '64px', md: '80px' } }}>
          <Logo onClick={() => onNavigate('home')}>Invitaciones PRO</Logo>

          {/* Desktop Navigation */}
          <Stack
            direction="row"
            spacing={3}
            alignItems="center"
            sx={{ display: { xs: 'none', md: 'flex' } }}
          >
            <NavButton
              onClick={() => onNavigate('home')}
              sx={{
                color: currentPage === 'home' ? 'primary.main' : 'text.primary',
                fontWeight: currentPage === 'home' ? 600 : 500,
              }}
            >
              Home
            </NavButton>
            <NavButton
              onClick={() => onNavigate('invitations')}
              sx={{
                color: currentPage === 'invitations' || currentPage === 'product-detail' ? 'primary.main' : 'text.primary',
                fontWeight: currentPage === 'invitations' || currentPage === 'product-detail' ? 600 : 500,
              }}
            >
              Invitaciones
            </NavButton>
            <NavButton
              onClick={() => onNavigate('contact')}
              sx={{
                color: currentPage === 'contact' ? 'primary.main' : 'text.primary',
                fontWeight: currentPage === 'contact' ? 600 : 500,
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
            Get Started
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
              onClick={() => handleMobileNavigate('home')}
              sx={{
                justifyContent: 'flex-start',
                color: currentPage === 'home' ? 'primary.main' : 'text.primary',
                fontWeight: currentPage === 'home' ? 600 : 500,
                fontSize: '1rem',
                py: 1.5,
              }}
            >
              Home
            </Button>
            <Button
              fullWidth
              onClick={() => handleMobileNavigate('invitations')}
              sx={{
                justifyContent: 'flex-start',
                color: currentPage === 'invitations' || currentPage === 'product-detail' ? 'primary.main' : 'text.primary',
                fontWeight: currentPage === 'invitations' || currentPage === 'product-detail' ? 600 : 500,
                fontSize: '1rem',
                py: 1.5,
              }}
            >
              Invitations
            </Button>
            <Button
              fullWidth
              onClick={() => handleMobileNavigate('contact')}
              sx={{
                justifyContent: 'flex-start',
                color: currentPage === 'contact' ? 'primary.main' : 'text.primary',
                fontWeight: currentPage === 'contact' ? 600 : 500,
                fontSize: '1rem',
                py: 1.5,
              }}
            >
              Contact Us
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
              Get Started
            </Button>
          </Stack>
        </Box>
      </Drawer>
    </StyledAppBar>
  );
}