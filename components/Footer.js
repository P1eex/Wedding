import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';

import { weddingConfig } from '../lib/content';

export default function Footer() {
  const { couple } = weddingConfig;

  return (
    <Box
      component={motion.footer}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.9 }}
      sx={{
        py: { xs: 6, md: 8 },
        textAlign: 'center',
      }}
    >
      <Typography
        variant="h3"
        sx={{
          color: 'primary.main',
          fontStyle: 'italic',
          mb: 2,
          fontSize: { xs: '1.6rem', md: '2rem' },
        }}
      >
        С любовью и нетерпением ждем вас!
      </Typography>

      <Typography variant="body1" sx={{ color: 'text.secondary' }}>
        {couple.partner1} & {couple.partner2} 💕
      </Typography>
    </Box>
  );
}