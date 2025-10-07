import { Stack, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import type { ReactNode } from 'react';

const IconWrapper = styled(Stack)(({ theme }) => ({
  width: '64px',
  height: '64px',
  color: theme.palette.primary.main,
  margin: '0 auto',
  [theme.breakpoints.down('sm')]: {
    width: '48px',
    height: '48px',
  },
}));

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export default function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <Stack spacing={{ xs: 1.5, md: 2 }} alignItems="center" textAlign="center" sx={{ px: { xs: 1, sm: 2 } }}>
      <IconWrapper justifyContent="center" alignItems="center">
        {icon}
      </IconWrapper>

      <Typography variant="h6" sx={{ fontWeight: 600, fontSize: { xs: '0.9375rem', sm: '1rem' } }}>
        {title}
      </Typography>

      <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7, fontSize: { xs: '0.8125rem', sm: '0.875rem' } }}>
        {description}
      </Typography>
    </Stack>
  );
}