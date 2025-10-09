import { Box } from '@mui/material';
import HeroSection from '../components/HeroSection';
import CategoriesSection from '../components/CategoriesSection';
import FeaturesSection from '../components/FeaturesSection';
// import BlogSection from '../components/BlogSection';

interface HomePageProps {
  onCategorySelect: (category: string) => void;
  onNavigate?: (page: string) => void;
}

export default function HomePage({ onCategorySelect, onNavigate }: HomePageProps) {
  return (
    <Box>
      <HeroSection onNavigate={onNavigate} />
      <CategoriesSection onCategorySelect={onCategorySelect} />
      <FeaturesSection />
      {/* <BlogSection /> */}
    </Box>
  );
}