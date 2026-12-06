import { randomBytes } from 'node:crypto';
import type { APIRoute } from 'astro';
import {
  checkRateLimit,
  getClientIp,
  getTurnstileConfig,
  isAllowedOrigin,
  verifyPassiveChallenge,
  verifyTurnstile,
} from '../../lib/form-security';
import { persistSubmission, sendConsultationEmail, type ConsultationSubmission } from '../../lib/mailer';

export const prerender = false;

const ALLOWED_APPLICANT_TYPES = new Set(['Öğrenci', 'Veli / Yasal temsilci']);
const ALLOWED_SITUATIONS = new Set([
  'Lise son sınıftayım',
  'Liseden mezunum',
  "Türkiye’de üniversite okuyorum",
  "Türkiye'de üniversite okuyorum",
  'Üniversiteden mezunum',
  'Diğer',
]);
const ALLOWED_GOALS = new Set(['Lisans', 'Studienkolleg', 'Yüksek lisans', 'Henüz bilmiyorum']);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function json(body: Record<string, unknown>, status = 200, extraHeaders: Record<string, string> = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  });
}

function cleanText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, maxLen);
}

export const POST: APIRoute = async ({ request, url, clientAddress }) => {
  if (!isAllowedOrigin(request, url)) {
    return json({ ok: false, error: 'Geçersiz istek kaynağı.' }, 403);
  }

  const ip = getClientIp(request, clientAddress);
  const rate = checkRateLimit(ip);
  if (!rate.allowed) {
    return json(
      { ok: false, error: 'Çok fazla deneme yapıldı. Lütfen birkaç dakika sonra tekrar deneyin.' },
      429,
      { 'Retry-After': String(rate.retryAfterSec) }
    );
  }

  let raw: Record<string, unknown>;
  const ct = request.headers.get('content-type') || '';
  try {
    if (ct.includes('application/json')) {
      raw = (await request.json()) as Record<string, unknown>;
    } else {
      const fd = await request.formData();
      raw = Object.fromEntries(fd.entries());
    }
  } catch {
    return json({ ok: false, error: 'Form verisi okunamadı.' }, 400);
  }

  // 1) Pasif honeypot — bot doldurduysa sessizce yut
  const honeypot = cleanText(raw.website, 200);
  if (honeypot) {
    return json({ ok: true, referenceId: 'RM-OK' }, 200);
  }

  // 2) Pasif imzalı süre + tek kullanımlık nonce + arka plan PoW doğrulaması
  const challengeToken = cleanText(raw.challengeToken, 512);
  const powSolution = cleanText(raw.powSolution, 32);

  const challengeCheck = verifyPassiveChallenge(challengeToken, powSolution);
  if (!challengeCheck.ok) {
    return json({ ok: false, error: challengeCheck.error }, challengeCheck.code);
  }

  // 3) Opsiyonel görünmez Cloudflare Turnstile (anahtarlar tanımlıysa)
  const turnstile = getTurnstileConfig();
  if (turnstile.enabled) {
    const turnstileToken = cleanText(raw['cf-turnstile-response'] ?? raw.turnstileToken, 2048);
    const tsOk = await verifyTurnstile(turnstileToken, ip);
    if (!tsOk) {
      return json({ ok: false, error: 'Güvenlik doğrulaması tamamlanamadı. Lütfen tekrar deneyin.' }, 400);
    }
  }

  // 4) Alan doğrulamaları
  const applicantType = cleanText(raw.applicantType, 40) || 'Öğrenci';
  const name = cleanText(raw.name, 100);
  const phone = cleanText(raw.phone, 30);
  const email = cleanText(raw.email, 120).toLowerCase();
  const situation = cleanText(raw.situation, 60);
  const goal = cleanText(raw.goal, 60);
  const message = cleanText(raw.message, 1500);
  const kvkkAccepted = raw.kvkk === true || raw.kvkk === 'on' || raw.kvkk === 'true';
  const iysAccepted = raw.iys === true || raw.iys === 'on' || raw.iys === 'true';

  if (!ALLOWED_APPLICANT_TYPES.has(applicantType)) {
    return json({ ok: false, error: 'Geçerli bir başvuran türü seçin.' }, 400);
  }
  if (name.length < 2) {
    return json({ ok: false, error: 'Lütfen adınızı ve soyadınızı girin.' }, 400);
  }
  const phoneDigits = phone.replace(/\D/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    return json({ ok: false, error: 'Lütfen geçerli bir telefon numarası girin.' }, 400);
  }
  if (!EMAIL_RE.test(email)) {
    return json({ ok: false, error: 'Lütfen geçerli bir e-posta adresi girin.' }, 400);
  }
  if (!ALLOWED_SITUATIONS.has(situation)) {
    return json({ ok: false, error: 'Lütfen şu anki durumunuzu seçin.' }, 400);
  }
  if (!ALLOWED_GOALS.has(goal)) {
    return json({ ok: false, error: 'Lütfen hedefinizi seçin.' }, 400);
  }
  if (!kvkkAccepted) {
    return json({ ok: false, error: 'Devam etmek için KVKK Aydınlatma Metni onay kutusunu işaretlemeniz gerekiyor.' }, 400);
  }

  const referenceId = `RM-${randomBytes(3).toString('hex').toUpperCase()}`;
  const submission: ConsultationSubmission = {
    referenceId,
    submittedAt: new Date().toISOString(),
    applicantType,
    name,
    phone,
    email,
    situation,
    goal,
    message,
    kvkkAccepted,
    iysAccepted,
    ip,
  };

  await persistSubmission(submission);

  try {
    await sendConsultationEmail(submission);
  } catch (err) {
    console.error('[form] e-posta gönderimi başarısız:', err);
    return json(
      {
        ok: false,
        error: 'Talebiniz gönderilirken geçici bir teknik sorun oluştu. Lütfen WhatsApp hattımızdan bize ulaşın.',
      },
      502
    );
  }

  return json({ ok: true, referenceId }, 200);
};
