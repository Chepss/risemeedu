/*
  Site geneli ayarlar. Eksik bilgiler gelince yalnızca bu dosya güncellenir.
  TODO işaretli alanlar toplantı kararlarına bağlı olarak doldurulacak.
*/
export const site = {
  name: 'RiseMe Edu',
  url: 'https://risemeedu.com',
  description:
    "Almanya’da üniversite okumak isteyen öğrencilere okul seçiminden vizeye, konaklamadan Almanya’daki ilk haftalara kadar Türkçe danışmanlık.",

  // TODO (01.10 · K04 / G07): Almanya WhatsApp numarası, ülke koduyla ve boşluksuz. Örn. "4915112345678"
  whatsapp: '',
  whatsappMessage: "Merhaba, Almanya’da üniversite hakkında bilgi almak istiyorum.",

  // TODO: alan adı e-postası açılınca
  email: 'info@risemeedu.com',

  // TODO (01.10 · K03): Ofis adresi ve tescil sonrası ticaret unvanı
  address: {
    lines: ['Adres bilgisi yakında eklenecek'],
    mapsUrl: '',
  },
  legalName: '',

  // Form, KVKK / İYS metinleri hazır olana kadar kapalı (Plan · Ekim)
  formEnabled: false,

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
