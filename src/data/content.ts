/*
  Sayfa metinleri. Kaynak: Fizibilite ve Süreç Planlama raporları (01.10 · K05).
  Tutarlar ve kurallar her yıl değişebilir; yayından önce güncel resmi kaynaklardan kontrol edilmeli.
*/

export const steps = [
  {
    title: 'Tanışma görüşmesi',
    de: 'Erstberatung',
    text: 'Okul geçmişinizi, dil seviyenizi, hedef bölümünüzü ve bütçenizi konuşuruz. Velinizle birlikte katılabilirsiniz.',
    details: ['Diploma, not ve sınav durumunun incelenmesi', 'Hedef bölüm ve şehir tercihleri', 'Takvim ve bütçe çerçevesi'],
  },
  {
    title: 'Yol haritası',
    de: 'Hochschulzugang',
    text: 'Diplomanızla doğrudan bölüme mi, yoksa önce Studienkolleg’e mi başvuracağınızı netleştirir, dil ve başvuru takvimini çıkarırız.',
    details: ['Denklik ve giriş koşullarının kontrolü', 'Almanca / İngilizce dil hedefi', 'Dönem dönem yapılacaklar listesi'],
  },
  {
    title: 'Okul seçimi ve başvuru',
    de: 'Bewerbung',
    text: 'Size uygun programları birlikte seçer, belgeleri, tercümeleri ve motivasyon mektubunu hazırlar, uni-assist ya da doğrudan başvuruyu yaparız.',
    details: ['Program kısa listesi', 'Belge, tercüme ve onay takibi', 'Motivasyon mektubu ve özgeçmiş'],
  },
  {
    title: 'Kabul ve vize',
    de: 'Zulassung · Visum',
    text: 'Kabul mektubunuz geldiğinde bloke hesap, sağlık sigortası ve vize dosyasını eksiksiz hazırlar, randevu sürecinde yanınızda oluruz.',
    details: ['Bloke hesap açılışı', 'Sağlık sigortası', 'Vize dosyası ve randevu'],
  },
  {
    title: 'Konaklama ve yolculuk',
    de: 'Wohnheim · WG',
    text: 'Yurt başvurusu ya da paylaşımlı ev arayışında seçenekleri birlikte değerlendirir, varış gününü planlarız.',
    details: ['Yurt ve WG araştırması', 'Kira sözleşmesi kontrolü', 'Varış ve ilk gün planı'],
  },
  {
    title: "Almanya’da ilk haftalar",
    de: 'Anmeldung',
    text: 'Adres kaydı, banka hesabı, öğrenci kaydı ve oturum izni gibi ilk işlerinizde ne zaman, nereye gideceğinizi bilirsiniz.',
    details: ['Adres kaydı ve banka hesabı', 'Öğrenci kaydı', 'Oturum izni başvurusu'],
  },
];

export const audiences = [
  {
    who: 'Lise son sınıftayım',
    text: 'Diplomanızın Almanya’da neye karşılık geldiğini öğrenin; lisansa mı, Studienkolleg’e mi başvuracağınızı birlikte belirleyelim.',
    href: '/almanyada-universite#lisans',
    cta: 'Lisans yolları',
  },
  {
    who: "Türkiye’de üniversite okuyorum",
    text: 'Okuduğunuz dönemler Almanya’da başvuru hakkınızı değiştirebilir. Bölüm geçişi ve derslerinizin sayılması için seçenekleri konuşalım.',
    href: '/almanyada-universite#lisans',
    cta: 'Geçiş seçenekleri',
  },
  {
    who: 'Mezunum, yüksek lisans istiyorum',
    text: 'Almanca ya da İngilizce programlar arasından lisans alanınıza uyanları bulalım, başvuru dosyanızı güçlendirelim.',
    href: '/almanyada-universite#yuksek-lisans',
    cta: 'Yüksek lisans',
  },
];

