/*
  Site geneli ayarlar.
*/
export const site = {
  name: 'RiseMe Edu',
  url: 'https://risemeedu.com',
  description:
    "Almanya’da üniversite okumak isteyen öğrencilere okul seçiminden vizeye, konaklamadan Almanya’daki ilk haftalara kadar Türkçe danışmanlık.",

  // WhatsApp hattı: ülke koduyla ve boşluksuz
  whatsapp: '905424817701',
  whatsappDisplay: '+90 542 481 77 01',
  whatsappMessage: "Merhaba, Almanya’da üniversite hakkında bilgi almak istiyorum.",

  email: 'destek@risemeedu.com',

  address: {
    lines: ['Bahçelievler Mah. Fatih Cad. No:140/C', 'Merkez / Yalova'],
    full: 'Bahçelievler Mahallesi, Fatih Caddesi No:140/C, Merkez / Yalova',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Bah%C3%A7elievler+Mahallesi+Fatih+Caddesi+No+140+C+Merkez+Yalova',
  },
  legalName: 'Karin Taahhüt Yapı İnşaat Emlak Eğitim Danışmanlığı San. Tic. Ltd. Şti.',
  legalNameFull: 'KARİN TAAHHÜT YAPI İNŞAAT EMLAK EĞİTİM DANIŞMANLIĞI SANAYİ TİCARET LİMİTED ŞİRKETİ',
  mersis: '0524065101600011',
  tradeRegistry: 'Yalova Ticaret Sicili Müdürlüğü / 7888',
  taxNumber: '5240651016',

  formEnabled: true,

  instagram: '',
} as const;

export const nav = [
  { href: '/nasil-calisiyoruz', label: 'Nasıl çalışıyoruz' },
  { href: '/almanyada-universite', label: "Almanya’da üniversite" },
  { href: '/yasam-ve-konaklama', label: 'Yaşam ve konaklama' },
  { href: '/hakkimizda', label: 'Hakkımızda' },
  { href: '/sss', label: 'SSS' },
];

export function waLink(text: string = site.whatsappMessage) {
  if (!site.whatsapp) return '/iletisim#whatsapp';
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const waReady = Boolean(site.whatsapp);
