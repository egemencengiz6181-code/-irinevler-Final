'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send, Building2, Loader2, CheckCircle2, Instagram, ExternalLink } from 'lucide-react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import KvkkConsent from '@/components/shared/KvkkConsent';
import { SITE } from '@/config/site';
import { newEventId, trackPixel } from '@/lib/meta-client';
import { pushLead } from '@/lib/gtm';

const LocationMap = dynamic(() => import('@/components/shared/LocationMap'), { ssr: false, loading: () => <div className="h-[450px] bg-background" /> });
const LetsWorkSection = dynamic(() => import('@/components/ui/lets-work-section'), { ssr: false, loading: () => <div className="h-64" /> });

const inputCls =
  'w-full px-5 py-3.5 rounded-2xl bg-background/50 border border-black/10 dark:border-white/10 focus:border-primary-light outline-none transition-colors text-sm';

export default function ContactPage() {
  const t = useTranslations('Contact');
  const [form, setForm] = useState({ name: '', phone: '', email: '', subject: '', message: '' });
  const [kvkk, setKvkk] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const set = (k: keyof typeof form, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!kvkk) return;
    setLoading(true);
    setError(null);
    try {
      const eventId = newEventId();
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'contact', ...form, kvkk, eventId }),
      });
      if (!res.ok) throw new Error('send failed');
      trackPixel('Lead', eventId);
      await pushLead({ phone: form.phone, email: form.email });
      setSent(true);
    } catch {
      setError(`Mesajınız gönderilemedi. Lütfen tekrar deneyin veya bizi arayın: ${SITE.phone}`);
    } finally {
      setLoading(false);
    }
  };

  const infoItem = 'flex gap-5 items-start group';
  const iconBox =
    'w-14 h-14 shrink-0 rounded-2xl bg-slate-100 dark:bg-accent-muted flex items-center justify-center border border-black/5 dark:border-white/5 transition-colors group-hover:bg-primary/20';

  return (
    <div className="min-h-screen pt-36 md:pt-44 pb-24 relative overflow-hidden bg-transparent z-10">
      {/* Soluk arka plan mührü */}
      <div className="absolute top-[10%] right-[-250px] w-[900px] h-[900px] opacity-[0.08] rotate-12 pointer-events-none z-0 hidden md:block">
        <Image src="/logos/final%20logo%20png.png" alt="" fill sizes="900px" className="object-contain" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 md:mb-24">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-b from-slate-900 to-slate-900/40 dark:from-white dark:to-white/40 bg-clip-text text-transparent leading-tight"
          >
            {t('title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-foreground/50 max-w-2xl mx-auto font-light"
          >
            {t('subtitle')}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start mb-24 md:mb-32">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="min-w-0">
            <div className="space-y-10">
              <div className={infoItem}>
                <div className={iconBox}>
                  <MapPin className="w-6 h-6 text-primary-light" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-lg font-semibold mb-2">{t('info.address')}</h2>
                  <address className="not-italic text-foreground/60 font-light leading-relaxed">{SITE.address.full}</address>
                  <a href={SITE.maps} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm text-primary-light hover:underline">
                    Yol tarifi al <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className={infoItem}>
                <div className={iconBox}>
                  <Phone className="w-6 h-6 text-primary-light" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-lg font-semibold mb-2">{t('info.phone')}</h2>
                  <a href={`tel:${SITE.phoneE164}`} className="block text-foreground/60 font-light hover:text-primary-light transition-colors">
                    {SITE.phone}
                  </a>
                </div>
              </div>

              <div className={infoItem}>
                <div className={iconBox}>
                  <Mail className="w-6 h-6 text-primary-light" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-lg font-semibold mb-2">{t('info.email')}</h2>
                  <a href={`mailto:${SITE.email}`} className="block break-all text-foreground/60 font-light leading-relaxed hover:text-primary-light transition-colors">
                    {SITE.email}
                  </a>
                </div>
              </div>

              <div className={infoItem}>
                <div className={iconBox}>
                  <Building2 className="w-6 h-6 text-primary-light" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-lg font-semibold mb-2">Kurumsal Bilgiler</h2>
                  <dl className="text-sm text-foreground/60 font-light leading-relaxed space-y-1">
                    <div>
                      <dt className="inline font-medium text-foreground/80">Ticari unvan: </dt>
                      <dd className="inline">{SITE.legalName}</dd>
                    </div>
                    <div>
                      <dt className="inline font-medium text-foreground/80">Bağlı olduğu kurum: </dt>
                      <dd className="inline">
                        <a href={SITE.parentOrganization.institutionPage} target="_blank" rel="noopener" className="text-primary-light hover:underline">
                          {SITE.parentOrganization.name}
                        </a>
                      </dd>
                    </div>
                  </dl>
                  <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm text-primary-light hover:underline">
                    <Instagram className="w-4 h-4" aria-hidden="true" /> @sirinevler.final
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="p-6 sm:p-10 rounded-[32px] sm:rounded-[40px] bg-slate-100 dark:bg-accent-muted border border-black/10 dark:border-white/10 relative min-w-0"
          >
            {sent ? (
              <div className="flex flex-col items-center text-center py-12 gap-4" role="status">
                <CheckCircle2 className="w-14 h-14 text-[#E21F26]" aria-hidden="true" />
                <h2 className="text-2xl font-bold">{t('form.success_title')}</h2>
                <p className="text-foreground/60">{t('form.success_text')}</p>
              </div>
            ) : (
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label htmlFor="c-name" className="text-sm font-medium text-foreground/60 ml-1">{t('form.name')} *</label>
                    <input id="c-name" required autoComplete="name" value={form.name} onChange={(e) => set('name', e.target.value)} className={inputCls} placeholder={t('form.name_placeholder')} />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="c-phone" className="text-sm font-medium text-foreground/60 ml-1">{t('form.phone')} *</label>
                    <input id="c-phone" required type="tel" inputMode="tel" autoComplete="tel" pattern="[0-9 +()-]{10,}" value={form.phone} onChange={(e) => set('phone', e.target.value)} className={inputCls} placeholder={t('form.phone_placeholder')} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="c-email" className="text-sm font-medium text-foreground/60 ml-1">{t('form.email')}</label>
                  <input id="c-email" type="email" autoComplete="email" value={form.email} onChange={(e) => set('email', e.target.value)} className={inputCls} placeholder={t('form.email_placeholder')} />
                </div>
                <div className="space-y-2">
                  <label htmlFor="c-subject" className="text-sm font-medium text-foreground/60 ml-1">{t('form.subject')}</label>
                  <input id="c-subject" value={form.subject} onChange={(e) => set('subject', e.target.value)} className={inputCls} />
                </div>
                <div className="space-y-2">
                  <label htmlFor="c-message" className="text-sm font-medium text-foreground/60 ml-1">{t('form.message')}</label>
                  <textarea id="c-message" rows={4} value={form.message} onChange={(e) => set('message', e.target.value)} className={`${inputCls} resize-none`} placeholder={t('form.message_placeholder')} />
                </div>
                <KvkkConsent checked={kvkk} onChange={setKvkk} />
                {error && <p role="alert" className="text-sm text-[#E21F26]">{error}</p>}
                <button
                  type="submit"
                  disabled={loading || !kvkk}
                  className="w-full py-4 bg-[#E21F26] hover:bg-[#BE1821] disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium rounded-2xl transition-all shadow-[0_0_20px_rgba(226,31,38,0.3)] flex items-center justify-center gap-2 group"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> : null}
                  {loading ? t('form.sending') : t('form.send')}
                  {!loading && <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      <LocationMap />
      <LetsWorkSection />
    </div>
  );
}
