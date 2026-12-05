import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    title: 'Ön Kayıt ve Başvuru Formu | Şirinevler Final Dershanesi',
    description:
      'Şirinevler Final Özel Öğretim Kursu ön kayıt formu. YKS, lise ve mezun programları için bilgi talebinizi bırakın, sizi arayalım.',
    path: `/${locale}/form`,
    noindex: true,
  });
}

export default function FormLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
