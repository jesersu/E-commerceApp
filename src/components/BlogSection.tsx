import { Box, Container, Typography, Card, CardMedia, CardContent, Link, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';
import ChevronRightOutlinedIcon from '@mui/icons-material/ChevronRightOutlined';

const BlogCard = styled(Card)(({ theme }) => ({
  borderRadius: '12px',
  overflow: 'hidden',
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  animation: 'fadeInUp 0.6s ease-out backwards',
  '&:hover': {
    transform: 'translateY(-8px) scale(1.02)',
    boxShadow: theme.shadows[8],
    '& img': {
      transform: 'scale(1.1)',
    },
  },
  '& img': {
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

const blogPosts = [
  {
    image: 'https://images.unsplash.com/photo-1565986438088-b7d99e8c8184?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwzfHx3ZWRkaW5nJTIwaW52aXRhdGlvbiUyMGV1Y2FseXB0dXMlMjBzdGF0aW9uZXJ5fGVufDB8MHx8Z3JlZW58MTc1OTc2NjYzMXww&ixlib=rb-4.1.0&q=85',
    title: 'Wedding Invitation Wording Tool',
    alt: 'Christina Victoria Craft on Unsplash',
  },
  {
    image: 'https://images.unsplash.com/photo-1653398615265-da67aa08a35e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw4fHxldmVudCUyMHBsYW5uaW5nJTIwZ29sZCUyMGFjY2Vzc29yaWVzJTIwaW52aXRhdGlvbnxlbnwwfDB8fHllbGxvd3wxNzU5NzY2NjMxfDA&ixlib=rb-4.1.0&q=85',
    title: 'Simple Tips to Increase Your Open Rate',
    alt: 'Alper Güzeler on Unsplash',
  },
];

export default function BlogSection() {
  return (
    <Box sx={{ py: { xs: 6, md: 10 }, backgroundColor: '#FFFFFF' }}>
      <Container maxWidth="xl">
        <Typography
          variant="h2"
          align="center"
          sx={{ 
            mb: 8, 
            fontSize: { xs: '2rem', md: '2.75rem' },
            animation: 'fadeIn 0.8s ease-out',
          }}
        >
          On the Blog
        </Typography>

        <Stack
          direction="row"
          spacing={4}
          sx={{
            justifyContent: 'center',
            flexWrap: { xs: 'wrap', md: 'nowrap' },
            '& > *': {
              width: { xs: '100%', md: 'calc(50% - 16px)' },
            },
          }}
        >
          {blogPosts.map((post, index) => (
            <BlogCard key={index} sx={{ animationDelay: `${index * 0.2}s` }}>
              <CardMedia
                component="img"
                height="400"
                image={post.image}
                alt={post.alt}
                sx={{ objectFit: 'cover' }}
              />
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
                  {post.title}
                </Typography>
                <Link
                  href="#"
                  sx={{
                    color: 'primary.main',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    fontWeight: 600,
                    fontSize: '1rem',
                    '&:hover': {
                      textDecoration: 'underline',
                    },
                  }}
                >
                  Read Now
                  <ChevronRightOutlinedIcon sx={{ fontSize: '1.25rem', ml: 0.5 }} />
                </Link>
              </CardContent>
            </BlogCard>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}