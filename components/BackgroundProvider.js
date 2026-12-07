import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { BACKGROUND_PRESETS, getPreset } from '../lib/backgrounds';

export const STORAGE_KEY = 'wedding-background-v1';

export const DEFAULT_SETTINGS = {
  source: 'preset',
  presetId: 'blush-veil',
  customSrc: '',
  customName: '',
  veil: 0.34,
  blur: 0,
  patternOverPhoto: true,
};

const SAFE_PRESET = {
  id: 'blush-veil',
  name: 'Пудровая вуаль',
  hint: 'Нежный шёлк и жемчужная россыпь',
  base: 'linear-gradient(165deg, #fdf8f5 0%, #f7e6e0 48%, #f1ddca 100%)',
  layers: [],
};

export const BackgroundContext = createContext(null);

export function useBackground() {
  const context = useContext(BackgroundContext);

  if (!context) {
    throw new Error('useBackground должен использоваться внутри BackgroundProvider');
  }

  return context;
}

function clamp(value, min, max, fallback) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.min(max, Math.max(min, number));
}

function resolvePresetList() {
  return Array.isArray(BACKGROUND_PRESETS) && BACKGROUND_PRESETS.length > 0
    ? BACKGROUND_PRESETS
    : [SAFE_PRESET];
}

export function normalizeSettings(raw) {
  const presetIds = resolvePresetList().map((preset) => preset.id);
  const fallbackId = presetIds[0] || DEFAULT_SETTINGS.presetId;

  const customSrc = typeof raw?.customSrc === 'string' ? raw.customSrc : '';
  const source = raw?.source === 'custom' && customSrc ? 'custom' : 'preset';

  return {
    source,
    presetId: presetIds.includes(raw?.presetId) ? raw.presetId : fallbackId,
    customSrc,
    customName:
      typeof raw?.customName === 'string' && raw.customName
        ? raw.customName.slice(0, 120)
        : 'Своё изображение',
    veil: clamp(raw?.veil, 0, 0.92, DEFAULT_SETTINGS.veil),
    blur: clamp(raw?.blur, 0, 14, DEFAULT_SETTINGS.blur),
    patternOverPhoto: raw?.patternOverPhoto !== false,
  };
}

export function readImageFile(file, maxSide = 1920, quality = 0.85) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error('Файл не выбран.'));
      return;
    }

    if (!String(file.type).startsWith('image/')) {
      reject(new Error('Выберите файл изображения: jpg, png, webp, avif или svg.'));
      return;
    }

    const reader = new FileReader();

    reader.onerror = () => reject(new Error('Не удалось прочитать файл.'));

    reader.onload = () => {
      const dataUrl = String(reader.result || '');

      if (file.type === 'image/svg+xml') {
        resolve(dataUrl);
        return;
      }

      const image = new window.Image();

      image.onload = () => {
        try {
          const scale = Math.min(
            1,
            maxSide / Math.max(image.width || maxSide, image.height || maxSide)
          );
          const width = Math.max(1, Math.round((image.width || maxSide) * scale));
          const height = Math.max(1, Math.round((image.height || maxSide) * scale));

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;

          const context = canvas.getContext('2d');
          if (!context) {
            resolve(dataUrl);
            return;
          }

          context.drawImage(image, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', quality));
        } catch (error) {
          resolve(dataUrl);
        }
      };

      image.onerror = () =>
        reject(new Error('Изображение повреждено или не поддерживается.'));

      image.src = dataUrl;
    };

    reader.readAsDataURL(file);
  });
}

export default function BackgroundProvider({ discovered = [], children }) {
  const presetList = useMemo(() => resolvePresetList(), []);

  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [ready, setReady] = useState(false);
  const [storageWarning, setStorageWarning] = useState('');

  const current = settings || DEFAULT_SETTINGS;

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setSettings(normalizeSettings(JSON.parse(stored)));
      }
    } catch (error) {
      setSettings(DEFAULT_SETTINGS);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
      setStorageWarning('');
    } catch (error) {
      setStorageWarning(
        'Браузер не позволил сохранить фон: изображение слишком большое. Фон применён, но после перезагрузки страницы сбросится. Используйте ссылку или файл из public/images/backgrounds/.'
      );
    }
  }, [current, ready]);

  const applyPreset = useCallback((presetId) => {
    setSettings((previous) => ({
      ...(previous || DEFAULT_SETTINGS),
      source: 'preset',
      presetId,
    }));
  }, []);

  const applyCustom = useCallback((payload) => {
    const src = String(payload?.src || '').trim();
    if (!src) return;

    setSettings((previous) => {
      const base = previous || DEFAULT_SETTINGS;

      return {
        ...base,
        source: 'custom',
        customSrc: src,
        customName: String(payload?.name || 'Своё изображение').slice(0, 120),
        veil: base.veil < 0.5 ? 0.62 : base.veil,
      };
    });
  }, []);

  const removeCustom = useCallback(() => {
    setSettings((previous) => ({
      ...(previous || DEFAULT_SETTINGS),
      source: 'preset',
      customSrc: '',
      customName: '',
    }));
  }, []);

  const setVeil = useCallback((value) => {
    setSettings((previous) => ({
      ...(previous || DEFAULT_SETTINGS),
      veil: clamp(value, 0, 0.92, DEFAULT_SETTINGS.veil),
    }));
  }, []);

  const setBlur = useCallback((value) => {
    setSettings((previous) => ({
      ...(previous || DEFAULT_SETTINGS),
      blur: clamp(value, 0, 14, DEFAULT_SETTINGS.blur),
    }));
  }, []);

  const setPatternOverPhoto = useCallback((value) => {
    setSettings((previous) => ({
      ...(previous || DEFAULT_SETTINGS),
      patternOverPhoto: Boolean(value),
    }));
  }, []);

  const reset = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
  }, []);

  const preset = useMemo(() => {
    const found =
      typeof getPreset === 'function' ? getPreset(current.presetId) : null;

    return (
      found ||
      presetList.find((item) => item.id === current.presetId) ||
      presetList[0] ||
      SAFE_PRESET
    );
  }, [current.presetId, presetList]);

  const value = useMemo(
    () => ({
      settings: current,
      preset,
      presets: presetList,
      discovered: Array.isArray(discovered) ? discovered : [],
      ready,
      storageWarning,
      applyPreset,
      applyCustom,
      removeCustom,
      setVeil,
      setBlur,
      setPatternOverPhoto,
      reset,
    }),
    [
      current,
      preset,
      presetList,
      discovered,
      ready,
      storageWarning,
      applyPreset,
      applyCustom,
      removeCustom,
      setVeil,
      setBlur,
      setPatternOverPhoto,
      reset,
    ]
  );

  return (
    <BackgroundContext.Provider value={value}>
      {children}
    </BackgroundContext.Provider>
  );
}