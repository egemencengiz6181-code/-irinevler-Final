"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function HeroMain() {
  const t = useTranslations("HeroMain");
  return (
    <section className="relative min-h-screen min-h-[100svh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-background via-background to-muted pt-28 pb-24 md:pt-32">
      {/* Simple gradient background */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950" />

      {/* ── SCHOOL IMAGE BACKGROUND ──────────────────────────── */}
      <div className="absolute inset-0 z-[1] overflow-hidden">
        <Image
          src="/okul/okul.jpeg"
          alt=""
          fill
          className="object-cover object-center opacity-[0.08]"
          sizes="100vw"
          loading="lazy"
        />
      </div>

      {/* Vignette overlay */}
      <div className="absolute inset-0 z-[2] bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,transparent_40%,rgba(255,255,255,0.9)_100%)] dark:bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,transparent_40%,rgba(0,0,0,0.9)_100%)]" />

      {/* Simple glow - no animation */}
      <div
        className="absolute z-[2] w-[500px] h-[500px] rounded-full opacity-[0.06]"
        style={{
          background: "radial-gradient(circle, #E21F26 0%, #2E3192 50%, transparent 80%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* ── CONTENT (z-10) ───────────────────────────────────── */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Title (eyebrow H1'in parçası: anahtar kelime görünür biçimde başlıkta) */}
        <h1
          className="text-[2.75rem] sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.04] text-slate-900 dark:text-white mb-6 md:mb-8"
        >
          <span className="mb-6 md:mb-8 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E21F26]/30 bg-[#E21F26]/10 text-xs font-semibold tracking-[0.2em] uppercase leading-normal text-[#E21F26]/90">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E21F26] animate-pulse" aria-hidden="true" />
            Şirinevler Final Dershanesi · YKS Kursu
          </span>
          <span className="sr-only"> — </span>
          <br />
          {t("title_prefix")}{" "}
          <span
            style={{
              background: "linear-gradient(to right, #E21F26, #E65F5F, #2E3192)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent",
              display: "inline-block",
            }}
          >
            {t("title_highlight")}
          </span>
          <br />
          {t("title_suffix")}
        </h1>

        {/* Subtitle */}
        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-base sm:text-lg md:text-xl text-slate-500 dark:text-white/50 font-light leading-relaxed max-w-2xl mx-auto mb-10 md:mb-12"
        >
          {t("subtitle")}
        </motion.p>

        {/* CTA */}
        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="https://wa.me/902125517273"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#E21F26] hover:bg-[#BE1821] text-white font-semibold text-sm tracking-wide transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_32px_rgba(226,31,38,0.45)] hover:shadow-[0_0_48px_rgba(226,31,38,0.6)]"
            style={{ backgroundColor: '#E21F26' }}
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            {t("cta")}
            <ArrowRight className="w-4 h-4 -translate-x-1 group-hover:translate-x-0 transition-transform" aria-hidden="true" />
          </a>
          <a
            href="tel:+902125517273"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-black/15 dark:border-white/15 text-slate-900 dark:text-white font-semibold text-sm tracking-wide hover:border-[#E21F26]/60 transition-colors"
          >
            <Phone className="w-4 h-4 text-[#E21F26]" aria-hidden="true" />
            0 (212) 551 72 73
          </a>
        </motion.div>
      </div>

      {/* ── BOTTOM FADE ──────────────────────────────────────── */}
      <div className="absolute bottom-0 left-0 right-0 h-32 z-[2] bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
