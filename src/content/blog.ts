// Blog içerikleri. Metin içinde **kalın** ve [bağlantı](/tr/...) sözdizimi desteklenir.

export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string; id?: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'quote'; text: string }
  | { type: 'cta'; title: string; text: string };

export type BlogPost = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  excerpt: string;
  category: string;
  keywords: string[];
  publishedAt: string; // ISO
  updatedAt: string; // ISO
  readingMinutes: number;
  cover: string;
  coverAlt: string;
  blocks: BlogBlock[];
  faq: { q: string; a: string }[];
};

export const blogPosts: BlogPost[] = [
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: 'sirinevler-dershane-secimi',
    title: "Şirinevler'de Dershane Seçimi: Doğru YKS Kursunu Bulmak İçin 8 Kriter",
    metaTitle: "Şirinevler Dershane Seçimi: En İyi YKS Kursu İçin 8 Kriter",
    description:
      "Şirinevler ve Bahçelievler'de dershane ararken nelere dikkat etmelisiniz? Sınıf mevcudu, deneme sistemi, rehberlik ve ulaşım dahil YKS kursu seçiminde 8 kriter.",
    excerpt:
      "Şirinevler'de onlarca seçenek arasında doğru YKS kursunu bulmak kolay değil. Veli ve öğrencilerin karar verirken bakması gereken 8 kriteri tek tek ele aldık.",
    category: 'Dershane Rehberi',
    keywords: [
      'Şirinevler dershane',
      'Şirinevler YKS kursu',
      'Bahçelievler dershane',
      'Şirinevler en iyi dershane',
      'Bahçelievler YKS kursu',
      'dershane seçimi',
    ],
    publishedAt: '2026-12-05',
    updatedAt: '2026-12-05',
    readingMinutes: 7,
    cover: '/okul2/unnamed-6.jpg',
    coverAlt: 'Şirinevler Final Dershanesi bina görünümü — Mahmutbey Caddesi, Bahçelievler',
    blocks: [
      {
        type: 'p',
        text: "Üniversite sınavına hazırlık süreci, bir öğrencinin lise hayatındaki en yoğun dönemidir ve bu dönemde doğru eğitim ortamını seçmek sonucu doğrudan etkiler. **Şirinevler dershane** arayışında olan veliler için seçenek çok; ancak her kurum aynı sistemi, aynı takibi ve aynı ilgiyi sunmaz. Bu yazıda Şirinevler ve Bahçelievler bölgesinde bir **YKS kursu** seçerken mutlaka sorgulamanız gereken 8 kriteri bir araya getirdik.",
      },
      { type: 'h2', text: '1. Kurumun resmi statüsü ve yasal unvanı' },
      {
        type: 'p',
        text: "Türkiye'de dershaneler bugün **özel öğretim kursu** statüsünde, Millî Eğitim Bakanlığı mevzuatına tabi olarak faaliyet gösterir. Kayıt yaptırmadan önce kurumun resmi unvanını, adresini ve bağlı olduğu yapıyı mutlaka öğrenin. Örneğin Şirinevler Final Dershanesi'nin yasal unvanı **Şirinevler Final Özel Öğretim Kursu**'dur ve kurum ABD Eğitim Kurumları bünyesinde hizmet verir. Şeffaf bir kurum bu bilgileri web sitesinde, sözleşmesinde ve kayıt belgelerinde açıkça paylaşır.",
      },
      { type: 'h2', text: '2. Sınıf mevcudu ve öğrenciye ayrılan zaman' },
      {
        type: 'p',
        text: "Kalabalık sınıflarda öğretmenin her öğrencinin eksiğini görmesi zordur. Görüşmeye gittiğinizde sınıfların kaç kişilik olduğunu, soru sormak isteyen öğrenciye ders dışında ne kadar zaman ayrıldığını sorun. Daha yoğun ilgi isteyen öğrenciler için az kişilik sınıflarla yürütülen programlar iyi bir alternatiftir; örneğin [12. Sınıf VIP](/tr/services/12-sinif-vip) ve [Mezun VIP](/tr/services/mezun-vip) programlarımızda sınıflar küçük tutulur ve programa ek özel ders saatleri dahildir.",
      },
      { type: 'h2', text: '3. Deneme sınavı sistemi ve analiz' },
      {
        type: 'p',
        text: "YKS bir maraton; düzenli deneme çözmeyen öğrenci sınav gününün temposuna hazır olmaz. Ancak deneme çözmek tek başına yetmez, asıl fark **deneme sonrası analizde** ortaya çıkar. Sorulması gerekenler:",
      },
      {
        type: 'ul',
        items: [
          'Denemeler hangi sıklıkla yapılıyor? (Haftalık deneme, YKS takvimine en uygun ritimdir.)',
          'Sonuçlar konu ve kazanım bazında raporlanıyor mu?',
          'Yanlış yapılan sorular öğrenciye özel bir çalışma planına dönüşüyor mu?',
          'Veli, deneme sonuçlarından düzenli olarak haberdar ediliyor mu?',
        ],
      },
      {
        type: 'p',
        text: "Şirinevler Final'de haftalık denemelerin yanı sıra yapay zekâ destekli analizlerle öğrencinin hatalarından **kişiye özel soru kitapçıkları** hazırlanır. Sadece deneme pratiği arayan öğrenciler için ayrıca [Deneme Kulübü](/tr/services/deneme-kulubu) programımız bulunur.",
      },
      { type: 'h2', text: '4. Rehberlik ve öğrenci koçluğu' },
      {
        type: 'p',
        text: "İyi bir dershane yalnızca ders anlatmaz; öğrencinin motivasyonunu, çalışma düzenini ve tercih sürecini de yönetir. Haftalık bireysel rehberlik görüşmesi yapılıp yapılmadığını, sınav kaygısı yaşayan öğrenciye nasıl destek verildiğini ve tercih döneminde danışmanlık sunulup sunulmadığını öğrenin. Bu konudaki yaklaşımımızı [rehberlik hizmetleri](/tr/rehberlik) sayfamızda ayrıntılı olarak anlattık.",
      },
      { type: 'h2', text: '5. Etüt, kütüphane ve ders dışı çalışma imkânı' },
      {
        type: 'p',
        text: "Öğrencinin evde verimli çalışamadığı durumlar çok yaygındır. Kurumun sessiz bir çalışma alanı sunup sunmadığı, bu alanın hangi gün ve saatlerde açık olduğu büyük fark yaratır. Şirinevler Final'deki **Baykuş Kütüphanesi** haftanın 7 günü 09.00–19.00 saatleri arasında öğrencilerimize açıktır; öğrenciler burada birebir soru çözümü desteğinden de yararlanabilir.",
      },
      { type: 'h2', text: '6. Programın sınıf seviyesine uygunluğu' },
      {
        type: 'p',
        text: "9. sınıftaki bir öğrenciyle mezun bir öğrencinin ihtiyacı aynı değildir. Kurumun her seviye için ayrı bir program kurgulayıp kurgulamadığına bakın:",
      },
      {
        type: 'ul',
        items: [
          '[9. sınıf](/tr/services/9-sinif) ve [10. sınıf](/tr/services/10-sinif): Okul derslerine takviye ve YKS için sağlam temel.',
          '[11. sınıf](/tr/services/11-sinif): TYT konularının tamamlanması ve AYT’ye geçiş.',
          '[12. sınıf](/tr/services/12-sinif): Yoğun YKS kampı, haftalık deneme ve tekrar.',
          '[Mezun](/tr/services/mezun) ve [açık lise](/tr/services/acik-lise): Tam gün, yüksek ders saatli program.',
        ],
      },
      { type: 'h2', text: '7. Ulaşım kolaylığı' },
      {
        type: 'p',
        text: "Her gün saatlerce yolda kalan bir öğrencinin çalışmaya ayıracağı zaman azalır. Bu yüzden eve ve okula yakın bir kurum seçmek önemlidir. Kurumumuz **Hürriyet Mahallesi, Mahmutbey Caddesi No:5, Şirinevler – Bahçelievler** adresindedir; Şirinevler, Yenibosna, Kocasinan, Siyavuşpaşa ve Soğanlı gibi çevre mahallelerden ulaşım kolaydır.",
      },
      { type: 'h2', text: '8. Veli iletişimi ve şeffaflık' },
      {
        type: 'p',
        text: "Velinin sürecin dışında kaldığı bir hazırlık dönemi verimli geçmez. Devamsızlık, deneme sonuçları ve öğretmen gözlemleri hakkında düzenli bilgilendirme yapılıp yapılmadığını sorun. Ayrıca sözleşme, ücret ve iade koşullarının yazılı olarak paylaşıldığından emin olun.",
      },
      {
        type: 'quote',
        text: 'Doğru dershane, öğrencinin hedefini netleştiren, eksiğini gören ve her hafta bir adım ileri taşıyan dershanedir.',
      },
      { type: 'h2', text: 'Sonuç: Ziyaret edin, sorun, karşılaştırın' },
      {
        type: 'p',
        text: "Bir YKS kursuna karar vermeden önce kurumu mutlaka yerinde ziyaret edin, sınıfları ve çalışma alanlarını görün, öğretmenlerle tanışın. Yukarıdaki 8 kriteri bir kontrol listesi olarak kullanırsanız Şirinevler ve Bahçelievler'deki seçenekler arasında sağlıklı bir karşılaştırma yapabilirsiniz.",
      },
      {
        type: 'cta',
        title: 'Şirinevler Final Dershanesi’ni yerinde tanıyın',
        text: 'Ücretsiz ön görüşme için bize ulaşın; programlarımızı, sınıflarımızı ve Baykuş Kütüphanesi’ni birlikte gezelim.',
      },
    ],
    faq: [
      {
        q: "Şirinevler'de dershane ücretleri neye göre değişir?",
        a: 'Ücretler; programın türüne (lise, mezun, VIP), haftalık ders saatine, sınıf mevcuduna ve pakete dahil özel ders, deneme ve yayın gibi hizmetlere göre değişir. Güncel bilgi için kurumla doğrudan görüşmeniz en doğrusudur.',
      },
      {
        q: 'Dershane ile özel öğretim kursu arasında fark var mı?',
        a: 'Günümüzde “dershane” olarak bilinen kurumlar, Millî Eğitim Bakanlığı mevzuatına göre özel öğretim kursu statüsünde faaliyet gösterir. Şirinevler Final Dershanesi’nin yasal unvanı Şirinevler Final Özel Öğretim Kursu’dur.',
      },
      {
        q: 'Kayıt için en uygun dönem hangisi?',
        a: 'Programların büyük kısmı yaz sonunda başlasa da birçok kurum yıl içinde de kayıt alır. Erken kayıt, öğrencinin programa baştan uyum sağlaması ve kontenjan avantajı açısından tavsiye edilir.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: 'yks-hazirlik-rehberi-tyt-ayt-calisma-programi',
    title: "YKS'ye Nasıl Hazırlanılır? TYT-AYT Çalışma Programı Rehberi",
    metaTitle: 'YKS Hazırlık Rehberi: TYT-AYT Çalışma Programı Nasıl Yapılır?',
    description:
      'YKS’ye hazırlanan 11, 12. sınıf ve mezun öğrenciler için TYT-AYT çalışma programı rehberi: sınav yapısı, haftalık plan, deneme stratejisi ve sık yapılan hatalar.',
    excerpt:
      'TYT ve AYT için etkili bir çalışma programı nasıl hazırlanır? Sınav yapısından haftalık plana, deneme stratejisinden motivasyona kadar adım adım YKS hazırlık rehberi.',
    category: 'YKS',
    keywords: [
      'YKS hazırlık',
      'TYT AYT çalışma programı',
      'YKS çalışma programı',
      '12. sınıf YKS hazırlık',
      'Bahçelievler YKS kursu',
      'Şirinevler YKS',
    ],
    publishedAt: '2026-12-05',
    updatedAt: '2026-12-05',
    readingMinutes: 8,
    cover: '/okul/okul.jpeg',
    coverAlt: 'Şirinevler Final Dershanesi çalışma salonunda YKS’ye hazırlanan öğrenciler',
    blocks: [
      {
        type: 'p',
        text: "**YKS hazırlık** sürecinde başarıyı belirleyen şey yalnızca ne kadar çalıştığınız değil, **nasıl ve hangi planla** çalıştığınızdır. Bu rehberde Yükseköğretim Kurumları Sınavı'nın yapısını kısaca hatırlatıyor, ardından 12. sınıf ve mezun öğrenciler için uygulanabilir bir **TYT-AYT çalışma programı** hazırlamanın adımlarını paylaşıyoruz.",
      },
      { type: 'h2', text: 'YKS’nin yapısını doğru tanıyın' },
      {
        type: 'p',
        text: 'YKS, ÖSYM tarafından uygulanan ve üç oturumdan oluşan bir sınavdır. Plan yapmadan önce her oturumun neyi ölçtüğünü bilmek gerekir:',
      },
      {
        type: 'ul',
        items: [
          '**TYT (Temel Yeterlilik Testi):** Türkçe, Temel Matematik, Sosyal Bilimler ve Fen Bilimleri testlerinden oluşur; tüm adaylar için zorunludur.',
          '**AYT (Alan Yeterlilik Testi):** Sayısal, Eşit Ağırlık ve Sözel puan türlerine göre alan derslerini ölçer.',
          '**YDT (Yabancı Dil Testi):** Dil puan türüyle öğrenci almak isteyen adaylar içindir.',
        ],
      },
      {
        type: 'p',
        text: "Yerleştirme puanında TYT ve AYT birlikte değerlendirilir, ayrıca ortaöğretim başarı puanı (OBP) da hesaba katılır. Sınav tarihleri, soru dağılımları ve puan hesaplama kuralları her yıl ÖSYM kılavuzunda yayımlanır; planınızı yaparken güncel kılavuzu mutlaka kontrol edin.",
      },
      { type: 'h2', text: 'Adım 1: Mevcut durumunuzu ölçün' },
      {
        type: 'p',
        text: 'İyi bir program, gerçekçi bir başlangıç noktası ister. Önce tam bir TYT ve alanınıza uygun tam bir AYT denemesi çözün. Ardından her ders için şu tabloyu çıkarın:',
      },
      {
        type: 'ul',
        items: [
          'Hangi konuları biliyorum, hangilerini hiç çalışmadım?',
          'Hangi derslerde süre yetmiyor, hangilerinde dikkat hatası yapıyorum?',
          'Hedef bölümüm için hangi derslerde kaç net artırmam gerekiyor?',
        ],
      },
      { type: 'h2', text: 'Adım 2: Haftalık iskeleti kurun' },
      {
        type: 'p',
        text: 'Günlük “bugün ne çalışsam” kararsızlığı en büyük zaman kaybıdır. Bunun yerine haftayı baştan bloklara ayırın. Örnek bir haftalık iskelet:',
      },
      {
        type: 'ol',
        items: [
          '**Hafta içi her gün:** 1 blok TYT Matematik / Geometri + 1 blok alan dersi (AYT) + 30–40 paragraf ve problem sorusu.',
          '**Haftada 3 gün:** Fen veya sosyal bilimlerden konu çalışması + konu sonu test.',
          '**Haftada 1 gün:** Tam deneme (TYT veya AYT dönüşümlü) + aynı gün ya da ertesi gün detaylı analiz.',
          '**Haftada 1 yarım gün:** Hafta boyunca biriken yanlışların tekrarı ve hafif dinlenme.',
        ],
      },
      {
        type: 'p',
        text: 'Bloklar 40–50 dakikalık çalışma ve 10 dakikalık molalardan oluşabilir. Önemli olan sürenin uzunluğu değil, her bloğun **net bir hedefi** olmasıdır: “Türev konusundan 40 soru”, “Paragraf 30 soru” gibi.',
      },
      { type: 'h2', text: 'Adım 3: TYT ve AYT dengesini dönemlere göre ayarlayın' },
      {
        type: 'ul',
        items: [
          '**Eylül–Aralık:** TYT konularının eksiksiz tamamlanması, AYT konularına düzenli başlangıç.',
          '**Ocak–Mart:** AYT konularının ağırlık kazanması, TYT’de hız ve paragraf rutini.',
          '**Nisan–Haziran:** Konu çalışmasından deneme ve tekrar ağırlıklı programa geçiş; sınav provası niteliğinde denemeler.',
        ],
      },
      { type: 'h2', text: 'Adım 4: Denemeyi değil, analizi önemseyin' },
      {
        type: 'p',
        text: 'Her deneme sonrası yanlış ve boş soruları üç gruba ayırın: **bilgi eksiği**, **işlem/dikkat hatası** ve **süre yetmemesi**. Bilgi eksikleri konu tekrarına, dikkat hataları kontrol alışkanlığına, süre sorunları ise zamanlı soru çözümüne dönüşmelidir. Şirinevler Final’de haftalık denemelerin ardından yapay zekâ destekli analizle öğrencinin hatalarından kişiye özel soru kitapçıkları hazırlanır; bu sayede aynı hata ikinci kez yapılmaz.',
      },
      { type: 'h2', text: 'Sık yapılan 5 hata' },
      {
        type: 'ol',
        items: [
          'Sadece sevdiği derse çalışıp zayıf dersleri ertelemek.',
          'Çok kaynak alıp hiçbirini bitirmemek.',
          'Deneme çözüp analiz yapmamak.',
          'Uyku ve beslenmeyi ihmal etmek; verimin en büyük düşmanı yorgunluktur.',
          'Sosyal medyada başkalarının netleriyle kendini kıyaslamak.',
        ],
      },
      { type: 'h2', text: 'Ne zaman profesyonel destek almalı?' },
      {
        type: 'p',
        text: 'Plan yapıp uygulayamıyorsanız, netleriniz uzun süredir yerinde sayıyorsa ya da sınav kaygısı çalışmanızı engelliyorsa düzenli takip ve rehberlik sunan bir kurumdan destek almak süreci hızlandırır. Bahçelievler ve Şirinevler’de YKS’ye hazırlanan öğrenciler için [12. sınıf YKS programımız](/tr/services/12-sinif) haftalık 16 ders saati, haftalık deneme ve bireysel rehberlik içerir; [mezun programımız](/tr/services/mezun) ise haftalık 20 ders saatiyle tam zamanlı hazırlık sunar.',
      },
      {
        type: 'cta',
        title: 'Size özel YKS çalışma programı hazırlayalım',
        text: 'Ücretsiz ön görüşmede mevcut netlerinizi değerlendirip hedefinize uygun bir yol haritası çıkaralım.',
      },
    ],
    faq: [
      {
        q: 'YKS’ye günde kaç saat çalışılmalı?',
        a: 'Kesin bir sayı yoktur; dönem, sınıf seviyesi ve hedefe göre değişir. Önemli olan her çalışma bloğunun net bir hedefi olması ve haftalık planın sürdürülebilir olmasıdır. Uyku ve dinlenmeden fedakârlık yapan programlar uzun vadede verimi düşürür.',
      },
      {
        q: 'TYT mi daha önemli, AYT mi?',
        a: 'Yerleştirme puanında her iki oturum da etkilidir. TYT tüm adaylar için temel olduğundan önce TYT konularının tamamlanması, ardından alan derslerine (AYT) ağırlık verilmesi genellikle önerilir. Güncel puan hesaplama oranları için ÖSYM kılavuzunu kontrol edin.',
      },
      {
        q: 'Haftada kaç deneme çözmeliyim?',
        a: 'Yılın ilk yarısında haftada bir tam deneme ve konu bazlı testler yeterlidir. Sınava yaklaştıkça deneme sıklığı artırılabilir; ancak her denemenin mutlaka analiz edilmesi gerekir.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: 'mezun-yks-hazirlik-mezun-dershanesi',
    title: 'Mezun Öğrenciler İçin YKS Hazırlık: Mezun Dershanesi Seçerken Bilmeniz Gerekenler',
    metaTitle: 'Mezun YKS Hazırlık: Şirinevler Mezun Dershanesi Rehberi',
    description:
      'YKS’ye mezun olarak yeniden hazırlanacaklar için rehber: mezun yılını verimli geçirme, günlük düzen, motivasyon ve Şirinevler–Bahçelievler’de mezun dershanesi seçimi.',
    excerpt:
      'YKS’ye bir yıl daha hazırlanmak yeniden başlamak değil, daha güçlü devam etmektir. Mezun yılını verimli geçirmek ve doğru mezun programını seçmek için bilmeniz gerekenler.',
    category: 'Mezun',
    keywords: [
      'mezun dershanesi',
      'mezun YKS hazırlık',
      'Şirinevler mezun programı',
      'Bahçelievler mezun kursu',
      'açık lise YKS hazırlık',
      'mezun VIP',
    ],
    publishedAt: '2026-12-05',
    updatedAt: '2026-12-05',
    readingMinutes: 6,
    cover: '/okul2/unnamed-7.jpg',
    coverAlt: 'Şirinevler Final Dershanesi sınıfında deneme sınavına giren mezun öğrenciler',
    blocks: [
      {
        type: 'p',
        text: 'Sınav sonucu beklentinizi karşılamadıysa ya da hedeflediğiniz bölüme yerleşemediyseniz yalnız değilsiniz. Her yıl çok sayıda öğrenci YKS’ye **mezun olarak** yeniden hazırlanıyor ve bir kısmı hedefine bu ikinci yılda ulaşıyor. Fark yaratan şey; mezun yılını bir “bekleme dönemi” değil, **planlı ve disiplinli bir hazırlık yılı** olarak görmek.',
      },
      { type: 'h2', text: 'Mezun yılının avantajları' },
      {
        type: 'ul',
        items: [
          '**Okul yükü yoktur:** Lise derslerine, yazılılara ve okul saatlerine ayrılan zamanın tamamı YKS’ye ayrılabilir.',
          '**Sınav deneyimi vardır:** Sınav gününün temposunu, stresini ve kendi zayıf noktalarınızı artık biliyorsunuz.',
          '**Hedef daha nettir:** Hangi bölüm için kaç net gerektiğini ve nerede puan kaybettiğinizi somut olarak görebilirsiniz.',
        ],
      },
      { type: 'h2', text: 'Mezun öğrencinin en büyük riski: Düzensizlik' },
      {
        type: 'p',
        text: 'Okulun getirdiği zorunlu düzen ortadan kalkınca günler kolayca dağılabilir. Geç uyanmak, “nasılsa vaktim var” düşüncesi ve sosyal izolasyon, mezun yılının en sık görülen tuzaklarıdır. Bu yüzden mezun öğrencinin önce bir **günlük rutin** kurması gerekir:',
      },
      {
        type: 'ol',
        items: [
          'Her gün aynı saatte uyanmak ve aynı saatte çalışmaya başlamak.',
          'Günü sabah dersler/konu çalışması, öğleden sonra soru çözümü ve akşam tekrar olarak bölmek.',
          'Haftada bir tam deneme ve ardından detaylı analiz yapmak.',
          'Haftada en az yarım gün dinlenmeye ve sosyal hayata yer ayırmak.',
        ],
      },
      { type: 'h2', text: 'Geçen yılın verisini kullanın' },
      {
        type: 'p',
        text: 'Geçen yılki sınav sonuç belgenizi ve deneme sonuçlarınızı bir kenara atmayın. Hangi testlerde netleriniz düşük kaldı, hangi konularda sürekli yanlış yaptınız? Bu analiz, mezun yılı programınızın temelini oluşturur. Tüm konuları sıfırdan çalışmak yerine **eksik konulara öncelik veren** bir program, zamanı çok daha verimli kullanmanızı sağlar.',
      },
      { type: 'h2', text: 'Mezun dershanesi seçerken nelere bakmalı?' },
      {
        type: 'ul',
        items: [
          '**Tam gün program:** Mezun öğrenci için haftalık ders saati yüksek, okul düzenine benzer bir program idealdir.',
          '**Mezunlara özel sınıf:** Lise öğrencileriyle aynı tempoda değil, mezunların ihtiyacına göre kurgulanmış sınıflar.',
          '**Etüt ve kütüphane:** Ders dışındaki saatleri de kurum ortamında, disiplinli geçirebilme imkânı.',
          '**Bireysel koçluk:** Motivasyon düşüşlerinde ve plan sapmalarında yanınızda olacak bir rehber öğretmen.',
          '**Düzenli deneme ve analiz:** Haftalık deneme ve hatalardan kişiye özel çalışma planı.',
        ],
      },
      { type: 'h2', text: 'Şirinevler Final mezun programları' },
      {
        type: 'p',
        text: 'Şirinevler Final Dershanesi’nde mezun öğrenciler için iki seçenek bulunur. [Mezun programımız](/tr/services/mezun) haftalık 20 ders saati, haftalık deneme sınavı ve yapay zekâ destekli soru bankasıyla tam zamanlı bir hazırlık sunar. Daha yoğun ilgi isteyenler için [Mezun VIP programımızda](/tr/services/mezun-vip) 8–10 kişilik sınıflar, haftada 2 deneme ve programa dahil 40 saat özel ders yer alır. Öğrencilerimiz haftanın 7 günü 09.00–19.00 saatleri arasında açık olan **Baykuş Kütüphanesi**’nden yararlanabilir.',
      },
      {
        type: 'p',
        text: 'Açık liseye devam eden ve YKS’ye hazırlanan öğrenciler de mezun grubu düzeninde çalışabilir; ayrıntılar için [açık lise dershanesi](/tr/services/acik-lise) sayfamıza göz atabilirsiniz.',
      },
      {
        type: 'quote',
        text: 'YKS’ye bir yıl daha hazırlanmak yeniden başlamak değil, daha güçlü devam etmektir.',
      },
      {
        type: 'cta',
        title: 'Mezun yılınızı birlikte planlayalım',
        text: 'Geçen yılki sonuçlarınızı birlikte değerlendirelim ve hedef bölümünüze uygun mezun programını belirleyelim.',
      },
    ],
    faq: [
      {
        q: 'Mezun olarak YKS’ye girmek puanımı etkiler mi?',
        a: 'Ortaöğretim başarı puanının (OBP) yerleştirme puanına katkısı, bir önceki yıl bir programa yerleşip yerleşmediğinize göre değişebilir. Güncel kurallar her yıl ÖSYM kılavuzunda açıklanır; başvuru öncesinde kılavuzu mutlaka inceleyin.',
      },
      {
        q: 'Mezun programına ne zaman başlamalıyım?',
        a: 'Ne kadar erken başlarsanız eksiklerinizi kapatmak için o kadar çok zamanınız olur. Programlarımız yaz sonunda başlar, ancak yıl içinde de kayıt kabul edilmektedir.',
      },
      {
        q: 'Açık lise öğrencileri mezun programına katılabilir mi?',
        a: 'Evet. Açık lise öğrencileri okul saatleri olmadığı için mezun grubu düzeninde tam gün hazırlanabilir. Açık Lise Dershanesi programımız bu ihtiyaca göre kurgulanmıştır.',
      },
    ],
  },
];

export function getPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
