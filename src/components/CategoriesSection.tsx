import { useNavigate } from 'react-router-dom';
import { Box, Container, Typography, Card, CardContent, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';
import ConnectWithoutContactOutlinedIcon from '@mui/icons-material/ConnectWithoutContactOutlined';
import BusinessCenterOutlinedIcon from '@mui/icons-material/BusinessCenterOutlined';
import CakeOutlinedIcon from '@mui/icons-material/CakeOutlined';
import CardGiftcardOutlinedIcon from '@mui/icons-material/CardGiftcardOutlined';
import CelebrationOutlinedIcon from '@mui/icons-material/CelebrationOutlined';
import ChevronRightOutlinedIcon from '@mui/icons-material/ChevronRightOutlined';
import type { CategoryKey } from '../data/invitations';

const CategoryCard = styled(Card)(({ theme }) => ({
   border: `1px solid ${theme.palette.grey[200]}`,
   borderRadius: '16px',
   transition: 'all 0.3s ease',
   cursor: 'pointer',
   backgroundColor: '#FFFFFF',
   animation: 'fadeInUp 0.6s ease-out backwards',
   display: 'flex',
   flexDirection: 'column',
   '&:hover': {
     transform: 'translateY(-8px) scale(1.02)',
     boxShadow: theme.shadows[6],
     borderColor: theme.palette.primary.main,
     '& .icon-wrapper': {
       transform: 'scale(1.1) rotate(5deg)',
       color: theme.palette.primary.main,
     },
   },
   '&:active': {
     transform: 'translateY(-4px) scale(0.98)',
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

// Map Spanish display titles to English data keys
const TITLE_TO_KEY: Record<string, CategoryKey> = {
  'Matrimonios': 'matrimonios',
  'Negocios': 'business',
  'Cumpleaños': 'birthday',
  'Navidad': 'christmas',
  'Otros': 'other',
};

const categories = [
  { icon: ConnectWithoutContactOutlinedIcon, title: 'Matrimonios', subtitle: 'Invitación' },
  { icon: BusinessCenterOutlinedIcon, title: 'Negocios', subtitle: 'Invitación' },
  { icon: CakeOutlinedIcon, title: 'Cumpleaños', subtitle: 'Invitación' },
  { icon: CardGiftcardOutlinedIcon, title: 'Navidad', subtitle: 'Cards' },
  { icon: CelebrationOutlinedIcon, title: 'Otros', subtitle: 'Dinos tú' },
];

export default function CategoriesSection() {
  const navigate = useNavigate();

  const handleCategoryClick = (title: string) => {
    const key = TITLE_TO_KEY[title];
    if (key) {
      navigate(`/invitaciones?categoria=${key}`);
    }
  };

  return (
     <Box sx={{ py: { xs: 8, sm: 10, md: 12 }, backgroundColor: '#FFFFFF' }}>
       <Container maxWidth="xl">
         <Typography
           variant="h2"
           align="center"
           sx={{
             mb: { xs: 2, sm: 3 },
             fontSize: { xs: '1.75rem', sm: '2.25rem', md: '2.75rem' },
             lineHeight: { xs: 1.2, sm: 1.1 },
             px: { xs: 2, sm: 0 },
             animation: 'fadeIn 0.8s ease-out',
           }}
         >
           Tenemos la invitación perfecta para cada ocasión
         </Typography>
         <Typography
           variant="body1"
           align="center"
           color="text.secondary"
           sx={{
             mb: { xs: 6, sm: 8 },
             maxWidth: '900px',
             mx: 'auto',
             px: { xs: 2, sm: 0 },
             fontSize: { xs: '1rem', sm: '1.125rem' },
             lineHeight: { xs: 1.6, sm: 1.7 },
             animation: 'fadeIn 1s ease-out 0.2s backwards',
           }}
         >
           Envia invitaciones digitales personalizadas para bodas, cumpleaños, eventos empresariales y más. Explora nuestras categorías y encuentra el diseño ideal para tu ocasión especial.
         </Typography>

        <Stack
           direction="row"
           flexWrap="wrap"
           spacing={{ xs: 2, sm: 3 }}
           sx={{
             justifyContent: 'center',
             '& > *': {
               width: {
                 xs: '100%',
                 sm: 'calc(50% - 8px)',
                 md: 'calc(33.333% - 16px)',
                 lg: 'calc(20% - 19.2px)'
               },
               mb: { xs: 2, sm: 3, md: 4 },
             },
           }}
         >
          {categories.map((category, index) => (
            <CategoryCard
              key={index}
              onClick={() => handleCategoryClick(category.title)}
              sx={{
                animationDelay: `${index * 0.1}s`,
                minHeight: { xs: '200px', sm: '220px' },
                mx: 'auto'
              }}
            >
              <CardContent sx={{
                textAlign: 'center',
                py: { xs: 3, sm: 4 },
                px: { xs: 2, sm: 3 },
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center'
              }}>
                <IconWrapper className="icon-wrapper">
                  <category.icon />
                </IconWrapper>
                <Typography
                  variant="h6"
                  sx={{
                    mb: 0.5,
                    fontWeight: 600,
                    fontSize: { xs: '1.1rem', sm: '1.25rem' },
                    lineHeight: 1.2
                  }}
                >
                  {category.title}
                </Typography>
                {category.subtitle && (
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      mb: { xs: 1.5, sm: 2 },
                      fontSize: { xs: '0.875rem', sm: '0.9rem' }
                    }}
                  >
                    {category.subtitle}
                  </Typography>
                )}
                <Box
                  sx={{
                    color: 'primary.main',
                    display: 'inline-flex',
                    alignItems: 'center',
                    fontWeight: 600,
                    fontSize: { xs: '0.9rem', sm: '0.875rem' },
                    transition: 'all 0.3s ease',
                    mt: 'auto',
                    pt: 1,
                    '&:hover': {
                      transform: 'translateX(4px)',
                    },
                  }}
                >
                  Ver Diseños
                  <ChevronRightOutlinedIcon
                    sx={{
                      fontSize: { xs: '1.1rem', sm: '1rem' },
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
