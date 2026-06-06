import { Box } from '@mui/material';
import HeroSection from '../components/HeroSection';
import CategoriesSection from '../components/CategoriesSection';
import FeaturesSection from '../components/FeaturesSection';
// import BlogSection from '../components/BlogSection';

export default function HomePage() {
  return (
    <Box>
      <HeroSection />
      <CategoriesSection />
      <FeaturesSection />
      {/* <BlogSection /> */}
    </Box>
  );
}
