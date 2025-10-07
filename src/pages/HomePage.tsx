import { Box } from '@mui/material';
import HeroSection from '../components/HeroSection';
import CategoriesSection from '../components/CategoriesSection';
import FeaturesSection from '../components/FeaturesSection';
import BlogSection from '../components/BlogSection';

interface HomePageProps {
  onCategorySelect: (category: string) => void;
}

export default function HomePage({ onCategorySelect }: HomePageProps) {
  return (
    <Box>
      <HeroSection />
      <CategoriesSection onCategorySelect={onCategorySelect} />
      <FeaturesSection />
      {/* <BlogSection /> */}
    </Box>
  );
}