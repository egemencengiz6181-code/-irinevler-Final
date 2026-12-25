import type { Metadata } from 'next';
import {getMessages, getTranslations} from 'next-intl/server';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import MobileStickyButton from '@/components/shared/MobileStickyButton';
import CookieConsent from '@/components/shared/CookieConsent';
import MetaPixel from '@/components/shared/MetaPixel';
import Providers from './providers';
import {locales} from '@/config/locales';
import { Inter } from 'next/font/google';
import '../globals.css';
import { SITE } from '@/config/site';
import { GTM_SNIPPET } from '@/config/gtm';
import { buildMetadata } from '@/lib/seo';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
});

export function generateStaticParams() {
  return locales.map((locale) => ({locale}));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Index' });
  return {
    ...buildMetadata({
      title: t('title'),
      description: t('description'),
      path: `/${locale}`,
    }),
    category: 'education',
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  const messages = await getMessages();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['EducationalOrganization', 'LocalBusiness'],
        '@id': `${SITE.origin}/#organization`,
        name: SITE.name,
        legalName: SITE.legalName,
        alternateName: [SITE.shortName, 'Şirinevler Final Özel Öğretim Kursu', 'Şirinevler Dershane'],
        url: SITE.origin,
        logo: `${SITE.origin}${SITE.logo}`,
        image: `${SITE.origin}/okul/okul.jpeg`,
        description:
          "Şirinevler Final Özel Öğretim Kursu — Bahçelievler Şirinevler'de 9, 10, 11, 12. sınıf ve mezun öğrencilere YKS (TYT-AYT) hazırlık, VIP program, özel ders, deneme kulübü ve rehberlik hizmeti.",
        email: SITE.email,
        telephone: SITE.phoneE164,
        priceRange: '₺₺',
        address: {
          '@type': 'PostalAddress',
          streetAddress: SITE.address.street,
          addressLocality: `${SITE.address.neighborhood}, ${SITE.address.district}`,
          addressRegion: SITE.address.city,
          addressCountry: SITE.address.country,
        },
        geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
        hasMap: SITE.maps,
        areaServed: SITE.areaServed.map((name) => ({ '@type': 'Place', name: `${name}, İstanbul` })),
        sameAs: [SITE.instagram, SITE.parentOrganization.institutionPage],
        parentOrganization: {
          '@type': 'EducationalOrganization',
          name: SITE.parentOrganization.name,
          url: SITE.parentOrganization.url,
        },
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: SITE.phoneE164,
          email: SITE.email,
          contactType: 'customer service',
          areaServed: 'TR',
          availableLanguage: ['Turkish'],
        },
        knowsAbout: ['YKS', 'TYT', 'AYT', 'Üniversite sınavı hazırlık', 'Lise takviye', 'Mezun programı', 'Açık lise'],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE.origin}/#website`,
        url: SITE.origin,
        name: SITE.name,
        inLanguage: 'tr-TR',
        publisher: { '@id': `${SITE.origin}/#organization` },
      },
    ],
  };

  return (
    <html lang={locale} className={inter.variable} suppressHydrationWarning>
      <head>
        <script id="gtm" dangerouslySetInnerHTML={{ __html: GTM_SNIPPET }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-background text-foreground antialiased selection:bg-primary/30 min-h-screen relative font-sans" suppressHydrationWarning>
        <Providers locale={locale} messages={messages ?? {}}>
            <Navbar />
            <main id="main" className="relative z-10">
              {children}
            </main>
            <Footer />
            {/* Mobil sticky buton — her sayfada görünür, layout seviyesinde */}
            <MobileStickyButton />
        </Providers>
        <CookieConsent />
        <MetaPixel />
      </body>
    </html>
  );
}