export const paths = [
  {
    id: 'lisans',
    title: 'Lisans',
    de: 'Bachelor',
    image: 'library',
    summary: 'Diplomanız ve sınav ya da üniversite geçmişiniz yeterliyse doğrudan bölüme başvurursunuz.',
    points: [
      'Giriş hakkı; lise diplomanıza, üniversite sınavı sonucunuza ve varsa Türkiye’de okuduğunuz dönemlere göre belirlenir.',
      'Almanca programlarda genellikle C1 seviyesi istenir (TestDaF, DSH, telc C1 Hochschule gibi).',
      'Başvurular çoğu üniversitede uni-assist üzerinden, bazılarında doğrudan yapılır.',
    ],
  },
  {
    id: 'studienkolleg',
    title: 'Studienkolleg',
    de: 'Feststellungsprüfung',
    image: 'classroom',
    summary: 'Diplomanız doğrudan girişe yetmiyorsa bir yıllık hazırlık programı ve bitiş sınavıyla üniversiteye geçersiniz.',
    points: [
      'İki dönem sürer; bölümünüze göre teknik, tıp, ekonomi veya sosyal bilimler kursuna yerleşirsiniz.',
      'Giriş sınavı için genellikle B1–B2 düzeyinde Almanca beklenir.',
      'Devlet Studienkolleg’lerinde öğrenim ücreti alınmaz; yalnızca dönem katkı payı ödenir.',
    ],
  },
  {
    id: 'yuksek-lisans',
    title: 'Yüksek lisans',
    de: 'Master',
    image: 'campus',
    summary: 'Lisans diplomanızla, alanınıza uygun Almanca ya da İngilizce programlara başvurursunuz.',
    points: [
      'Lisans alanınızın ve aldığınız derslerin programla örtüşmesi en belirleyici koşuldur.',
      'İngilizce programlarda IELTS veya TOEFL, Almanca programlarda C1 belgesi istenir.',
      'Not ortalaması, motivasyon mektubu ve referanslar değerlendirmeye girer.',
    ],
  },
];

export const glossary = [
  { de: 'Zulassung', tr: 'Kabul mektubu', note: 'Üniversitenin sizi kabul ettiğini gösteren belge. Vize dosyasının temeli.' },
  { de: 'Studienkolleg', tr: 'Hazırlık programı', note: 'Diploması doğrudan girişe yetmeyen öğrenciler için bir yıllık hazırlık.' },
  { de: 'uni-assist', tr: 'Başvuru merkezi', note: 'Pek çok üniversitenin yabancı öğrenci başvurularını ön incelemeden geçiren kurum.' },
  { de: 'Sperrkonto', tr: 'Bloke hesap', note: 'Bir yıllık geçiminizi gösterdiğiniz, aylık çekim limitli hesap.' },
  { de: 'Semesterbeitrag', tr: 'Dönem katkı payı', note: 'Her dönem ödenen idari ücret; çoğu yerde toplu taşıma bileti dahil.' },
  { de: 'WG', tr: 'Paylaşımlı ev', note: 'Mutfak ve banyonun ortak kullanıldığı öğrenci evi. En yaygın konaklama biçimi.' },
  { de: 'Anmeldung', tr: 'Adres kaydı', note: 'Taşındıktan sonraki iki hafta içinde belediyeye yapılan kayıt.' },
  { de: 'Aufenthaltstitel', tr: 'Oturum izni', note: 'Vizeden sonra Almanya’da alınan, öğrenim süresince geçerli izin.' },
];

/* Yaklaşık tutarlar — şehre ve yıla göre değişir */
export const costs = [
  { label: 'Öğrenim ücreti', value: 'Çoğu devlet üniversitesinde yok', note: 'Baden-Württemberg’de AB dışı öğrencilerden dönem başına 1.500 € alınır; bazı üniversitelerin kendi ücretleri vardır.' },
  { label: 'Dönem katkı payı', value: '150–450 € / dönem', note: 'Üniversiteye göre değişir. Çoğu yerde Almanya geneli toplu taşıma bileti dahildir.' },
  { label: 'Kira', value: '300–750 € / ay', note: 'Yurt odaları daha uygundur; Münih, Frankfurt ve Hamburg gibi şehirlerde WG odaları üst sınıra yakındır.' },
  { label: 'Sağlık sigortası', value: '~130–150 € / ay', note: 'Öğrenciler için zorunludur. 30 yaş altı öğrenciler yasal sigortaya öğrenci tarifesiyle girer.' },
  { label: 'Yemek ve diğer', value: '250–400 € / ay', note: 'Mensa’da (öğrenci yemekhanesi) öğle yemeği genellikle birkaç euro.' },
];

