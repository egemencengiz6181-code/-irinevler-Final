"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { Link } from "@/navigation";
import { Mail, MapPin, Phone, Instagram, Building2 } from "lucide-react";
import { SITE } from "@/config/site";
import { CookiePreferencesButton } from "@/components/shared/CookieConsent";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

// ── TextHoverEffect ───────────────────────────────────────────────────────────
function TextHoverEffect({ text }: { text: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [maskPos, setMaskPos] = useState({ cx: "50%", cy: "50%" });

  useEffect(() => {
    if (!svgRef.current || !hovered) return;
    const svg = svgRef.current;
    const rect = svg.getBoundingClientRect();
    const x = ((cursor.x - rect.left) / rect.width) * 100;
    const y = ((cursor.y - rect.top) / rect.height) * 100;
    setMaskPos({ cx: `${x}%`, cy: `${y}%` });
  }, [cursor, hovered]);

  return (
    <svg
      ref={svgRef}
      width="100%"
      viewBox="0 0 800 100"
      xmlns="http://www.w3.org/2000/svg"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
      className="select-none cursor-default"
    >
      <defs>
        {/* Base gradient */}
        <linearGradient id="footer-text-grad-base" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7A0F13" />
          <stop offset="50%" stopColor="#E21F26" />
          <stop offset="100%" stopColor="#7A0F13" />
        </linearGradient>

        {/* Hover gradient */}
        <linearGradient id="footer-text-grad-hover" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E21F26" />
          <stop offset="40%" stopColor="#E65F5F" />
          <stop offset="100%" stopColor="#2E3192" />
        </linearGradient>

        {/* Radial mask for hover reveal */}
        <radialGradient
          id="footer-reveal-mask"
          cx={maskPos.cx}
          cy={maskPos.cy}
          r="30%"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>

        <mask id="footer-mask">
          <rect width="100%" height="100%" fill={`url(#footer-reveal-mask)`} />
        </mask>
      </defs>

      {/* Stroke-only base layer */}
      <text
        x="50%"
        y="75%"
        textAnchor="middle"
        fontSize="80"
        letterSpacing="-2"
        fontWeight="900"
        fill="none"
        stroke="url(#footer-text-grad-base)"
        strokeWidth="1"
        style={{ fontFamily: "inherit", opacity: hovered ? 0.4 : 0.25, transition: "opacity 0.4s ease" }}
      >
        {text}
      </text>

      {/* Hover-revealed filled layer */}
      <text
        x="50%"
        y="75%"
        textAnchor="middle"
        fontSize="80"
        letterSpacing="-2"
        fontWeight="900"
        fill="url(#footer-text-grad-hover)"
        stroke="url(#footer-text-grad-hover)"
        strokeWidth="0.5"
        mask="url(#footer-mask)"
        style={{ fontFamily: "inherit", opacity: hovered ? 1 : 0, transition: "opacity 0.3s ease" }}
      >
        {text}
      </text>
    </svg>
  );
}

// ── HoverFooter ───────────────────────────────────────────────────────────────
export default function HoverFooter() {
  const nt = useTranslations("Navbar");
  const ft = useTranslations("Footer");

  const navLinks = [
    { name: nt("about"), href: "/about" },
    { name: nt("services"), href: "/services" },
    { name: nt("guidance"), href: "/rehberlik" },
    { name: nt("references"), href: "/references" },
    { name: nt("blog"), href: "/blog" },
    { name: nt("contact"), href: "/contact" },
  ];

  const legalLinks = [
    { name: ft("kvkk"), href: "/kvkk" },
    { name: ft("privacy"), href: "/gizlilik-politikasi" },
    { name: ft("cookies"), href: "/cerez-politikasi" },
  ];

  const socialLinks: { icon: React.ReactNode; href: string; label: string }[] = [
    { icon: <Instagram className="w-4 h-4" />, href: SITE.instagram, label: "Instagram — @sirinevler.final" },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-black/5 dark:border-white/5 bg-transparent">
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-[#E21F26]/10  rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-16 md:pt-20 pb-28 xl:pb-8">
        {/* Top grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-14 border-b border-black/5 dark:border-white/5">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="inline-block pointer-events-auto">
              <Image
                src="/logos/final%20logo%20png.png"
                alt="Şirinevler Final Dershanesi"
                width={180}
                height={83}
                className="h-16 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-slate-500 dark:text-white/30 leading-relaxed max-w-xs">
              {ft('brand_tagline')}
            </p>
            <div className="flex gap-3">
              {socialLinks.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full border border-black/8 dark:border-white/8 bg-black/[0.03] dark:bg-white/[0.03] flex items-center justify-center text-slate-400 dark:text-white/30 hover:text-[#E21F26] hover:border-[#E21F26]/40 transition-all pointer-events-auto"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div className="space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400 dark:text-white/25">{ft('pages')}</p>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-slate-500 dark:text-white/40 hover:text-slate-900 dark:hover:text-white transition-colors pointer-events-auto"
                  >
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400 dark:text-white/25">{ft('legal')}</p>
            <ul className="space-y-3">
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-slate-500 dark:text-white/40 hover:text-slate-900 dark:hover:text-white transition-colors pointer-events-auto"
                  >
                    {l.name}
                  </Link>
                </li>
              ))}
              <li>
                <CookiePreferencesButton className="text-sm text-slate-500 dark:text-white/40 hover:text-slate-900 dark:hover:text-white transition-colors pointer-events-auto" />
              </li>
            </ul>
            <div className="text-xs leading-relaxed text-slate-500 dark:text-white/35 space-y-1">
              <p>
                <span className="font-semibold text-slate-600 dark:text-white/50">{ft('legal_name_label')}:</span> {SITE.legalName}
              </p>
              <a
                href={SITE.parentOrganization.institutionPage}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1.5 hover:text-[#E21F26] transition-colors pointer-events-auto"
              >
                <Building2 className="w-3.5 h-3.5 text-[#E21F26]" aria-hidden="true" />
                {SITE.parentOrganization.name} — {ft('parent_label')}
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-6 min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400 dark:text-white/25">{ft('contact')}</p>
            <ul className="space-y-4">
              <li>
                <a href={`mailto:${SITE.email}`} className="flex items-start gap-3 text-sm text-slate-500 dark:text-white/40 hover:text-slate-900 dark:hover:text-white transition-colors group pointer-events-auto">
                  <Mail className="w-4 h-4 text-[#E21F26] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="break-all">{SITE.email}</span>
                </a>
              </li>
              <li>
                <a href={`tel:${SITE.phoneE164}`} className="flex items-center gap-3 text-sm text-slate-500 dark:text-white/40 hover:text-slate-900 dark:hover:text-white transition-colors pointer-events-auto">
                  <Phone className="w-4 h-4 text-[#E21F26] shrink-0" aria-hidden="true" />
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a href={SITE.maps} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-sm text-slate-500 dark:text-white/40 hover:text-slate-900 dark:hover:text-white transition-colors pointer-events-auto">
                  <MapPin className="w-4 h-4 text-[#E21F26] shrink-0 mt-0.5" aria-hidden="true" />
                  <address className="not-italic">{SITE.address.full}</address>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* TextHoverEffect */}
        <div className="py-8 -mx-6 px-6 overflow-hidden">
          <TextHoverEffect text="FINAL YKS" />
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-black/5 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-center sm:text-left text-slate-500 dark:text-white/30">
            © {new Date().getFullYear()} {SITE.legalName}. {ft('rights_suffix')}
          </p>
          <p className="text-xs text-slate-400 dark:text-white/20">
            {ft('tagline')}
          </p>
        </div>
      </div>
    </footer>
  );
}
