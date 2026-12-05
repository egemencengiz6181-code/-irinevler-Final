import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Clock } from 'lucide-react';
import { blogPosts } from '@/content/blog';
import { buildMetadata, breadcrumbJsonLd, absoluteUrl } from '@/lib/seo';
import { SITE } from '@/config/site';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    title: 'YKS ve Dershane Blogu | Şirinevler Final Dershanesi',
    description:
      'Şirinevler Final Dershanesi blogu: YKS hazırlık rehberleri, TYT-AYT çalışma programları, mezun hazırlığı ve Şirinevler–Bahçelievler dershane seçimi üzerine yazılar.',
    path: `/${locale}/blog`,
  });
}

const dateFmt = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });

export default async function BlogIndexPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const posts = [...blogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  const jsonLd = [
    breadcrumbJsonLd([
      { name: 'Ana Sayfa', path: `/${locale}` },
      { name: 'Blog', path: `/${locale}/blog` },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: `${SITE.name} Blog`,
      url: absoluteUrl(`/${locale}/blog`),
      inLanguage: 'tr-TR',
      publisher: { '@type': 'EducationalOrganization', name: SITE.legalName, url: SITE.origin },
      blogPost: posts.map((p) => ({
        '@type': 'BlogPosting',
        headline: p.title,
        url: absoluteUrl(`/${locale}/blog/${p.slug}`),
        datePublished: p.publishedAt,
      })),
    },
  ];

  return (
    <div className="min-h-screen pt-36 md:pt-44 pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="max-w-6xl mx-auto px-6">
        <header className="text-center mb-14 md:mb-20">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#E21F26] mb-4">Blog</p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white mb-5">
            YKS ve Dershane Rehberi
          </h1>
          <p className="text-base md:text-lg text-slate-600 dark:text-white/50 max-w-2xl mx-auto">
            Şirinevler ve Bahçelievler’de YKS’ye hazırlanan öğrenciler ve veliler için çalışma programları, dershane seçimi ve mezun hazırlığı üzerine rehber yazılar.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col rounded-3xl overflow-hidden border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] hover:border-[#E21F26]/40 transition-colors"
            >
              <Link href={`/${locale}/blog/${post.slug}`} className="relative block aspect-[16/10] overflow-hidden" tabIndex={-1} aria-hidden="true">
                <Image
                  src={post.cover}
                  alt={post.coverAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
              <div className="flex flex-col flex-1 p-6">
                <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-white/40 mb-3">
                  <span className="px-2.5 py-1 rounded-full bg-[#E21F26]/10 text-[#E21F26] font-semibold">{post.category}</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" /> {post.readingMinutes} dk
                  </span>
                </div>
                <h2 className="text-lg font-bold leading-snug text-slate-900 dark:text-white mb-3">
                  <Link href={`/${locale}/blog/${post.slug}`} className="hover:text-[#E21F26] transition-colors">
                    {post.title}
                  </Link>
                </h2>
                <p className="text-sm text-slate-600 dark:text-white/50 leading-relaxed mb-5 flex-1">{post.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-white/40">
                  <time dateTime={post.publishedAt}>{dateFmt.format(new Date(post.publishedAt))}</time>
                  <Link
                    href={`/${locale}/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#E21F26]"
                    aria-label={`${post.title} yazısını oku`}
                  >
                    Devamını oku <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
