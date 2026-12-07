import nodemailer from 'nodemailer';

export const config = {
  api: { bodyParser: { sizeLimit: '100kb' } },
};

function createTransport() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) return null;

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ ok: false, error: 'Метод не поддерживается.' });
  }

  const transporter = createTransport();
  if (!transporter) {
    return res.status(500).json({ ok: false, error: 'Не настроена почта.' });
  }

  const body = req.body || {};

  const guestNames = String(body.guestNames || '').trim().slice(0, 500);
  const attendance = String(body.attendance || '').trim();
  const allergies = String(body.allergies || '').slice(0, 1000);
  const wishes = String(body.wishes || '').slice(0, 1000);
  const drinks = Array.isArray(body.drinks) ? body.drinks.join(', ') : '';

  if (!guestNames || !attendance) {
    return res.status(400).json({ ok: false, error: 'Заполните обязательные поля.' });
  }

  const attendanceText =
    attendance === 'yes' ? 'Да, будут' : attendance === 'no' ? 'Не смогут' : 'Не уверены';

  const html = `
    <h2>💌 Новая анкета на свадьбу</h2>
    <p><b>Гости:</b> ${guestNames}</p>
    <p><b>Присутствие:</b> ${attendanceText}</p>
    <p><b>Напитки:</b> ${drinks || '—'}</p>
    <p><b>Особенности питания:</b> ${allergies || '—'}</p>
    <p><b>Пожелания:</b> ${wishes || '—'}</p>
    <hr>
    <p style="color:#888">Получено: ${new Date().toLocaleString('ru-RU')}</p>
  `;

  try {
    await transporter.sendMail({
      from: `"Свадьба" <${process.env.SMTP_USER}>`,
      to: process.env.RSVP_EMAIL || process.env.SMTP_USER,
      subject: `Анкета на свадьбу: ${guestNames}`,
      html,
    });

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Ошибка отправки письма:', error);
    return res.status(500).json({ ok: false, error: 'Не удалось отправить ответ.' });
  }
}