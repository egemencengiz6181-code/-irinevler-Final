import { createHash } from 'crypto';
import type { NextRequest } from 'next/server';
import { CONSENT_COOKIE, META_PIXEL_ID } from '@/config/meta';

const ENDPOINT = `https://graph.facebook.com/v25.0/${META_PIXEL_ID}/events`;

const sha256 = (v: string) => createHash('sha256').update(v).digest('hex');

function normalizeEmail(v: unknown): string | null {
  const email = String(v ?? '').trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
}

/** Meta, ülke koduyla birlikte yalnızca rakam bekler: 0532 123 45 67 → 905321234567 */
export function normalizePhone(v: unknown): string | null {
  const raw = String(v ?? '').trim();
  let digits = raw.replace(/\D/g, '');
  if (digits.startsWith('00')) digits = digits.slice(2);
  else if (digits.startsWith('0')) digits = `90${digits.slice(1)}`;
  else if (digits.length === 10 && !raw.startsWith('+')) digits = `90${digits}`;
  return digits.length >= 11 && digits.length <= 15 ? digits : null;
}

export function isValidEventId(v: unknown): v is string {
  return typeof v === 'string' && /^[\w-]{8,64}$/.test(v);
}

export function hasMarketingConsent(req: NextRequest): boolean {
  return req.cookies.get(CONSENT_COOKIE)?.value === 'granted';
}

/**
 * Olayı Meta Dönüşümler API'sine gönderir. Ziyaretçi reklam çerezlerini kabul etmediyse hiçbir şey göndermez.
 * Hata fırlatmaz: ölçüm sorunu form gönderimini etkilememelidir.
 */
export async function sendMetaEvent(
  req: NextRequest,
  event: { name: 'Lead' | 'Contact'; id: string; email?: unknown; phone?: unknown }
): Promise<boolean> {
  const token = process.env.META_CAPI_ACCESS_TOKEN?.trim();
  if (!token || !hasMarketingConsent(req)) return false;

  const email = normalizeEmail(event.email);
  const phone = normalizePhone(event.phone);
  const ip = req.headers.get('x-real-ip') ?? req.headers.get('x-forwarded-for')?.split(',')[0].trim();

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        access_token: token,
        data: [
          {
            event_name: event.name,
            event_time: Math.floor(Date.now() / 1000),
            event_id: event.id,
            action_source: 'website',
            event_source_url: req.headers.get('referer')?.split(/[?#]/)[0] || undefined,
            user_data: {
              em: email ? [sha256(email)] : undefined,
              ph: phone ? [sha256(phone)] : undefined,
              client_ip_address: ip || undefined,
              client_user_agent: req.headers.get('user-agent') ?? undefined,
              fbp: req.cookies.get('_fbp')?.value,
              fbc: req.cookies.get('_fbc')?.value,
            },
          },
        ],
      }),
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) {
      console.error('[Meta CAPI]', event.name, res.status, (await res.text()).slice(0, 500));
      return false;
    }
    return true;
  } catch (err) {
    console.error('[Meta CAPI]', event.name, err instanceof Error ? err.message : 'bilinmeyen hata');
    return false;
  }
}
