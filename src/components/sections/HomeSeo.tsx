import Link from 'next/link';
import { MapPin, ArrowRight } from 'lucide-react';
import { SITE } from '@/config/site';
import { blogPosts } from '@/content/blog';

const faqs = [
  {
    q: 'Şirinevler Final Dershanesi nerede?',
    a: `Kurumumuz ${SITE.address.full} adresindedir. Şirinevler, Yenibosna, Kocasinan, Siyavuşpaşa, Soğanlı ve Bahçelievler’in diğer mahallelerinden kolayca ulaşılabilir.`,
  },
  {
    q: 'Hangi sınıflara YKS hazırlık programı var?',
    a: '9, 10, 11 ve 12. sınıf öğrencileri ile mezun ve açık lise öğrencilerine yönelik programlarımız bulunur. Bunlara ek olarak 12. sınıf VIP, mezun VIP, birebir özel ders ve deneme kulübü seçenekleri sunuyoruz.',
  },
  {
    q: 'Şirinevler Final Dershanesi’nin yasal unvanı nedir?',
    a: `Kurumumuzun yasal unvanı ${SITE.legalName}’dur ve ${SITE.parentOrganization.name} bünyesinde hizmet vermektedir.`,
  },
  {
    q: 'Deneme sınavı ve rehberlik hizmeti veriliyor mu?',
    a: 'Evet. Programlarımızda haftalık deneme sınavları, yapay zekâ destekli analizlerle kişiye özel soru kitapçıkları, haftalık bireysel rehberlik ve veli bilgilendirme yer alır.',
  },
  {
    q: 'Kayıt ve ön görüşme için ne yapmalıyım?',
    a: `${SITE.phone} numaralı telefondan bizi arayabilir, web sitemizdeki formu doldurabilir veya kurumumuzu ziyaret ederek ücretsiz ön görüşme yapabilirsiniz.`,
  },
];

export default function HomeSeo({ locale }: { locale: string }) {
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  return (
    <section aria-labelledby="home-seo" className="py-24 md:py-32 relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <div className="max-w-6xl mx-auto px-6 grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#E21F26] mb-4">Şirinevler · Bahçelievler</p>
          <h2 id="home-seo" className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">
            Şirinevler’de YKS Kursu ve Dershane: Şirinevler Final
          </h2>
          <div className="space-y-4 text-base leading-7 text-slate-600 dark:text-white/60">
            <p>
              <strong className="text-slate-900 dark:text-white">{SITE.legalName}</strong>, Bahçelievler Şirinevler’de lise
              öğrencilerine ve mezunlara YKS (TYT–AYT) hazırlık eğitimi veren bir dershanedir. Deneyimli öğretmen kadrosu,
              haftalık deneme sınavları ve bireysel rehberlikle öğrencilerimizi hedefledikleri üniversiteye hazırlıyoruz.
            </p>
            <p>
              <Link href={`/${locale}/services/9-sinif`} className="text-[#E21F26] hover:underline">9. sınıf</Link>,{' '}
              <Link href={`/${locale}/services/10-sinif`} className="text-[#E21F26] hover:underline">10. sınıf</Link>,{' '}
              <Link href={`/${locale}/services/11-sinif`} className="text-[#E21F26] hover:underline">11. sınıf</Link> ve{' '}
              <Link href={`/${locale}/services/12-sinif`} className="text-[#E21F26] hover:underline">12. sınıf YKS kursu</Link>{' '}
              programlarımızın yanı sıra{' '}
              <Link href={`/${locale}/services/mezun`} className="text-[#E21F26] hover:underline">mezun programı</Link>,{' '}
              <Link href={`/${locale}/services/acik-lise`} className="text-[#E21F26] hover:underline">açık lise dershanesi</Link>,{' '}
              <Link href={`/${locale}/services/ozel-ders`} className="text-[#E21F26] hover:underline">özel ders</Link> ve{' '}
              <Link href={`/${locale}/services/deneme-kulubu`} className="text-[#E21F26] hover:underline">deneme kulübü</Link>{' '}
              seçeneklerimizle her öğrenciye uygun bir yol sunuyoruz. Haftanın 7 günü açık Baykuş Kütüphanesi, öğrencilerimizin
              ders dışında da verimli çalışabilmesini sağlar.
            </p>
          </div>
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-black/10 dark:border-white/10 p-5 text-sm text-slate-600 dark:text-white/60">
            <MapPin className="w-5 h-5 text-[#E21F26] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <address className="not-italic">{SITE.address.full}</address>
              <a href={SITE.maps} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block font-semibold text-[#E21F26] hover:underline">
                Haritada gör
              </a>
            </div>
          </div>
          <div className="mt-10">
            <p className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Blogdan</p>
            <ul className="space-y-2">
              {blogPosts.map((p) => (
                <li key={p.slug}>
                  <Link href={`/${locale}/blog/${p.slug}`} className="group inline-flex items-start gap-2 text-sm text-slate-600 dark:text-white/60 hover:text-[#E21F26]">
                    <ArrowRight className="w-4 h-4 mt-0.5 shrink-0 text-[#E21F26]" aria-hidden="true" />
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">Sıkça Sorulan Sorular</h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] px-5 py-4 open:border-[#E21F26]/30"
              >
                <summary className="cursor-pointer list-none flex items-start justify-between gap-4 font-semibold text-slate-900 dark:text-white">
                  <span>{f.q}</span>
                  <span className="text-[#E21F26] text-xl leading-none transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-white/60">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
