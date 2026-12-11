import { NextRequest, NextResponse } from 'next/server';
import { hasMarketingConsent, isValidEventId, sendMetaEvent } from '@/lib/meta-capi';

// Telefon / WhatsApp tıklamalarını sunucudan Meta'ya iletir. Lead olayı /api/contact içinde gönderilir.
export async function POST(req: NextRequest) {
  const origin = req.headers.get('origin');
  let originHost: string | null = null;
  try {
    originHost = origin ? new URL(origin).host : null;
  } catch {
    // geçersiz origin → aşağıda reddedilir
  }
  if (!originHost || originHost !== req.headers.get('host')) {
    return NextResponse.json({ success: false }, { status: 403 });
  }
  if (!hasMarketingConsent(req)) return new NextResponse(null, { status: 204 });

  const body = await req.json().catch(() => null);
  if (!isValidEventId(body?.eventId)) {
    return NextResponse.json({ success: false }, { status: 400 });
  }
  const success = await sendMetaEvent(req, { name: 'Contact', id: body.eventId });
  return NextResponse.json({ success }, { status: success ? 200 : 502 });
}
