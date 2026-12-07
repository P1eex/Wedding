import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';

import { weddingConfig } from '../lib/content';

export default function Hero() {
  const { couple, invitation, dateLabel, timeLabel } = weddingConfig;

  return (
    <Box
      component="section"
      sx={{
        textAlign: 'center',
        py: { xs: 10, md: 14 },
        px: { xs: 2, md: 0 },
      }}
    >
      <Box
        component={motion.div}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        sx={{
          width: { xs: 100, md: 120 },
          height: { xs: 100, md: 120 },
          mx: 'auto',
          mb: 4,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #d4a574 0%, #e8c9a8 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 15px 45px rgba(212, 165, 116, 0.28)',
        }}
      >
        <Typography sx={{ fontSize: { xs: '2.5rem', md: '3rem' } }}>
          💍
        </Typography>
      </Box>

      <Box
        component={motion.div}
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
      >
        <Typography
          variant="h1"
          sx={{
            color: 'text.primary',
            mb: 2,
            fontSize: { xs: '2.4rem', md: '3.4rem' },
          }}
        >
          {invitation.title}
        </Typography>

        <Typography
          variant="h2"
          sx={{
            color: 'primary.main',
            fontStyle: 'italic',
            mb: 3,
            fontSize: { xs: '1.9rem', md: '2.6rem' },
          }}
        >
          {couple.partner1} & {couple.partner2}
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: 'text.secondary',
            maxWidth: 720,
            mx: 'auto',
          }}
        >
          {invitation.subtitle}
        </Typography>
      </Box>

      <Box
        component={motion.div}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.45, ease: 'easeOut' }}
        sx={{ mt: 6 }}
      >
        <Typography
          variant="h2"
          sx={{
            color: 'secondary.main',
            mb: 1,
            fontSize: { xs: '1.8rem', md: '2.4rem' },
          }}
        >
          {dateLabel}
        </Typography>

        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          {timeLabel}
        </Typography>
      </Box>
    </Box>
  );
}