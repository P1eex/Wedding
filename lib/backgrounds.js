// Каталог фонов оформления.
// Каждый фон — базовый градиент + набор повторяющихся SVG-узоров.
// Узоры встроены в код (data URI), поэтому работают без внешних файлов.

const svgUrl = (markup) =>
  `url("data:image/svg+xml,${encodeURIComponent(markup)}")`;

const GRAIN = svgUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="160" height="160" filter="url(#g)" opacity="0.055"/></svg>`
);

const SILK = svgUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"><g fill="none" stroke="#c98f8f" stroke-opacity="0.17" stroke-width="1"><path d="M-6 6 L6 -6"/><path d="M0 24 L24 0"/><path d="M18 30 L30 18"/></g></svg>`
);

const PEARLS = svgUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28"><circle cx="14" cy="14" r="1.7" fill="#c9a961" fill-opacity="0.3"/><circle cx="0" cy="0" r="1.2" fill="#c98f8f" fill-opacity="0.22"/><circle cx="28" cy="28" r="1.2" fill="#c98f8f" fill-opacity="0.22"/><circle cx="28" cy="0" r="1.2" fill="#c98f8f" fill-opacity="0.22"/><circle cx="0" cy="28" r="1.2" fill="#c98f8f" fill-opacity="0.22"/></svg>`
);

const BOTANY = svgUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" width="150" height="150"><g stroke="#c9a961" stroke-opacity="0.34" fill="none" stroke-width="1.3" stroke-linecap="round"><path d="M75 140 C79 104 79 66 75 20"/></g><g fill="#c9a961" fill-opacity="0.17"><ellipse cx="59" cy="112" rx="14" ry="6" transform="rotate(-28 59 112)"/><ellipse cx="92" cy="100" rx="14" ry="6" transform="rotate(28 92 100)"/><ellipse cx="58" cy="82" rx="13" ry="5.5" transform="rotate(-30 58 82)"/><ellipse cx="93" cy="70" rx="13" ry="5.5" transform="rotate(30 93 70)"/><ellipse cx="60" cy="52" rx="11" ry="5" transform="rotate(-32 60 52)"/><ellipse cx="90" cy="40" rx="11" ry="5" transform="rotate(32 90 40)"/><ellipse cx="75" cy="22" rx="6" ry="10"/></g><g fill="#8b7355" fill-opacity="0.1"><circle cx="20" cy="34" r="2"/><circle cx="130" cy="118" r="2"/></g></svg>`
);

const DAMASK = svgUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><path d="M60 16 C74 32 87 42 87 57 C87 73 72 83 60 106 C48 83 33 73 33 57 C33 42 46 32 60 16 Z" fill="#8b7355" fill-opacity="0.09"/><path d="M60 30 C68 40 76 47 76 57 C76 67 68 74 60 88 C52 74 44 67 44 57 C44 47 52 40 60 30 Z" fill="#c9a961" fill-opacity="0.13"/><circle cx="60" cy="57" r="6" fill="#faf7f2" fill-opacity="0.5"/><g fill="#8b7355" fill-opacity="0.1"><path d="M0 0 C6 8 6 14 0 22 C-6 14 -6 8 0 0 Z"/><path d="M120 0 C126 8 126 14 120 22 C114 14 114 8 120 0 Z"/><path d="M0 120 C6 112 6 106 0 98 C-6 106 -6 112 0 120 Z"/><path d="M120 120 C126 112 126 106 120 98 C114 106 114 112 120 120 Z"/></g></svg>`
);

const DECO = svgUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><g fill="none" stroke="#c9a961" stroke-opacity="0.3" stroke-width="1.2"><path d="M0 80 A40 40 0 0 1 80 80"/><path d="M10 80 A30 30 0 0 1 70 80"/><path d="M20 80 A20 20 0 0 1 60 80"/><path d="M30 80 A10 10 0 0 1 50 80"/></g><g stroke="#8b7355" stroke-opacity="0.12" stroke-width="1"><path d="M0 0 L0 80"/><path d="M80 0 L80 80"/></g><circle cx="40" cy="80" r="2.4" fill="#c9a961" fill-opacity="0.35"/></svg>`
);

