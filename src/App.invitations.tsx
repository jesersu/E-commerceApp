import { useState } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box } from '@mui/material';
import theme from './theme';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import WhatsAppFloatingButton from './components/WhatsAppFloatingButton';
import HomePage from './pages/HomePage';
import InvitationsPage from './pages/InvitationsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import ContactPage from './pages/ContactPage';
import type { Invitation, CategoryItem } from './types/invitation';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedInvitation, setSelectedInvitation] = useState<CategoryItem | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    setSelectedInvitation(null);
    if (page !== 'invitations') {
      setSelectedCategory(undefined);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage('invitations');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectInvitation = (invitation: CategoryItem) => {
    setSelectedInvitation(invitation as any);
    setCurrentPage('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToInvitations = () => {
    setCurrentPage('invitations');
    setSelectedInvitation(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToInvitations = () => {
    setSelectedCategory(undefined);
    handleNavigate('invitations');
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box>
        <Navigation currentPage={currentPage} onNavigate={handleNavigate} />
        
        {currentPage === 'home' && (
          <HomePage onCategorySelect={handleCategorySelect} />
        )}
        
        {currentPage === 'invitations' && (
          <InvitationsPage 
            onSelectInvitation={handleSelectInvitation}
            selectedCategory={selectedCategory}
          />
        )}
        
        {currentPage === 'product-detail' && selectedInvitation && (
          <ProductDetailPage
            invitation={selectedInvitation}
            onBack={handleBackToInvitations}
          />
        )}
        
        {currentPage === 'contact' && <ContactPage />}
        
        <Footer />
        <WhatsAppFloatingButton />
      </Box>
    </ThemeProvider>
  );
}