'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import Image from 'next/image';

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const message = `
Öğrenci: ${formData.studentName}
Veli: ${formData.parentName}
Telefon: ${formData.phone}
E-posta: ${formData.email || '-'}
Sınıf: ${formData.sinif}
Okul: ${formData.school}
İlçe: ${formData.ilce}
İlgilendiği Program: ${formData.program}
${formData.note ? `Not: ${formData.note}` : ''}
    `.trim();

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${formData.studentName} (Veli: ${formData.parentName})`,
          email: formData.email || 'form@landing.com',
          subject: `Reklam Formu - ${formData.sinif} - ${formData.program}`,
          message,
        }),
      });

      if (!res.ok) throw new Error('Failed');
      setSuccess(true);
    } catch (error) {
      alert('Bir hata oluştu, lütfen tekrar deneyin.');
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
    formData.program;

  if (success) {
    return (
      <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-background via-background to-muted px-6">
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
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-background via-background to-muted px-6 py-20">
      {/* Logo */}
      <motion.div
        custom={0}
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="absolute top-8 left-1/2 -translate-x-1/2"
      >
        <Image
          src="/logos/final-logo.png"
          alt="Şirinevler Final Dershanesi"
          width={160}
          height={80}
          className="object-contain"
        />
      </motion.div>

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
          className="space-y-6 p-8 sm:p-10 rounded-2xl bg-background/50 border border-black/10 dark:border-white/10 shadow-[0_0_20px_rgba(226,31,38,0.1)]"
        >
          {/* Öğrenci Adı Soyadı */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-foreground">
              Öğrenci Adı Soyadı <span className="text-[#E21F26]">*</span>
            </label>
            <input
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
            <label className="text-sm font-semibold text-foreground">
              Veli Adı Soyadı <span className="text-[#E21F26]">*</span>
            </label>
            <input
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
            <label className="text-sm font-semibold text-foreground">
              Telefon Numarası <span className="text-[#E21F26]">*</span>
            </label>
            <input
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
            <label className="text-sm font-semibold text-foreground">
              E-posta <span className="text-muted-foreground text-xs">(opsiyonel)</span>
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-background/50 border border-black/10 dark:border-white/10 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#E21F26]/50 transition-all"
              placeholder="ornek@email.com"
            />
          </div>

          {/* Sınıf */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-foreground">
              Önümüzdeki Yıl Sınıfı <span className="text-[#E21F26]">*</span>
            </label>
            <select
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
            <label className="text-sm font-semibold text-foreground">
              Mevcut Okulu <span className="text-[#E21F26]">*</span>
            </label>
            <input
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
            <label className="text-sm font-semibold text-foreground">
              Bulunduğunuz İlçe <span className="text-[#E21F26]">*</span>
            </label>
            <input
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
            <label className="text-sm font-semibold text-foreground">
              İlgilendiğiniz Program <span className="text-[#E21F26]">*</span>
            </label>
            <select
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
            <label className="text-sm font-semibold text-foreground">
              Ek Not <span className="text-muted-foreground text-xs">(opsiyonel)</span>
            </label>
            <textarea
              value={formData.note}
              onChange={(e) => handleChange('note', e.target.value)}
              rows={4}
              className="w-full px-4 py-3 rounded-xl bg-background/50 border border-black/10 dark:border-white/10 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#E21F26]/50 transition-all resize-none"
              placeholder="Varsa eklemek istediğiniz notlar..."
            />
          </div>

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
