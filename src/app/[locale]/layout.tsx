import type { Metadata } from 'next';
import {getMessages, getTranslations} from 'next-intl/server';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import MobileStickyButton from '@/components/shared/MobileStickyButton';
import Providers from './providers';
import {locales} from '@/config/locales';
import { Inter } from 'next/font/google';
import '../globals.css';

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

  const origin = 'https://www.sirinevlerfinal.com';

  return {
    title: t('title'),
    description: t('description'),
    keywords: [
      'Şirinevler Final Dershanesi',
      'Bahçelievler dershanesi',
      'YKS hazırlık',
      'TYT AYT kursu',
      'lise dershanesi',
      'üniversite sınavı hazırlık',
      'İstanbul dershanesi',
      'Şirinevler',
      'Bahçelievler',
      'deneme sınavı',
      'özel ders',
      'mezun programı',
    ],
    category: 'education',
    alternates: {
      canonical: `${origin}/${locale}`,
    },
    openGraph: {
      type: 'website',
      locale: 'tr_TR',
      siteName: 'Şirinevler Final Dershanesi',
      title: t('title'),
      description: t('description'),
      url: `${origin}/${locale}`,
      images: [
        {
          url: `${origin}/logos/final-logo.png`,
          width: 512,
          height: 512,
          alt: 'Şirinevler Final Dershanesi',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('description'),
    },
    icons: {
      icon: '/logos/final-logo.png',
      apple: '/logos/final-logo.png',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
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
    '@type': 'EducationalOrganization',
    name: 'Şirinevler Final Dershanesi',
    url: 'https://www.sirinevlerfinal.com',
    description: 'Şirinevler Final Dershanesi — Bahçelievler\'de lise ve YKS hazırlık ders programları.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Şirinevler, Bahçelievler',
      addressRegion: 'İstanbul',
      addressCountry: 'TR',
    },
    logo: 'https://www.sirinevlerfinal.com/logos/final-logo.png',
  };

  return (
    <html lang={locale} className={inter.variable} suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-background text-foreground antialiased selection:bg-primary/30 min-h-screen relative font-sans" suppressHydrationWarning>
        <Providers locale={locale} messages={messages ?? {}}>
            <Navbar />
            <main className="relative z-10 pb-20 md:pb-0">
              {children}
            </main>
            <Footer />
            {/* Mobil sticky buton — her sayfada görünür, layout seviyesinde */}
            <MobileStickyButton />
        </Providers>
      </body>
    </html>
  );
}
