import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { buildMetadata, breadcrumbJsonLd } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Services.items.rehberlik' });
  return buildMetadata({
    title: t('meta_title'),
    description: t('meta_description'),
    path: `/${locale}/rehberlik`,
  });
}

export default async function RehberlikLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Services.items.rehberlik' });
  const crumbs = breadcrumbJsonLd([
    { name: 'Ana Sayfa', path: `/${locale}` },
    { name: t('meta_title').split('|')[0].trim(), path: `/${locale}/rehberlik` },
  ]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      {children}
    </>
  );
}
