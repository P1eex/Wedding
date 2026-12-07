import { Box, Button, Grid, Paper, Typography } from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { motion } from 'framer-motion';

import { weddingConfig } from '../lib/content';

export default function Details() {
  const { venues } = weddingConfig;

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 10 },
      }}
    >
      <Typography
        variant="h2"
        align="center"
        sx={{
          color: 'text.primary',
          mb: { xs: 4, md: 6 },
          fontSize: { xs: '1.9rem', md: '2.5rem' },
        }}
      >
        Детали мероприятия
      </Typography>

      <Grid container spacing={{ xs: 3, md: 4 }}>
        {venues.map((venue, index) => (
          <Grid item xs={12} md={6} key={venue.title}>
            <Box
              component={motion.div}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              sx={{ height: '100%' }}
            >
              <Paper
                sx={{
                  height: '100%',
                  p: { xs: 3.5, md: 4 },
                  textAlign: 'center',
                  background: 'rgba(255, 255, 255, 0.82)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '24px',
                  border: '1px solid rgba(212, 165, 116, 0.22)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-6px)',
                    boxShadow: '0 18px 45px rgba(212, 165, 116, 0.2)',
                  },
                }}
              >
                <Box sx={{ fontSize: { xs: '2.5rem', md: '3rem' }, mb: 2 }}>
                  {venue.icon}
                </Box>

                <Typography
                  variant="h3"
                  sx={{
                    color: 'primary.main',
                    mb: 2,
                    fontSize: { xs: '1.5rem', md: '1.8rem' },
                  }}
                >
                  {venue.title}
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    color: 'text.secondary',
                    minHeight: { md: 84 },
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {venue.address}
                </Typography>

                <Button
                  variant="outlined"
                  color="primary"
                  href={venue.mapUrl}
                  target="_blank"
                  rel="noopener"
                  startIcon={<LocationOnIcon />}
                  sx={{ mt: 3 }}
                >
                  Открыть на карте
                </Button>
              </Paper>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}