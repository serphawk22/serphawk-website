import { business, offerings } from '../../../lib/content.js';

const topics = new Set([...offerings.map(item => item.topic), 'Payment or invoice', 'General enquiry']);
const unavailable = 'The form is temporarily unavailable. Please email or call us directly.';
const error = (message, status) => Response.json({ error: message }, { status });

export async function POST(request) {
  const url = new URL(request.url);
  if (request.headers.get('origin') !== url.origin) return error('Invalid request origin.', 403);
  if (!request.headers.get('content-type')?.startsWith('application/json')) return error('Use the contact form to send an enquiry.', 415);

  const secret = process.env.CONTACT_TURNSTILE_SECRET_KEY;
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!secret || !apiKey || !from) return error(unavailable, 503);

  let input;
  try {
    if (Number(request.headers.get('content-length')) > 16000) return error('The message is too long.', 413);
    const rawBody = await request.text();
    if (Buffer.byteLength(rawBody) > 16000) return error('The message is too long.', 413);
    input = JSON.parse(rawBody);
  } catch {
    return error('The message could not be read.', 400);
  }

  const value = key => typeof input?.[key] === 'string' ? input[key].trim() : '';
  const name = value('name');
  const email = value('email');
  const topic = value('topic');
  const message = value('message');
  const token = value('token');
  if (value('website') || !name || name.length > 100 || email.length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) || !topics.has(topic) || message.length < 10 || message.length > 3000 || !token || token.length > 2048) {
    return error('Check your name, email address, topic, message, and verification before sending.', 400);
  }

  try {
    const verification = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST', body: new URLSearchParams({ secret, response: token }), signal: AbortSignal.timeout(5000),
    });
    if (!verification.ok) return error(unavailable, 503);
    const challenge = await verification.json();
    const local = process.env.NODE_ENV === 'development' && url.hostname === 'localhost';
    if (!challenge.success || (!local && (challenge.action !== 'contact' || challenge.hostname !== url.hostname))) return error('Verification expired or failed. Complete it and try again.', 400);

    const delivery = await fetch('https://api.resend.com/emails', {
      method: 'POST', signal: AbortSignal.timeout(8000),
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [business.email], reply_to: email, subject: `SERP Hawk website enquiry — ${topic}`, text: `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}` }),
    });
    if (!delivery.ok) return error(unavailable, 502);
  } catch {
    return error(unavailable, 502);
  }
  return Response.json({ ok: true });
}
