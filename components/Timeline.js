import { Box, Chip, Paper, Typography } from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { motion } from 'framer-motion';

import { weddingConfig } from '../lib/content';

export default function Timeline() {
  const { timeline } = weddingConfig;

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
        Расписание дня
      </Typography>

      <Box sx={{ maxWidth: 760, mx: 'auto' }}>
        {timeline.map((item, index) => (
          <Box
            component={motion.div}
            key={`${item.title}-${index}`}
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
          >
            <Paper
              sx={{
                p: { xs: 3, md: 3.5 },
                mb: 3,
                display: 'flex',
                alignItems: { xs: 'flex-start', md: 'center' },
                gap: { xs: 2, md: 3 },
                background: 'rgba(255, 255, 255, 0.82)',
                backdropFilter: 'blur(10px)',
                borderRadius: '20px',
                border: '1px solid rgba(212, 165, 116, 0.22)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                '&:hover': {
                  transform: 'translateX(8px)',
                  boxShadow: '0 15px 35px rgba(212, 165, 116, 0.16)',
                },
              }}
            >
              <Box
                sx={{
                  fontSize: { xs: '2rem', md: '2.5rem' },
                  minWidth: { xs: 48, md: 60 },
                  textAlign: 'center',
                }}
              >
                {item.icon}
              </Box>

              <Box sx={{ flex: 1 }}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    mb: 1,
                    flexWrap: 'wrap',
                  }}
                >
                  <AccessTimeIcon sx={{ color: 'primary.main', fontSize: 20 }} />
                  <Chip
                    label={item.time}
                    size="small"
                    sx={{
                      bgcolor: 'primary.light',
                      color: '#4a4a4a',
                      fontWeight: 600,
                    }}
                  />
                </Box>

                <Typography
                  variant="h3"
                  sx={{
                    color: 'text.primary',
                    mb: 0.5,
                    fontSize: { xs: '1.3rem', md: '1.5rem' },
                  }}
                >
                  {item.title}
                </Typography>

                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {item.description}
                </Typography>
              </Box>
            </Paper>
          </Box>
        ))}
      </Box>
    </Box>
  );
}