import { Box, Container, Typography, Card, CardContent, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';
import ConnectWithoutContactOutlinedIcon from '@mui/icons-material/ConnectWithoutContactOutlined';
import BusinessCenterOutlinedIcon from '@mui/icons-material/BusinessCenterOutlined';
import CakeOutlinedIcon from '@mui/icons-material/CakeOutlined';
import CardGiftcardOutlinedIcon from '@mui/icons-material/CardGiftcardOutlined';
import CelebrationOutlinedIcon from '@mui/icons-material/CelebrationOutlined';
import ChevronRightOutlinedIcon from '@mui/icons-material/ChevronRightOutlined';

const CategoryCard = styled(Card)(({ theme }) => ({
  border: `1px solid ${theme.palette.grey[200]}`,
  borderRadius: '12px',
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  backgroundColor: '#FFFFFF',
  animation: 'fadeInUp 0.6s ease-out backwards',
  '&:hover': {
    transform: 'translateY(-8px) scale(1.02)',
    boxShadow: theme.shadows[6],
    borderColor: theme.palette.primary.main,
    '& .icon-wrapper': {
      transform: 'scale(1.1) rotate(5deg)',
      color: theme.palette.primary.main,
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
  margin: '0 auto 16px',
  color: theme.palette.text.secondary,
  transition: 'all 0.3s ease',
  '& svg': {
    fontSize: '3rem',
  },
}));

const categories = [
  { icon: ConnectWithoutContactOutlinedIcon, title: 'Wedding', subtitle: 'Invitations' },
  { icon: BusinessCenterOutlinedIcon, title: 'Business', subtitle: 'Invitations' },
  { icon: CakeOutlinedIcon, title: 'Birthday', subtitle: 'Invitations' },
  { icon: CardGiftcardOutlinedIcon, title: 'Christmas', subtitle: 'Cards' },
  { icon: CelebrationOutlinedIcon, title: 'Other', subtitle: '' },
];

interface CategoriesSectionProps {
  onCategorySelect?: (category: string) => void;
}

export default function CategoriesSection({ onCategorySelect }: CategoriesSectionProps) {
  const handleCategoryClick = (categoryTitle: string) => {
    if (onCategorySelect) {
      // Map Birthday to Birthday Party for correct tab navigation
      if (categoryTitle === 'Birthday') {
        onCategorySelect('Birthday Party');
      } else {
        onCategorySelect(categoryTitle);
      }
    }
  };

  return (
    <Box sx={{ py: { xs: 6, md: 10 }, backgroundColor: '#FFFFFF' }}>
      <Container maxWidth="xl">
        <Typography
          variant="h2"
          align="center"
          sx={{ 
            mb: 3, 
            fontSize: { xs: '2rem', md: '2.75rem' },
            animation: 'fadeIn 0.8s ease-out',
          }}
        >
          Effortless Online Invitations and RSVP Tracking
        </Typography>
        <Typography
          variant="body1"
          align="center"
          color="text.secondary"
          sx={{ 
            mb: 8, 
            maxWidth: '900px', 
            mx: 'auto', 
            fontSize: { xs: '1rem', md: '1.125rem' },
            animation: 'fadeIn 1s ease-out 0.2s backwards',
          }}
        >
          Deliver elegant online invitations directly to all of your friends and family with Invitaciones PRO. Whether you want to upload your own custom design or tailor one of our exclusive designer suites, every invitation is delivered complete with personalized digital envelope, liner, stamp and RSVP tracking.
        </Typography>

        <Stack
          direction="row"
          flexWrap="wrap"
          spacing={3}
          sx={{
            justifyContent: 'center',
            '& > *': {
              width: { xs: 'calc(50% - 12px)', sm: 'calc(33.333% - 16px)', md: 'calc(20% - 19.2px)' },
              mb: 4,
            },
          }}
        >
          {categories.map((category, index) => (
            <CategoryCard 
              key={index}
              onClick={() => handleCategoryClick(category.title)}
              sx={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent sx={{ textAlign: 'center', py: 4 }}>
                <IconWrapper className="icon-wrapper">
                  <category.icon />
                </IconWrapper>
                <Typography variant="h6" sx={{ mb: 0.5, fontWeight: 600, fontSize: '1rem' }}>
                  {category.title}
                </Typography>
                {category.subtitle && (
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {category.subtitle}
                  </Typography>
                )}
                <Box
                  sx={{
                    color: 'primary.main',
                    display: 'inline-flex',
                    alignItems: 'center',
                    fontWeight: 600,
                    fontSize: '0.875rem',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateX(4px)',
                    },
                  }}
                >
                  View Designs
                  <ChevronRightOutlinedIcon 
                    sx={{ 
                      fontSize: '1rem', 
                      ml: 0.5,
                      transition: 'transform 0.3s ease',
                    }} 
                  />
                </Box>
              </CardContent>
            </CategoryCard>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}