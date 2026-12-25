// Reklam platformlarına hash'lenerek gönderilen iletişim bilgilerinin ortak biçimlendirmesi (tarayıcı + sunucu).

export function normalizeEmail(v: unknown): string | null {
  const email = String(v ?? '').trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
}

/** Google, gmail.com ve googlemail.com adreslerinde @ öncesindeki noktaların silinmesini bekler. */
export function toGoogleEmail(email: string): string {
  const [local, domain] = email.split('@');
  return domain === 'gmail.com' || domain === 'googlemail.com' ? `${local.replace(/\./g, '')}@${domain}` : email;
}

/** Ülke koduyla birlikte yalnızca rakam: 0532 123 45 67 → 905321234567 */
export function normalizePhone(v: unknown): string | null {
  const raw = String(v ?? '').trim();
  let digits = raw.replace(/\D/g, '');
  if (digits.startsWith('00')) digits = digits.slice(2);
  else if (digits.startsWith('0')) digits = `90${digits.slice(1)}`;
  else if (digits.length === 10 && !raw.startsWith('+')) digits = `90${digits}`;
  return digits.length >= 11 && digits.length <= 15 ? digits : null;
}
