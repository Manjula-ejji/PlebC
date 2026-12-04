import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { sendChatEmail } from './sendChatEmail.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = Number(process.env.PORT || 3001);

app.use(express.json({ limit: '64kb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    emailConfigured: Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS),
  });
});

app.post('/api/chat-notify', async (req, res) => {
  try {
    const result = await sendChatEmail(req.body);
    res.status(200).json(result);
  } catch (err) {
    const status = err.statusCode || 500;
    console.error('Chat email error:', err.message);
    res.status(status).json({
      ok: false,
      error: err.message || 'Unable to send email notification.',
    });
  }
});

// Serve built frontend if dist exists
const distDir = path.resolve(__dirname, '../dist');
app.use(express.static(distDir));
app.get('/{*splat}', (req, res, next) => {
  if (req.path.startsWith('/api/')) return next();
  res.sendFile(path.join(distDir, 'index.html'), (err) => {
    if (err) next();
  });
});

app.listen(port, () => {
  console.log(`PlebC API server listening on http://localhost:${port}`);
});
