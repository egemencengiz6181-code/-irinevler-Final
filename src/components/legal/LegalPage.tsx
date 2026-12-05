import Link from 'next/link';
import { SITE, LEGAL_LAST_UPDATED } from '@/config/site';
import { breadcrumbJsonLd } from '@/lib/seo';

export type LegalSection = { title: string; content: React.ReactNode };

const legalLinks = [
  { href: '/tr/kvkk', label: 'KVKK Aydınlatma Metni' },
  { href: '/tr/gizlilik-politikasi', label: 'Gizlilik Politikası' },
  { href: '/tr/cerez-politikasi', label: 'Çerez Politikası' },
];

export function ControllerCard() {
  return (
    <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-[180px_1fr] rounded-2xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] p-5 text-sm not-prose">
      <dt className="font-semibold text-slate-900 dark:text-white">Veri Sorumlusu</dt>
      <dd>{SITE.legalName}</dd>
      <dt className="font-semibold text-slate-900 dark:text-white">Bağlı Olduğu Kurum</dt>
      <dd>
        <a href={SITE.parentOrganization.institutionPage} target="_blank" rel="noopener" className="text-[#E21F26] underline underline-offset-4">
          {SITE.parentOrganization.name}
        </a>
      </dd>
      <dt className="font-semibold text-slate-900 dark:text-white">Adres</dt>
      <dd>{SITE.address.full}</dd>
      <dt className="font-semibold text-slate-900 dark:text-white">E-posta</dt>
      <dd className="break-all">
        <a href={`mailto:${SITE.email}`} className="text-[#E21F26] underline underline-offset-4">{SITE.email}</a>
      </dd>
      <dt className="font-semibold text-slate-900 dark:text-white">Telefon</dt>
      <dd>
        <a href={`tel:${SITE.phoneE164}`} className="text-[#E21F26] underline underline-offset-4">{SITE.phone}</a>
      </dd>
    </dl>
  );
}

export default function LegalPage({
  title,
  intro,
  path,
  sections,
}: {
  title: string;
  intro: React.ReactNode;
  path: string;
  sections: LegalSection[];
}) {
  const crumbs = breadcrumbJsonLd([
    { name: 'Ana Sayfa', path: '/tr' },
    { name: title, path },
  ]);
  return (
    <div className="min-h-screen pt-36 md:pt-44 pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <div className="max-w-3xl mx-auto px-6">
        <nav aria-label="Yasal metinler" className="mb-10 flex flex-wrap gap-2">
          {legalLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={l.href === path ? 'page' : undefined}
              className={
                'px-4 py-2 rounded-full text-xs font-semibold border transition-colors ' +
                (l.href === path
                  ? 'bg-[#E21F26] border-[#E21F26] text-white'
                  : 'border-black/10 dark:border-white/15 text-slate-600 dark:text-white/60 hover:border-[#E21F26]/50')
              }
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">{title}</h1>
        <p className="text-sm text-slate-500 dark:text-white/40 mb-8">Son güncelleme: {LEGAL_LAST_UPDATED}</p>
        <div className="legal-content text-[15px] md:text-base leading-7 text-slate-700 dark:text-white/70 space-y-4">
          <div className="space-y-4">{intro}</div>
          {sections.map((s, i) => (
            <section key={i} className="pt-6">
              <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-3">
                {i + 1}. {s.title}
              </h2>
              <div className="space-y-3">{s.content}</div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
