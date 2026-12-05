import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ReneeServiceCard from '@/components/ui/renee-service-card';

const serviceSlugs = ['9-sinif', '10-sinif', '11-sinif', '12-sinif', 'mezun', '12-sinif-vip', 'mezun-vip', 'acik-lise', 'deneme-kulubu', 'ozel-ders'];

export default async function ServicesSection({ locale = 'tr' }: { locale?: string }) {
  const t = await getTranslations('Services');

  const services = serviceSlugs.map((slug) => ({
    slug,
    title: t(`items.${slug}.title`),
    description: t(`items.${slug}.description`),
    href: `/services/${slug}`,
    features: (t.raw(`items.${slug}.features`) as string[]).slice(0, 4),
  }));

  return (
    <section className="py-20 md:py-32 relative overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12 md:mb-24">
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-primary mb-4">{t('title')}</h2>
          <h3 className="text-4xl md:text-6xl font-bold tracking-tighter text-slate-900 dark:text-white">{t('subtitle')}</h3>
        </div>

        {/* Mobil: kompakt liste (çevirmeli kartlar mobilde çok uzun yer kaplıyordu) */}
        <ul className="md:hidden grid grid-cols-1 gap-3">
          {services.map((service) => (
            <li key={service.slug}>
              <Link
                href={`/${locale}${service.href}`}
                className="flex items-center gap-4 rounded-2xl border border-black/10 dark:border-white/10 bg-gradient-to-br from-black/[0.03] dark:from-white/[0.04] to-primary/10 p-4 active:scale-[0.99] transition-transform"
              >
                <div className="min-w-0 flex-1">
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">{service.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-white/50 line-clamp-2">{service.description}</p>
                </div>
                <ArrowRight className="w-4 h-4 shrink-0 text-[#E21F26]" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex flex-wrap justify-center gap-8">
          {services.map((service) => (
            <div key={service.slug} className="w-full md:w-[calc(50%-16px)] lg:w-[calc(25%-24px)]">
              <ReneeServiceCard {...service} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
