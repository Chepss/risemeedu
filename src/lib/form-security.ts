import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

const BOOT_SECRET = randomBytes(32).toString('hex');
const MIN_FILL_MS = 3_000;
const MAX_TOKEN_AGE_MS = 30 * 60 * 1_000;
const RATE_WINDOW_MS = 15 * 60 * 1_000;
const RATE_MAX_REQUESTS = 5;
const POW_DIFFICULTY = 14; // ~16k SHA-256 iterations: tarayıcıda <50ms, toplu bot isteklerini yavaşlatır

const ipBuckets = new Map<string, number[]>();
const usedNonces = new Map<string, number>();

export function env(key: string): string {
  return (process.env[key] ?? (import.meta.env as Record<string, string | undefined>)[key] ?? '').trim();
}

function getSecret(): string {
  return env('FORM_SECRET') || env('TURNSTILE_SECRET_KEY') || BOOT_SECRET;
}

export function getTurnstileConfig() {
  const siteKey = env('TURNSTILE_SITE_KEY');
  const secretKey = env('TURNSTILE_SECRET_KEY');
  return {
    enabled: Boolean(siteKey && secretKey),
    siteKey,
    secretKey,
  };
}

interface ChallengePayload {
  iat: number;
  nonce: string;
  diff: number;
}

function sign(encoded: string): string {
  return createHmac('sha256', getSecret()).update(encoded).digest('base64url');
}

function hasLeadingZeroBits(buf: Buffer, bits: number): boolean {
  const fullBytes = Math.floor(bits / 8);
  const remBits = bits % 8;
  for (let i = 0; i < fullBytes; i++) {
    if (buf[i] !== 0) return false;
  }
  if (remBits > 0) {
    const mask = 0xff << (8 - remBits);
    if ((buf[fullBytes] & mask) !== 0) return false;
  }
  return true;
}

export function createChallenge() {
  const nonce = randomBytes(12).toString('base64url');
  const payload: ChallengePayload = {
    iat: Date.now(),
    nonce,
    diff: POW_DIFFICULTY,
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = sign(encoded);
  return {
    token: `${encoded}.${sig}`,
    nonce,
    difficulty: POW_DIFFICULTY,
  };
}

export function verifyPassiveChallenge(
  token: string,
  powSolution: string
): { ok: true } | { ok: false; error: string; code: number } {
  if (!token || !token.includes('.')) {
    return { ok: false, error: 'Oturum doğrulaması eksik. Lütfen sayfayı yenileyip tekrar deneyin.', code: 400 };
  }

  const [encoded, sig] = token.split('.');
  if (!encoded || !sig) {
    return { ok: false, error: 'Geçersiz güvenlik anahtarı. Lütfen sayfayı yenileyin.', code: 400 };
  }

  const expectedSig = sign(encoded);
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !timingSafeEqual(sigBuf, expBuf)) {
    return { ok: false, error: 'Güvenlik doğrulaması geçersiz. Lütfen sayfayı yenileyip tekrar deneyin.', code: 400 };
  }

  let payload: ChallengePayload;
  try {
    payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as ChallengePayload;
  } catch {
    return { ok: false, error: 'Güvenlik doğrulaması çözümlenemedi. Lütfen tekrar deneyin.', code: 400 };
  }

  const now = Date.now();
  const age = now - payload.iat;
  if (age < MIN_FILL_MS) {
    return { ok: false, error: 'Form çok hızlı gönderildi. Lütfen bilgilerinizi kontrol edip tekrar deneyin.', code: 429 };
  }
  if (age > MAX_TOKEN_AGE_MS) {
    return { ok: false, error: 'Form oturumunun süresi doldu. Lütfen tekrar gönderin.', code: 400 };
  }

  // Tek kullanımlık nonce kontrolü (replay koruması)
  if (usedNonces.has(payload.nonce)) {
    return { ok: false, error: 'Bu form zaten gönderildi. Yeni bir talep için sayfayı yenileyin.', code: 409 };
  }

  // Arka plan SHA-256 PoW doğrulaması
  const sol = powSolution.trim();
  if (!sol || sol.length > 32) {
    return { ok: false, error: 'Güvenlik doğrulaması tamamlanamadı. Lütfen tekrar deneyin.', code: 400 };
  }
  const digest = createHash('sha256').update(`${payload.nonce}:${sol}`).digest();
  if (!hasLeadingZeroBits(digest, payload.diff)) {
    return { ok: false, error: 'Güvenlik doğrulaması geçersiz. Lütfen tekrar deneyin.', code: 400 };
  }

  usedNonces.set(payload.nonce, now);
  if (usedNonces.size > 2_000) {
    const expiryCutoff = now - MAX_TOKEN_AGE_MS;
    for (const [k, ts] of usedNonces.entries()) {
      if (ts < expiryCutoff) usedNonces.delete(k);
    }
  }

  return { ok: true };
}

export async function verifyTurnstile(token: string, remoteIp: string): Promise<boolean> {
  const { enabled, secretKey } = getTurnstileConfig();
  if (!enabled) return true;
  if (!token) return false;

  try {
    const body = new URLSearchParams({
      secret: secretKey,
      response: token,
      ...(remoteIp && remoteIp !== 'unknown' ? { remoteip: remoteIp } : {}),
    });

    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch (err) {
    console.error('[turnstile] verify error:', err);
    return false;
  }
}

export function getClientIp(request: Request, fallback?: string): string {
  const cfIp = request.headers.get('cf-connecting-ip');
  if (cfIp) return cfIp.trim();
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  const realIp = request.headers.get('x-real-ip');
  if (realIp) return realIp.trim();
  return fallback || 'unknown';
}

export function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const cutoff = now - RATE_WINDOW_MS;
  const recent = (ipBuckets.get(ip) ?? []).filter((ts) => ts > cutoff);

  if (recent.length >= RATE_MAX_REQUESTS) {
    const oldest = recent[0];
    const retryAfterSec = Math.max(1, Math.ceil((oldest + RATE_WINDOW_MS - now) / 1_000));
    ipBuckets.set(ip, recent);
    return { allowed: false, retryAfterSec };
  }

  recent.push(now);
  ipBuckets.set(ip, recent);

  if (ipBuckets.size > 1_000) {
    for (const [key, list] of ipBuckets.entries()) {
      const kept = list.filter((ts) => ts > cutoff);
      if (kept.length === 0) ipBuckets.delete(key);
      else ipBuckets.set(key, kept);
    }
  }

  return { allowed: true, retryAfterSec: 0 };
}

export function isAllowedOrigin(request: Request, url: URL): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return true;
  try {
    const o = new URL(origin);
    if (o.origin === url.origin) return true;
    const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
    if (host && o.host === host) return true;
    if (o.hostname === 'risemeedu.com' || o.hostname === 'www.risemeedu.com') return true;
    if (o.hostname === 'localhost' || o.hostname === '127.0.0.1') return true;
    return false;
  } catch {
    return false;
  }
}
