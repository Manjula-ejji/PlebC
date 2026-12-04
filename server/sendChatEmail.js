import nodemailer from 'nodemailer';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function validateChatPayload(payload) {
  if (!payload || typeof payload !== 'object') {
    return { valid: false, error: 'Invalid request body.' };
  }

  const name = typeof payload.name === 'string' ? payload.name.trim() : '';
  const email = typeof payload.email === 'string' ? payload.email.trim() : '';
  const type = payload.type === 'message' ? 'message' : 'enquiry';
  const message = typeof payload.message === 'string' ? payload.message.trim() : '';

  if (name.length < 2 || name.length > 120) {
    return { valid: false, error: 'Please enter a valid name (at least 2 characters).' };
  }
  if (!EMAIL_RE.test(email) || email.length > 180) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  if (type === 'message' && (!message || message.length > 2000)) {
    return { valid: false, error: 'Please enter a valid message.' };
  }

  return { valid: true, data: { name, email, type, message } };
}

export async function sendChatEmail(payload) {
  const check = validateChatPayload(payload);
  if (!check.valid) {
    const err = new Error(check.error);
    err.statusCode = 400;
    throw err;
  }

  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_SECURE,
    SMTP_USER,
    SMTP_PASS,
    SMTP_FROM,
    NOTIFY_TO,
    CONTACT_RECIPIENT,
  } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    const err = new Error(
      'Email service is not configured. Please set SMTP_HOST, SMTP_USER, and SMTP_PASS environment variables.'
    );
    err.statusCode = 503;
    throw err;
  }

  const port = Number(SMTP_PORT || 465);
  const secure = SMTP_SECURE !== undefined ? SMTP_SECURE === 'true' : port === 465;
  const recipient = NOTIFY_TO || CONTACT_RECIPIENT || 'plebcinnovations@gmail.com';
  const fromAddress = SMTP_FROM || `"PlebC Website Chat" <${SMTP_USER}>`;

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });

  const { name, email, type, message } = check.data;
  const submittedAt = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'medium',
  });

  const subject =
    type === 'message'
      ? `New Chat Message from ${name} – PlebC Website Chat`
      : 'New Customer Enquiry – PlebC Website Chat';

  const textLines = [
    type === 'message'
      ? 'A visitor sent a follow-up message in the PlebC website chat.'
      : 'A visitor submitted their contact details in the PlebC website chat.',
    '',
    `Visitor Name: ${name}`,
    `Visitor Email: ${email}`,
    `Submitted At: ${submittedAt} (IST)`,
    'Website Source: PlebC',
  ];

  if (message) {
    textLines.push('', 'Message:', message);
  }

  const html = `
    <div style="font-family: Inter, Arial, sans-serif; color: #221e36; max-width: 600px; margin: 0 auto; border: 1px solid #dfdbe4; border-radius: 12px; overflow: hidden;">
      <div style="background: #5c2d91; color: #ffffff; padding: 18px 24px;">
        <h2 style="margin: 0; font-size: 18px; font-weight: 600;">${escapeHtml(subject)}</h2>
      </div>
      <div style="padding: 22px 24px; background: #ffffff;">
        <p style="margin: 0 0 16px; font-size: 14px; color: #595463;">
          ${
            type === 'message'
              ? 'A visitor sent a follow-up message through the PlebC website chat:'
              : 'A visitor submitted their contact details through the PlebC website chat:'
          }
        </p>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; color: #595463; width: 140px;"><strong>Visitor Name:</strong></td>
            <td style="padding: 8px 0; color: #221e36;">${escapeHtml(name)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #595463;"><strong>Visitor Email:</strong></td>
            <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #68408e;">${escapeHtml(email)}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #595463;"><strong>Date &amp; Time:</strong></td>
            <td style="padding: 8px 0; color: #221e36;">${escapeHtml(submittedAt)} (IST)</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #595463;"><strong>Website Source:</strong></td>
            <td style="padding: 8px 0; color: #221e36;">PlebC</td>
          </tr>
        </table>
        ${
          message
            ? `<div style="margin-top: 16px; padding: 14px 16px; background: #f3eef9; border-left: 3px solid #68408e; border-radius: 6px;">
                <strong style="display: block; font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; color: #68408e; margin-bottom: 6px;">Message</strong>
                <p style="margin: 0; font-size: 14px; line-height: 1.5; white-space: pre-wrap;">${escapeHtml(message)}</p>
              </div>`
            : ''
        }
      </div>
    </div>
  `;

  const info = await transporter.sendMail({
    from: fromAddress,
    to: recipient,
    replyTo: `${name} <${email}>`,
    subject,
    text: textLines.join('\n'),
    html,
  });

  if (!info.accepted || info.accepted.length === 0) {
    const err = new Error('Email was not accepted for delivery by the mail server.');
    err.statusCode = 502;
    throw err;
  }

  return { ok: true, messageId: info.messageId };
}
