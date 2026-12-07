import fs from 'fs';
import path from 'path';

// Свои фоны, которые доступны всем гостям сразу.
// Положите файлы в public/images/backgrounds/ — они появятся в списке выбора.
// Поддерживаются jpg, jpeg, png, webp, avif, gif, svg.
// Подпись берётся из имени файла: "01-Мрамор.jpg" → "Мрамор".
// Список читается на этапе сборки, поэтому файлы должны быть в проекте
// до выполнения npm run build.

const ALLOWED_EXTENSIONS = new Set([
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.avif',
  '.gif',
  '.svg',
]);

function toName(fileName) {
  const base = fileName.replace(/\.[^.]+$/, '');
  const cleaned = base
    .replace(/^\d+[\s._-]*/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleaned) return 'Свой фон';
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

export function readBackgroundImages() {
  try {
    const directory = path.join(process.cwd(), 'public', 'images', 'backgrounds');

    if (!fs.existsSync(directory)) return [];

    return fs
      .readdirSync(directory, { withFileTypes: true })
      .filter(
        (entry) =>
          entry.isFile() &&
          ALLOWED_EXTENSIONS.has(path.extname(entry.name).toLowerCase())
      )
      .map((entry) => entry.name)
      .sort((a, b) =>
        a.localeCompare(b, 'ru', { numeric: true, sensitivity: 'base' })
      )
      .map((fileName) => ({
        src: `/images/backgrounds/${encodeURIComponent(fileName)}`,
        name: toName(fileName),
      }));
  } catch (error) {
    return [];
  }
}