const RINGS = svgUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><g fill="none" stroke="#c9a961" stroke-opacity="0.3" stroke-width="1.5"><circle cx="50" cy="60" r="21"/><circle cx="74" cy="60" r="21"/></g><g fill="#c98f8f" fill-opacity="0.2"><circle cx="0" cy="0" r="2.2"/><circle cx="120" cy="0" r="2.2"/><circle cx="0" cy="120" r="2.2"/><circle cx="120" cy="120" r="2.2"/><circle cx="60" cy="12" r="1.6"/><circle cx="60" cy="108" r="1.6"/></g></svg>`
);

const SPARKLE = svgUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" width="150" height="150"><g fill="#c9a961" fill-opacity="0.4"><path d="M34 26 l3.5 10 10 3.5 -10 3.5 -3.5 10 -3.5 -10 -10 -3.5 10 -3.5 z"/><path d="M112 78 l3 9 9 3 -9 3 -3 9 -3 -9 -9 -3 9 -3 z"/><path d="M62 118 l2.6 8 8 2.6 -8 2.6 -2.6 8 -2.6 -8 -8 -2.6 8 -2.6 z"/></g><g fill="#8b7355" fill-opacity="0.18"><circle cx="120" cy="24" r="1.8"/><circle cx="20" cy="92" r="1.8"/><circle cx="92" cy="44" r="1.4"/><circle cx="44" cy="72" r="1.4"/></g></svg>`
);

const LEAF = svgUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><g fill="none" stroke="#6f8f6a" stroke-opacity="0.32" stroke-width="1.3" stroke-linecap="round"><path d="M20 100 C40 84 52 62 54 34"/><path d="M54 34 C36 40 24 56 20 76"/><path d="M54 34 C70 44 76 62 74 82"/><path d="M86 108 C98 92 104 74 104 54"/></g><g fill="#6f8f6a" fill-opacity="0.13"><ellipse cx="38" cy="62" rx="11" ry="5" transform="rotate(-40 38 62)"/><ellipse cx="66" cy="58" rx="11" ry="5" transform="rotate(38 66 58)"/><ellipse cx="96" cy="82" rx="9" ry="4.4" transform="rotate(-34 96 82)"/></g></svg>`
);

const LATTICE = svgUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" width="90" height="90"><g fill="none" stroke="#b8935f" stroke-opacity="0.2" stroke-width="1"><path d="M0 45 L45 0 L90 45 L45 90 Z"/><path d="M45 0 L45 90"/><path d="M0 45 L90 45"/></g><circle cx="45" cy="45" r="2.2" fill="#c9a961" fill-opacity="0.3"/></svg>`
);

const grainLayer = { image: GRAIN, size: '160px 160px' };

