import type { Metadata } from 'next';
import { SITE } from '@/config/site';

type BuildMetaInput = {
  title: string;
  description: string;
  /** Yerel önek dahil yol, örn: "/tr/contact" */
  path: string;
  keywords?: string[];
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
};

export function absoluteUrl(path: string) {
  if (path.startsWith('http')) return path;
  return `${SITE.origin}${path.startsWith('/') ? path : `/${path}`}`;
}

export function buildMetadata({
  title,
  description,
  path,
  keywords,
  image,
  type = 'website',
  publishedTime,
  modifiedTime,
  noindex,
}: BuildMetaInput): Metadata {
  const url = absoluteUrl(path);
  const ogImage = absoluteUrl(image ?? SITE.logo);

  return {
    title: { absolute: title },
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: url,
      languages: { 'tr-TR': url, 'x-default': url },
    },
    openGraph: {
      type,
      locale: 'tr_TR',
      siteName: SITE.name,
      title,
      description,
      url,
      images: [{ url: ogImage, alt: title }],
      ...(type === 'article' ? { publishedTime, modifiedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}
