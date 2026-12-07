import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Box, Button, Paper, Typography } from '@mui/material';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import EventIcon from '@mui/icons-material/Event';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import EventBusyIcon from '@mui/icons-material/EventBusy';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

import { weddingConfig } from '../lib/content';

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

const CELEBRATION_WINDOW = 12 * HOUR;

const EASE = [0.22, 1, 0.36, 1];

const UNITS = [
  { id: 'days', forms: ['день', 'дня', 'дней'] },
  { id: 'hours', forms: ['час', 'часа', 'часов'] },
  { id: 'minutes', forms: ['минута', 'минуты', 'минут'] },
  { id: 'seconds', forms: ['секунда', 'секунды', 'секунд'] },
];

const SPARKS = [
  { left: '8%', delay: 0, size: 7, color: '#e8c9c9' },
  { left: '20%', delay: 0.6, size: 5, color: '#d4a574' },
  { left: '33%', delay: 1.2, size: 8, color: '#c9a961' },
  { left: '47%', delay: 0.3, size: 5, color: '#e8c9a8' },
  { left: '61%', delay: 0.9, size: 7, color: '#d4a574' },
  { left: '74%', delay: 1.5, size: 6, color: '#e8c9c9' },
  { left: '86%', delay: 0.45, size: 5, color: '#c9a961' },
  { left: '94%', delay: 1.1, size: 7, color: '#e8c9a8' },
];

function plural(value, forms) {
  const [one, few, many] = forms;
  const abs = Math.abs(value) % 100;
  const last = abs % 10;

  if (abs > 10 && abs < 20) return many;
  if (last > 1 && last < 5) return few;
  if (last === 1) return one;
  return many;
}

function pad(value) {
  return String(value).padStart(2, '0');
}

function createSnapshot(target, start) {
  if (!Number.isFinite(target)) {
    return { phase: 'invalid', key: 'invalid', progress: 0, values: null };
  }

  const now = Date.now();
  const diff = target - now;
  const span = target - start;
  const rawProgress = span > 0 ? (now - start) / span : 1;
  const progress = Math.min(1, Math.max(0, rawProgress));
  const roundedProgress = Math.round(progress * 10000) / 10000;

  if (diff > 0) {
    const values = {
      days: Math.floor(diff / DAY),
      hours: Math.floor(diff / HOUR) % 24,
      minutes: Math.floor(diff / MINUTE) % 60,
      seconds: Math.floor(diff / SECOND) % 60,
    };

    return {
      phase: 'countdown',
      values,
      progress: roundedProgress,
      key: `countdown|${values.days}|${values.hours}|${values.minutes}|${values.seconds}|${roundedProgress}`,
    };
  }

  const emptyValues = { days: 0, hours: 0, minutes: 0, seconds: 0 };

  if (-diff < CELEBRATION_WINDOW) {
    return { phase: 'today', values: emptyValues, progress: 1, key: 'today' };
  }

  return { phase: 'past', values: emptyValues, progress: 1, key: 'past' };
}

function unitRatio(id, value) {
  if (value === null || value === undefined) return 0;
  if (id === 'days') return Math.min(1, value / 365);
  if (id === 'hours') return value / 24;
  return value / 60;
}

