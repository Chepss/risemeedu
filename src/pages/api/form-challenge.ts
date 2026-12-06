import type { APIRoute } from 'astro';
import { createChallenge, getTurnstileConfig } from '../../lib/form-security';

export const prerender = false;

export const GET: APIRoute = async () => {
  const challenge = createChallenge();
  const turnstile = getTurnstileConfig();

  return new Response(
    JSON.stringify({
      token: challenge.token,
      nonce: challenge.nonce,
      difficulty: challenge.difficulty,
      turnstileSiteKey: turnstile.enabled ? turnstile.siteKey : null,
    }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store, no-cache, must-revalidate',
      },
    }
  );
};
