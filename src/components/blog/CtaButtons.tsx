'use client';

import { Phone, CalendarCheck } from 'lucide-react';
import { SITE } from '@/config/site';

export default function CtaButtons() {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <button
        type="button"
        onClick={() => window.dispatchEvent(new CustomEvent('open-analysis-modal'))}
        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#E21F26] hover:bg-[#BE1821] text-white font-semibold text-sm transition-colors"
      >
        <CalendarCheck className="w-4 h-4" aria-hidden="true" />
        Ücretsiz Ön Görüşme Al
      </button>
      <a
        href={`tel:${SITE.phoneE164}`}
        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-black/15 dark:border-white/15 text-slate-900 dark:text-white font-semibold text-sm hover:border-[#E21F26]/60 transition-colors"
      >
        <Phone className="w-4 h-4" aria-hidden="true" />
        {SITE.phone}
      </a>
    </div>
  );
}
