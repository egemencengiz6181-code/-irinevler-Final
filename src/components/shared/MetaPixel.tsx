'use client';

import { useEffect, useSyncExternalStore } from 'react';
import Script from 'next/script';
import { META_PIXEL_ID } from '@/config/meta';
import { getConsent, newEventId, subscribeConsent, trackPixel } from '@/lib/meta-client';

// Piksel yalnızca ziyaretçi reklam çerezlerini kabul ettiğinde yüklenir.
// Sayfa içi (client-side) geçişlerde PageView'ı fbevents.js kendisi gönderir;
// burada ayrıca tetiklemek çift sayıma yol açar.
export default function MetaPixel() {
  const consent = useSyncExternalStore(subscribeConsent, getConsent, () => null);

  // Telefon ve WhatsApp bağlantılarına tıklamalar → Contact
  useEffect(() => {
    if (consent !== 'granted') return;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href^="tel:"], a[href^="https://wa.me/"]');
      if (!link) return;
      const eventId = newEventId();
      trackPixel('Contact', eventId);
      fetch('/api/meta', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ eventId }),
        keepalive: true,
      }).catch(() => {});
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [consent]);

  if (consent !== 'granted') return null;

  return (
    <Script id="meta-pixel" strategy="afterInteractive">
      {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`}
    </Script>
  );
}
