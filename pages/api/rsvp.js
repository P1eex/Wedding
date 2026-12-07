import fs from 'fs/promises';
import path from 'path';

const ALLOWED_ATTENDANCE = ['yes', 'no', 'maybe'];

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '100kb',
    },
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({
      ok: false,
      error: 'Метод не поддерживается.',
    });
  }

  const body = req.body || {};

  const guestNames = String(body.guestNames || '').trim().slice(0, 500);
  const attendance = String(body.attendance || '').trim();
  const allergies = String(body.allergies || '').slice(0, 1000);
  const wishes = String(body.wishes || '').slice(0, 1000);

  const drinks = Array.isArray(body.drinks)
    ? body.drinks
        .map((item) => String(item).trim().slice(0, 100))
        .filter(Boolean)
        .slice(0, 40)
    : [];

  if (guestNames.length < 2) {
    return res.status(400).json({
      ok: false,
      error: 'Укажите имена всех гостей, которые будут присутствовать.',
    });
  }

  if (!ALLOWED_ATTENDANCE.includes(attendance)) {
    return res.status(400).json({
      ok: false,
      error: 'Выберите вариант присутствия.',
    });
  }

  // Разбираем строку на список гостей.
  // Поддерживаем разделители: запятая, точка с запятой, «и», «&».
  const guestNamesList = guestNames
    .split(/,|;|\sи\s|\s&\s/i)
    .map((name) => name.trim())
    .filter(Boolean)
    .slice(0, 30);

  const record = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    guestNames,
    guestNamesList,
    guestCount: guestNamesList.length || 1,
    attendance,
    drinks,
    drinksCount: drinks.length,
    allergies,
    wishes,
  };

  console.log('Получена анкета гостя:', record);

  try {
    const dataDir = path.join(process.cwd(), 'data');
    const filePath = path.join(dataDir, 'rsvps.jsonl');

    await fs.mkdir(dataDir, { recursive: true });
    await fs.appendFile(filePath, `${JSON.stringify(record)}\n`, 'utf8');
  } catch (error) {
    console.error('Не удалось сохранить анкету в файл:', error);
  }

  return res.status(200).json({
    ok: true,
    message: 'Анкета успешно получена.',
  });
}