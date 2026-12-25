import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage, { ControllerCard } from '@/components/legal/LegalPage';
import { SITE } from '@/config/site';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Gizlilik Politikası | Şirinevler Final Özel Öğretim Kursu',
  description:
    'Şirinevler Final Dershanesi (Şirinevler Final Özel Öğretim Kursu) web sitesi gizlilik politikası: toplanan bilgiler, kullanım amaçları, Google ve Meta reklam ve analiz hizmetleri, haklarınız.',
  path: '/tr/gizlilik-politikasi',
});

const a = 'text-[#E21F26] underline underline-offset-4';

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Gizlilik Politikası"
      path="/tr/gizlilik-politikasi"
      intro={
        <>
          <p>
            Bu Gizlilik Politikası, <strong>{SITE.legalName}</strong> (“Şirinevler Final Dershanesi”, “Kurum”, “biz”)
            tarafından işletilen <strong>{SITE.origin.replace('https://', '')}</strong> web sitesini ziyaret ettiğinizde
            veya bizimle iletişime geçtiğinizde bilgilerinizin nasıl toplandığını, kullanıldığını ve korunduğunu açıklar.
            Kurumumuz, {SITE.parentOrganization.name} bünyesinde faaliyet gösteren bir özel öğretim kursudur.
          </p>
          <ControllerCard />
        </>
      }
      sections={[
        {
          title: 'Topladığımız Bilgiler',
          content: (
            <>
              <p><strong>Sizin bize verdiğiniz bilgiler:</strong> İletişim, ön görüşme ve başvuru formlarını doldurduğunuzda ad soyad, telefon, e-posta, öğrencinin sınıfı, okulu, ilçe bilgisi ve mesajınız gibi bilgileri bizimle paylaşırsınız.</p>
              <p><strong>Otomatik olarak toplanan bilgiler:</strong> Siteyi ziyaret ettiğinizde IP adresi, tarayıcı türü, cihaz bilgisi, ziyaret edilen sayfalar, ziyaret süresi ve yönlendiren kaynak gibi teknik bilgiler sunucu kayıtları ve çerezler aracılığıyla toplanabilir.</p>
            </>
          ),
        },
        {
          title: 'Bilgilerin Kullanım Amaçları',
          content: (
            <ul>
              <li>Bilgi, ön görüşme ve kayıt taleplerinize telefon, e-posta veya WhatsApp ile dönüş yapmak,</li>
              <li>Size uygun eğitim programını belirlemek ve kayıt sürecini yürütmek,</li>
              <li>Web sitemizin güvenliğini sağlamak, hataları tespit etmek ve performansını iyileştirmek,</li>
              <li>Reklam kampanyalarımızın etkinliğini ölçmek ve izniniz dahilinde ilgi alanlarınıza uygun tanıtımlar göstermek,</li>
              <li>Yasal yükümlülüklerimizi yerine getirmek.</li>
            </ul>
          ),
        },
        {
          title: 'Google ve Meta Reklam / Analiz Hizmetleri',
          content: (
            <>
              <p>
                Web sitemizde Google Ads (dönüşüm izleme ve yeniden pazarlama) ve Google Analytics gibi Google LLC hizmetleri
                kullanılabilir. Bu hizmetler, sitemizi ziyaretinizi ve formlarımızın gönderilmesi gibi dönüşümleri ölçmek ve
                daha önce sitemizi ziyaret etmiş kullanıcılara Google arama ağı ve iş ortağı sitelerde reklam göstermek için
                çerezler ve benzeri teknolojiler kullanabilir.
              </p>
              <ul>
                <li>
                  Google’ın verileri nasıl kullandığı hakkında bilgi:{' '}
                  <a className={a} href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">policies.google.com/technologies/partner-sites</a>
                </li>
                <li>
                  Kişiselleştirilmiş reklamları devre dışı bırakmak için:{' '}
                  <a className={a} href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">adssettings.google.com</a>
                </li>
                <li>
                  Google Analytics’i devre dışı bırakma eklentisi:{' '}
                  <a className={a} href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">tools.google.com/dlpage/gaoptout</a>
                </li>
              </ul>
              <p>
                <strong>Meta (Facebook/Instagram):</strong> Reklam çerezlerini kabul etmeniz hâlinde Meta Pikseli ve
                Dönüşümler API’si ile ziyaretler, form gönderimleri ve telefon/WhatsApp tıklamaları ölçülür; form
                gönderdiğinizde telefon ve e-posta bilginiz hash’lenerek Meta ile paylaşılır. İzin vermezseniz bu
                paylaşım yapılmaz.
              </p>
              <p>
                <strong>Google Etiket Yöneticisi:</strong> Ölçüm etiketlerini yönetmek için her sayfada yüklenir. Reklam
                çerezlerini kabul etmeniz hâlinde, form gönderdiğinizde telefon ve e-posta bilginizin hash’lenmiş özeti
                reklam ölçümü amacıyla Google, Meta ve TikTok ile paylaşılabilir. İzin vermezseniz bu özetler oluşturulmaz.
              </p>
              <p>
                Reklam ve analiz çerezleri yalnızca ilgili mevzuatın öngördüğü şartlar çerçevesinde kullanılır. Ayrıntılar
                için <Link className={a} href="/tr/cerez-politikasi">Çerez Politikamızı</Link> inceleyebilirsiniz.
              </p>
            </>
          ),
        },
        {
          title: 'Bilgilerin Paylaşılması',
          content: (
            <p>
              Kişisel bilgilerinizi satmayız veya kiralamayız. Bilgileriniz yalnızca hizmetin sunulması için gerekli olduğu
              ölçüde; barındırma, e-posta ve reklam hizmeti aldığımız teknoloji sağlayıcılarıyla, bağlı bulunduğumuz{' '}
              {SITE.parentOrganization.name} yönetimiyle ve kanunen yetkili kamu kurumlarıyla paylaşılabilir. Ayrıntılı
              bilgi <Link className={a} href="/tr/kvkk">KVKK Aydınlatma Metni</Link>’nde yer almaktadır.
            </p>
          ),
        },
        {
          title: 'Reşit Olmayan Kullanıcılar',
          content: (
            <p>
              Eğitim hizmetlerimiz lise öğrencilerine yönelik olduğundan, 18 yaşından küçük öğrencilere ait bilgilerin
              formlar aracılığıyla velileri tarafından ya da velilerinin bilgisi dahilinde iletilmesini rica ederiz. Kesin
              kayıt işlemleri veli ile birlikte yapılır.
            </p>
          ),
        },
        {
          title: 'Bilgi Güvenliği',
          content: (
            <p>
              Sitemiz HTTPS (SSL/TLS) ile şifrelenmiş bağlantı üzerinden sunulur. Bilgilerinizi yetkisiz erişime, kayba ve
              kötüye kullanıma karşı korumak için makul teknik ve idari tedbirleri uygularız. Bununla birlikte internet
              üzerinden yapılan hiçbir veri iletiminin %100 güvenli olduğu garanti edilemez.
            </p>
          ),
        },
        {
          title: 'Üçüncü Taraf Bağlantıları',
          content: (
            <p>
              Sitemiz; Google Haritalar, Instagram, WhatsApp ve {SITE.parentOrganization.name} web sitesi gibi üçüncü taraf
              sitelere bağlantılar içerebilir. Bu sitelerin gizlilik uygulamalarından Kurumumuz sorumlu değildir; ilgili
              sitelerin gizlilik politikalarını incelemenizi öneririz.
            </p>
          ),
        },
        {
          title: 'Haklarınız',
          content: (
            <p>
              6698 sayılı KVKK’nın 11. maddesi kapsamındaki haklarınızı kullanmak için{' '}
              <a className={a} href={`mailto:${SITE.email}`}>{SITE.email}</a> adresine e-posta gönderebilir veya{' '}
              {SITE.address.full} adresine yazılı olarak başvurabilirsiniz.
            </p>
          ),
        },
        {
          title: 'Politika Değişiklikleri',
          content: (
            <p>
              Bu politikayı zaman zaman güncelleyebiliriz. Güncel sürüm her zaman bu sayfada, “Son güncelleme” tarihiyle
              birlikte yayımlanır.
            </p>
          ),
        },
      ]}
    />
  );
}
