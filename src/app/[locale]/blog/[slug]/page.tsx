import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Clock, CalendarDays } from 'lucide-react';
import { blogPosts, getPost, type BlogBlock } from '@/content/blog';
import { locales } from '@/config/locales';
import { SITE } from '@/config/site';
import { buildMetadata, breadcrumbJsonLd, absoluteUrl } from '@/lib/seo';
import { RichText } from '@/components/blog/RichText';
import CtaButtons from '@/components/blog/CtaButtons';

export function generateStaticParams() {
  return locales.flatMap((locale) => blogPosts.map((p) => ({ locale, slug: p.slug })));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.metaTitle,
    description: post.description,
    path: `/${locale}/blog/${post.slug}`,
    keywords: post.keywords,
    image: post.cover,
    type: 'article',
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
  });
}

const dateFmt = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case 'h2':
      return <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mt-12 mb-4">{block.text}</h2>;
    case 'h3':
      return <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-8 mb-3">{block.text}</h3>;
    case 'p':
      return (
        <p className="text-base md:text-[17px] leading-8 text-slate-700 dark:text-white/70 mb-5">
          <RichText text={block.text} />
        </p>
      );
    case 'ul':
      return (
        <ul className="list-disc pl-6 space-y-2.5 mb-6 text-base md:text-[17px] leading-8 text-slate-700 dark:text-white/70 marker:text-[#E21F26]">
          {block.items.map((it, i) => (
            <li key={i}>
              <RichText text={it} />
            </li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol className="list-decimal pl-6 space-y-2.5 mb-6 text-base md:text-[17px] leading-8 text-slate-700 dark:text-white/70 marker:text-[#E21F26] marker:font-bold">
          {block.items.map((it, i) => (
            <li key={i}>
              <RichText text={it} />
            </li>
          ))}
        </ol>
      );
    case 'quote':
      return (
        <blockquote className="my-10 border-l-4 border-[#E21F26] pl-6 text-xl md:text-2xl font-semibold italic leading-relaxed text-slate-900 dark:text-white">
          “{block.text}”
        </blockquote>
      );
    case 'cta':
      return (
        <aside className="my-12 rounded-3xl border border-[#E21F26]/25 bg-[#E21F26]/[0.06] p-6 md:p-8">
          <p className="text-xl font-bold text-slate-900 dark:text-white mb-2">{block.title}</p>
          <p className="text-sm md:text-base text-slate-600 dark:text-white/60 mb-6">{block.text}</p>
          <CtaButtons />
        </aside>
      );
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = absoluteUrl(`/${locale}/blog/${post.slug}`);
  const related = blogPosts.filter((p) => p.slug !== post.slug);

  const jsonLd = [
    breadcrumbJsonLd([
      { name: 'Ana Sayfa', path: `/${locale}` },
      { name: 'Blog', path: `/${locale}/blog` },
      { name: post.title, path: `/${locale}/blog/${post.slug}` },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.description,
      image: absoluteUrl(post.cover),
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      inLanguage: 'tr-TR',
      keywords: post.keywords.join(', '),
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      author: { '@type': 'Organization', name: SITE.name, url: SITE.origin },
      publisher: {
        '@type': 'Organization',
        name: SITE.legalName,
        logo: { '@type': 'ImageObject', url: absoluteUrl(SITE.logo) },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: post.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];

  return (
    <article className="min-h-screen pt-36 md:pt-44 pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="max-w-3xl mx-auto px-6">
        <nav aria-label="Sayfa yolu" className="mb-8 text-xs text-slate-500 dark:text-white/40">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li><Link href={`/${locale}`} className="hover:text-[#E21F26]">Ana Sayfa</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href={`/${locale}/blog`} className="hover:text-[#E21F26]">Blog</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-slate-700 dark:text-white/60 line-clamp-1" aria-current="page">{post.category}</li>
          </ol>
        </nav>

        <header className="mb-10">
          <span className="inline-block px-3 py-1 rounded-full bg-[#E21F26]/10 text-[#E21F26] text-xs font-semibold mb-5">
            {post.category}
          </span>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight text-slate-900 dark:text-white mb-6">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500 dark:text-white/40">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="w-4 h-4" aria-hidden="true" />
              <time dateTime={post.publishedAt}>{dateFmt.format(new Date(post.publishedAt))}</time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4" aria-hidden="true" /> {post.readingMinutes} dk okuma
            </span>
            <span>{SITE.name}</span>
          </div>
        </header>

        <div className="relative aspect-[16/9] rounded-3xl overflow-hidden mb-12 border border-black/10 dark:border-white/10">
          <Image src={post.cover} alt={post.coverAlt} fill priority sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
        </div>

        <div>
          {post.blocks.map((b, i) => (
            <Block key={i} block={b} />
          ))}
        </div>

        <section aria-labelledby="sss" className="mt-14">
          <h2 id="sss" className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">
            Sıkça Sorulan Sorular
          </h2>
          <div className="space-y-3">
            {post.faq.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] px-5 py-4 open:border-[#E21F26]/30"
              >
                <summary className="cursor-pointer list-none flex items-start justify-between gap-4 font-semibold text-slate-900 dark:text-white">
                  <span>{f.q}</span>
                  <span className="text-[#E21F26] text-xl leading-none transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 text-sm md:text-base leading-7 text-slate-600 dark:text-white/60">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <footer className="mt-14 pt-8 border-t border-black/10 dark:border-white/10 text-sm text-slate-500 dark:text-white/40">
          Bu yazı <strong className="text-slate-700 dark:text-white/70">{SITE.legalName}</strong> tarafından hazırlanmıştır. Adres: {SITE.address.full}.
        </footer>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related" className="max-w-5xl mx-auto px-6 mt-20">
          <h2 id="related" className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-6">
            Diğer Yazılar
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/${locale}/blog/${r.slug}`}
                className="group rounded-2xl border border-black/10 dark:border-white/10 p-6 hover:border-[#E21F26]/40 transition-colors"
              >
                <p className="text-xs font-semibold text-[#E21F26] mb-2">{r.category}</p>
                <p className="font-bold text-slate-900 dark:text-white leading-snug mb-3">{r.title}</p>
                <span className="inline-flex items-center gap-1 text-sm text-slate-500 dark:text-white/50 group-hover:text-[#E21F26]">
                  Oku <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
          <Link href={`/${locale}/blog`} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-white/60 hover:text-[#E21F26]">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Tüm yazılar
          </Link>
        </section>
      )}
    </article>
  );
}
