import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Alert,
  Box,
  Dialog,
  IconButton,
  Paper,
  Snackbar,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckIcon from '@mui/icons-material/Check';
import BrokenImageIcon from '@mui/icons-material/BrokenImage';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

import { weddingConfig } from '../lib/content';

const EASE = [0.22, 1, 0.36, 1];

const THUMB_SCROLLBAR = {
  '&::-webkit-scrollbar': { height: 6 },
  '&::-webkit-scrollbar-track': {
    background: 'rgba(139,115,85,0.12)',
    borderRadius: 999,
  },
  '&::-webkit-scrollbar-thumb': {
    background: 'linear-gradient(90deg, #e8c9a8, #d4a574, #b8935f)',
    borderRadius: 999,
  },
  '&::-webkit-scrollbar-thumb:hover': {
    background: 'linear-gradient(90deg, #d4a574, #8b7355)',
  },
  scrollbarWidth: 'thin',
  scrollbarColor: '#d4a574 rgba(139,115,85,0.12)',
};

function Ornament() {
  return (
    <Box
      aria-hidden
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 1.5,
        mb: 2.5,
      }}
    >
      <Box
        sx={{
          width: { xs: 44, md: 72 },
          height: '1px',
          background:
            'linear-gradient(90deg, rgba(212,165,116,0) 0%, rgba(212,165,116,0.85) 100%)',
        }}
      />
      <Box sx={{ color: 'primary.main', fontSize: '0.85rem', lineHeight: 1 }}>✦</Box>
      <Box
        sx={{
          width: { xs: 44, md: 72 },
          height: '1px',
          background:
            'linear-gradient(90deg, rgba(212,165,116,0.85) 0%, rgba(212,165,116,0) 100%)',
        }}
      />
    </Box>
  );
}

function DressImageCard({ image, onOpen, reduceMotion }) {
  const [broken, setBroken] = useState(false);

  useEffect(() => {
    setBroken(false);
  }, [image.src]);

  return (
    <Box
      component="button"
      type="button"
      onClick={() => {
        if (!broken) onOpen();
      }}
      aria-label={`Открыть изображение: ${image.caption || image.alt}`}
      sx={{
        position: 'relative',
        display: 'block',
        width: '100%',
        aspectRatio: '4 / 5',
        p: 0,
        m: 0,
        font: 'inherit',
        textAlign: 'left',
        cursor: broken ? 'default' : 'pointer',
        overflow: 'hidden',
        borderRadius: '18px',
        border: '1px solid rgba(212,165,116,0.38)',
        background:
          'linear-gradient(160deg, rgba(255,255,255,0.95) 0%, rgba(247,231,206,0.8) 100%)',
        boxShadow: '0 12px 30px rgba(139,115,85,0.16)',
        transition: 'transform 0.35s ease, box-shadow 0.35s ease',
        '&:hover': {
          transform: broken ? 'none' : 'translateY(-5px)',
          boxShadow: '0 20px 44px rgba(139,115,85,0.26)',
        },
        '&:hover .dress-img': {
          transform: reduceMotion ? 'none' : 'scale(1.07)',
        },
        '&:hover .dress-zoom': {
          opacity: 1,
          transform: 'scale(1)',
        },
      }}
    >
      {broken ? (
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 1,
            px: 2,
            textAlign: 'center',
          }}
        >
          <BrokenImageIcon sx={{ color: 'primary.main', fontSize: 30 }} />
          <Typography sx={{ color: 'text.secondary', fontSize: '0.78rem' }}>
            Изображение не найдено
          </Typography>
          <Typography
            sx={{
              color: 'secondary.dark',
              fontSize: '0.72rem',
              wordBreak: 'break-all',
              opacity: 0.8,
            }}
          >
            {image.src}
          </Typography>
        </Box>
      ) : (
        <>
          <Box
            component="img"
            className="dress-img"
            src={image.src}
            alt={image.alt}
            loading="lazy"
            decoding="async"
            onError={() => setBroken(true)}
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 30%',
              display: 'block',
              transition: 'transform 0.7s cubic-bezier(0.22,1,0.36,1)',
            }}
          />

          <Box
            className="dress-zoom"
            aria-hidden
            sx={{
              position: 'absolute',
              top: 10,
              right: 10,
              width: 32,
              height: 32,
              borderRadius: '50%',
              display: 'grid',
              placeItems: 'center',
              color: '#ffffff',
              background: 'rgba(139,115,85,0.72)',
              backdropFilter: 'blur(6px)',
              border: '1px solid rgba(255,255,255,0.4)',
              opacity: 0,
              transform: 'scale(0.85)',
              transition: 'opacity 0.3s ease, transform 0.3s ease',
            }}
          >
            <ZoomInIcon sx={{ fontSize: 17 }} />
          </Box>

          <Box
            sx={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              px: 1.5,
              pt: 4,
              pb: 1.25,
              background:
                'linear-gradient(180deg, rgba(74,58,40,0) 0%, rgba(74,58,40,0.78) 100%)',
            }}
          >
            <Typography
              sx={{
                color: '#fdf8f2',
                fontSize: { xs: '0.74rem', md: '0.82rem' },
                fontWeight: 500,
                lineHeight: 1.35,
              }}
            >
              {image.caption || image.alt}
            </Typography>
          </Box>
        </>
      )}
    </Box>
  );
}

