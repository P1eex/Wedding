import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Dialog,
  IconButton,
  Slider,
  Snackbar,
  Switch,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material';
import PaletteIcon from '@mui/icons-material/Palette';
import CloseIcon from '@mui/icons-material/Close';
import CheckIcon from '@mui/icons-material/Check';
import FileUploadIcon from '@mui/icons-material/FileUpload';
import DeleteIcon from '@mui/icons-material/Delete';
import RefreshIcon from '@mui/icons-material/Refresh';
import LinkIcon from '@mui/icons-material/Link';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';

import { useBackground, readImageFile } from './BackgroundProvider';
import { buildBackgroundStyle } from '../lib/backgrounds';

// Проверка: показывать ли админ-панель.
// Включается, если:
//   1) переменная окружения NEXT_PUBLIC_SHOW_BG_SWITCHER === 'true'
//   2) ИЛИ в URL есть параметр ?admin=1 / ?admin=true / ?admin=on
// В production-сборке без этих признаков переключатель скрыт.
function useAdminAccess() {
  const envEnabled = useMemo(() => {
    const value =
      typeof process !== 'undefined' &&
      typeof process.env !== 'undefined' &&
      process.env.NEXT_PUBLIC_SHOW_BG_SWITCHER;

    if (!value) return false;
    return /^(true|1|yes|on)$/i.test(String(value));
  }, []);

  const [urlEnabled, setUrlEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const check = () => {
      try {
        const params = new URLSearchParams(window.location.search);
        const raw = params.get('admin') || params.get('preview') || '';
        setUrlEnabled(/^(true|1|yes|on)$/i.test(raw));
      } catch (error) {
        setUrlEnabled(false);
      }
    };

    check();
  }, []);

  return { envEnabled, urlEnabled, isAdmin: envEnabled || urlEnabled };
}

const PANEL_SCROLLBAR = {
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
  scrollbarWidth: 'thin',
  scrollbarColor: '#d4a574 rgba(139,115,85,0.1)',
};

const SLIDER_SX = {
  color: '#b8935f',
  height: 6,
  '& .MuiSlider-track': {
    border: 'none',
    background: 'linear-gradient(90deg, #e8c9c9, #d4a574, #8b7355)',
  },
  '& .MuiSlider-rail': { background: 'rgba(139,115,85,0.2)' },
  '& .MuiSlider-thumb': {
    width: 18,
    height: 18,
    background: '#fdf8f2',
    border: '2px solid #b8935f',
    boxShadow: '0 4px 12px rgba(139,115,85,0.35)',
    '&:hover, &.Mui-focusVisible': {
      boxShadow: '0 0 0 8px rgba(212,165,116,0.22)',
    },
  },
};

function SectionTitle({ children, note }) {
  return (
    <Box sx={{ mb: 1.5 }}>
      <Typography
        sx={{
          color: 'secondary.main',
          fontWeight: 600,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          fontSize: '0.7rem',
        }}
      >
        {children}
      </Typography>
      {note && (
        <Typography sx={{ color: 'text.secondary', fontSize: '0.76rem', mt: 0.5 }}>
          {note}
        </Typography>
      )}
    </Box>
  );
}

function PreviewTile({ active, label, hint, style, imageSrc, onClick }) {
  return (
    <Box
      component="button"
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={`Выбрать фон: ${label}`}
      sx={{
        position: 'relative',
        display: 'block',
        width: '100%',
        p: 0,
        font: 'inherit',
        textAlign: 'left',
        cursor: 'pointer',
        overflow: 'hidden',
        borderRadius: '16px',
        background: 'rgba(255,255,255,0.8)',
        border: active
          ? '2px solid #b8935f'
          : '1px solid rgba(212,165,116,0.4)',
        boxShadow: active
          ? '0 12px 28px rgba(184,147,95,0.34)'
          : '0 6px 18px rgba(139,115,85,0.14)',
        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
        '&:hover': {
          transform: 'translateY(-3px)',
          boxShadow: '0 16px 34px rgba(139,115,85,0.24)',
        },
      }}
    >
      <Box sx={{ position: 'relative', height: 84, ...style }}>
        {imageSrc && (
          <Box
            component="img"
            src={imageSrc}
            alt=""
            loading="lazy"
            decoding="async"
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        )}

        {active && (
          <Box
            sx={{
              position: 'absolute',
              top: 6,
              right: 6,
              width: 24,
              height: 24,
              borderRadius: '50%',
              display: 'grid',
              placeItems: 'center',
              color: '#ffffff',
              background: 'linear-gradient(135deg, #d4a574 0%, #8b7355 100%)',
              border: '1px solid rgba(255,255,255,0.6)',
            }}
          >
            <CheckIcon sx={{ fontSize: 15 }} />
          </Box>
        )}
      </Box>

      <Box sx={{ px: 1.25, py: 1 }}>
        <Typography
          sx={{
            color: 'text.primary',
            fontSize: '0.82rem',
            fontWeight: 600,
            lineHeight: 1.3,
          }}
        >
          {label}
        </Typography>
        {hint && (
          <Typography
            sx={{
              color: 'text.secondary',
              fontSize: '0.68rem',
              lineHeight: 1.35,
              mt: 0.25,
            }}
          >
            {hint}
          </Typography>
        )}
      </Box>
    </Box>
  );
}

