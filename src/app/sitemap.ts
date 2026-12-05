import type { MetadataRoute } from 'next';
import { blogPosts } from '@/content/blog';
import { SITE } from '@/config/site';

const origin = SITE.origin;

const serviceSlugs = [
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

type Entry = MetadataRoute.Sitemap[number];

const entry = (path: string, priority: number, changeFrequency: Entry['changeFrequency'], lastModified = new Date()): Entry => ({
  url: `${origin}${path}`,
  lastModified,
  changeFrequency,
  priority,
});

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    entry('/tr', 1.0, 'weekly'),
    entry('/tr/services', 0.9, 'monthly'),
    ...serviceSlugs.map((slug) => entry(`/tr/services/${slug}`, 0.8, 'monthly')),
    entry('/tr/rehberlik', 0.7, 'monthly'),
    entry('/tr/about', 0.7, 'monthly'),
    entry('/tr/references', 0.6, 'monthly'),
    entry('/tr/contact', 0.8, 'yearly'),
    entry('/tr/blog', 0.7, 'weekly'),
    ...blogPosts.map((p) => entry(`/tr/blog/${p.slug}`, 0.7, 'monthly', new Date(p.updatedAt))),
    entry('/tr/kvkk', 0.3, 'yearly'),
    entry('/tr/gizlilik-politikasi', 0.3, 'yearly'),
    entry('/tr/cerez-politikasi', 0.3, 'yearly'),
  ];
}