export default function DressCode({ images }) {
  const reduceMotion = useReducedMotion();
  const { dressCode } = weddingConfig;

  const groups = useMemo(() => {
    const detected = images || {};
    const manual = dressCode.images || {};

    const resolveImages = (groupId) => {
      const found = Array.isArray(detected[groupId]) ? detected[groupId] : [];
      const declared = Array.isArray(manual[groupId]) ? manual[groupId] : [];

      if (found.length === 0) return declared;

      return found.map((item) => {
        const override = declared.find((entry) => entry.src === item.src);
        return override ? { ...item, ...override } : item;
      });
    };

    return [
      {
        id: 'women',
        title: 'Для дам',
        emoji: '👗',
        points: dressCode.women,
        images: resolveImages('women'),
        accent: '#c98f8f',
        surface:
          'linear-gradient(160deg, rgba(232,201,201,0.30) 0%, rgba(247,231,206,0.22) 100%)',
        border: 'rgba(201,143,143,0.35)',
      },
      {
        id: 'men',
        title: 'Для мужчин',
        emoji: '👔',
        points: dressCode.men,
        images: resolveImages('men'),
        accent: '#8b7355',
        surface:
          'linear-gradient(160deg, rgba(139,115,85,0.20) 0%, rgba(212,165,116,0.18) 100%)',
        border: 'rgba(139,115,85,0.32)',
      },
    ];
  }, [dressCode, images]);

  const [viewer, setViewer] = useState(null);
  const [copiedHex, setCopiedHex] = useState(null);
  const [toast, setToast] = useState(null);
  const copyTimer = useRef(null);

  const activeGroup = viewer
    ? groups.find((group) => group.id === viewer.groupId) || null
    : null;
  const activeImages = activeGroup ? activeGroup.images : [];
  const activeImage =
    viewer && activeImages[viewer.index] ? activeImages[viewer.index] : null;

  const openViewer = useCallback((groupId, index) => {
    setViewer({ groupId, index });
  }, []);

  const closeViewer = useCallback(() => setViewer(null), []);

  const stepViewer = useCallback(
    (delta) => {
      setViewer((previous) => {
        if (!previous) return previous;
        const group = groups.find((item) => item.id === previous.groupId);
        const total = group ? group.images.length : 0;
        if (total < 2) return previous;
        return { ...previous, index: (previous.index + delta + total) % total };
      });
    },
    [groups]
  );

  useEffect(() => {
    if (!viewer) return undefined;

    const handleKey = (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepViewer(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepViewer(-1);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [viewer, stepViewer]);

  useEffect(
    () => () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    },
    []
  );

  const copyHex = useCallback(async (color) => {
    const hex = color.hex.toUpperCase();

    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(hex);
        setCopiedHex(color.hex);
        setToast({
          severity: 'success',
          message: `Оттенок «${color.name}» ${hex} скопирован`,
        });
      } else {
        throw new Error('clipboard unavailable');
      }
    } catch (error) {
      setToast({
        severity: 'info',
        message: `Код оттенка «${color.name}»: ${hex}`,
      });
    }

    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopiedHex(null), 1900);
  }, []);

  return (
    <Box
      component={motion.section}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: reduceMotion ? 0 : 0.75, ease: EASE }}
      sx={{ py: { xs: 8, md: 10 } }}
    >
      <Ornament />

      <Typography
        variant="h2"
        align="center"
        sx={{
          color: 'text.primary',
          mb: 1.5,
          fontSize: { xs: '1.9rem', md: '2.5rem' },
        }}
      >
        Дресс-код
      </Typography>

      <Typography
        align="center"
        sx={{
          color: 'text.secondary',
          fontStyle: 'italic',
          maxWidth: 620,
          mx: 'auto',
          mb: { xs: 4, md: 6 },
          px: 1,
        }}
      >
        {dressCode.note}
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          gap: { xs: 3, md: 4 },
        }}
      >
        {groups.map((group, groupIndex) => (
          <Box
            component={motion.div}
            key={group.id}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reduceMotion ? 0 : 0.65,
              delay: reduceMotion ? 0 : groupIndex * 0.12,
              ease: EASE,
            }}
          >
            <Paper
              sx={{
                height: '100%',
                position: 'relative',
                overflow: 'hidden',
                p: { xs: 2.5, md: 3.5 },
                borderRadius: '26px',
                background:
                  'linear-gradient(165deg, rgba(255,255,255,0.93) 0%, rgba(250,247,242,0.86) 100%)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(212,165,116,0.3)',
                boxShadow: '0 22px 56px rgba(139,115,85,0.16)',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  background:
                    group.id === 'women'
                      ? 'linear-gradient(90deg, #e8c9c9, #d4a574, #c9a961)'
                      : 'linear-gradient(90deg, #d4a574, #8b7355, #6b5740)',
                },
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  mb: 2.5,
                }}
              >
                <Box
                  aria-hidden
                  sx={{
                    width: 46,
                    height: 46,
                    flexShrink: 0,
                    borderRadius: '14px',
                    display: 'grid',
                    placeItems: 'center',
                    fontSize: '1.4rem',
                    background: group.surface,
                    border: `1px solid ${group.border}`,
                  }}
                >
                  {group.emoji}
                </Box>

                <Typography
                  variant="h3"
                  sx={{
                    color: group.accent,
                    fontSize: { xs: '1.45rem', md: '1.75rem' },
                  }}
                >
                  {group.title}
                </Typography>
              </Box>

              <Box
                sx={{
                  p: { xs: 2, md: 2.5 },
                  mb: 3,
                  borderRadius: '18px',
                  background: group.surface,
                  border: `1px solid ${group.border}`,
                }}
              >
                {group.points.map((point, index) => (
                  <Box
                    key={point}
                    sx={{
                      display: 'flex',
                      gap: 1.25,
                      alignItems: 'flex-start',
                      mb: index === group.points.length - 1 ? 0 : 1.5,
                    }}
                  >
                    <Box
                      aria-hidden
                      sx={{
                        color: group.accent,
                        fontSize: '0.7rem',
                        lineHeight: '1.9',
                        flexShrink: 0,
                      }}
                    >
                      ✦
                    </Box>
                    <Typography
                      sx={{
                        color: 'text.primary',
                        fontSize: { xs: '0.95rem', md: '1rem' },
                        lineHeight: 1.7,
                      }}
                    >
                      {point}
                    </Typography>
                  </Box>
                ))}
              </Box>

              {group.images.length > 0 && (
                <>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      mb: 1.5,
                      gap: 1,
                    }}
                  >
                    <Typography
                      sx={{
                        color: 'secondary.main',
                        fontWeight: 600,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        fontSize: '0.7rem',
                      }}
                    >
                      Примеры образов
                    </Typography>

                    <Typography
                      sx={{ color: 'text.secondary', fontSize: '0.72rem' }}
                    >
                      Нажмите, чтобы увеличить
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: 1.5,
                    }}
                  >
                    {group.images.map((image, imageIndex) => (
                      <DressImageCard
                        key={`${group.id}-${image.src}-${imageIndex}`}
                        image={image}
                        reduceMotion={reduceMotion}
                        onOpen={() => openViewer(group.id, imageIndex)}
                      />
                    ))}
                  </Box>
                </>
              )}
            </Paper>
          </Box>
        ))}
      </Box>

      <Paper
        sx={{
          mt: { xs: 3, md: 4 },
          p: { xs: 3, md: 4 },
          borderRadius: '26px',
          background:
            'linear-gradient(150deg, rgba(255,255,255,0.92) 0%, rgba(247,231,206,0.72) 60%, rgba(232,201,201,0.5) 100%)',
          border: '1px solid rgba(212,165,116,0.32)',
          boxShadow: '0 20px 50px rgba(139,115,85,0.14)',
        }}
      >
        <Typography
          variant="h3"
          align="center"
          sx={{
            color: 'text.primary',
            mb: 1,
            fontSize: { xs: '1.45rem', md: '1.8rem' },
          }}
        >
          Цветовая палитра
        </Typography>

        <Typography
          align="center"
          sx={{ color: 'text.secondary', fontSize: '0.85rem', mb: 3 }}
        >
          Нажмите на оттенок, чтобы скопировать его код
        </Typography>

        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: { xs: 1.25, md: 1.75 },
          }}
        >
          {dressCode.palette.map((color, index) => {
            const isCopied = copiedHex === color.hex;

            return (
              <Box
                component={motion.button}
                type="button"
                key={color.hex}
                onClick={() => copyHex(color)}
                aria-label={`Скопировать оттенок ${color.name} ${color.hex}`}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.4,
                  delay: reduceMotion ? 0 : index * 0.07,
                  ease: EASE,
                }}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  pl: 0.75,
                  pr: 1.75,
                  py: 0.75,
                  font: 'inherit',
                  cursor: 'pointer',
                  borderRadius: 999,
                  background: 'rgba(255,255,255,0.82)',
                  border: '1px solid rgba(212,165,116,0.4)',
                  boxShadow: '0 8px 22px rgba(139,115,85,0.16)',
                  transition: 'box-shadow 0.3s ease',
                  '&:hover': { boxShadow: '0 14px 30px rgba(139,115,85,0.24)' },
                }}
              >
                <Box
                  aria-hidden
                  sx={{
                    width: 30,
                    height: 30,
                    borderRadius: '50%',
                    flexShrink: 0,
                    background: color.hex,
                    border: '2px solid rgba(255,255,255,0.9)',
                    boxShadow: '0 3px 10px rgba(74,58,40,0.22)',
                  }}
                />

                <Box sx={{ textAlign: 'left' }}>
                  <Typography
                    sx={{
                      color: 'text.primary',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      lineHeight: 1.25,
                    }}
                  >
                    {color.name}
                  </Typography>
                  <Typography
                    sx={{
                      color: 'text.secondary',
                      fontSize: '0.68rem',
                      letterSpacing: '0.04em',
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {color.hex.toUpperCase()}
                  </Typography>
                </Box>

                {isCopied ? (
                  <CheckIcon sx={{ fontSize: 16, color: '#5f7f59' }} />
                ) : (
                  <ContentCopyIcon
                    sx={{ fontSize: 14, color: 'rgba(139,115,85,0.65)' }}
                  />
                )}
              </Box>
            );
          })}
        </Box>
      </Paper>

      <Dialog
        open={Boolean(activeImage)}
        onClose={closeViewer}
        maxWidth="md"
        fullWidth
        aria-labelledby="dresscode-viewer-title"
        PaperProps={{
          sx: {
            m: { xs: 1.5, sm: 3 },
            borderRadius: { xs: '20px', md: '26px' },
            overflow: 'hidden',
            background:
              'linear-gradient(165deg, rgba(255,255,255,0.98) 0%, rgba(247,231,206,0.94) 100%)',
            border: '1px solid rgba(212,165,116,0.45)',
            boxShadow: '0 40px 100px rgba(58,44,30,0.5)',
          },
        }}
        BackdropProps={{
          sx: {
            background: 'rgba(58,44,30,0.62)',
            backdropFilter: 'blur(6px)',
          },
        }}
      >
        {activeImage && (
          <Box>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 1,
                px: { xs: 2, md: 3 },
                py: 1.75,
                borderBottom: '1px solid rgba(212,165,116,0.32)',
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  id="dresscode-viewer-title"
                  sx={{
                    color: 'secondary.dark',
                    fontFamily: '"Cormorant Garamond", serif',
                    fontWeight: 600,
                    fontSize: { xs: '1.2rem', md: '1.5rem' },
                    lineHeight: 1.25,
                  }}
                >
                  {activeGroup.title}
                </Typography>
                <Typography
                  sx={{
                    color: 'text.secondary',
                    fontSize: '0.75rem',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {viewer.index + 1} / {activeImages.length}
                </Typography>
              </Box>

              <IconButton
                onClick={closeViewer}
                aria-label="Закрыть просмотр"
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

            <Box
              sx={{
                position: 'relative',
                height: { xs: 340, sm: 440, md: 540 },
                background:
                  'radial-gradient(circle at 50% 30%, rgba(255,255,255,0.9) 0%, rgba(239,224,207,0.85) 70%)',
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <Box
                  component={motion.img}
                  key={activeImage.src}
                  src={activeImage.src}
                  alt={activeImage.alt}
                  initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.32, ease: EASE }}
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    p: { xs: 1.5, md: 2.5 },
                  }}
                />
              </AnimatePresence>

              {activeImages.length > 1 && (
                <>
                  <IconButton
                    onClick={() => stepViewer(-1)}
                    aria-label="Предыдущее изображение"
                    sx={{
                      position: 'absolute',
                      left: { xs: 6, md: 14 },
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: '#fdf8f2',
                      background: 'rgba(139,115,85,0.72)',
                      border: '1px solid rgba(255,255,255,0.35)',
                      backdropFilter: 'blur(6px)',
                      '&:hover': { background: 'rgba(107,87,64,0.9)' },
                    }}
                  >
                    <ChevronLeftIcon sx={{ fontSize: 24 }} />
                  </IconButton>

                  <IconButton
                    onClick={() => stepViewer(1)}
                    aria-label="Следующее изображение"
                    sx={{
                      position: 'absolute',
                      right: { xs: 6, md: 14 },
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: '#fdf8f2',
                      background: 'rgba(139,115,85,0.72)',
                      border: '1px solid rgba(255,255,255,0.35)',
                      backdropFilter: 'blur(6px)',
                      '&:hover': { background: 'rgba(107,87,64,0.9)' },
                    }}
                  >
                    <ChevronRightIcon sx={{ fontSize: 24 }} />
                  </IconButton>
                </>
              )}
            </Box>

            <Box sx={{ px: { xs: 2, md: 3 }, py: { xs: 2, md: 2.5 } }}>
              <Typography
                sx={{
                  color: 'text.primary',
                  fontWeight: 600,
                  fontSize: { xs: '0.95rem', md: '1.05rem' },
                  mb: 0.5,
                }}
              >
                {activeImage.caption || activeImage.alt}
              </Typography>

              <Typography sx={{ color: 'text.secondary', fontSize: '0.85rem' }}>
                {activeImage.alt}
              </Typography>

              {activeImages.length > 1 && (
                <Box
                  sx={{
                    mt: 2,
                    display: 'flex',
                    gap: 1,
                    overflowX: 'auto',
                    pb: 1,
                    ...THUMB_SCROLLBAR,
                  }}
                >
                  {activeImages.map((image, index) => (
                    <Box
                      component="button"
                      type="button"
                      key={`thumb-${image.src}-${index}`}
                      onClick={() =>
                        setViewer({ groupId: viewer.groupId, index })
                      }
                      aria-label={`Показать изображение ${index + 1}`}
                      aria-current={index === viewer.index}
                      sx={{
                        flexShrink: 0,
                        width: 58,
                        height: 72,
                        p: 0,
                        cursor: 'pointer',
                        overflow: 'hidden',
                        borderRadius: '12px',
                        background: 'rgba(255,255,255,0.8)',
                        border:
                          index === viewer.index
                            ? '2px solid #b8935f'
                            : '1px solid rgba(212,165,116,0.4)',
                        boxShadow:
                          index === viewer.index
                            ? '0 8px 20px rgba(184,147,95,0.35)'
                            : 'none',
                        transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
                      }}
                    >
                      <Box
                        component="img"
                        src={image.src}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        sx={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          objectPosition: 'center 30%',
                          display: 'block',
                        }}
                      />
                    </Box>
                  ))}
                </Box>
              )}
            </Box>
          </Box>
        )}
      </Dialog>

      <Snackbar
        open={Boolean(toast)}
        autoHideDuration={2600}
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
              toast?.severity === 'info'
                ? 'linear-gradient(135deg, #8b7355 0%, #6b5740 100%)'
                : 'linear-gradient(135deg, #6f8f6a 0%, #55704f 100%)',
            color: '#fdf8f2',
            boxShadow: '0 16px 40px rgba(58,44,30,0.35)',
            '& .MuiAlert-icon': { color: '#fdf8f2' },
          }}
        >
          {toast?.message || ''}
        </Alert>
      </Snackbar>
    </Box>
  );
}