export default function BackgroundSwitcher() {
  const { isAdmin, envEnabled, urlEnabled } = useAdminAccess();

  const {
    settings,
    presets,
    discovered,
    storageWarning,
    applyPreset,
    applyCustom,
    removeCustom,
    setVeil,
    setBlur,
    setPatternOverPhoto,
    reset,
  } = useBackground();

  const [open, setOpen] = useState(false);
  const [urlValue, setUrlValue] = useState('');
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState(null);
  const fileInput = useRef(null);

  const isCustom = settings.source === 'custom' && Boolean(settings.customSrc);

  // В production-сборке без флага рендерим ничего — компонент полностью невидим.
  if (!isAdmin) return null;

  const handleFile = async (event) => {
    const file = event.target.files && event.target.files[0];
    event.target.value = '';
    if (!file) return;

    setBusy(true);
    try {
      const dataUrl = await readImageFile(file);
      applyCustom({ src: dataUrl, name: file.name.replace(/\.[^.]+$/, '') });
      setToast({ severity: 'success', message: 'Ваш фон применён.' });
    } catch (error) {
      setToast({
        severity: 'error',
        message: error.message || 'Не удалось загрузить изображение.',
      });
    } finally {
      setBusy(false);
    }
  };

  const handleUrl = () => {
    const value = urlValue.trim();

    if (!/^(https?:\/\/|\/)/i.test(value)) {
      setToast({
        severity: 'error',
        message: 'Укажите ссылку https://… или путь /images/backgrounds/файл.jpg',
      });
      return;
    }

    applyCustom({ src: value, name: 'Фон по ссылке' });
    setUrlValue('');
    setToast({ severity: 'success', message: 'Фон по ссылке применён.' });
  };

  const accessNote = envEnabled
    ? 'Режим включён через NEXT_PUBLIC_SHOW_BG_SWITCHER=true'
    : urlEnabled
      ? 'Режим включён через ?admin=1 в адресе'
      : 'Режим администратора';

  return (
    <>
      <input
        ref={fileInput}
        type="file"
        accept="image/*"
        hidden
        onChange={handleFile}
      />

      <Tooltip title="Админ-панель фона" placement="left">
        <IconButton
          onClick={() => setOpen(true)}
          aria-label="Открыть админ-панель выбора фона"
          sx={{
            position: 'fixed',
            right: { xs: 14, md: 24 },
            bottom: { xs: 14, md: 24 },
            zIndex: 1200,
            width: 54,
            height: 54,
            color: '#fdf8f2',
            background: 'linear-gradient(135deg, #8b7355 0%, #4a3a28 100%)',
            border: '1px solid rgba(255,255,255,0.45)',
            boxShadow: '0 16px 36px rgba(58,44,30,0.5)',
            '&:hover': {
              background: 'linear-gradient(135deg, #6b5740 0%, #3a2d1e 100%)',
            },
          }}
        >
          <AdminPanelSettingsIcon />
        </IconButton>
      </Tooltip>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="sm"
        fullWidth
        aria-labelledby="background-panel-title"
        PaperProps={{
          sx: {
            m: { xs: 1.5, sm: 3 },
            maxHeight: { xs: 'calc(100% - 24px)', sm: 'calc(100% - 64px)' },
            borderRadius: { xs: '20px', md: '26px' },
            overflowY: 'auto',
            background:
              'linear-gradient(165deg, rgba(255,255,255,0.98) 0%, rgba(250,243,232,0.97) 100%)',
            border: '1px solid rgba(212,165,116,0.45)',
            boxShadow: '0 40px 100px rgba(58,44,30,0.45)',
            ...PANEL_SCROLLBAR,
          },
        }}
        BackdropProps={{
          sx: {
            background: 'rgba(58,44,30,0.55)',
            backdropFilter: 'blur(5px)',
          },
        }}
      >
        <Box
          sx={{
            position: 'sticky',
            top: 0,
            zIndex: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 1,
            px: { xs: 2, md: 3 },
            py: 1.75,
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(252,246,237,0.95) 100%)',
            borderBottom: '1px solid rgba(212,165,116,0.32)',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: '12px',
                display: 'grid',
                placeItems: 'center',
                color: '#fdf8f2',
                background: 'linear-gradient(135deg, #8b7355 0%, #4a3a28 100%)',
                border: '1px solid rgba(255,255,255,0.35)',
              }}
            >
              <PaletteIcon />
            </Box>

            <Box>
              <Typography
                id="background-panel-title"
                sx={{
                  color: 'secondary.dark',
                  fontFamily: '"Cormorant Garamond", serif',
                  fontWeight: 600,
                  fontSize: { xs: '1.25rem', md: '1.5rem' },
                  lineHeight: 1.2,
                }}
              >
                Фон оформления
              </Typography>
              <Typography sx={{ color: 'text.secondary', fontSize: '0.72rem' }}>
                {accessNote}
              </Typography>
            </Box>
          </Box>

          <IconButton
            onClick={() => setOpen(false)}
            aria-label="Закрыть панель фона"
            sx={{
              color: 'secondary.dark',
              background: 'rgba(255,255,255,0.7)',
              border: '1px solid rgba(212,165,116,0.4)',
              '&:hover': { background: 'rgba(255,255,255,0.95)' },
            }}
          >
            <CloseIcon />
          </IconButton>
        </Box>

        <Box sx={{ px: { xs: 2, md: 3 }, py: { xs: 2.25, md: 3 } }}>
          <Alert
            severity="info"
            sx={{
              mb: 2.5,
              borderRadius: '14px',
              background: 'rgba(212,165,116,0.14)',
              border: '1px solid rgba(212,165,116,0.3)',
              '& .MuiAlert-icon': { color: '#8b7355' },
            }}
          >
            <Typography sx={{ fontSize: '0.78rem', lineHeight: 1.5 }}>
              Эта панель видна только в режиме администратора. В production-сборке
              гости её не увидят. Чтобы открыть её снова, добавьте в адрес
              <Box
                component="code"
                sx={{
                  px: 0.75,
                  py: 0.2,
                  mx: 0.5,
                  borderRadius: '6px',
                  background: 'rgba(139,115,85,0.18)',
                  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                  fontSize: '0.72rem',
                }}
              >
                ?admin=1
              </Box>
              или установите переменную
              <Box
                component="code"
                sx={{
                  px: 0.75,
                  py: 0.2,
                  mx: 0.5,
                  borderRadius: '6px',
                  background: 'rgba(139,115,85,0.18)',
                  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                  fontSize: '0.72rem',
                }}
              >
                NEXT_PUBLIC_SHOW_BG_SWITCHER=true
              </Box>
              .
            </Typography>
          </Alert>

          {storageWarning && (
            <Alert severity="warning" sx={{ mb: 2.5, borderRadius: '14px' }}>
              {storageWarning}
            </Alert>
          )}

          <SectionTitle note="Узорные фоны в палитре праздника">
            Готовые фоны
          </SectionTitle>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)' },
              gap: 1.5,
              mb: 3.5,
            }}
          >
            {presets.map((preset) => (
              <PreviewTile
                key={preset.id}
                active={!isCustom && settings.presetId === preset.id}
                label={preset.name}
                hint={preset.hint}
                style={buildBackgroundStyle(preset)}
                onClick={() => applyPreset(preset.id)}
              />
            ))}
          </Box>

          <SectionTitle note="Файлы из public/images/backgrounds/ доступны всем гостям">
            Свои изображения
          </SectionTitle>

          {discovered.length > 0 && (
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)' },
                gap: 1.5,
                mb: 2,
              }}
            >
              {discovered.map((item) => (
                <PreviewTile
                  key={item.src}
                  active={isCustom && settings.customSrc === item.src}
                  label={item.name}
                  hint="Из папки проекта"
                  style={{ background: 'rgba(139,115,85,0.12)' }}
                  imageSrc={item.src}
                  onClick={() => applyCustom(item)}
                />
              ))}
            </Box>
          )}

          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 1.25,
              alignItems: 'center',
              mb: 2,
            }}
          >
            <Button
              type="button"
              onClick={() => fileInput.current && fileInput.current.click()}
              disabled={busy}
              startIcon={<FileUploadIcon />}
              sx={{
                color: '#fdf8f2',
                background: 'linear-gradient(135deg, #d4a574 0%, #b8935f 100%)',
                boxShadow: '0 10px 24px rgba(184,147,95,0.3)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #b8935f 0%, #8b7355 100%)',
                },
              }}
            >
              {busy ? 'Загрузка…' : 'Загрузить с устройства'}
            </Button>

            {isCustom && (
              <Button
                type="button"
                onClick={removeCustom}
                startIcon={<DeleteIcon />}
                variant="outlined"
                sx={{
                  color: 'secondary.dark',
                  borderColor: 'rgba(139,115,85,0.5)',
                  '&:hover': { borderColor: 'secondary.main' },
                }}
              >
                Убрать свой фон
              </Button>
            )}
          </Box>

          <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-start', mb: 1.5 }}>
            <TextField
              fullWidth
              size="small"
              label="Ссылка на изображение"
              value={urlValue}
              onChange={(event) => setUrlValue(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault();
                  handleUrl();
                }
              }}
              placeholder="https://… или /images/backgrounds/фон.jpg"
            />
            <Button
              type="button"
              onClick={handleUrl}
              startIcon={<LinkIcon />}
              sx={{
                flexShrink: 0,
                height: 40,
                color: 'secondary.dark',
                border: '1px solid rgba(139,115,85,0.45)',
                background: 'rgba(255,255,255,0.7)',
                '&:hover': { background: 'rgba(255,255,255,0.95)' },
              }}
            >
              Применить
            </Button>
          </Box>

          {isCustom && (
            <Typography sx={{ color: 'text.secondary', fontSize: '0.76rem', mb: 3 }}>
              Сейчас используется: <strong>{settings.customName}</strong>
            </Typography>
          )}

          <Box
            sx={{
              mt: 2,
              p: { xs: 2, md: 2.5 },
              borderRadius: '18px',
              background:
                'linear-gradient(160deg, rgba(232,201,201,0.22) 0%, rgba(247,231,206,0.3) 100%)',
              border: '1px solid rgba(212,165,116,0.34)',
            }}
          >
            <SectionTitle note="Вуаль делает текст читаемым на любом фоне">
              Настройка
            </SectionTitle>

            <Typography sx={{ color: 'text.primary', fontSize: '0.82rem', mb: 0.5 }}>
              Вуаль: {Math.round(settings.veil * 100)}%
            </Typography>
            <Slider
              value={Math.round(settings.veil * 100)}
              min={0}
              max={92}
              step={1}
              onChange={(event, value) => setVeil(value / 100)}
              aria-label="Плотность вуали"
              sx={{ ...SLIDER_SX, mb: 2 }}
            />

            <Typography
              sx={{
                color: isCustom ? 'text.primary' : 'text.disabled',
                fontSize: '0.82rem',
                mb: 0.5,
              }}
            >
              Размытие фото: {settings.blur} px
            </Typography>
            <Slider
              value={settings.blur}
              min={0}
              max={14}
              step={1}
              disabled={!isCustom}
              onChange={(event, value) => setBlur(value)}
              aria-label="Размытие своего фона"
              sx={{ ...SLIDER_SX, mb: 1.5 }}
            />

            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 1,
              }}
            >
              <Typography
                sx={{
                  color: isCustom ? 'text.primary' : 'text.disabled',
                  fontSize: '0.82rem',
                }}
              >
                Узор поверх фото
              </Typography>
              <Switch
                checked={settings.patternOverPhoto}
                disabled={!isCustom}
                onChange={(event) => setPatternOverPhoto(event.target.checked)}
                inputProps={{ 'aria-label': 'Узор поверх фотографии' }}
                sx={{
                  '& .MuiSwitch-switchBase.Mui-checked': { color: '#b8935f' },
                  '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                    background: 'linear-gradient(90deg, #d4a574, #8b7355)',
                  },
                }}
              />
            </Box>
          </Box>

          <Button
            type="button"
            onClick={() => {
              reset();
              setToast({ severity: 'success', message: 'Оформление сброшено.' });
            }}
            startIcon={<RefreshIcon />}
            fullWidth
            variant="outlined"
            sx={{
              mt: 2.5,
              color: 'secondary.dark',
              borderColor: 'rgba(139,115,85,0.5)',
              '&:hover': {
                borderColor: 'secondary.main',
                background: 'rgba(255,255,255,0.7)',
              },
            }}
          >
            Сбросить оформление
          </Button>
        </Box>
      </Dialog>

      <Snackbar
        open={Boolean(toast)}
        autoHideDuration={3000}
        onClose={() => setToast(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setToast(null)}
          severity={toast?.severity || 'success'}
          variant="filled"
          sx={{
            borderRadius: '14px',
            background:
              toast?.severity === 'error'
                ? 'linear-gradient(135deg, #b23a3a 0%, #8f2f2f 100%)'
                : 'linear-gradient(135deg, #6f8f6a 0%, #55704f 100%)',
            color: '#fdf8f2',
            boxShadow: '0 16px 40px rgba(58,44,30,0.35)',
            '& .MuiAlert-icon': { color: '#fdf8f2' },
          }}
        >
          {toast?.message || ''}
        </Alert>
      </Snackbar>
    </>
  );
}