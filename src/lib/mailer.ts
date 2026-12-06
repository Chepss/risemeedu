import { appendFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import nodemailer from 'nodemailer';
import { site } from '../data/site';
import { env } from './form-security';

export interface ConsultationSubmission {
  referenceId: string;
  submittedAt: string;
  applicantType: string;
  name: string;
  phone: string;
  email: string;
  situation: string;
  goal: string;
  message: string;
  kvkkAccepted: boolean;
  iysAccepted: boolean;
  ip: string;
}

function escapeHtml(s: string): string {
  return s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function formatIstanbulTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat('tr-TR', {
      dateStyle: 'long',
      timeStyle: 'short',
      timeZone: 'Europe/Istanbul',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function buildEmailContent(data: ConsultationSubmission) {
  const timeTr = formatIstanbulTime(data.submittedAt);
  const digits = data.phone.replace(/\D/g, '');
  const waHref = digits.length >= 10 ? `https://wa.me/${digits.startsWith('0') ? '90' + digits.slice(1) : digits}` : '';

  const subject = `[Ön Görüşme · ${data.referenceId}] ${data.name} — ${data.goal}`;

  const text = [
    `Yeni Ön Görüşme Talebi (${data.referenceId})`,
    `Tarih: ${timeTr}`,
    '',
    `Başvuran: ${data.applicantType}`,
    `Ad Soyad: ${data.name}`,
    `Telefon: ${data.phone}`,
    `E-posta: ${data.email}`,
    `Mevcut Durum: ${data.situation}`,
    `Hedef: ${data.goal}`,
    `Not: ${data.message || '—'}`,
    '',
    `KVKK Aydınlatma Onayı: ${data.kvkkAccepted ? 'Evet' : 'Hayır'}`,
    `Ticari İleti (İYS) Onayı: ${data.iysAccepted ? 'Evet' : 'Hayır'}`,
    ...(waHref ? ['', `WhatsApp Hızlı Yanıt: ${waHref}`] : []),
  ].join('\n');

  const html = `
    <div style="font-family:Inter,Segoe UI,Arial,sans-serif;max-width:620px;margin:0 auto;color:#01241a;line-height:1.6;">
      <div style="background:#01513d;color:#fff;padding:24px 28px;border-radius:16px 16px 0 0;">
        <p style="margin:0 0 6px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#9be0c3;">RiseMe Edu · Ön Görüşme Talebi</p>
        <h1 style="margin:0;font-size:20px;font-weight:700;">${escapeHtml(data.name)}</h1>
        <p style="margin:6px 0 0;font-size:13px;color:#ccede0;">Kayıt No: ${escapeHtml(data.referenceId)} · ${escapeHtml(timeTr)}</p>
      </div>
      <div style="background:#ffffff;border:1px solid #d7ebe3;border-top:0;padding:24px 28px;border-radius:0 0 16px 16px;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <tr><td style="padding:8px 0;color:#437362;width:150px;"><strong>Başvuran</strong></td><td style="padding:8px 0;">${escapeHtml(data.applicantType)}</td></tr>
          <tr><td style="padding:8px 0;color:#437362;border-top:1px solid #e4f6ee;"><strong>Telefon</strong></td><td style="padding:8px 0;border-top:1px solid #e4f6ee;">${escapeHtml(data.phone)}</td></tr>
          <tr><td style="padding:8px 0;color:#437362;border-top:1px solid #e4f6ee;"><strong>E-posta</strong></td><td style="padding:8px 0;border-top:1px solid #e4f6ee;"><a href="mailto:${escapeHtml(data.email)}" style="color:#018867;">${escapeHtml(data.email)}</a></td></tr>
          <tr><td style="padding:8px 0;color:#437362;border-top:1px solid #e4f6ee;"><strong>Mevcut Durum</strong></td><td style="padding:8px 0;border-top:1px solid #e4f6ee;">${escapeHtml(data.situation)}</td></tr>
          <tr><td style="padding:8px 0;color:#437362;border-top:1px solid #e4f6ee;"><strong>Hedef</strong></td><td style="padding:8px 0;border-top:1px solid #e4f6ee;">${escapeHtml(data.goal)}</td></tr>
          <tr><td style="padding:8px 0;color:#437362;border-top:1px solid #e4f6ee;vertical-align:top;"><strong>Mesaj</strong></td><td style="padding:8px 0;border-top:1px solid #e4f6ee;white-space:pre-wrap;">${escapeHtml(data.message || '—')}</td></tr>
        </table>
        <div style="margin-top:18px;padding:12px 16px;background:#f1faf6;border-radius:10px;font-size:13px;color:#437362;">
          KVKK Aydınlatma Onayı: <strong style="color:#01241a;">${data.kvkkAccepted ? 'Onaylandı' : 'Hayır'}</strong> ·
          Ticari İleti (İYS): <strong style="color:#01241a;">${data.iysAccepted ? 'İzinli' : 'İzinsiz'}</strong>
        </div>
        ${
          waHref
            ? `<p style="margin:20px 0 0;"><a href="${waHref}" style="display:inline-block;padding:10px 18px;border-radius:999px;background:#0ab085;color:#fff;text-decoration:none;font-weight:700;font-size:14px;">WhatsApp’tan yanıtla</a></p>`
            : ''
        }
      </div>
    </div>
  `;

  return { subject, text, html };
}

export async function persistSubmission(data: ConsultationSubmission): Promise<void> {
  const logPath = resolve(env('FORM_LOG_PATH') || './data/submissions.jsonl');
  try {
    await mkdir(dirname(logPath), { recursive: true });
    await appendFile(logPath, `${JSON.stringify(data)}\n`, 'utf8');
  } catch (err) {
    console.error('[form] local persistence failed:', err);
  }
}

export async function sendConsultationEmail(data: ConsultationSubmission): Promise<{ delivered: boolean; channel: string }> {
  const to = env('MAIL_TO') || site.email;
  const from = env('MAIL_FROM') || 'RiseMe Edu <noreply@risemeedu.com>';
  const { subject, text, html } = buildEmailContent(data);

  // 1) Resend API
  const resendKey = env('RESEND_API_KEY');
  if (resendKey) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject,
        text,
        html,
      }),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => '');
      throw new Error(`Resend HTTP ${res.status}: ${detail}`);
    }
    return { delivered: true, channel: 'resend' };
  }

  // 2) SMTP (nodemailer)
  const smtpHost = env('SMTP_HOST');
  if (smtpHost) {
    const port = Number.parseInt(env('SMTP_PORT') || '587', 10);
    const secure = env('SMTP_SECURE') === 'true' || port === 465;
    const user = env('SMTP_USER');
    const pass = env('SMTP_PASS');

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port,
      secure,
      ...(user ? { auth: { user, pass } } : {}),
    });

    await transporter.sendMail({
      from,
      to,
      replyTo: data.email,
      subject,
      text,
      html,
    });
    return { delivered: true, channel: 'smtp' };
  }

  console.warn(
    `[form] RESEND_API_KEY veya SMTP_HOST tanımlı değil. Başvuru (${data.referenceId}) yerel dosyaya kaydedildi.`
  );
  return { delivered: false, channel: 'log-only' };
}
