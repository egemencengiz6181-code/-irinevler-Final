import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage from '@/components/legal/LegalPage';
import { SITE } from '@/config/site';
import { CookiePreferencesButton } from '@/components/shared/CookieConsent';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Çerez Politikası | Şirinevler Final Özel Öğretim Kursu',
  description:
    'Şirinevler Final Dershanesi web sitesinde kullanılan zorunlu, işlevsel, analitik ve reklam çerezleri ile çerez tercihlerinizi nasıl yönetebileceğiniz hakkında bilgi.',
  path: '/tr/cerez-politikasi',
});

const a = 'text-[#E21F26] underline underline-offset-4';

const cookieTypes = [
  {
    name: 'Zorunlu çerezler',
    purpose: 'Sitenin güvenli ve doğru çalışması, sayfa yönlendirmeleri ve form gönderimi için gereklidir.',
    basis: 'Sözleşmenin ifası / meşru menfaat',
  },
  {
    name: 'İşlevsel çerezler ve yerel depolama',
    purpose: 'Açık/koyu tema tercihiniz gibi ayarların hatırlanmasını sağlar.',
    basis: 'Meşru menfaat',
  },
  {
    name: 'Analitik çerezler',
    purpose: 'Ziyaret sayısı, sayfa görüntüleme ve trafik kaynağı gibi istatistiklerle siteyi iyileştirmemize yardımcı olur (ör. Google Analytics).',
    basis: 'Açık rıza',
  },
  {
    name: 'Reklam / pazarlama çerezleri',
    purpose: 'Meta Pikseli (Facebook/Instagram) ve Google Ads ile dönüşüm ölçümü ve yeniden pazarlama yaparak reklamlarımızın etkinliğini ölçer, ilgi alanınıza uygun reklam gösterilmesini sağlar.',
    basis: 'Açık rıza',
  },
];

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Çerez Politikası"
      path="/tr/cerez-politikasi"
      intro={
        <p>
          <strong>{SITE.legalName}</strong> olarak web sitemizde (<strong>{SITE.origin.replace('https://', '')}</strong>)
          size daha iyi bir deneyim sunmak, siteyi güvenli şekilde çalıştırmak ve reklamlarımızın performansını ölçmek
          için çerezler ve benzeri teknolojiler kullanabiliriz. Bu politika, 6698 sayılı KVKK ve ilgili düzenlemeler
          kapsamında çerez kullanımımız hakkında sizi bilgilendirmek amacıyla hazırlanmıştır.
        </p>
      }
      sections={[
        {
          title: 'Çerez Nedir?',
          content: (
            <p>
              Çerezler, bir web sitesini ziyaret ettiğinizde tarayıcınız aracılığıyla cihazınıza kaydedilen küçük metin
              dosyalarıdır. Oturum çerezleri tarayıcı kapatıldığında silinir; kalıcı çerezler ise belirli bir süre
              boyunca cihazınızda kalır.
            </p>
          ),
        },
        {
          title: 'Kullandığımız Çerez Türleri',
          content: (
            <div className="overflow-x-auto -mx-1">
              <table className="w-full min-w-[520px] text-sm border-separate border-spacing-0 rounded-2xl overflow-hidden border border-black/10 dark:border-white/10">
                <thead>
                  <tr className="bg-black/[0.04] dark:bg-white/[0.05] text-left text-slate-900 dark:text-white">
                    <th scope="col" className="p-3 font-semibold">Tür</th>
                    <th scope="col" className="p-3 font-semibold">Amaç</th>
                    <th scope="col" className="p-3 font-semibold">Hukuki sebep</th>
                  </tr>
                </thead>
                <tbody>
                  {cookieTypes.map((c) => (
                    <tr key={c.name} className="align-top">
                      <td className="p-3 border-t border-black/10 dark:border-white/10 font-medium text-slate-900 dark:text-white">{c.name}</td>
                      <td className="p-3 border-t border-black/10 dark:border-white/10">{c.purpose}</td>
                      <td className="p-3 border-t border-black/10 dark:border-white/10 whitespace-nowrap">{c.basis}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ),
        },
        {
          title: 'Üçüncü Taraf Çerezleri',
          content: (
            <p>
              Google Ads ve Google Analytics gibi hizmetler Google LLC tarafından yerleştirilen üçüncü taraf çerezleri
              kullanabilir. Google’ın veri kullanımı hakkında bilgi için{' '}
              <a className={a} href="https://policies.google.com/technologies/cookies" target="_blank" rel="noopener noreferrer">Google Çerez Politikası</a>
              ’nı inceleyebilir, kişiselleştirilmiş reklamları{' '}
              <a className={a} href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google Reklam Ayarları</a>{' '}
              üzerinden kapatabilirsiniz. Haritalar ve gömülü içerikler (Google Haritalar) kendi çerezlerini kullanabilir.
            </p>
          ),
        },
        {
          title: 'Google Etiket Yöneticisi',
          content: (
            <p>
              Google Etiket Yöneticisi, ölçüm etiketlerini yönetmek için her sayfada yüklenir ve çerez tercihiniz kendisine
              iletilir. Başarılı form gönderimleri, kişisel bilgi içermeyen bir olay olarak kaydedilir. Yalnızca reklam
              çerezlerini kabul ettiyseniz bu olaya telefon ve e-posta bilginizin SHA-256 özeti de eklenir ve reklam ölçümü
              amacıyla Google, Meta ve TikTok ile paylaşılabilir.
            </p>
          ),
        },
        {
          title: 'Meta Pikseli ve Dönüşümler API’si',
          content: (
            <>
              <p>
                Reklam çerezlerini kabul ederseniz Meta Platforms şirketlerinin sunduğu Meta Pikseli ve Dönüşümler API’si
                çalışır. Bu araçlar sayfa görüntülemelerini, başarılı form gönderimlerini ve telefon/WhatsApp bağlantısı
                tıklamalarını ölçer. Bu kapsamda IP adresi, tarayıcı bilgisi, ziyaret edilen sayfa, <code>_fbp</code> ve{' '}
                <code>_fbc</code> çerez değerleri ile form gönderdiğinizde telefon ve e-posta bilginizin geri
                döndürülmesi amaçlanmayan özeti (SHA-256 hash) Meta’ya iletilir. Öğrenci ve veli adı, okul ve mesaj
                içeriği sunucumuzdan Meta’ya gönderilmez.
              </p>
              <p>
                İzin vermediğinizde bu araçlar yüklenmez ve Meta’ya veri gönderilmez. Tercihiniz{' '}
                <code>marketing_consent</code> çerezinde 180 gün saklanır. Ayrıntılı bilgi:{' '}
                <a className={a} href="https://www.facebook.com/privacy/policy" target="_blank" rel="noopener noreferrer">Meta Gizlilik Politikası</a>.
              </p>
            </>
          ),
        },
        {
          title: 'Çerezleri Nasıl Yönetebilirsiniz?',
          content: (
            <>
              <p>
                Reklam ve analitik çerezlerine ilişkin izninizi dilediğiniz zaman değiştirebilir veya geri alabilirsiniz:{' '}
                <CookiePreferencesButton className={a} />
              </p>
              <p>Çerezleri tarayıcınızın ayarlarından silebilir veya engelleyebilirsiniz:</p>
              <ul>
                <li><a className={a} href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer">Google Chrome</a></li>
                <li><a className={a} href="https://support.apple.com/tr-tr/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer">Safari</a></li>
                <li><a className={a} href="https://support.mozilla.org/tr/kb/cerezleri-silme-web-sitelerinin-bilgilerini-kaldirma" target="_blank" rel="noopener noreferrer">Mozilla Firefox</a></li>
                <li><a className={a} href="https://support.microsoft.com/tr-tr/microsoft-edge" target="_blank" rel="noopener noreferrer">Microsoft Edge</a></li>
              </ul>
              <p>Zorunlu çerezlerin engellenmesi hâlinde sitenin bazı bölümleri (ör. formlar) düzgün çalışmayabilir.</p>
            </>
          ),
        },
        {
          title: 'İletişim',
          content: (
            <p>
              Çerez politikamızla ilgili sorularınız için <a className={a} href={`mailto:${SITE.email}`}>{SITE.email}</a>{' '}
              adresinden bize ulaşabilirsiniz. Kişisel verilerinizle ilgili ayrıntılı bilgi için{' '}
              <Link className={a} href="/tr/kvkk">KVKK Aydınlatma Metni</Link> ve{' '}
              <Link className={a} href="/tr/gizlilik-politikasi">Gizlilik Politikası</Link> sayfalarımızı inceleyebilirsiniz.
            </p>
          ),
        },
      ]}
    />
  );
}
