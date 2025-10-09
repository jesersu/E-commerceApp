import { Fab, Tooltip } from '@mui/material';
import { styled } from '@mui/material/styles';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

const FloatingButton = styled(Fab)(({ theme }) => ({
  position: 'fixed',
  bottom: '24px',
  right: '24px',
  backgroundColor: '#25D366',
  color: '#FFFFFF',
  width: '64px',
  height: '64px',
  boxShadow: '0 4px 20px rgba(37, 211, 102, 0.4)',
  zIndex: 1000,
  '&:hover': {
    backgroundColor: '#1EBE57',
    transform: 'scale(1.1)',
    boxShadow: '0 6px 28px rgba(37, 211, 102, 0.5)',
  },
  transition: 'all 0.3s ease',
  animation: 'pulse 2s infinite',
  '@keyframes pulse': {
    '0%': {
      boxShadow: '0 4px 20px rgba(37, 211, 102, 0.4)',
    },
    '50%': {
      boxShadow: '0 4px 30px rgba(37, 211, 102, 0.6)',
    },
    '100%': {
      boxShadow: '0 4px 20px rgba(37, 211, 102, 0.4)',
    },
  },
  [theme.breakpoints.down('sm')]: {
    width: '56px',
    height: '56px',
    bottom: '16px',
    right: '16px',
  },
}));

export default function WhatsAppFloatingButton() {
  const handleClick = () => {
    const message = encodeURIComponent('Hola! quiero más información sobre sus invitaciones digitales.');
    window.open(`https://wa.me/51997607135?text=${message}`, '_blank');
  };

  return (
    <Tooltip title="Chat with us on WhatsApp" placement="left" arrow>
      <FloatingButton onClick={handleClick} aria-label="WhatsApp">
        <WhatsAppIcon sx={{ fontSize: { xs: '28px', sm: '32px' } }} />
      </FloatingButton>
    </Tooltip>
  );
}