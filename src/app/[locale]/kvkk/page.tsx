import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage, { ControllerCard } from '@/components/legal/LegalPage';
import { SITE } from '@/config/site';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'KVKK Aydınlatma Metni | Şirinevler Final Özel Öğretim Kursu',
  description:
    '6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında Şirinevler Final Özel Öğretim Kursu kişisel veri işleme aydınlatma metni.',
  path: '/tr/kvkk',
});

export default function KvkkPage() {
  return (
    <LegalPage
      title="KVKK Aydınlatma Metni"
      path="/tr/kvkk"
      intro={
        <>
          <p>
            <strong>{SITE.legalName}</strong> (“Kurum”) olarak, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”)
            uyarınca veri sorumlusu sıfatıyla; öğrencilerimizin, velilerimizin, aday öğrencilerin ve web sitemizi
            ziyaret eden kişilerin kişisel verilerini hukuka ve dürüstlük kurallarına uygun şekilde işlemekteyiz. Bu
            aydınlatma metni, KVKK’nın 10. maddesi ve Aydınlatma Yükümlülüğünün Yerine Getirilmesinde Uyulacak Usul ve
            Esaslar Hakkında Tebliğ kapsamında hazırlanmıştır.
          </p>
          <ControllerCard />
        </>
      }
      sections={[
        {
          title: 'İşlenen Kişisel Veri Kategorileri',
          content: (
            <ul>
              <li><strong>Kimlik bilgileri:</strong> Öğrenci ve veli adı soyadı, T.C. kimlik numarası (kesin kayıt aşamasında), doğum tarihi.</li>
              <li><strong>İletişim bilgileri:</strong> Telefon numarası, e-posta adresi, adres, ilçe bilgisi.</li>
              <li><strong>Eğitim bilgileri:</strong> Sınıf seviyesi, okul adı, ilgilenilen program, deneme sınavı sonuçları, devam durumu, rehberlik görüşme notları.</li>
              <li><strong>Müşteri işlem bilgileri:</strong> Bilgi ve ön görüşme talepleri, form aracılığıyla iletilen mesajlar, sözleşme ve ödeme bilgileri.</li>
              <li><strong>İşlem güvenliği bilgileri:</strong> IP adresi, tarayıcı ve cihaz bilgileri, site kullanım kayıtları.</li>
              <li><strong>Pazarlama bilgileri:</strong> Çerezler aracılığıyla elde edilen reklam ve ziyaret tercihleri (yalnızca ilgili hukuki sebep veya açık rıza bulunması hâlinde).</li>
            </ul>
          ),
        },
        {
          title: 'Kişisel Verilerin İşlenme Amaçları',
          content: (
            <ul>
              <li>Bilgi, ön görüşme ve kayıt taleplerinin alınması, değerlendirilmesi ve tarafınıza dönüş yapılması,</li>
              <li>Kayıt ve eğitim sözleşmesinin kurulması ve ifası, eğitim-öğretim faaliyetlerinin yürütülmesi,</li>
              <li>Öğrenci başarısının takibi, deneme sınavlarının değerlendirilmesi, rehberlik ve veli bilgilendirme süreçlerinin yürütülmesi,</li>
              <li>Millî Eğitim Bakanlığı mevzuatı ve 5580 sayılı Özel Öğretim Kurumları Kanunu başta olmak üzere ilgili mevzuattan doğan yükümlülüklerin yerine getirilmesi,</li>
              <li>Finans, muhasebe ve faturalandırma işlemlerinin yürütülmesi,</li>
              <li>Web sitesinin güvenliğinin sağlanması, kullanıcı deneyiminin iyileştirilmesi ve ziyaret istatistiklerinin oluşturulması,</li>
              <li>Açık rızanızın bulunması hâlinde kampanya, tanıtım ve reklam faaliyetlerinin yürütülmesi,</li>
              <li>Yetkili kamu kurum ve kuruluşlarının bilgi taleplerinin karşılanması, olası uyuşmazlıklarda hakların korunması.</li>
            </ul>
          ),
        },
        {
          title: 'Kişisel Veri Toplamanın Yöntemi ve Hukuki Sebebi',
          content: (
            <>
              <p>
                Kişisel verileriniz; web sitemizdeki iletişim, ön görüşme ve başvuru formları, telefon, e-posta, WhatsApp,
                sosyal medya hesaplarımız, kurumumuzda yüz yüze yapılan görüşmeler, kayıt formları ve çerezler aracılığıyla
                tamamen veya kısmen otomatik yollarla ya da veri kayıt sisteminin parçası olarak otomatik olmayan yollarla
                toplanmaktadır.
              </p>
              <p>Kişisel verileriniz KVKK’nın 5. maddesinde yer alan aşağıdaki hukuki sebeplere dayanılarak işlenir:</p>
              <ul>
                <li>Bir sözleşmenin kurulması veya ifasıyla doğrudan doğruya ilgili olması (md. 5/2-c),</li>
                <li>Veri sorumlusunun hukuki yükümlülüğünü yerine getirebilmesi için zorunlu olması (md. 5/2-ç),</li>
                <li>Bir hakkın tesisi, kullanılması veya korunması için zorunlu olması (md. 5/2-e),</li>
                <li>İlgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla veri sorumlusunun meşru menfaatleri için zorunlu olması (md. 5/2-f),</li>
                <li>Yukarıdaki sebeplerin bulunmadığı hâllerde (örneğin pazarlama amaçlı iletişim ve reklam çerezleri) açık rızanız (md. 5/1).</li>
              </ul>
            </>
          ),
        },
        {
          title: 'Kişisel Verilerin Aktarılması',
          content: (
            <>
              <p>Kişisel verileriniz, yukarıdaki amaçlarla sınırlı olmak kaydıyla ve KVKK’nın 8. ve 9. maddelerine uygun olarak;</p>
              <ul>
                <li>Millî Eğitim Bakanlığı ve bağlı birimleri ile kanunen yetkili diğer kamu kurum ve kuruluşlarına,</li>
                <li>Kurumumuzun bağlı bulunduğu {SITE.parentOrganization.name} yönetimine (idari ve operasyonel süreçlerle sınırlı olarak),</li>
                <li>Web sitesi barındırma, e-posta, bulut depolama, muhasebe ve yazılım hizmeti aldığımız tedarikçilere,</li>
                <li>Reklam çerezlerine açık rıza vermeniz hâlinde, reklam ölçümü ve hedefleme amacıyla Google, Meta Platforms ve TikTok şirketlerine (hash’lenmiş telefon ve e-posta, IP adresi, tarayıcı ve çerez bilgileri),</li>
                <li>Hukuki uyuşmazlıklarda avukat, mali müşavir ve denetçilere</li>
              </ul>
              <p>
                aktarılabilecektir. Hizmet aldığımız bazı teknoloji sağlayıcılarının (ör. barındırma, e-posta ve reklam
                hizmetleri) sunucularının yurt dışında bulunması nedeniyle verileriniz, KVKK’nın 9. maddesinde öngörülen
                uygun güvenceler sağlanarak veya ilgili şartların varlığı hâlinde yurt dışına aktarılabilir.
              </p>
            </>
          ),
        },
        {
          title: 'Kişisel Verilerin Saklanma Süresi',
          content: (
            <p>
              Kişisel verileriniz, işleme amacının gerektirdiği süre ve ilgili mevzuatta öngörülen yasal saklama süreleri
              boyunca muhafaza edilir. Kayıtla sonuçlanmayan bilgi taleplerine ilişkin veriler, talebin sonuçlanmasından
              itibaren makul bir süre sonunda silinir, yok edilir veya anonim hâle getirilir.
            </p>
          ),
        },
        {
          title: 'KVKK’nın 11. Maddesi Kapsamındaki Haklarınız',
          content: (
            <>
              <p>Kişisel veri sahibi olarak Kuruma başvurarak;</p>
              <ul>
                <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme,</li>
                <li>İşlenmişse buna ilişkin bilgi talep etme,</li>
                <li>İşlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
                <li>Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,</li>
                <li>Eksik veya yanlış işlenmiş olması hâlinde düzeltilmesini isteme,</li>
                <li>KVKK’nın 7. maddesindeki şartlar çerçevesinde silinmesini veya yok edilmesini isteme,</li>
                <li>Düzeltme, silme veya yok etme işlemlerinin verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme,</li>
                <li>İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme,</li>
                <li>Kanuna aykırı işleme sebebiyle zarara uğramanız hâlinde zararın giderilmesini talep etme</li>
              </ul>
              <p>haklarına sahipsiniz.</p>
            </>
          ),
        },
        {
          title: 'Başvuru Yöntemi',
          content: (
            <>
              <p>
                Haklarınıza ilişkin taleplerinizi, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ’e uygun olarak;
                kimliğinizi tespit edici belgelerle birlikte <strong>{SITE.address.full}</strong> adresine yazılı olarak
                iletebilir veya sistemimizde kayıtlı e-posta adresinizden{' '}
                <a href={`mailto:${SITE.email}`} className="text-[#E21F26] underline underline-offset-4">{SITE.email}</a>{' '}
                adresine gönderebilirsiniz.
              </p>
              <p>
                Başvurularınız, talebin niteliğine göre en kısa sürede ve en geç <strong>30 gün</strong> içinde ücretsiz
                olarak sonuçlandırılır. İşlemin ayrıca bir maliyet gerektirmesi hâlinde Kişisel Verileri Koruma Kurulu
                tarafından belirlenen tarife uygulanabilir.
              </p>
              <p>
                Web sitemizde kullanılan çerezler hakkında ayrıntılı bilgi için{' '}
                <Link href="/tr/cerez-politikasi" className="text-[#E21F26] underline underline-offset-4">Çerez Politikası</Link>, genel
                gizlilik uygulamalarımız için{' '}
                <Link href="/tr/gizlilik-politikasi" className="text-[#E21F26] underline underline-offset-4">Gizlilik Politikası</Link>{' '}
                sayfalarımızı inceleyebilirsiniz.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
