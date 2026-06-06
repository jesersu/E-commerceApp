import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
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
import { categoryMockData, CATEGORY_KEYS, CATEGORY_LABELS, slugForItem } from '../data/invitations';
import type { CategoryKey } from '../data/invitations';
import type { CategoryItem } from '../types/invitation';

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
   backgroundColor: 'rgba(255, 255, 255, 0.9)',
   color: '#333',
   width: '40px',
   height: '40px',
   zIndex: 3,
   '&:hover': {
     backgroundColor: 'rgba(255, 255, 255, 1)',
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

interface SliderProps {
  images: string[];
}

const ImageSlider: React.FC<SliderProps> = ({ images }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (images.length > 1) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
      }, 3000);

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

export default function InvitationsPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Derive active tab index from the ?categoria= search param
  const categoriaParam = searchParams.get('categoria') as CategoryKey | null;
  const activeTabIndex = categoriaParam
    ? Math.max(CATEGORY_KEYS.indexOf(categoriaParam as CategoryKey), 0)
    : 0;

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    const key = CATEGORY_KEYS[newValue];
    setSearchParams({ categoria: key });
  };

  const handleSelectInvitation = (categoryKey: string, item: CategoryItem) => {
    const slug = slugForItem(categoryKey, item);
    navigate(`/invitaciones/${slug}`);
  };

  const activeKey = CATEGORY_KEYS[activeTabIndex];
  const currentCategoryData = categoryMockData[activeKey] ?? [];

  return (
     <Box sx={{
       py: { xs: 4, sm: 6, md: 8 },
       backgroundColor: '#FFFFFF',
       minHeight: '100vh',
       mt: { xs: '64px', md: '80px' }
     }}>
       <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 3 } }}>
         <Typography
           variant="h3"
           sx={{
             mb: { xs: 3, sm: 4 },
             fontSize: { xs: '1.75rem', sm: '2.25rem', md: '2.5rem' },
             fontWeight: 700,
             textAlign: 'center',
             lineHeight: 1.2,
             animation: 'fadeIn 0.8s ease-out',
           }}
         >
           Invitaciones Digitales
         </Typography>

         <Typography
           variant="body1"
           color="text.secondary"
           sx={{
             mb: { xs: 3, sm: 4 },
             maxWidth: '800px',
             mx: 'auto',
             textAlign: 'center',
             fontSize: { xs: '0.95rem', sm: '1rem', md: '1.125rem' },
             lineHeight: { xs: 1.6, sm: 1.7 },
             animation: 'fadeIn 1s ease-out 0.2s backwards',
           }}
         >
           Explora nuestra colección de diseños de invitaciones hermosas. Desde elegantes invitaciones de boda hasta tarjetas divertidas de cumpleaños, encuentra el diseño perfecto para tu ocasión especial.
         </Typography>

        <Box sx={{ mb: { xs: 3, sm: 4 }, overflowX: 'auto' }}>
           <StyledTabs
             value={activeTabIndex}
             onChange={handleTabChange}
             variant="scrollable"
             scrollButtons="auto"
             sx={{
               mb: 2,
               minHeight: { xs: '48px', sm: '56px' },
               '& .MuiTabs-flexContainer': {
                 justifyContent: { xs: 'flex-start', sm: 'center' }
               }
             }}
           >
             {CATEGORY_KEYS.map((key) => (
               <StyledTab
                 key={key}
                 label={CATEGORY_LABELS[key]}
                 sx={{
                   minWidth: { xs: 'auto', sm: '120px' },
                   fontSize: { xs: '0.9rem', sm: '1rem' }
                 }}
               />
             ))}
           </StyledTabs>
         </Box>

        {/* Catalog grid */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(3, 1fr)',
              lg: 'repeat(4, 1fr)'
            },
            gap: { xs: '32px 16px', sm: '40px 20px', md: '48px 24px' },
            width: '100%',
            px: { xs: 1, sm: 2 },
          }}
        >
          {currentCategoryData.map((item, index) => (
            <InvitationCard
              key={index}
              onClick={() => handleSelectInvitation(activeKey, item)}
              sx={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent sx={{ p: 0 }}>
                <Box sx={{
                  p: { xs: 1.5, sm: 2 },
                  display: 'flex',
                  justifyContent: 'center',
                  backgroundColor: '#f8f9fa',
                  minHeight: { xs: '220px', sm: '280px', md: '320px' }
                }}>
                  <ImageSlider images={item.images} />
                </Box>

                <Box sx={{ p: { xs: 2, sm: 2.5, md: 3 } }}>
                  <Typography
                    variant="h6"
                    sx={{
                      mb: { xs: 1.5, sm: 2 },
                      fontWeight: 600,
                      textAlign: 'center',
                      fontSize: { xs: '1rem', sm: '1.1rem' },
                      lineHeight: 1.3
                    }}
                  >
                    {item.title}
                  </Typography>

                  <Box sx={{ mb: { xs: 2, sm: 3 } }}>
                    {item.editable.map((feature, idx) => (
                      <Typography
                        key={idx}
                        variant="body2"
                        sx={{
                          fontSize: { xs: '0.75rem', sm: '0.8rem' },
                          color: 'text.secondary',
                          mb: 0.5,
                          display: 'flex',
                          alignItems: 'center',
                          lineHeight: 1.4,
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
                      mb: { xs: 1.5, sm: 2 },
                      fontSize: { xs: '1.1rem', sm: '1.25rem' }
                    }}
                  >
                    {item.precio}
                  </Typography>

                  <Stack
                    direction="row"
                    spacing={1}
                    justifyContent="center"
                    sx={{
                      mt: { xs: 1.5, sm: 2 },
                      flexWrap: 'wrap'
                    }}
                  >
                    <Button
                      variant="outlined"
                      size="small"
                      sx={{
                        borderRadius: '20px',
                        textTransform: 'none',
                        px: { xs: 2, sm: 3 },
                        py: { xs: 0.75, sm: 1 },
                        fontSize: { xs: '0.8rem', sm: '0.875rem' },
                        fontWeight: 500,
                        minWidth: { xs: 'auto', sm: 'auto' },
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
                        px: { xs: 2, sm: 3 },
                        py: { xs: 0.75, sm: 1 },
                        fontSize: { xs: '0.8rem', sm: '0.875rem' },
                        fontWeight: 500,
                        minWidth: { xs: 'auto', sm: 'auto' },
                      }}
                    >
                      color
                    </Button>
                  </Stack>
                </Box>
              </CardContent>
            </InvitationCard>
          ))}

          <AddDesignCard sx={{
             animationDelay: `${currentCategoryData.length * 0.1}s`,
             minHeight: { xs: '280px', sm: '300px', md: '320px' }
           }}>
             <Box sx={{
               textAlign: 'center',
               p: { xs: 3, sm: 4 },
               height: '100%',
               display: 'flex',
               flexDirection: 'column',
               justifyContent: 'center'
             }}>
               <AddCircleOutlineOutlinedIcon
                 sx={{
                   fontSize: { xs: '2.5rem', sm: '3rem' },
                   color: 'primary.main',
                   mb: { xs: 1.5, sm: 2 }
                 }}
               />
               <Typography
                 variant="h6"
                 color="primary.main"
                 sx={{
                   fontWeight: 600,
                   fontSize: { xs: '1rem', sm: '1.1rem' }
                 }}
               >
                 Agregar mi propio diseño aquí
               </Typography>
             </Box>
           </AddDesignCard>
        </Box>
      </Container>
    </Box>
  );
}
