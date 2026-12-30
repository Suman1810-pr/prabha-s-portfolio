import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export const runtime = 'nodejs';

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Contact form endpoint.
 * Supports (in priority order):
 *   - Resend:    RESEND_API_KEY (+ RESEND_FROM, CONTACT_TO_EMAIL)
 *   - Formspree: FORMSPREE_ENDPOINT
 *   - SMTP:      EMAIL_USER + EMAIL_PASS (+ optional EMAIL_HOST / EMAIL_PORT / CONTACT_TO_EMAIL)
 */
export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request' }, { status: 400 });
  }

  const name = String(data?.name || '').trim();
  const email = String(data?.email || '').trim();
  const phone = String(data?.phone || '').trim();
  const phoneDigits = phone.replace(/\D/g, '');
  const company = String(data?.company || '').trim().slice(0, 120);
  const subject = String(data?.subject || '').replace(/[\r\n]+/g, ' ').trim().slice(0, 140);
  const message = String(data?.message || '').trim();
  const details = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Mobile: ${phone}`,
    company ? `Company / Organization: ${company}` : null,
    subject ? `Service / Subject: ${subject}` : null,
    '',
    message,
  ]
    .filter((line) => line !== null)
    .join('\n');

  // Honeypot: pretend success so bots do not retry
  if (data?.website) return NextResponse.json({ ok: true });

  if (
    name.length < 2 ||
    name.length > 100 ||
    !emailRe.test(email) ||
    email.length > 254 ||
    phoneDigits.length < 10 ||
    phoneDigits.length > 15 ||
    !subject ||
    message.length < 10 ||
    message.length > 5000
  ) {
    return NextResponse.json({ ok: false, error: 'Invalid fields' }, { status: 400 });
  }

  try {
    if (process.env.RESEND_API_KEY) {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM || 'Portfolio <onboarding@resend.dev>',
          to: [process.env.CONTACT_TO_EMAIL || process.env.EMAIL_USER || 'prabhaparmar1810@gmail.com'],
          reply_to: email,
          subject: subject ? `Portfolio inquiry: ${subject}` : `Portfolio message from ${name}`,
          text: details,
        }),
      });
      if (!res.ok) throw new Error(`Resend error ${res.status}`);
      return NextResponse.json({ ok: true });
    }

    if (process.env.FORMSPREE_ENDPOINT) {
      const res = await fetch(process.env.FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, phone, company, subject, message }),
      });
      if (!res.ok) throw new Error(`Formspree error ${res.status}`);
      return NextResponse.json({ ok: true });
    }

    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      const port = Number(process.env.EMAIL_PORT) || 465;
      const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST || 'smtp.gmail.com',
        port,
        secure: port === 465,
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      await transporter.sendMail({
        from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
        to: process.env.CONTACT_TO_EMAIL || process.env.EMAIL_USER,
        replyTo: email,
        subject: subject ? `Portfolio inquiry: ${subject}` : `Portfolio message from ${name}`,
        text: details,
      });
      return NextResponse.json({ ok: true });
    }

    // No provider configured: succeed in development only, so the UI can be tested.
    if (process.env.NODE_ENV !== 'production') {
      console.log('[contact form - no provider configured]', { name, email, phone, company, subject, message });
      return NextResponse.json({ ok: true, dev: true });
    }
    return NextResponse.json({ ok: false, error: 'Contact form is not configured' }, { status: 503 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ ok: false, error: 'Could not send message' }, { status: 502 });
  }
}
