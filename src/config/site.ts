// Kurumun tüm resmi / yasal bilgileri tek bir yerden yönetilir.
// Kaynak: https://www.abdegitimkurumlari.com/kurumlarimiz/sirinevler-final

export const SITE = {
  origin: 'https://www.sirinevlerfinal.com',
  name: 'Şirinevler Final Dershanesi',
  legalName: 'Şirinevler Final Özel Öğretim Kursu',
  shortName: 'Şirinevler Final',
  parentOrganization: {
    name: 'ABD Eğitim Kurumları',
    url: 'https://www.abdegitimkurumlari.com',
    institutionPage: 'https://www.abdegitimkurumlari.com/kurumlarimiz/sirinevler-final',
  },
  email: 'sirinevlerfinalozelogretim@abdegitimkurumlari.com',
  phone: '0 (212) 551 72 73',
  phoneE164: '+902125517273',
  whatsapp: 'https://wa.me/902125517273',
  instagram: 'https://www.instagram.com/sirinevler.final',
  maps: 'https://www.google.com/maps/place/%C5%9Eirinevler+Final+%C3%96zel+%C3%96%C4%9Fretim+Kursu/@40.9929303,28.8429847,15z/data=!4m2!3m1!1s0x0:0x425f26e2cad72604',
  address: {
    full: 'Şirinevler, Hürriyet Mahallesi, Mahmutbey Caddesi, No:5, Bahçelievler/İstanbul',
    street: 'Hürriyet Mahallesi, Mahmutbey Caddesi No:5',
    neighborhood: 'Şirinevler',
    district: 'Bahçelievler',
    city: 'İstanbul',
    country: 'TR',
  },
  geo: { lat: 40.9929303, lng: 28.8429847 },
  logo: '/logos/final-logo.png',
  areaServed: [
    'Şirinevler',
    'Bahçelievler',
    'Yenibosna',
    'Kocasinan',
    'Siyavuşpaşa',
    'Soğanlı',
    'Bahçelievler Merkez',
    'Bakırköy',
    'Güngören',
    'Küçükçekmece',
  ],
} as const;

export const LEGAL_LAST_UPDATED = '11 Aralık 2026';
