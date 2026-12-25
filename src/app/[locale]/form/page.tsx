'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import KvkkConsent from '@/components/shared/KvkkConsent';
import { SITE } from '@/config/site';
import { newEventId, trackPixel } from '@/lib/meta-client';
import { pushLead } from '@/lib/gtm';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

const SINIF_OPTIONS = [
  '9. Sınıf',
  '10. Sınıf',
  '11. Sınıf',
  '12. Sınıf',
  'Mezun',
  'Açık Lise',
];

const PROGRAM_OPTIONS = [
  'Lise Programları',
  'Mezun Programları',
  'VIP Programlar',
  'Özel Ders',
  'Deneme Kulübü',
  'Henüz Karar Vermedim',
];

export default function FormPage() {
  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    phone: '',
    email: '',
    sinif: '',
    school: '',
    ilce: '',
    program: '',
    note: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [kvkk, setKvkk] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setError(null);
    try {
      const eventId = newEventId();
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'application',
          name: formData.studentName,
          parentName: formData.parentName,
          phone: formData.phone,
          email: formData.email,
          sinif: formData.sinif,
          school: formData.school,
          ilce: formData.ilce,
          program: formData.program,
          message: formData.note,
          kvkk,
          eventId,
        }),
      });

      if (!res.ok) throw new Error('Failed');
      trackPixel('Lead', eventId);
      await pushLead({ phone: formData.phone, email: formData.email });
      setSuccess(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setError(`Başvurunuz gönderilemedi. Lütfen tekrar deneyin veya bizi arayın: ${SITE.phone}`);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const isValid =
    formData.studentName &&
    formData.parentName &&
    formData.phone &&
    formData.sinif &&
    formData.school &&
    formData.ilce &&
    formData.program &&
    kvkk;

  if (success) {
    return (
      <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-background via-background to-muted px-6 pt-32 pb-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md text-center space-y-6"
        >
          <CheckCircle2 className="w-20 h-20 mx-auto text-green-500" strokeWidth={1.5} />
          <h1 className="text-4xl font-bold text-foreground">Başvurunuz Alındı!</h1>
          <p className="text-lg text-muted-foreground">
            En kısa sürede sizinle iletişime geçeceğiz.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <section className="relative min-h-screen flex justify-center bg-gradient-to-b from-background via-background to-muted px-4 sm:px-6 pt-32 md:pt-40 pb-24">
      <div className="relative z-10 w-full max-w-2xl">
        <motion.div
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mb-8 text-center space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E21F26]/30 bg-[#E21F26]/10 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E21F26] animate-pulse" />
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[#E21F26]/80">
              KAYIT FORMU
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
            Başvuru Formu
          </h1>
          <p className="text-lg text-muted-foreground">
            Bilgilerinizi doldurun, en kısa sürede sizinle iletişime geçelim.
          </p>
        </motion.div>

        <motion.form
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          onSubmit={handleSubmit}
          className="space-y-6 p-5 sm:p-10 rounded-2xl bg-background/50 border border-black/10 dark:border-white/10 shadow-[0_0_20px_rgba(226,31,38,0.1)]"
        >
          {/* Öğrenci Adı Soyadı */}
          <div className="space-y-2">
            <label htmlFor="f-studentName" className="text-sm font-semibold text-foreground">
              Öğrenci Adı Soyadı <span className="text-[#E21F26]">*</span>
            </label>
            <input
              id="f-studentName"
              type="text"
              required
              value={formData.studentName}
              onChange={(e) => handleChange('studentName', e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-background/50 border border-black/10 dark:border-white/10 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#E21F26]/50 transition-all"
              placeholder="Öğrenci adı ve soyadı"
            />
          </div>

          {/* Veli Adı Soyadı */}
          <div className="space-y-2">
            <label htmlFor="f-parentName" className="text-sm font-semibold text-foreground">
              Veli Adı Soyadı <span className="text-[#E21F26]">*</span>
            </label>
            <input
              id="f-parentName"
              type="text"
              required
              value={formData.parentName}
              onChange={(e) => handleChange('parentName', e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-background/50 border border-black/10 dark:border-white/10 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#E21F26]/50 transition-all"
              placeholder="Veli adı ve soyadı"
            />
          </div>

          {/* Telefon */}
          <div className="space-y-2">
            <label htmlFor="f-phone" className="text-sm font-semibold text-foreground">
              Telefon Numarası <span className="text-[#E21F26]">*</span>
            </label>
            <input
              id="f-phone"
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-background/50 border border-black/10 dark:border-white/10 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#E21F26]/50 transition-all"
              placeholder="05XX XXX XX XX"
            />
          </div>

          {/* E-posta */}
          <div className="space-y-2">
            <label htmlFor="f-email" className="text-sm font-semibold text-foreground">
              E-posta <span className="text-muted-foreground text-xs">(opsiyonel)</span>
            </label>
            <input
              id="f-email"
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-background/50 border border-black/10 dark:border-white/10 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#E21F26]/50 transition-all"
              placeholder="ornek@email.com"
            />
          </div>

          {/* Sınıf */}
          <div className="space-y-2">
            <label htmlFor="f-sinif" className="text-sm font-semibold text-foreground">
              Önümüzdeki Yıl Sınıfı <span className="text-[#E21F26]">*</span>
            </label>
            <select
              id="f-sinif"
              required
              value={formData.sinif}
              onChange={(e) => handleChange('sinif', e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-background/50 border border-black/10 dark:border-white/10 text-foreground focus:outline-none focus:ring-2 focus:ring-[#E21F26]/50 transition-all"
            >
              <option value="">Seçiniz</option>
              {SINIF_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* Okul */}
          <div className="space-y-2">
            <label htmlFor="f-school" className="text-sm font-semibold text-foreground">
              Mevcut Okulu <span className="text-[#E21F26]">*</span>
            </label>
            <input
              id="f-school"
              type="text"
              required
              value={formData.school}
              onChange={(e) => handleChange('school', e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-background/50 border border-black/10 dark:border-white/10 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#E21F26]/50 transition-all"
              placeholder="Okul adı"
            />
          </div>

          {/* İlçe */}
          <div className="space-y-2">
            <label htmlFor="f-ilce" className="text-sm font-semibold text-foreground">
              Bulunduğunuz İlçe <span className="text-[#E21F26]">*</span>
            </label>
            <input
              id="f-ilce"
              type="text"
              required
              value={formData.ilce}
              onChange={(e) => handleChange('ilce', e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-background/50 border border-black/10 dark:border-white/10 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#E21F26]/50 transition-all"
              placeholder="İlçe adı"
            />
          </div>

          {/* Program */}
          <div className="space-y-2">
            <label htmlFor="f-program" className="text-sm font-semibold text-foreground">
              İlgilendiğiniz Program <span className="text-[#E21F26]">*</span>
            </label>
            <select
              id="f-program"
              required
              value={formData.program}
              onChange={(e) => handleChange('program', e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-background/50 border border-black/10 dark:border-white/10 text-foreground focus:outline-none focus:ring-2 focus:ring-[#E21F26]/50 transition-all"
            >
              <option value="">Seçiniz</option>
              {PROGRAM_OPTIONS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          {/* Ek Not */}
          <div className="space-y-2">
            <label htmlFor="f-note" className="text-sm font-semibold text-foreground">
              Ek Not <span className="text-muted-foreground text-xs">(opsiyonel)</span>
            </label>
            <textarea
              id="f-note"
              value={formData.note}
              onChange={(e) => handleChange('note', e.target.value)}
              rows={4}
              className="w-full px-4 py-3 rounded-xl bg-background/50 border border-black/10 dark:border-white/10 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#E21F26]/50 transition-all resize-none"
              placeholder="Varsa eklemek istediğiniz notlar..."
            />
          </div>

          <KvkkConsent checked={kvkk} onChange={setKvkk} />
          {error && <p role="alert" className="text-sm text-[#E21F26]">{error}</p>}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!isValid || loading}
            className="w-full px-6 py-4 rounded-xl bg-[#E21F26] hover:bg-[#C11A20] disabled:bg-gray-400 text-white font-semibold flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(226,31,38,0.3)] disabled:shadow-none"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Gönderiliyor...
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                Başvuru Gönder
              </>
            )}
          </button>
        </motion.form>
      </div>
    </section>
  );
}
