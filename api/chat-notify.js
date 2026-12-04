import { sendChatEmail } from '../server/sendChatEmail.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const result = await sendChatEmail(body);
    return res.status(200).json(result);
  } catch (err) {
    const status = err.statusCode || 500;
    console.error('Chat notify handler error:', err.message);
    return res.status(status).json({
      ok: false,
      error: err.message || 'Unable to send email notification.',
    });
  }
}