function escapeICS(text) {
  return String(text)
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

function formatICSDate(date) {
  return `${date.toISOString().replace(/[-:]/g, '').split('.')[0]}Z`;
}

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

export default function Countdown() {
  const reduceMotion = useReducedMotion();
  const { couple, dateLabel, weekdayLabel, timeLabel, venues } = weddingConfig;

  const target = useMemo(() => new Date(weddingConfig.dateISO).getTime(), []);

  const start = useMemo(() => {
    const parsed = new Date(weddingConfig.invitationDateISO || '').getTime();
    if (Number.isFinite(parsed) && Number.isFinite(target) && parsed < target) {
      return parsed;
    }
    return Number.isFinite(target) ? target - 180 * DAY : Date.now();
  }, [target]);

  const [snapshot, setSnapshot] = useState(null);
  const [calendarSaved, setCalendarSaved] = useState(false);
  const savedTimer = useRef(null);

  useEffect(() => {
    if (!Number.isFinite(target)) {
      setSnapshot(createSnapshot(Number.NaN, start));
      return undefined;
    }

    let intervalId = null;

    const tick = () => {
      const next = createSnapshot(target, start);

      setSnapshot((previous) =>
        previous && previous.key === next.key ? previous : next
      );

      if (next.phase === 'past' && intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
    };

    tick();
    intervalId = setInterval(tick, 250);

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [target, start]);

  useEffect(
    () => () => {
      if (savedTimer.current) clearTimeout(savedTimer.current);
    },
    []
  );

  const handleCalendarDownload = useCallback(() => {
    if (!Number.isFinite(target) || typeof window === 'undefined') return;

    const startDate = new Date(target);
    const endDate = new Date(
      target + (weddingConfig.eventDurationHours || 8) * HOUR
    );

    const location = venues
      .map((venue) => `${venue.title}: ${venue.address}`)
      .join('; ');

    const description = [
      `Свадьба ${couple.partner1} и ${couple.partner2}.`,
      `${weekdayLabel}, ${dateLabel}, начало в ${timeLabel} (мск).`,
      ...weddingConfig.timeline.map((item) => `${item.time} — ${item.title}`),
    ].join('\n');

    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Wedding Invitation//RU',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `UID:${target}@wedding-invitation`,
      `DTSTAMP:${formatICSDate(new Date())}`,
      `DTSTART:${formatICSDate(startDate)}`,
      `DTEND:${formatICSDate(endDate)}`,
      `SUMMARY:${escapeICS(`Свадьба ${couple.partner1} и ${couple.partner2}`)}`,
      `LOCATION:${escapeICS(location)}`,
      `DESCRIPTION:${escapeICS(description)}`,
      'BEGIN:VALARM',
      'TRIGGER:-P1D',
      'ACTION:DISPLAY',
      `DESCRIPTION:${escapeICS('Завтра свадьба — не забудьте подтвердить присутствие.')}`,
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR',
    ];

    const blob = new Blob([lines.join('\r\n')], {
      type: 'text/calendar;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = 'wedding-invitation.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => URL.revokeObjectURL(url), 1000);

    setCalendarSaved(true);
    if (savedTimer.current) clearTimeout(savedTimer.current);
    savedTimer.current = setTimeout(() => setCalendarSaved(false), 2600);
  }, [target, venues, couple, weekdayLabel, dateLabel, timeLabel]);

  const handleScrollToRsvp = useCallback(() => {
    if (typeof document === 'undefined') return;
    const node = document.getElementById('rsvp');
    if (!node) return;

    node.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  }, [reduceMotion]);

  const phase = snapshot ? snapshot.phase : 'countdown';
  const values = snapshot ? snapshot.values : null;
  const progress = snapshot ? snapshot.progress : 0;
  const percent = snapshot ? Math.round(snapshot.progress * 100) : null;
  const showGrid = phase === 'countdown';

  const heading =
    phase === 'today'
      ? 'Сегодня наш день'
      : phase === 'countdown'
        ? 'До нашего дня'
        : 'Дата приглашения';

  const items = UNITS.map((unit) => {
    const value = values ? values[unit.id] : null;
    const hasValue = value !== null && value !== undefined;

    return {
      id: unit.id,
      text: hasValue ? (unit.id === 'days' ? String(value) : pad(value)) : '—',
      label: hasValue ? plural(value, unit.forms) : unit.forms[2],
      ratio: unitRatio(unit.id, value),
    };
  });

  const ariaLabel =
    phase === 'countdown' && values
      ? `До свадьбы осталось ${values.days} ${plural(values.days, UNITS[0].forms)}, ${values.hours} ${plural(values.hours, UNITS[1].forms)}, ${values.minutes} ${plural(values.minutes, UNITS[2].forms)}`
      : heading;

  const digitInitial = reduceMotion ? { opacity: 0 } : { y: '80%', opacity: 0 };
  const digitExit = reduceMotion ? { opacity: 0 } : { y: '-80%', opacity: 0 };
  const digitTransition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.42, ease: EASE };

  return (
    <Box
      component={motion.section}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduceMotion ? 0 : 0.75, ease: EASE }}
      sx={{ py: { xs: 6, md: 8 } }}
    >
      <Paper
        sx={{
          position: 'relative',
          overflow: 'hidden',
          p: { xs: 3, sm: 4, md: 5 },
          borderRadius: { xs: '24px', md: '30px' },
          background:
            'linear-gradient(165deg, rgba(255,255,255,0.92) 0%, rgba(247,231,206,0.78) 52%, rgba(232,201,201,0.55) 100%)',
          backdropFilter: 'blur(14px)',
          border: '1px solid rgba(212, 165, 116, 0.38)',
          boxShadow: '0 26px 70px rgba(139, 115, 85, 0.18)',
          '&::before': {
            content: '""',
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 12% 0%, rgba(232,201,201,0.55) 0%, transparent 58%), radial-gradient(circle at 88% 100%, rgba(201,169,97,0.35) 0%, transparent 60%)',
            pointerEvents: 'none',
          },
        }}
      >
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Ornament />

          <Typography
            variant="h2"
            align="center"
            sx={{
              color: 'text.primary',
              fontSize: { xs: '1.9rem', md: '2.5rem' },
              mb: 1,
            }}
          >
            {heading}
          </Typography>

          <Typography
            align="center"
            sx={{
              color: 'secondary.main',
              fontWeight: 500,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              fontSize: { xs: '0.72rem', md: '0.8rem' },
              mb: { xs: 3.5, md: 4.5 },
            }}
          >
            {weekdayLabel} · {dateLabel} · {timeLabel} · мск
          </Typography>

          {showGrid && (
            <>
              <Box
                role="timer"
                aria-live="off"
                aria-label={ariaLabel}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: {
                    xs: 'repeat(2, minmax(0, 1fr))',
                    sm: 'repeat(4, minmax(0, 1fr))',
                  },
                  gap: { xs: 1.5, md: 2 },
                }}
              >
                {items.map((item, index) => (
                  <Box
                    component={motion.div}
                    key={item.id}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.55,
                      delay: reduceMotion ? 0 : index * 0.09,
                      ease: EASE,
                    }}
                  >
                    <Paper
                      sx={{
                        position: 'relative',
                        overflow: 'hidden',
                        px: { xs: 1.5, md: 2 },
                        pt: { xs: 2, md: 2.5 },
                        pb: { xs: 1.75, md: 2.25 },
                        textAlign: 'center',
                        borderRadius: '20px',
                        background:
                          'linear-gradient(160deg, rgba(255,255,255,0.96) 0%, rgba(250,247,242,0.82) 100%)',
                        border: '1px solid rgba(212, 165, 116, 0.34)',
                        boxShadow:
                          item.id === 'seconds'
                            ? '0 12px 30px rgba(184,147,95,0.24)'
                            : '0 12px 28px rgba(139,115,85,0.13)',
                        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                        '&:hover': {
                          transform: 'translateY(-4px)',
                          boxShadow: '0 18px 40px rgba(139,115,85,0.2)',
                        },
                        '&::after': {
                          content: '""',
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          height: '3px',
                          background:
                            item.id === 'seconds'
                              ? 'linear-gradient(90deg, #e8c9c9, #c9a961, #8b7355)'
                              : 'linear-gradient(90deg, #e8c9a8, #d4a574)',
                        },
                      }}
                    >
                      <Box
                        sx={{
                          position: 'relative',
                          height: { xs: 54, sm: 66, md: 82 },
                          overflow: 'hidden',
                        }}
                      >
                        <AnimatePresence initial={false}>
                          <Box
                            component={motion.div}
                            key={`${item.id}-${item.text}`}
                            initial={digitInitial}
                            animate={{ y: 0, opacity: 1 }}
                            exit={digitExit}
                            transition={digitTransition}
                            sx={{
                              position: 'absolute',
                              inset: 0,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <Typography
                              component="span"
                              sx={{
                                fontFamily: '"Cormorant Garamond", serif',
                                fontWeight: 600,
                                fontVariantNumeric: 'tabular-nums',
                                fontSize: { xs: '2.3rem', sm: '2.7rem', md: '3.3rem' },
                                lineHeight: 1,
                                color:
                                  item.id === 'seconds'
                                    ? 'primary.dark'
                                    : 'secondary.dark',
                              }}
                            >
                              {item.text}
                            </Typography>
                          </Box>
                        </AnimatePresence>
                      </Box>

                      <Typography
                        sx={{
                          mt: 0.75,
                          color: 'text.secondary',
                          fontSize: { xs: '0.78rem', md: '0.9rem' },
                          letterSpacing: '0.04em',
                        }}
                      >
                        {item.label}
                      </Typography>

                      <Box
                        aria-hidden
                        sx={{
                          mt: 1.25,
                          height: 3,
                          borderRadius: 999,
                          background: 'rgba(139,115,85,0.14)',
                          overflow: 'hidden',
                        }}
                      >
                        <Box
                          component={motion.div}
                          animate={{ width: `${item.ratio * 100}%` }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.4,
                            ease: 'linear',
                          }}
                          sx={{
                            height: '100%',
                            borderRadius: 999,
                            background:
                              'linear-gradient(90deg, #e8c9c9 0%, #d4a574 60%, #b8935f 100%)',
                          }}
                        />
                      </Box>
                    </Paper>
                  </Box>
                ))}
              </Box>

              <Box sx={{ mt: { xs: 3.5, md: 4.5 } }}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 1,
                    mb: 1,
                  }}
                >
                  <Typography
                    sx={{
                      color: 'text.secondary',
                      fontSize: { xs: '0.68rem', sm: '0.75rem' },
                    }}
                  >
                    Приглашение отправлено
                  </Typography>

                  <Typography
                    sx={{
                      color: 'primary.dark',
                      fontWeight: 600,
                      fontVariantNumeric: 'tabular-nums',
                      fontSize: { xs: '0.75rem', sm: '0.85rem' },
                    }}
                  >
                    {percent === null ? '—' : `${percent}%`}
                  </Typography>

                  <Typography
                    sx={{
                      color: 'text.secondary',
                      fontSize: { xs: '0.68rem', sm: '0.75rem' },
                    }}
                  >
                    Наш день
                  </Typography>
                </Box>

                <Box
                  sx={{
                    position: 'relative',
                    height: 8,
                    borderRadius: 999,
                    background: 'rgba(139,115,85,0.14)',
                    border: '1px solid rgba(212,165,116,0.28)',
                    overflow: 'hidden',
                  }}
                >
                  <Box
                    component={motion.div}
                    animate={{ width: `${progress * 100}%` }}
                    transition={{ duration: reduceMotion ? 0 : 0.6, ease: EASE }}
                    sx={{
                      position: 'relative',
                      height: '100%',
                      borderRadius: 999,
                      overflow: 'hidden',
                      background:
                        'linear-gradient(90deg, #e8c9c9 0%, #d4a574 42%, #c9a961 72%, #8b7355 100%)',
                    }}
                  >
                    {!reduceMotion && (
                      <Box
                        component={motion.div}
                        animate={{ x: ['-140%', '340%'] }}
                        transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
                        sx={{
                          position: 'absolute',
                          top: 0,
                          bottom: 0,
                          width: '38%',
                          background:
                            'linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent)',
                        }}
                      />
                    )}
                  </Box>
                </Box>
              </Box>
            </>
          )}

          {phase === 'today' && (
            <Box
              sx={{
                position: 'relative',
                overflow: 'hidden',
                textAlign: 'center',
                py: { xs: 4, md: 5 },
                px: 2,
                borderRadius: '22px',
                background:
                  'linear-gradient(160deg, rgba(255,255,255,0.95) 0%, rgba(247,231,206,0.85) 100%)',
                border: '1px solid rgba(201,169,97,0.45)',
              }}
            >
              {!reduceMotion &&
                SPARKS.map((spark) => (
                  <Box
                    key={spark.left}
                    component={motion.div}
                    aria-hidden
                    initial={{ opacity: 0, y: 0 }}
                    animate={{ opacity: [0, 1, 0], y: [-10, -90] }}
                    transition={{
                      duration: 3.2,
                      delay: spark.delay,
                      repeat: Infinity,
                      ease: 'easeOut',
                    }}
                    sx={{
                      position: 'absolute',
                      bottom: 12,
                      left: spark.left,
                      width: spark.size,
                      height: spark.size,
                      borderRadius: '50%',
                      background: spark.color,
                      pointerEvents: 'none',
                    }}
                  />
                ))}

              <Typography sx={{ fontSize: '2.6rem', lineHeight: 1, mb: 1.5 }}>
                💍
              </Typography>

              <Typography
                variant="h3"
                sx={{
                  color: 'primary.dark',
                  fontSize: { xs: '1.6rem', md: '2rem' },
                  mb: 1,
                }}
              >
                Этот день настал!
              </Typography>

              <Typography sx={{ color: 'text.secondary' }}>
                Спасибо, что вы с нами в этот особенный день.
              </Typography>
            </Box>
          )}

          {phase === 'past' && (
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                gap: { xs: 2, sm: 2.5 },
                alignItems: { xs: 'flex-start', sm: 'center' },
                p: { xs: 2.5, md: 3.5 },
                borderRadius: '22px',
                background:
                  'linear-gradient(160deg, rgba(255,255,255,0.95) 0%, rgba(247,231,206,0.8) 100%)',
                border: '1px solid rgba(194,112,63,0.45)',
              }}
            >
              <Box
                sx={{
                  flexShrink: 0,
                  width: 52,
                  height: 52,
                  borderRadius: '50%',
                  display: 'grid',
                  placeItems: 'center',
                  background: 'rgba(194,112,63,0.14)',
                  border: '1px solid rgba(194,112,63,0.35)',
                }}
              >
                <EventBusyIcon sx={{ color: '#c2703f' }} />
              </Box>

              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography
                  variant="h3"
                  sx={{
                    color: '#a8552a',
                    fontSize: { xs: '1.35rem', md: '1.6rem' },
                    mb: 0.75,
                  }}
                >
                  Указанная дата уже прошла
                </Typography>

                <Typography sx={{ color: 'text.secondary', mb: 1.5 }}>
                  В приглашении стоит <strong>{dateLabel}</strong>. Отсчёт включится
                  автоматически, как только в файле <code>lib/content.js</code> будет
                  указана будущая дата.
                </Typography>

                <Box
                  component="code"
                  sx={{
                    display: 'inline-block',
                    px: 1.5,
                    py: 0.75,
                    borderRadius: '10px',
                    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                    fontSize: '0.82rem',
                    color: 'secondary.dark',
                    background: 'rgba(139,115,85,0.12)',
                    border: '1px solid rgba(212,165,116,0.35)',
                    wordBreak: 'break-all',
                  }}
                >
                  dateISO: &apos;2027-07-24T15:00:00+03:00&apos;
                </Box>
              </Box>
            </Box>
          )}

          {phase === 'invalid' && (
            <Box
              sx={{
                display: 'flex',
                gap: 2,
                alignItems: 'center',
                p: { xs: 2.5, md: 3.5 },
                borderRadius: '22px',
                background: 'rgba(255,255,255,0.92)',
                border: '1px solid rgba(178,58,58,0.4)',
              }}
            >
              <ErrorOutlineIcon sx={{ color: '#b23a3a', fontSize: 34 }} />
              <Box>
                <Typography sx={{ fontWeight: 600, color: '#8f2f2f', mb: 0.5 }}>
                  Некорректный формат даты
                </Typography>
                <Typography sx={{ color: 'text.secondary' }}>
                  Проверьте поле <code>dateISO</code> в <code>lib/content.js</code>.
                  Формат: <code>ГГГГ-ММ-ДДTЧЧ:ММ:СС+03:00</code>.
                </Typography>
              </Box>
            </Box>
          )}

          <Box
            sx={{
              mt: { xs: 3.5, md: 4.5 },
              display: 'flex',
              flexWrap: 'wrap',
              gap: 1.5,
              justifyContent: 'center',
            }}
          >
            <Button
              type="button"
              onClick={handleCalendarDownload}
              disabled={phase === 'invalid'}
              startIcon={
                calendarSaved ? <CheckCircleOutlineIcon /> : <EventIcon />
              }
              sx={{
                px: { xs: 2.5, md: 3.5 },
                color: '#ffffff',
                background: calendarSaved
                  ? 'linear-gradient(135deg, #6f8f6a 0%, #55704f 100%)'
                  : 'linear-gradient(135deg, #d4a574 0%, #b8935f 100%)',
                boxShadow: '0 12px 28px rgba(184,147,95,0.32)',
                '&:hover': {
                  background: calendarSaved
                    ? 'linear-gradient(135deg, #55704f 0%, #44593f 100%)'
                    : 'linear-gradient(135deg, #b8935f 0%, #8b7355 100%)',
                  boxShadow: '0 16px 34px rgba(139,115,85,0.36)',
                },
                '&.Mui-disabled': {
                  color: 'rgba(74,74,74,0.4)',
                  background: 'rgba(139,115,85,0.16)',
                  boxShadow: 'none',
                },
              }}
            >
              {calendarSaved ? 'Файл сохранён' : 'Добавить в календарь'}
            </Button>

            <Button
              type="button"
              onClick={handleScrollToRsvp}
              startIcon={<FavoriteBorderIcon />}
              variant="outlined"
              sx={{
                px: { xs: 2.5, md: 3.5 },
                color: 'secondary.dark',
                borderColor: 'rgba(139,115,85,0.55)',
                background: 'rgba(255,255,255,0.6)',
                '&:hover': {
                  borderColor: 'secondary.main',
                  background: 'rgba(255,255,255,0.9)',
                },
              }}
            >
              Заполнить анкету
            </Button>
          </Box>

          <Typography
            align="center"
            sx={{
              mt: 2,
              color: 'text.secondary',
              fontSize: '0.75rem',
              opacity: 0.85,
            }}
          >
            Файл .ics открывается в Google, Apple и Outlook календарях — с напоминанием за день.
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
}