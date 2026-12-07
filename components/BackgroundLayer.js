import { useMemo } from 'react';
import { Box } from '@mui/material';

import { useBackground } from './BackgroundProvider';
import { buildBackgroundStyle } from '../lib/backgrounds';

export default function BackgroundLayer() {
  const { preset, settings } = useBackground();

  const fullStyle = useMemo(() => buildBackgroundStyle(preset), [preset]);
  const patternOnlyStyle = useMemo(
    () => buildBackgroundStyle(preset, { includeBase: false }),
    [preset]
  );

  const hasCustom = settings.source === 'custom' && Boolean(settings.customSrc);
  const veil = settings.veil;

  return (
    <Box
      aria-hidden
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          ...fullStyle,
        }}
      />

      {hasCustom && (
        <>
          <Box
            component="img"
            src={settings.customSrc}
            alt=""
            decoding="async"
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              transform: 'scale(1.08)',
              filter: settings.blur > 0 ? `blur(${settings.blur}px)` : 'none',
              transition: 'filter 0.35s ease',
            }}
          />

          {settings.patternOverPhoto && (
            <Box
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                opacity: 0.5,
                ...patternOnlyStyle,
              }}
            />
          )}
        </>
      )}

      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `linear-gradient(180deg, rgba(253,250,246,${veil}) 0%, rgba(247,236,222,${veil}) 55%, rgba(240,226,208,${veil}) 100%)`,
          transition: 'background 0.35s ease',
        }}
      />

      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            'radial-gradient(circle at 50% -10%, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0) 55%), radial-gradient(circle at 50% 110%, rgba(139,115,85,0.14) 0%, rgba(139,115,85,0) 55%)',
        }}
      />
    </Box>
  );
}