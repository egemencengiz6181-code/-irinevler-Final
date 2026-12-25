import { SITE } from '@/config/site';
import { getConsent } from '@/lib/meta-client';
import { normalizeEmail, normalizePhone, toGoogleEmail } from '@/lib/normalize';

async function sha256(value: string): Promise<string> {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, '0')).join('');
}

async function hashUserData(contact: { phone?: string; email?: string }) {
  const phone = normalizePhone(contact.phone);
  const email = normalizeEmail(contact.email);
  const data: Record<string, string> = {};
  if (phone) {
    data.phone_sha256_e164 = await sha256(`+${phone}`); // Google + TikTok
    data.phone_sha256_digits = await sha256(phone); // Meta
  }
  if (email) {
    data.email_sha256 = await sha256(email); // Meta + TikTok
    data.email_sha256_google = await sha256(toGoogleEmail(email)); // Google
  }
  return Object.keys(data).length ? data : undefined;
}

/**
 * Form BAŞARIYLA gönderildikten sonra çağrılır; yönlendirme varsa ondan önce beklenmelidir.
 * dataLayer'a ham kişisel veri yazılmaz; hash'ler de yalnızca reklam çerezi onayı varsa eklenir.
 * Hata fırlatmaz: ölçüm sorunu form gönderimini etkilememelidir.
 */
export async function pushLead(contact: { phone?: string; email?: string }): Promise<void> {
  let userData: Record<string, string> | undefined;
  try {
    if (getConsent() === 'granted') userData = await hashUserData(contact);
  } catch (err) {
    console.error('[GTM]', err instanceof Error ? err.message : 'hash hatası');
  }
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ lead_user_data: null }); // önceki kullanıcı verisini temizler
  window.dataLayer.push({
    event: 'generate_lead',
    kurum: SITE.name,
    ...(userData && { lead_user_data: userData }),
  });
}
