import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Checkbox,
  Chip,
  CircularProgress,
  FormControl,
  FormHelperText,
  InputAdornment,
  InputLabel,
  ListItemText,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
} from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import LocalBarIcon from '@mui/icons-material/LocalBar';
import SendIcon from '@mui/icons-material/Send';
import { motion } from 'framer-motion';

import { weddingConfig } from '../lib/content';

const initialFormState = {
  guestNames: '',
  attendance: '',
  drinks: [],
  allergies: '',
  wishes: '',
};

const DRINK_MENU_PAPER_SX = {
  maxHeight: 340,
  mt: 1,
  overflowY: 'auto',
  borderRadius: '16px',
  background:
    'linear-gradient(165deg, rgba(255,255,255,0.98) 0%, rgba(250,247,242,0.97) 100%)',
  border: '1px solid rgba(212,165,116,0.38)',
  boxShadow: '0 24px 60px rgba(139,115,85,0.28)',
  '& .MuiMenuItem-root': {
    fontSize: '0.92rem',
    borderRadius: '10px',
    mx: 0.5,
    '&:hover': { background: 'rgba(212,165,116,0.16)' },
    '&.Mui-selected': { background: 'rgba(212,165,116,0.22)' },
    '&.Mui-selected:hover': { background: 'rgba(212,165,116,0.3)' },
  },
  '&::-webkit-scrollbar': { width: 8 },
  '&::-webkit-scrollbar-track': {
    background: 'rgba(139,115,85,0.1)',
    borderRadius: 999,
  },
  '&::-webkit-scrollbar-thumb': {
    borderRadius: 999,
    background: 'linear-gradient(180deg, #e8c9a8 0%, #d4a574 55%, #b8935f 100%)',
  },
  '&::-webkit-scrollbar-thumb:hover': {
    background: 'linear-gradient(180deg, #d4a574 0%, #8b7355 100%)',
  },
  '& .MuiList-root': {
    scrollbarWidth: 'thin',
    scrollbarColor: '#d4a574 rgba(139,115,85,0.1)',
  },
  '& .MuiList-root::-webkit-scrollbar': { width: 8 },
  '& .MuiList-root::-webkit-scrollbar-track': {
    background: 'rgba(139,115,85,0.1)',
    borderRadius: 999,
  },
  '& .MuiList-root::-webkit-scrollbar-thumb': {
    borderRadius: 999,
    background: 'linear-gradient(180deg, #e8c9a8 0%, #d4a574 55%, #b8935f 100%)',
  },
  scrollbarWidth: 'thin',
  scrollbarColor: '#d4a574 rgba(139,115,85,0.1)',
};

