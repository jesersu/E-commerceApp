import { Box, Container, Typography, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';
import PaletteOutlinedIcon from '@mui/icons-material/PaletteOutlined';
import PlaylistAddCheckOutlinedIcon from '@mui/icons-material/PlaylistAddCheckOutlined';
import ChatBubbleOutlinedIcon from '@mui/icons-material/ChatBubbleOutlined';
import TaskOutlinedIcon from '@mui/icons-material/TaskOutlined';
import FeaturedPlayListOutlinedIcon from '@mui/icons-material/FeaturedPlayListOutlined';
import EventNoteOutlinedIcon from '@mui/icons-material/EventNoteOutlined';
import AlarmOutlinedIcon from '@mui/icons-material/AlarmOutlined';

const FeatureBox = styled(Box)(({ theme }) => ({
  textAlign: 'center',
  padding: theme.spacing(3),
  animation: 'fadeInUp 0.6s ease-out backwards',
  transition: 'transform 0.3s ease',
  '&:hover': {
    transform: 'translateY(-8px)',
    '& .icon-wrapper': {
      transform: 'scale(1.1) rotate(5deg)',
    },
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
  margin: '0 auto 24px',
  color: theme.palette.primary.main,
  transition: 'all 0.3s ease',
  '& svg': {
    fontSize: '3.5rem',
  },
}));

const features = [
  {
    icon: PaletteOutlinedIcon,
    title: 'Personalization',
    description: 'Select a design curated from our community of renowned designers, then update font, color, photos, layout, and more to make it your own.',
  },
  {
    icon: PlaylistAddCheckOutlinedIcon,
    title: 'Importing Guest List',
    description: 'Easily import contacts from a spreadsheet, directly from your email, or by using your Invitaciones PRO address book.',
  },
  {
    icon: ChatBubbleOutlinedIcon,
    title: 'Messaging',
    description: 'Stay connected with your guests through easy-to-use messaging that is perfect for last-minute updates and check-ins.',
  },
  {
    icon: TaskOutlinedIcon,
    title: 'Address Validation',
    description: 'Prior to being sent, each email address will be automatically verified to ensure optimal delivery and minimize bouncebacks.',
  },
  {
    icon: TaskOutlinedIcon,
    title: 'Track RSVPs',
    description: "View 'Yes' and 'No' responses, open rates, and survey responses in real-time. RSVP collection has never been so easy.",
  },
  {
    icon: FeaturedPlayListOutlinedIcon,
    title: 'Survey Questions',
    description: '"Chicken or fish?" "Do you have a song request?" You can easily collect all the information you want—no matter the question.',
  },
  {
    icon: EventNoteOutlinedIcon,
    title: 'Daily Updates',
    description: 'Opt to receive emails with the updates that are most important to you, from RSVP notifications to daily open rate summaries.',
  },
  {
    icon: AlarmOutlinedIcon,
    title: 'Auto-Reminders',
    description: 'Schedule and send reminders to subsets of your guest list to alert them of an upcoming RSVP deadline or event date.',
  },
];

export default function FeaturesSection() {
  return (
    <Box sx={{ py: { xs: 6, md: 10 }, backgroundColor: '#F8F9FA' }}>
      <Container maxWidth="xl">
        <Typography
          variant="h2"
          align="center"
          sx={{ 
            mb: 2, 
            fontSize: { xs: '2rem', md: '2.5rem' },
            animation: 'fadeIn 0.8s ease-out',
          }}
        >
          Powerful Features to Fully Customize
        </Typography>
        <Typography
          variant="h2"
          align="center"
          sx={{ 
            mb: 8, 
            fontSize: { xs: '2rem', md: '2.5rem' },
            animation: 'fadeIn 1s ease-out 0.2s backwards',
          }}
        >
          Your Online Cards and Invitations
        </Typography>

        <Stack
          direction="row"
          flexWrap="wrap"
          spacing={4}
          sx={{
            justifyContent: 'center',
            '& > *': {
              width: { xs: '100%', sm: 'calc(50% - 16px)', md: 'calc(25% - 24px)' },
              mb: 4,
            },
          }}
        >
          {features.map((feature, index) => (
            <FeatureBox key={index} sx={{ animationDelay: `${index * 0.1}s` }}>
              <IconWrapper className="icon-wrapper">
                <feature.icon />
              </IconWrapper>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                {feature.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                {feature.description}
              </Typography>
            </FeatureBox>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}