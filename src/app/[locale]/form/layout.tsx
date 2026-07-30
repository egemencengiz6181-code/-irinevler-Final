import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Başvuru Formu | Şirinevler Final Dershanesi',
  description: 'Şirinevler Final Dershanesi başvuru formu',
  robots: {
    index: false,
    follow: false,
  },
};

export default function FormLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
