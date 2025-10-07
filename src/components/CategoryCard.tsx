import { Card, CardContent, Stack, Typography, Link } from '@mui/material';
import { styled } from '@mui/material/styles';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import type { ReactNode } from 'react';

const StyledCard = styled(Card)(({ theme }) => ({
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: '16px',
  boxShadow: 'none',
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: theme.shadows[4],
    borderColor: theme.palette.primary.main,
  },
}));

const IconWrapper = styled(Stack)(({ theme }) => ({
  width: '80px',
  height: '80px',
  borderRadius: '50%',
  backgroundColor: theme.palette.grey[100],
  color: theme.palette.primary.main,
  margin: '0 auto',
  transition: 'all 0.3s ease',
  '.MuiCard-root:hover &': {
    backgroundColor: theme.palette.primary.light,
    color: '#FFFFFF',
  },
  [theme.breakpoints.down('sm')]: {
    width: '60px',
    height: '60px',
  },
}));

const ViewLink = styled(Link)(({ theme }) => ({
  color: theme.palette.primary.main,
  textDecoration: 'none',
  fontWeight: 600,
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(0.5),
  transition: 'all 0.3s ease',
  '&:hover': {
    gap: theme.spacing(1),
  },
}));

interface CategoryCardProps {
  icon: ReactNode;
  title: string;
  subtitle?: string;
  link: string;
}

export default function CategoryCard({ icon, title, subtitle, link }: CategoryCardProps) {
  return (
    <StyledCard>
      <CardContent sx={{ p: { xs: 2.5, sm: 3, md: 4 }, textAlign: 'center' }}>
        <Stack spacing={{ xs: 1.5, md: 2 }} alignItems="center">
          <IconWrapper justifyContent="center" alignItems="center">
            {icon}
          </IconWrapper>

          <Stack spacing={0.5}>
            <Typography variant="h6" sx={{ fontWeight: 600, fontSize: { xs: '0.875rem', sm: '1rem' } }}>
              {title}
            </Typography>
            {subtitle && (
              <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>
                {subtitle}
              </Typography>
            )}
          </Stack>

          <ViewLink href={link} sx={{ fontSize: { xs: '0.8125rem', sm: '0.875rem' } }}>
            View Designs
            <ChevronRightIcon fontSize="small" />
          </ViewLink>
        </Stack>
      </CardContent>
    </StyledCard>
  );
}