export const faqs = [
  {
    q: "Almanya’da üniversite gerçekten ücretsiz mi?",
    a: 'Devlet üniversitelerinin büyük çoğunluğu öğrenim ücreti almaz; her dönem yalnızca dönem katkı payı ödenir. İstisnalar var: Baden-Württemberg eyaletinde AB dışından gelen öğrenciler dönem başına 1.500 € öder, bazı üniversitelerin de kendi ücretleri bulunur. Özel üniversiteler ise ücretlidir.',
  },
  {
    q: 'Lise diplomamla doğrudan başvurabilir miyim?',
    a: 'Bu; diplomanıza, üniversite sınavı sonucunuza ve Türkiye’de üniversite okuyup okumadığınıza bağlıdır. Bazı öğrenciler doğrudan bölüme başvurabilirken bazılarının önce Studienkolleg’i bitirmesi gerekir. Tanışma görüşmesinde durumunuzu güncel kriterlere göre birlikte kontrol ediyoruz.',
  },
  {
    q: 'Almanca bilmeden Almanya’da okuyabilir miyim?',
    a: 'Lisans programlarının çoğu Almancadır ve C1 düzeyi ister. Yüksek lisansta ise çok sayıda İngilizce program vardır. Yine de günlük hayat, staj ve iş için Almanca öğrenmenizi öneriyoruz; dil planını yol haritasına baştan ekliyoruz.',
  },
  {
    q: 'Studienkolleg nedir, kimler gider?',
    a: 'Diploması Almanya’da doğrudan üniversiteye girişe yetmeyen öğrenciler için iki dönemlik hazırlık programıdır. Sonunda yapılan sınavı (Feststellungsprüfung) geçtiğinizde ilgili alandaki bölümlere başvurabilirsiniz.',
  },
  {
    q: 'Bloke hesap nedir, ne kadar para gerekir?',
    a: 'Öğrenci vizesi için bir yıllık geçiminizi karşılayabildiğinizi gösteren, aylık çekim limitli bir hesaptır. Tutar her yıl Alman makamlarınca güncellenir; başvuru dönemindeki güncel tutarı ve hesabın nasıl açılacağını birlikte planlıyoruz.',
  },
  {
    q: 'Okurken çalışabilir miyim?',
    a: 'Evet. AB dışından gelen öğrenciler yılda 140 tam gün ya da 280 yarım gün çalışabilir. Üniversitedeki öğrenci asistanlığı işleri bu sınıra genellikle dahil değildir.',
  },
  {
    q: 'Sürece ne zaman başlamalıyım?',
    a: 'Kış dönemi başvuruları çoğu üniversitede Temmuz ortasında, yaz dönemi başvuruları Ocak ortasında kapanır. Dil hazırlığı, belgeler ve vize süreleri düşünüldüğünde, okula başlamak istediğiniz tarihten 9–12 ay önce başlamanızı öneriyoruz.',
  },
  {
    q: 'Velilerle de görüşüyor musunuz?',
    a: 'Evet. Kararın bir aile kararı olduğunu biliyoruz. Görüşmelere velinizle birlikte katılabilir, süreç boyunca aileyi de bilgilendiririz.',
  },
  {
    q: 'Danışmanlık ücretiniz ne kadar?',
    a: 'Ücret; seçtiğiniz yola ve ihtiyacınız olan desteğe göre değişiyor. Tanışma görüşmesinde durumunuzu dinledikten sonra size net bilgi veriyoruz.',
  },
];

export const values: { icon: 'user' | 'calendar' | 'globe' | 'shield'; title: string; text: string }[] = [
  { icon: 'user', title: 'Tek muhatap', text: 'Başvurudan varışa kadar dosyanızı bilen aynı ekipten destek alırsınız; her seferinde baştan anlatmazsınız.' },
  { icon: 'calendar', title: 'Açık takvim', text: 'Hangi belgenin ne zaman gerektiğini baştan bilirsiniz. Süreç sürprizlerle değil, planla ilerler.' },
  { icon: 'globe', title: 'Türkçe ve Almanca', text: 'Sizinle Türkçe, okullar ve kurumlarla Almanca konuşuruz.' },
  { icon: 'shield', title: 'Veriniz bizde kalır', text: 'Paylaştığınız bilgiler üçüncü taraflara gönderilmeden kendi sunucumuzda tutulur.' },
];

/* TODO: Görev tanımları ve fotoğraflar netleşince eklenecek */
export const team = [
  { name: 'Duha Keskin' },
  { name: 'Berhak Karaalp' },
  { name: 'Sabri Kan' },
  { name: 'Ediz Doy' },
];
