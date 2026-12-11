import { after, NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { SITE } from '@/config/site';
import { isValidEventId, sendMetaEvent } from '@/lib/meta-capi';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST ?? 'smtp.gmail.com',
  port: Number(process.env.SMTP_PORT ?? 465),
  secure: Number(process.env.SMTP_PORT ?? 465) === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  connectionTimeout: 10_000,
  greetingTimeout: 10_000,
  socketTimeout: 15_000,
});

const MAILBOX = process.env.CONTACT_TO ?? SITE.email;

function esc(v: unknown, max = 2000): string {
  return String(v ?? '')
    .slice(0, max)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/\n/g, '<br/>');
}

function row(label: string, value: unknown) {
  const v = esc(value) || '—';
  return `<tr><td style="padding:8px 0;color:#666;width:150px;vertical-align:top">${label}</td><td style="padding:8px 0;color:#111">${v}</td></tr>`;
}

function wrap(title: string, rows: string, message?: unknown) {
  return `
  <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:28px;border:1px solid #eee;border-radius:12px">
    <h1 style="color:#E21F26;font-size:20px;margin:0 0 20px">${title}</h1>
    <table style="width:100%;border-collapse:collapse">${rows}</table>
    ${message ? `<h2 style="font-size:15px;margin:22px 0 8px;color:#111">Mesaj</h2><p style="background:#f7f7f7;padding:14px;border-radius:8px;color:#111;border-left:3px solid #E21F26">${esc(message, 5000)}</p>` : ''}
    <hr style="border:none;border-top:1px solid #eee;margin:24px 0"/>
    <p style="color:#999;font-size:12px;margin:0">${esc(SITE.legalName)} — web sitesi formu · KVKK onayı alındı</p>
  </div>`;
}

export async function POST(req: NextRequest) {
  let body: Record<string, any>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: 'Geçersiz istek' }, { status: 400 });
  }

  // Basit bot tuzağı
  if (body.website_url) return NextResponse.json({ success: true });

  if (body.kvkk !== true) {
    return NextResponse.json({ success: false, error: 'KVKK onayı gerekli' }, { status: 400 });
  }

  const { type, ...data } = body;
  const hasContact = Boolean(String(data.phone ?? '').trim() || String(data.email ?? '').trim());
  if (!String(data.name ?? '').trim() || !hasContact) {
    return NextResponse.json({ success: false, error: 'Ad ve iletişim bilgisi gerekli' }, { status: 400 });
  }

  let subject: string;
  let html: string;

  if (type === 'analysis') {
    subject = `Yeni Ön Görüşme Talebi — ${String(data.name).slice(0, 80)}`;
    html = wrap(
      'Yeni Ön Görüşme Talebi',
      row('Öğrenci durumu', data.path === 'existing' ? 'Devam eden öğrenci' : 'Yeni kayıt') +
        row('Ad Soyad', data.name) +
        row('Telefon', data.phone) +
        row('E-posta', data.email) +
        row('Okul / Sınıf', data.website) +
        row('Sınıf / Seviye', data.sector) +
        row('Hedef & Beklenti', data.projectDetail) +
        row('İlgilenilen Program', Array.isArray(data.services) ? data.services.join(', ') : data.services),
      data.request
    );
  } else if (type === 'application') {
    subject = `Ön Kayıt Formu — ${String(data.sinif ?? '').slice(0, 30)} — ${String(data.name).slice(0, 80)}`;
    html = wrap(
      'Yeni Ön Kayıt / Başvuru',
      row('Öğrenci', data.name) +
        row('Veli', data.parentName) +
        row('Telefon', data.phone) +
        row('E-posta', data.email) +
        row('Sınıf', data.sinif) +
        row('Okul', data.school) +
        row('İlçe', data.ilce) +
        row('Program', data.program),
      data.message
    );
  } else {
    subject = `Yeni İletişim Mesajı — ${String(data.name).slice(0, 80)}`;
    html = wrap(
      'Yeni İletişim Mesajı',
      row('Ad Soyad', data.name) + row('Telefon', data.phone) + row('E-posta', data.email) + row('Konu', data.subject),
      data.message
    );
  }

  try {
    const replyTo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.email ?? '')) ? String(data.email) : undefined;
    await transporter.sendMail({
      from: `"${SITE.name}" <${process.env.SMTP_FROM ?? process.env.SMTP_USER ?? MAILBOX}>`,
      to: MAILBOX,
      replyTo,
      subject,
      html,
    });
    // Yanıt gönderildikten sonra çalışır; formu yavaşlatmaz. İzin yoksa hiçbir şey göndermez.
    const { eventId } = data;
    if (isValidEventId(eventId)) {
      after(() => sendMetaEvent(req, { name: 'Lead', id: eventId, email: data.email, phone: data.phone }));
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[Contact API] Error:', err);
    return NextResponse.json({ success: false, error: 'E-posta gönderilemedi' }, { status: 500 });
  }
}
