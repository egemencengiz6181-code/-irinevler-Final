'use client';

import { useEffect, useState } from 'react';
import { getConsent, setConsent, type Consent } from '@/lib/meta-client';

const OPEN_EVENT = 'open-cookie-preferences';

export function CookiePreferencesButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      Çerez Tercihleri
    </button>
  );
}

export default function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!getConsent()) setOpen(true);
    const show = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, show);
    return () => window.removeEventListener(OPEN_EVENT, show);
  }, []);

  if (!open) return null;

  const choose = (value: Consent) => {
    setConsent(value);
    setOpen(false);
  };

  const btn =
    'flex-1 sm:flex-none px-5 py-2.5 rounded-full border border-[#E21F26] text-sm font-semibold text-slate-900 dark:text-white hover:bg-[#E21F26] hover:text-white transition-colors';

  return (
    <section
      aria-label="Çerez tercihleri"
      className="fixed inset-x-3 bottom-3 z-[110] mx-auto max-w-4xl rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#0a0514] p-4 sm:p-5 shadow-2xl flex flex-col sm:flex-row sm:items-center gap-4"
      style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
    >
      <p className="flex-1 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-white/70">
        Reklamlarımızı ölçmek ve size uygun reklam göstermek için Google, Meta (Facebook/Instagram) ve TikTok
        çerezleri kullanmak istiyoruz. Kabul ederseniz ziyaret bilgileriniz ile formlara yazdığınız telefon ve e-posta (şifrelenmiş özet
        olarak) yurt dışındaki bu şirketlerle paylaşılır. Reddetmeniz siteyi kullanmanızı etkilemez.{' '}
        <a href="/tr/cerez-politikasi" className="font-semibold text-[#E21F26] underline underline-offset-2">
          Çerez Politikası
        </a>
      </p>
      <div className="flex gap-3 shrink-0">
        <button type="button" className={btn} onClick={() => choose('denied')}>
          Reddet
        </button>
        <button type="button" className={btn} onClick={() => choose('granted')}>
          Kabul Et
        </button>
      </div>
    </section>
  );
}