export const BACKGROUND_PRESETS = [
  {
    id: 'blush-veil',
    name: 'Пудровая вуаль',
    hint: 'Нежный шёлк и жемчужная россыпь',
    base: 'linear-gradient(165deg, #fdf8f5 0%, #f7e6e0 48%, #f1ddca 100%)',
    layers: [
      { image: SILK, size: '24px 24px' },
      { image: PEARLS, size: '28px 28px' },
      grainLayer,
    ],
  },
  {
    id: 'golden-botany',
    name: 'Золотая ботаника',
    hint: 'Веточки и листья в золоте',
    base: 'linear-gradient(170deg, #fdfaf4 0%, #f7e7ce 55%, #efdcc0 100%)',
    layers: [
      { image: BOTANY, size: '150px 150px' },
      { image: PEARLS, size: '56px 56px' },
      grainLayer,
    ],
  },
  {
    id: 'damask',
    name: 'Дамаск',
    hint: 'Классический орнамент',
    base: 'linear-gradient(160deg, #faf6ef 0%, #f2e3cd 50%, #e8d5ba 100%)',
    layers: [
      { image: DAMASK, size: '120px 120px' },
      grainLayer,
    ],
  },
  {
    id: 'deco',
    name: 'Арт-деко',
    hint: 'Веерные арки и тонкие линии',
    base: 'linear-gradient(180deg, #fdf9f2 0%, #f6e8d2 60%, #eddcc0 100%)',
    layers: [
      { image: DECO, size: '80px 80px' },
      grainLayer,
    ],
  },
  {
    id: 'rings',
    name: 'Кольца',
    hint: 'Переплетённые обручальные кольца',
    base: 'linear-gradient(155deg, #fbf7f6 0%, #f3e7e4 45%, #ecdfcd 100%)',
    layers: [
      { image: RINGS, size: '120px 120px' },
      { image: SILK, size: '48px 48px' },
      grainLayer,
    ],
  },
  {
    id: 'watercolor',
    name: 'Акварель',
    hint: 'Мягкие разводы пудры и золота',
    base: 'linear-gradient(160deg, #fdf9f6 0%, #f6ece2 55%, #f0e2d2 100%)',
    layers: [
      {
        image:
          'radial-gradient(circle at 18% 22%, rgba(232,201,201,0.55) 0%, rgba(232,201,201,0) 42%)',
        size: 'cover',
        repeat: 'no-repeat',
        position: 'center',
      },
      {
        image:
          'radial-gradient(circle at 82% 18%, rgba(201,169,97,0.34) 0%, rgba(201,169,97,0) 40%)',
        size: 'cover',
        repeat: 'no-repeat',
        position: 'center',
      },
      {
        image:
          'radial-gradient(circle at 70% 78%, rgba(212,165,116,0.38) 0%, rgba(212,165,116,0) 45%)',
        size: 'cover',
        repeat: 'no-repeat',
        position: 'center',
      },
      {
        image:
          'radial-gradient(circle at 24% 84%, rgba(139,115,85,0.22) 0%, rgba(139,115,85,0) 42%)',
        size: 'cover',
        repeat: 'no-repeat',
        position: 'center',
      },
      grainLayer,
    ],
  },
  {
    id: 'sage-garden',
    name: 'Шалфейный сад',
    hint: 'Прохладная зелень и лён',
    base: 'linear-gradient(165deg, #f8f9f4 0%, #ecefe3 50%, #e6ddcb 100%)',
    layers: [
      { image: LEAF, size: '120px 120px' },
      { image: PEARLS, size: '60px 60px' },
      grainLayer,
    ],
  },
  {
    id: 'evening-lights',
    name: 'Вечерние огни',
    hint: 'Тёплый песок и золотые искры',
    base: 'linear-gradient(170deg, #f6ead8 0%, #ecd9bd 52%, #e2caa8 100%)',
    layers: [
      { image: LATTICE, size: '90px 90px' },
      { image: SPARKLE, size: '150px 150px' },
      grainLayer,
    ],
  },
];

export function getPreset(presetId) {
  return (
    BACKGROUND_PRESETS.find((preset) => preset.id === presetId) ||
    BACKGROUND_PRESETS[0]
  );
}

export function buildBackgroundStyle(preset, options = {}) {
  const { includeBase = true } = options;

  const images = preset.layers.map((layer) => layer.image);
  const sizes = preset.layers.map((layer) => layer.size);
  const repeats = preset.layers.map((layer) => layer.repeat || 'repeat');
  const positions = preset.layers.map((layer) => layer.position || '0 0');

  if (includeBase) {
    images.push(preset.base);
    sizes.push('cover');
    repeats.push('no-repeat');
    positions.push('center');
  }

  return {
    backgroundImage: images.join(', '),
    backgroundSize: sizes.join(', '),
    backgroundRepeat: repeats.join(', '),
    backgroundPosition: positions.join(', '),
  };
}