export default function RsvpForm() {
  const drinkOptions = weddingConfig.rsvp.drinks;

  const [formData, setFormData] = useState(initialFormState);
  const [status, setStatus] = useState({
    loading: false,
    success: false,
    error: '',
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleDrinksChange = (event) => {
    const { value } = event.target;

    setFormData((previous) => ({
      ...previous,
      drinks: typeof value === 'string' ? value.split(',') : value,
    }));
  };

  const resetForm = () => {
    setFormData(initialFormState);
    setStatus({
      loading: false,
      success: false,
      error: '',
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.guestNames.trim()) {
      setStatus({
        loading: false,
        success: false,
        error: 'Пожалуйста, укажите имена всех гостей, которые будут присутствовать.',
      });
      return;
    }

    if (!formData.attendance) {
      setStatus({
        loading: false,
        success: false,
        error: 'Пожалуйста, подтвердите присутствие.',
      });
      return;
    }

    setStatus({
      loading: true,
      success: false,
      error: '',
    });

    try {
      const response = await fetch('/api/rsvp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.ok) {
        throw new Error(result.error || 'Не удалось отправить ответ.');
      }

      setStatus({
        loading: false,
        success: true,
        error: '',
      });
    } catch (error) {
      setStatus({
        loading: false,
        success: false,
        error:
          error.message || 'Произошла ошибка при отправке формы. Попробуйте ещё раз.',
      });
    }
  };

  if (status.success) {
    return (
      <Box
        component={motion.div}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        sx={{ py: { xs: 8, md: 10 } }}
      >
        <Alert
          severity="success"
          sx={{
            p: { xs: 3, md: 4 },
            borderRadius: '20px',
            background: 'rgba(255, 255, 255, 0.86)',
            border: '1px solid rgba(129, 161, 123, 0.35)',
          }}
        >
          <Typography variant="h3" sx={{ mb: 1.5, fontSize: '1.5rem' }}>
            Спасибо за ваш ответ!
          </Typography>

          <Typography variant="body1" sx={{ mb: 1.5 }}>
            Мы получили вашу анкету и с нетерпением ждём встречи с вами на нашем празднике.
          </Typography>

          {formData.guestNames && (
            <Typography
              variant="body2"
              sx={{
                mb: 2,
                p: 2,
                borderRadius: '12px',
                background: 'rgba(212, 165, 116, 0.12)',
                border: '1px solid rgba(212, 165, 116, 0.25)',
              }}
            >
              Гости в анкете: <strong>{formData.guestNames}</strong>
            </Typography>
          )}

          {formData.drinks.length > 0 && (
            <Box
              sx={{
                mb: 3,
                p: 2,
                borderRadius: '12px',
                background: 'rgba(232, 201, 201, 0.18)',
                border: '1px solid rgba(212, 165, 116, 0.25)',
              }}
            >
              <Typography variant="body2" sx={{ mb: 1, color: 'text.secondary' }}>
                Напитки для вашего стола:
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                {formData.drinks.map((drink) => (
                  <Chip
                    key={drink}
                    label={drink}
                    size="small"
                    sx={{
                      background: 'rgba(255,255,255,0.85)',
                      border: '1px solid rgba(212,165,116,0.4)',
                      color: 'secondary.dark',
                      fontSize: '0.75rem',
                    }}
                  />
                ))}
              </Box>
            </Box>
          )}

          <Button variant="outlined" onClick={resetForm}>
            Отправить ещё один ответ
          </Button>
        </Alert>
      </Box>
    );
  }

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
        Анкета гостя
      </Typography>

      <Paper
        component="form"
        onSubmit={handleSubmit}
        noValidate
        sx={{
          p: { xs: 3.5, md: 5 },
          background: 'rgba(255, 255, 255, 0.88)',
          backdropFilter: 'blur(10px)',
          borderRadius: '24px',
          border: '1px solid rgba(212, 165, 116, 0.22)',
          boxShadow: '0 22px 56px rgba(139,115,85,0.14)',
        }}
      >
        {status.error && (
          <Alert severity="error" sx={{ mb: 3, borderRadius: '14px' }}>
            {status.error}
          </Alert>
        )}

        <TextField
          fullWidth
          required
          label="Имена всех гостей"
          name="guestNames"
          value={formData.guestNames}
          onChange={handleChange}
          sx={{ mb: 3 }}
          placeholder="Анна и Дмитрий Ивановы, Миша, Соня"
          helperText="Если вы приходите парой или семьёй, перечислите всех в одной строке через запятую."
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <PeopleIcon sx={{ color: 'primary.main' }} />
              </InputAdornment>
            ),
          }}
        />

        <FormControl fullWidth required sx={{ mb: 3 }}>
          <InputLabel id="attendance-label">Подтверждение присутствия</InputLabel>
          <Select
            labelId="attendance-label"
            name="attendance"
            label="Подтверждение присутствия"
            value={formData.attendance}
            onChange={handleChange}
            MenuProps={{ PaperProps: { sx: DRINK_MENU_PAPER_SX } }}
          >
            <MenuItem value="yes">Да, будем с радостью</MenuItem>
            <MenuItem value="no">К сожалению, не сможем</MenuItem>
            <MenuItem value="maybe">Пока не уверены</MenuItem>
          </Select>
        </FormControl>

        <FormControl fullWidth sx={{ mb: 3 }}>
          <InputLabel id="drinks-label">Предпочтения по напиткам</InputLabel>
          <Select
            labelId="drinks-label"
            multiple
            label="Предпочтения по напиткам"
            value={formData.drinks}
            onChange={handleDrinksChange}
            MenuProps={{ PaperProps: { sx: DRINK_MENU_PAPER_SX } }}
            startAdornment={
              <InputAdornment position="start">
                <LocalBarIcon sx={{ color: 'primary.main' }} />
              </InputAdornment>
            }
            renderValue={(selected) => {
              if (selected.length === 0) {
                return (
                  <Typography sx={{ color: 'text.secondary', fontSize: '0.95rem' }}>
                    Выберите напитки
                  </Typography>
                );
              }

              return (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {selected.slice(0, 3).map((drink) => (
                    <Chip
                      key={drink}
                      label={drink}
                      size="small"
                      sx={{
                        background: 'rgba(212,165,116,0.18)',
                        border: '1px solid rgba(212,165,116,0.4)',
                        color: 'secondary.dark',
                        fontSize: '0.72rem',
                        height: 24,
                      }}
                    />
                  ))}
                  {selected.length > 3 && (
                    <Chip
                      label={`+${selected.length - 3}`}
                      size="small"
                      sx={{
                        background: 'linear-gradient(135deg, #d4a574 0%, #b8935f 100%)',
                        color: '#ffffff',
                        fontSize: '0.72rem',
                        height: 24,
                      }}
                    />
                  )}
                </Box>
              );
            }}
          >
            {drinkOptions.map((drink) => (
              <MenuItem key={drink} value={drink} sx={{ py: 0.5 }}>
                <Checkbox
                  checked={formData.drinks.indexOf(drink) > -1}
                  sx={{
                    color: 'primary.main',
                    '&.Mui-checked': { color: 'primary.dark' },
                  }}
                />
                <ListItemText primary={drink} />
              </MenuItem>
            ))}
          </Select>
          <FormHelperText sx={{ ml: 0 }}>
            {formData.drinks.length > 0
              ? `Выбрано позиций: ${formData.drinks.length} из ${drinkOptions.length}`
              : `Можно отметить несколько позиций — всего в списке ${drinkOptions.length}.`}
          </FormHelperText>
        </FormControl>

        <TextField
          fullWidth
          label="Аллергии или особенности питания"
          name="allergies"
          value={formData.allergies}
          onChange={handleChange}
          multiline
          minRows={2}
          sx={{ mb: 3 }}
          placeholder="Например: аллергия на орехи, вегетарианское меню, детское меню"
        />

        <TextField
          fullWidth
          label="Пожелания или вопросы"
          name="wishes"
          value={formData.wishes}
          onChange={handleChange}
          multiline
          minRows={3}
          sx={{ mb: 4 }}
          placeholder="Ваши пожелания, вопросы или комментарии"
        />

        <Button
          type="submit"
          variant="contained"
          size="large"
          fullWidth
          disabled={status.loading}
          endIcon={
            status.loading ? <CircularProgress size={18} color="inherit" /> : <SendIcon />
          }
          sx={{
            py: 1.6,
            background: 'linear-gradient(135deg, #d4a574 0%, #b8935f 100%)',
            boxShadow: '0 14px 32px rgba(184,147,95,0.32)',
            '&:hover': {
              background: 'linear-gradient(135deg, #b8935f 0%, #8b7355 100%)',
              boxShadow: '0 18px 40px rgba(139,115,85,0.36)',
            },
          }}
        >
          {status.loading ? 'Отправка...' : 'Отправить ответ'}
        </Button>
      </Paper>
    </Box>
  );
}