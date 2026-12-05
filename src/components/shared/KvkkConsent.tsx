'use client';

import { useId } from 'react';

export default function KvkkConsent({
  checked,
  onChange,
  className = '',
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  className?: string;
}) {
  const id = useId();
  return (
    <div className={`flex items-start gap-3 text-left ${className}`}>
      <input
        id={id}
        type="checkbox"
        required
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-black/30 dark:border-white/30 accent-[#E21F26]"
      />
      <label htmlFor={id} className="text-xs leading-relaxed text-slate-600 dark:text-white/55 cursor-pointer">
        <a href="/tr/kvkk" target="_blank" rel="noopener" className="font-semibold text-[#E21F26] underline underline-offset-2">
          KVKK Aydınlatma Metni
        </a>
        ’ni ve{' '}
        <a href="/tr/gizlilik-politikasi" target="_blank" rel="noopener" className="font-semibold text-[#E21F26] underline underline-offset-2">
          Gizlilik Politikası
        </a>
        ’nı okudum; talebime dönüş yapılması amacıyla iletişim bilgilerimin işlenmesini kabul ediyorum.
      </label>
    </div>
  );
}
