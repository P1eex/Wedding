import fs from 'fs';
import path from 'path';

// Изображения дресс-кода подхватываются автоматически из папок:
//   public/images/dresscode/women/   — образы для дам
//   public/images/dresscode/men/     — образы для мужчин
// Дополнительно поддерживаются файлы прямо в public/images/dresscode/
// с именами, начинающимися на women или men (women-1.jpg, men-2.jpeg).
//
// Поддерживаемые форматы: jpg, jpeg, png, webp, avif, gif, svg.
// Порядок — по имени файла (1.jpg, 2.jpg, 10.jpg сортируются корректно).
// Подпись берётся из имени файла: "1-Вечернее платье.jpg" → "Вечернее платье".
//
// Список читается на этапе сборки (getStaticProps), поэтому в production
// файлы должны лежать в репозитории до выполнения npm run build.

const ALLOWED_EXTENSIONS = new Set([
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.avif',
  '.gif',
  '.svg',
]);

const GROUPS = ['women', 'men'];

function getRootDir() {
  return path.join(process.cwd(), 'public', 'images', 'dresscode');
}

function toCaption(fileName) {
  const base = fileName.replace(/\.[^.]+$/, '');
  const cleaned = base
    .replace(/^\d+[\s._-]*/, '')
    .replace(/^(women|men)[\s._-]*/i, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleaned) return 'Образ';
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

function isImage(fileName) {
  return ALLOWED_EXTENSIONS.has(path.extname(fileName).toLowerCase());
}

function readDirectory(absoluteDir, urlPrefix) {
  try {
    if (!fs.existsSync(absoluteDir)) return [];

    return fs
      .readdirSync(absoluteDir, { withFileTypes: true })
      .filter((entry) => entry.isFile() && isImage(entry.name))
      .map((entry) => ({
        src: `${urlPrefix}/${encodeURIComponent(entry.name)}`,
        alt: toCaption(entry.name),
        caption: toCaption(entry.name),
      }));
  } catch (error) {
    return [];
  }
}

function readFlatDirectory(rootDir, group) {
  try {
    if (!fs.existsSync(rootDir)) return [];

    return fs
      .readdirSync(rootDir, { withFileTypes: true })
      .filter(
        (entry) =>
          entry.isFile() &&
          isImage(entry.name) &&
          entry.name.toLowerCase().startsWith(group)
      )
      .map((entry) => ({
        src: `/images/dresscode/${encodeURIComponent(entry.name)}`,
        alt: toCaption(entry.name),
        caption: toCaption(entry.name),
      }));
  } catch (error) {
    return [];
  }
}

function fileNameOf(src) {
  const last = src.split('/').pop() || '';
  try {
    return decodeURIComponent(last);
  } catch (error) {
    return last;
  }
}

function baseNameOf(src) {
  return fileNameOf(src).replace(/\.[^.]+$/, '').toLowerCase();
}

function collectGroup(rootDir, group) {
  const nested = readDirectory(
    path.join(rootDir, group),
    `/images/dresscode/${group}`
  );
  const flat = readFlatDirectory(rootDir, group);

  const byBase = new Map();

  [...nested, ...flat].forEach((item) => {
    const key = baseNameOf(item.src);
    const existing = byBase.get(key);

    if (!existing) {
      byBase.set(key, item);
      return;
    }

    const existingIsSvg = existing.src.toLowerCase().endsWith('.svg');
    const currentIsSvg = item.src.toLowerCase().endsWith('.svg');

    if (existingIsSvg && !currentIsSvg) {
      byBase.set(key, item);
    }
  });

  return Array.from(byBase.values()).sort((a, b) =>
    fileNameOf(a.src).localeCompare(fileNameOf(b.src), 'ru', {
      numeric: true,
      sensitivity: 'base',
    })
  );
}

export function readDressCodeImages() {
  const rootDir = getRootDir();

  return GROUPS.reduce((result, group) => {
    result[group] = collectGroup(rootDir, group);
    return result;
  }, {});
}