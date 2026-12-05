import type { Metadata, Viewport } from 'next';
import { SITE } from '@/config/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.origin),
  title: {
    default: `${SITE.name} | Şirinevler YKS Kursu – Bahçelievler`,
    template: `%s | ${SITE.name}`,
  },
  applicationName: SITE.name,
  authors: [{ name: SITE.legalName, url: SITE.origin }],
  creator: SITE.legalName,
  publisher: SITE.legalName,
  formatDetection: { telephone: true, email: true, address: true },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  icons: {
    icon: SITE.logo,
    apple: SITE.logo,
  },
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    locale: 'tr_TR',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#05010d',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
