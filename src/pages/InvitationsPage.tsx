import { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Stack,
  Tabs,
  Tab,
  Button,
  IconButton
} from '@mui/material';
import { styled } from '@mui/material/styles';
import AddCircleOutlineOutlinedIcon from '@mui/icons-material/AddCircleOutlineOutlined';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { categoryMockData } from '../types/invitation';

const InvitationCard = styled(Card)(({ theme }) => ({
  borderRadius: '16px',
  overflow: 'hidden',
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  backgroundColor: '#FFFFFF',
  border: '1px solid #E0E0E0',
  animation: 'fadeInUp 0.6s ease-out backwards',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: theme.shadows[4],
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

const PhoneMockup = styled(Box)(() => ({
  width: '100%',
  maxWidth: '280px',
  height: '560px',
  backgroundColor: '#000000',
  borderRadius: '32px',
  padding: '8px',
  margin: '0 auto',
  position: 'relative',
  boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: '20px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '120px',
    height: '4px',
    backgroundColor: '#333333',
    borderRadius: '2px',
    zIndex: 2,
  },
}));

const PhoneScreen = styled(Box)(() => ({
  width: '100%',
  height: '100%',
  backgroundColor: '#ffffff',
  borderRadius: '24px',
  overflow: 'hidden',
  position: 'relative',
  backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23f0f0f0' fill-opacity='0.4'%3E%3Cpath d='M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z'/%3E%3C/g%3E%3C/svg%3E")`,
}));

const SliderContainer = styled(Box)(() => ({
  position: 'relative',
  width: '100%',
  height: '100%',
  overflow: 'hidden',
}));

const SliderImage = styled(Box)<{ image: string; translateX: number }>(({ image, translateX }) => ({
  position: 'absolute',
  width: '100%',
  height: '100%',
  backgroundImage: `url(${image})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  transform: `translateX(${translateX * 100}%)`,
  transition: 'transform 0.5s ease-in-out',
  left: 0,
  top: 0,
}));

const NavigationButton = styled(IconButton)(() => ({
  position: 'absolute',
  top: '50%',
  transform: 'translateY(-50%)',
  backgroundColor: 'rgba(255, 255, 255, 0.8)',
  color: '#333',
  width: '40px',
  height: '40px',
  zIndex: 3,
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
}));

const LeftButton = styled(NavigationButton)(() => ({
  left: '12px',
}));

const RightButton = styled(NavigationButton)(() => ({
  right: '12px',
}));

const StyledTabs = styled(Tabs)(({ theme }) => ({
  borderBottom: '1px solid #E0E0E0',
  '& .MuiTabs-indicator': {
    height: 3,
    backgroundColor: theme.palette.primary.main,
  },
}));

const StyledTab = styled(Tab)(({ theme }) => ({
  textTransform: 'none',
  fontWeight: 600,
  fontSize: '1rem',
  minHeight: '48px',
  padding: '12px 24px',
  '&.Mui-selected': {
    color: theme.palette.primary.main,
  },
}));

const AddDesignCard = styled(Card)(({ theme }) => ({
  borderRadius: '16px',
  border: `2px dashed ${theme.palette.primary.main}`,
  backgroundColor: 'transparent',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '320px',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  animation: 'fadeInUp 0.6s ease-out backwards',
  '&:hover': {
    backgroundColor: theme.palette.grey[50],
    borderColor: theme.palette.primary.dark,
    transform: 'scale(1.02)',
    '& svg': {
      transform: 'rotate(90deg) scale(1.1)',
    },
  },
  '& svg': {
    transition: 'transform 0.3s ease',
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

interface CategoryItem {
  images: string[];
  editable: string[];
  title: string;
  precio: string;
}

interface InvitationsPageProps {
  onSelectInvitation: (invitation: CategoryItem) => void;
  selectedCategory?: string;
}

interface SliderProps {
  images: string[];
}

const categories = ['Wedding', 'Business', 'Birthday Party', 'Christmas', 'Other'];

const ImageSlider: React.FC<SliderProps> = ({ images }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (images.length > 1) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
      }, 3000); // Change image every 3 seconds

      return () => clearInterval(interval);
    }
  }, [images.length]);

  const goToPrevious = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  return (
    <PhoneMockup>
      <PhoneScreen>
        <SliderContainer>
          {images.map((image, index) => (
            <SliderImage
              key={index}
              image={image}
              translateX={index - currentImageIndex}
            />
          ))}
        </SliderContainer>
        {images.length > 1 && (
          <>
            <LeftButton onClick={goToPrevious} size="small">
              <ArrowBackIosNewIcon fontSize="small" />
            </LeftButton>
            <RightButton onClick={goToNext} size="small">
              <ArrowForwardIosIcon fontSize="small" />
            </RightButton>
          </>
        )}
      </PhoneScreen>
    </PhoneMockup>
  );
};

export default function InvitationsPage({ onSelectInvitation, selectedCategory }: InvitationsPageProps) {
  const [activeTab, setActiveTab] = useState(0);

  // If a category is selected from home page, find the corresponding tab
  useEffect(() => {
    if (selectedCategory) {
      const tabIndex = categories.findIndex(cat => cat === selectedCategory);
      if (tabIndex !== -1) {
        setActiveTab(tabIndex);
      }
    }
  }, [selectedCategory]);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  const getCategoryData = (category: string) => {
    return categoryMockData[category.toLowerCase()] || [];
  };

  const getTabContent = () => {
    const categoryKey = categories[activeTab].toLowerCase();
    const currentCategoryData = getCategoryData(categoryKey);

    return (
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)'
          },
          gap: '48px 24px',
          width: '100%',
        }}
      >
        {currentCategoryData.map((item, index) => (
          <InvitationCard
            key={index}
            onClick={() => onSelectInvitation(item)}
            sx={{ animationDelay: `${index * 0.1}s` }}
          >
            <CardContent sx={{ p: 0 }}>
              <Box sx={{ p: 2, display: 'flex', justifyContent: 'center' }}>
                <ImageSlider images={item.images} />
              </Box>

              <Box sx={{ p: 3 }}>
                <Typography
                  variant="h6"
                  sx={{
                    mb: 2,
                    fontWeight: 600,
                    textAlign: 'center',
                    fontSize: '1.1rem'
                  }}
                >
                  {item.title}
                </Typography>

                <Box sx={{ mb: 3 }}>
                  {item.editable.map((feature, idx) => (
                    <Typography
                      key={idx}
                      variant="body2"
                      sx={{
                        fontSize: '0.8rem',
                        color: 'text.secondary',
                        mb: 0.5,
                        display: 'flex',
                        alignItems: 'center',
                        '&:before': {
                          content: '"✓"',
                          color: 'primary.main',
                          mr: 1,
                          fontWeight: 'bold',
                        }
                      }}
                    >
                      {feature}
                    </Typography>
                  ))}
                </Box>

                <Typography
                  variant="h6"
                  sx={{
                    textAlign: 'center',
                    color: 'primary.main',
                    fontWeight: 700,
                    mb: 2
                  }}
                >
                  {item.precio}
                </Typography>

                <Stack direction="row" spacing={1} justifyContent="center" sx={{ mt: 2 }}>
                  <Button
                    variant="outlined"
                    size="small"
                    sx={{
                      borderRadius: '20px',
                      textTransform: 'none',
                      px: 3,
                      py: 1,
                      fontSize: '0.875rem',
                      fontWeight: 500,
                    }}
                  >
                    Images
                  </Button>
                  <Button
                    variant="outlined"
                    size="small"
                    sx={{
                      borderRadius: '20px',
                      textTransform: 'none',
                      px: 3,
                      py: 1,
                      fontSize: '0.875rem',
                      fontWeight: 500,
                    }}
                  >
                    color
                  </Button>
                </Stack>
              </Box>
            </CardContent>
          </InvitationCard>
        ))}

        <AddDesignCard sx={{ animationDelay: `${currentCategoryData.length * 0.1}s` }}>
          <Box sx={{ textAlign: 'center', p: 4 }}>
            <AddCircleOutlineOutlinedIcon
              sx={{ fontSize: '3rem', color: 'primary.main', mb: 2 }}
            />
            <Typography variant="h6" color="primary.main" sx={{ fontWeight: 600 }}>
              Agregar mi propio diseño aquí
            </Typography>
          </Box>
        </AddDesignCard>
      </Box>
    );
  };

  return (
    <Box sx={{ py: { xs: 6, md: 10 }, backgroundColor: '#FFFFFF', minHeight: '100vh', mt: { xs: '64px', md: '80px' } }}>
      <Container maxWidth="xl">
        <Typography
          variant="h3"
          sx={{
            mb: 4,
            fontSize: { xs: '2rem', md: '2.5rem' },
            fontWeight: 700,
            textAlign: 'center',
            animation: 'fadeIn 0.8s ease-out',
          }}
        >
          Invitaciones Digitales
        </Typography>

        <Typography
          variant="body1"
          color="text.secondary"
          sx={{
            mb: 4,
            maxWidth: '800px',
            mx: 'auto',
            textAlign: 'center',
            fontSize: { xs: '1rem', md: '1.125rem' },
            animation: 'fadeIn 1s ease-out 0.2s backwards',
          }}
        >
          Explora nuestra colección de diseños de invitaciones hermosas. Desde elegantes invitaciones de boda hasta tarjetas divertidas de cumpleaños, encuentra el diseño perfecto para tu ocasión especial.
        </Typography>

        <Box sx={{ mb: 4 }}>
          <StyledTabs
            value={activeTab}
            onChange={handleTabChange}
            variant="fullWidth"
            sx={{ mb: 2 }}
          >
            {categories.map((category) => (
              <StyledTab key={category} label={category} />
            ))}
          </StyledTabs>
        </Box>

        {getTabContent()}
      </Container>
    </Box>
  );
}