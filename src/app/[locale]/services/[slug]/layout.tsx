import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { buildMetadata, breadcrumbJsonLd, absoluteUrl } from '@/lib/seo';
import { SITE } from '@/config/site';

const validSlugs = [
  '9-sinif',
  '10-sinif',
  '11-sinif',
  '12-sinif',
  'mezun',
  '12-sinif-vip',
  'mezun-vip',
  'acik-lise',
  'deneme-kulubu',
  'ozel-ders',
] as const;

type ServiceSlug = (typeof validSlugs)[number];

function isValidSlug(slug: string): slug is ServiceSlug {
  return validSlugs.includes(slug as ServiceSlug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const path = `/${locale}/services/${slug}`;

  if (!isValidSlug(slug)) {
    return { alternates: { canonical: absoluteUrl(path) } };
  }

  const t = await getTranslations({ locale, namespace: `Services.items.${slug}` });
  return buildMetadata({
    title: t('meta_title'),
    description: t('meta_description'),
    path,
  });
}

export default async function ServiceSlugLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidSlug(slug)) return <>{children}</>;

  const t = await getTranslations({ locale, namespace: `Services.items.${slug}` });
  const title = t('title');
  const path = `/${locale}/services/${slug}`;

  const jsonLd = [
    breadcrumbJsonLd([
      { name: 'Ana Sayfa', path: `/${locale}` },
      { name: 'Programlar', path: `/${locale}/services` },
      { name: title, path },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: `${title} — ${SITE.name}`,
      description: t('meta_description'),
      url: absoluteUrl(path),
      inLanguage: 'tr',
      provider: {
        '@type': 'EducationalOrganization',
        name: SITE.legalName,
        sameAs: SITE.origin,
      },
      hasCourseInstance: {
        '@type': 'CourseInstance',
        courseMode: 'onsite',
        location: {
          '@type': 'Place',
          name: SITE.name,
          address: {
            '@type': 'PostalAddress',
            streetAddress: SITE.address.street,
            addressLocality: SITE.address.district,
            addressRegion: SITE.address.city,
            addressCountry: SITE.address.country,
          },
        },
      },
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  );
}
