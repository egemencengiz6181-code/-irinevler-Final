import { CONSENT_COOKIE } from '@/config/meta';

export type Consent = 'granted' | 'denied';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const CONSENT_EVENT = 'marketing-consent-change';
const SIX_MONTHS = 60 * 60 * 24 * 180;

export function getConsent(): Consent | null {
  const value = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=([^;]*)`))?.[1];
  return value === 'granted' || value === 'denied' ? value : null;
}

export function setConsent(value: Consent) {
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${CONSENT_COOKIE}=${value}; Path=/; Max-Age=${SIX_MONTHS}; SameSite=Lax${secure}`;

  if (value === 'denied') {
    window.fbq?.('consent', 'revoke');
    // Meta çerezleri kök alan adına yazılır; olası tüm alan adlarından sil.
    const parts = location.hostname.split('.');
    const domains = ['', ...parts.map((_, i) => `; Domain=.${parts.slice(i).join('.')}`)];
    for (const name of ['_fbp', '_fbc']) {
      for (const domain of domains) document.cookie = `${name}=; Path=/; Max-Age=0${domain}`;
    }
  } else {
    window.fbq?.('consent', 'grant');
  }
  window.gtag?.('consent', 'update', {
    ad_storage: value,
    ad_user_data: value,
    ad_personalization: value,
    analytics_storage: value,
  });
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

export function subscribeConsent(callback: () => void) {
  window.addEventListener(CONSENT_EVENT, callback);
  return () => window.removeEventListener(CONSENT_EVENT, callback);
}

/** Piksel ve sunucu olayının Meta'da tek dönüşüm sayılması için ortak kimlik. */
export function newEventId(): string {
  return typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function trackPixel(event: 'Lead' | 'Contact', eventId: string) {
  if (getConsent() !== 'granted') return;
  window.fbq?.('track', event, {}, { eventID: eventId });
}
