// Matriks Haber sayfasının verileri.
// Başlıklar, kaynaklar, saatler, ekonomik takvim ve aracı kurum önerileri Matriks veri servisinden alınan 18.11.2026
// tarihli anlık görüntüdür (haber metinleri alınmadı; özet yok). TODO: Canlı haber akışına bağlanacak.
// Görseller sitedeki mevcut görsellerden geçici olarak seçildi; videolar tamamen yer tutucu.

export type NewsCategory = { key: string; label: string };

/** Haber kategorileri (kullanıcının ilettiği liste; yazım site kuralıyla cümle düzeninde) */
export const NEWS_CATEGORIES: NewsCategory[] = [
  { key: "GENEL", label: "Genel" },
  { key: "EKONOMI", label: "Ekonomi" },
  { key: "SIYASI", label: "Siyasi" },
  { key: "MAKRO_VERILER", label: "Makro veriler" },
  { key: "YORUM", label: "Yorum" },
  { key: "SIRKET", label: "Şirket" },
  { key: "ENERJI", label: "Enerji" },
  { key: "DIS_EKONOMI", label: "Dış ekonomi" },
  { key: "GELISMEKTE_OLAN_ULKELER", label: "Gelişmekte olan ülkeler" },
  { key: "EMTIA", label: "Emtia" },
  { key: "METAL", label: "Metal" },
  { key: "FX", label: "FX" },
  { key: "TAHVIL_BONO", label: "Tahvil/Bono" },
  { key: "KRIPTO_PARALAR", label: "Kripto paralar" },
];

export const categoryLabel = (key: string) => NEWS_CATEGORIES.find((c) => c.key === key)?.label ?? key;

/** Kategori rozetleri (Figma 5279:9631): 5 stil, kategoriler arasında tekrar kullanılır (kullanıcı isteği). Figma'daki
 *  eşleşmeler: Ekonomi turuncu, Genel mavi, Siyasi kırmızı, Şirket yeşil, Dış ekonomi altın; diğerleri konusuna göre */
const BADGE = {
  warning: "bg-(--color-orange-500-a10) text-warning",
  primary: "bg-(--color-blue-600-a10) text-primary",
  error: "bg-(--color-red-500-a10) text-error",
  success: "bg-(--color-green-500-a10) text-success",
  gold: "bg-(--color-gold-400-a10) text-(--color-gold-700)",
} as const;
const CATEGORY_BADGES: Record<string, string> = {
  GENEL: BADGE.primary,
  MAKRO_VERILER: BADGE.primary,
  FX: BADGE.primary,
  EKONOMI: BADGE.warning,
  ENERJI: BADGE.warning,
  EMTIA: BADGE.warning,
  SIYASI: BADGE.error,
  KRIPTO_PARALAR: BADGE.error,
  SIRKET: BADGE.success,
  YORUM: BADGE.success,
  TAHVIL_BONO: BADGE.success,
  DIS_EKONOMI: BADGE.gold,
  GELISMEKTE_OLAN_ULKELER: BADGE.gold,
  METAL: BADGE.gold,
};
export const categoryBadgeClass = (key: string) => CATEGORY_BADGES[key] ?? BADGE.primary;

/** Sitedeki tek tarih biçimi (kullanıcı isteği): "18.11.2026 · 11:04". Girdi: "11:51" (bugün, 18.11.2026),
 *  "17.11 · 14:52", "14.11" ya da zaten tam "18.11.2026 · 11:04" */
export function stamp(time: string) {
  if (/^\d{2}\.\d{2}\.\d{4}/.test(time)) return time;
  const m = time.match(/^(\d{2})\.(\d{2})(?: · (\d{2}:\d{2}))?$/);
  if (m) return `${m[1]}.${m[2]}.2026${m[3] ? ` · ${m[3]}` : ""}`;
  return `18.11.2026 · ${time}`;
}

/** Başlıktan adres parçası: Türkçe harfler sadeleşir, küçük harf, kelimeler arası "-" (en çok 80 karakter, kelime ortasında kesilmez) */
const TR_CHARS: Record<string, string> = { ç: "c", ğ: "g", ı: "i", İ: "i", ö: "o", ş: "s", ü: "u", Ç: "c", Ğ: "g", Ö: "o", Ş: "s", Ü: "u" };
export function slugify(s: string) {
  const slug = s
    .replace(/[çğıİöşüÇĞÖŞÜ]/g, (c) => TR_CHARS[c])
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  // Uzunsa son tam kelimede kes
  return slug.length <= 80 ? slug : slug.slice(0, 81).replace(/-[^-]*$/, "");
}

/** Haber detay adresi: /haberler/<başlık>-<haber no> */
export const newsPath = (id: string, title: string) => `/haberler/${slugify(title)}-${id}`;

export type NewsArticle = {
  id: string;
  title: string;
  category: string;
  source: string;
  /** "11:52" ya da "17.11 · 14:52" */
  time: string;
  image: string;
  href: string;
  /** Spot (varsa; haber metinleri henüz alınmadı) */
  lead?: string;
};

// Geçici görseller (sitede var olanlar)
const IMAGES = [
  "/images/what-we-do-v2/card-screens.jpg",
  "/images/what-we-do/gercek-zamanli-veri.webp",
  "/images/resources/blog-piyasa-dususu.webp",
  "/images/what-we-do-v2/card-corporate.jpg",
  "/images/what-we-do/yapay-zeka-analiz.webp",
  "/images/resources/blog-yapay-zeka.webp",
  "/images/what-we-do-v2/card-ai.jpg",
  "/images/what-we-do/kurumsal-cozumler.webp",
  "/images/what-we-do/algoritmik-islem.webp",
  "/images/resources/egitim-kurum-takip.webp",
];
const img = (i: number) => IMAGES[i % IMAGES.length];

type Row = [id: string, title: string, category: string, source: string, time: string];
const toArticles = (rows: Row[], offset = 0): NewsArticle[] =>
  rows.map(([id, title, category, source, time], i) => ({
    id,
    title,
    category,
    source,
    time,
    image: img(i + offset),
    href: newsPath(id, title),
  }));

/** Son dakika şeridi */
export const breakingNews: Row[] = [
  ["6912582", "UBS Global Wealth Management, Euro Bölgesi'nde GSYH büyümesinin 2027 yılında %1,2 olmasını bekliyor", "DIS_EKONOMI", "Matriks", "11:52"],
  ["6912528", "Trump, APEC toplantısı için Çin'in Şenzen kentine ulaştı", "DIS_EKONOMI", "Matriks", "11:41"],
  ["6912488", "İzlanda Merkez Bankası politika faizini değiştirmedi: %8,00", "FX", "Matriks", "11:30"],
  ["6912345", "Avrupa borsaları düşüşle açıldı", "DIS_EKONOMI", "Matriks", "11:04"],
  ["6912297", "TCMB, 25.11.2026 vadeli 100 milyar TL tutarlı repo ihalesi açtı", "TAHVIL_BONO", "Matriks", "11:00"],
];

/** Öne çıkanlar (manşet) */
export const featuredNews = toArticles([
  ["6912549", "UBS Global Wealth Management, ABD ekonomisinin 2027'de %2,3 büyümesini bekliyor", "DIS_EKONOMI", "Matriks", "11:46"],
  ["6912309", "Türkiye yollarındaki elektrikli otomobil sayısı 500 bini aştı", "EKONOMI", "AA", "11:01"],
  ["6912298", "TCMB, 1 hafta vadeli 500 milyon dolar tutarında döviz karşılığı TL swap ihalesi açtı", "EKONOMI", "Matriks", "11:00"],
  ["6912284", "Rosatom: Akkuyu NGS'nin ilk ünitesinde fiziki çalıştırmaya bir adım uzaktayız", "ENERJI", "AA", "10:56"],
  ["6912345", "Avrupa borsaları düşüşle açıldı", "DIS_EKONOMI", "Matriks", "11:04"],
]);

/** Gündem: manşetin sağındaki numaralı liste (slider'dakilerden farklı haberler) */
export const agendaNews = toArticles(
  [
    ["6912550", "UBS, ABD'nin 10 yıllık Hazine tahvili getirisinin 2027'de %4,75'e ulaşmasını bekliyor", "DIS_EKONOMI", "Matriks", "11:46"],
    ["6912454", "BoE: Enflasyonun gelecek yılın ortalarına kadar daha da yükselmesi bekleniyor", "DIS_EKONOMI", "Matriks", "11:21"],
    ["6912437", "Bakan Işıkhan: Çalışma hayatını Ulusal İstihdam Stratejisi doğrultusunda güçlendireceğiz", "EKONOMI", "Matriks", "11:18"],
    ["6912426", "Trump, Filipinler ile ticaret anlaşması yaptıklarını duyurdu", "GENEL", "AA", "11:15"],
    ["6912335", "COP31 Antalya: OPEC Fund Türkiye'deki finansman portföyünü büyütmeyi planlıyor", "EKONOMI", "AA", "11:03"],
  ],
  2
);

/** Tüm haberler (son akış) */
export const latestNews = toArticles(
  [
    ["6912579", "UBS Global Wealth Management, İngiltere'de GSYH büyümesinin 2027 yılında %1,1 olmasını bekliyor", "DIS_EKONOMI", "Matriks", "11:51"],
    ["6912551", "UBS, S&P 500 endeksinin 2027 yıl sonuna kadar 8.200 puana yükselmesini bekliyor", "DIS_EKONOMI", "Matriks", "11:46"],
    ["6912538", "Tarım Emtia Bülteni (İntegral Yatırım Menkul Değerler)", "YORUM", "Matriks", "11:44"],
    ["6912514", "Bolat, Berlin'de Türk-Alman Otomotiv Zirvesi'ne katılacak", "EKONOMI", "Matriks", "11:37"],
    ["6912505", "Binance, Asya'da 5 pazara açılmayı planlıyor", "KRIPTO_PARALAR", "Matriks", "11:36"],
    ["6912500", "Jefferies: Merkez bankalarının faiz artışları beklentilerin altında kalabilir", "YORUM", "Matriks", "11:33"],
    ["6912486", "Almanya'da elektrik vergisi 2027'de AB asgari seviyesine düşürülecek", "ENERJI", "AA", "11:29"],
    ["6912484", "FX teknik analiz (İş Yatırım)", "FX", "Matriks", "11:29"],
    ["6912424", "Milli Savunma Bakanlığının 2027 yılı bütçesi TBMM Plan ve Bütçe Komisyonunda", "SIYASI", "AA", "11:14"],
    ["6912374", "Tüketicinin kırmızı ete daha uygun fiyatlarla ulaşması için yeni adımlara odaklanıldı", "EKONOMI", "AA", "11:06"],
    ["6912350", "Konutta ilk el satışlarındaki olumlu tabloya rağmen genel düşüş devam etti", "GENEL", "AA", "11:04"],
    ["6912299", "QNB Sigorta Hayat ve Ferdi Kaza branşlarında sektörün üzerinde büyüdü", "SIRKET", "Matriks", "11:00"],
    ["6911860", "Gram altın 6 bin 126 liradan işlem görüyor", "METAL", "AA", "09:34"],
    ["6911584", "Bakır vadeli işlemleri altı ayın en düşük seviyesine geriledi", "METAL", "Diğer", "07:15"],
  ],
  3
);

/** Sektörel haberler: sektör başına bir kart (sektör endeksi ve günlük değişimi + 3 haber) */
export const sectorNews: { sector: string; index: string; items: NewsArticle[] }[] = [
  {
    sector: "Bankacılık",
    index: "XBANK",
    items: toArticles([
      ["6912263", "DenizBank, murabaha sendikasyon kredisini 220 milyon dolar olarak yeniledi", "SIRKET", "Matriks", "10:51"],
      ["6912298", "TCMB, 1 hafta vadeli 500 milyon dolar tutarında döviz karşılığı TL swap ihalesi açtı", "EKONOMI", "Matriks", "11:00"],
      ["6911053", "Garanti BBVA'dan payların geri alınmasına ilişkin bildirim", "SIRKET", "KAP", "17.11 · 19:06"],
    ]),
  },
  {
    sector: "Enerji",
    index: "XELKT",
    items: toArticles([
      ["6912393", "Palmet grubu, Thrace Basin Natural Gas'ı devralarak Trakya'da doğal gaz arama ve üretimine giriyor", "ENERJI", "Matriks", "11:09"],
      ["6912284", "Akkuyu NGS'nin ilk ünitesinde fiziki çalıştırmaya bir adım kaldı", "ENERJI", "AA", "10:56"],
      ["6912486", "Almanya'da elektrik vergisi 2027'de AB asgari seviyesine düşürülecek", "ENERJI", "AA", "11:29"],
    ]),
  },
  {
    sector: "Metal",
    index: "XMANA",
    items: toArticles([
      ["6911550", "Altın güçlü dolar ve faiz beklentileriyle bir yılın en düşük seviyesine indi", "METAL", "Diğer", "07:03"],
      ["6911610", "Kazakistan 2030'a kadar bakır üretimini ikiye katlamayı planlıyor", "METAL", "Matriks", "07:33"],
      ["6911675", "Çinli analistlere göre demir cevheri fiyatları 80 dolar civarında taban oluşturabilir", "METAL", "Diğer", "08:35"],
    ]),
  },
];

/** Şirket haberleri (hisse özelinde) */
export type CompanyNews = { symbol: string; title: string; source: string; time: string; href: string };
export const companyNews: CompanyNews[] = [
  { symbol: "ASELS", title: "ASELSAN, milli sağlık teknolojileri için yeni ihracat anlaşmalarına imza attı", source: "İHA", time: "10:25" },
  { symbol: "BIMAS", title: "Gedik Yatırım BIMAS için 620 TL hedef fiyat ve Endeks Üstü Getiri tavsiyesi verdi", source: "Matriks", time: "10:17" },
  { symbol: "THYAO", title: "AJet, tüm yurt içi seferlerde bilet fiyatlarında yüzde 30 indirim kampanyası başlattı", source: "AA", time: "17.11 · 11:45" },
  { symbol: "GARAN", title: "Garanti BBVA'dan payların geri alınmasına ilişkin bildirim", source: "KAP", time: "17.11 · 19:06" },
  { symbol: "EREGL", title: "Erdemir COP31'de sanayinin yeşil dönüşümünü ve rekabet gücünü ele alacak", source: "AA", time: "12.11 · 12:59" },
  { symbol: "TUPRS", title: "Ziraat Yatırım TUPRS için 490 TL hedef fiyat belirledi ve AL tavsiyesini korudu", source: "Matriks", time: "11.11 · 15:04" },
].map((n) => ({ ...n, href: newsPath(`sirket-${n.symbol.toLowerCase()}`, n.title) }));

/** Özel haber ve anketler: her sekmede 3 görselli kart. `author` şimdilik kullanılmıyor (kaynak gösteriliyor).
 *  TODO: Anketler tamamen yer tutucu (başlıklar örnek, sonuç yok) */
export type SpecialNews = NewsArticle & { kind: string; author: string };
const special = (rows: Row[], kinds: string[], offset: number): SpecialNews[] =>
  toArticles(rows, offset).map((a, i) => ({ ...a, kind: kinds[i], author: "Matriks" }));

export const specialNews: SpecialNews[] = special(
  [
    ["6911785", "Yabancı kurumlar altın hedeflerini düşürdü, 2027'de toparlanma bekliyor", "METAL", "Matriks", "09:19"],
    ["6912500", "Jefferies: Merkez bankalarının faiz artışları beklentilerin altında kalabilir", "YORUM", "Matriks", "11:33"],
    ["6910249", "Commerzbank bakırda 2028'in ikinci yarısında rekor bekliyor", "METAL", "Matriks", "17.11 · 14:52"],
    ["6912397", "Günlük Küresel Piyasalar Raporu (Deniz Yatırım)", "YORUM", "Matriks", "11:10"],
  ],
  ["Özel haber", "Özel haber", "Analiz", "Rapor"],
  5
);

export const surveys: SpecialNews[] = special(
  [
    ["anket-enflasyon", "Matriks Anketi: Ekonomistlerin Kasım ayı enflasyon beklentisi", "MAKRO_VERILER", "Matriks", "18.11"],
    ["anket-faiz", "Matriks Anketi: TCMB'nin Aralık toplantısında faiz kararı beklentisi", "EKONOMI", "Matriks", "17.11"],
    ["anket-yil-sonu", "Matriks Anketi: Yıl sonu dolar/TL ve BIST 100 tahminleri", "EKONOMI", "Matriks", "14.11"],
    ["anket-buyume", "Matriks Anketi: Üçüncü çeyrek büyüme beklentisi", "MAKRO_VERILER", "Matriks", "10.11"],
  ],
  ["Anket", "Anket", "Anket", "Anket"],
  1
);

/** Videolar (Matriks YouTube). TODO: Gerçek videolar ve linkler; başlık ve süreler yer tutucu */
export type Video = { id: string; kind: string; title: string; duration: string; image: string; href: string };
export const videos: Video[] = [
  { id: "v1", kind: "Günlük yorum", title: "Gümüşte 2027 beklentileri: Fiyatları neler belirleyecek?", duration: "18:42", image: "/images/resources/youtube-gumus-2027.webp" },
  { id: "v2", kind: "Webinar", title: "Haftalık piyasa değerlendirmesi", duration: "24:10", image: "/images/what-we-do-v2/card-screens.jpg" },
  { id: "v3", kind: "Şirket raporu", title: "Bilanço sezonunda öne çıkan hisseler", duration: "12:35", image: "/images/resources/blog-piyasa-dususu.webp" },
  { id: "v4", kind: "Günlük yorum", title: "Yapay zeka ile hisse analizi nasıl yapılır?", duration: "09:58", image: "/images/what-we-do-v2/card-ai.jpg" },
  { id: "v5", kind: "Eğitim", title: "Matriks IQ ile teknik analize giriş", duration: "15:20", image: "/images/what-we-do/gercek-zamanli-veri.webp" },
].map((v) => ({ ...v, href: "#youtube" }));

/** Ekonomik takvim (bu hafta; önemli olaylar) */
export type EconEvent = {
  date: string;
  time: string;
  country: "TR" | "US" | "EU";
  title: string;
  /** 3 = yüksek, 2 = orta */
  priority: 2 | 3;
  actual?: string;
  expected?: string;
  previous?: string;
};
export const econEvents: EconEvent[] = [
  { date: "18.11", time: "13:00", country: "EU", title: "AB uyumlu TÜFE nihai (yıllık)", priority: 2, expected: "%4,00", previous: "%3,80" },
  { date: "18.11", time: "13:00", country: "EU", title: "AB uyumlu çekirdek TÜFE nihai (yıllık)", priority: 2, expected: "%2,20", previous: "%2,20" },
  { date: "18.11", time: "13:00", country: "EU", title: "AB uyumlu TÜFE nihai (aylık)", priority: 2, expected: "%0,40", previous: "%0,60" },
  { date: "20.11", time: "10:00", country: "TR", title: "İmalat sanayi kapasite kullanım oranı", priority: 3, previous: "%74,5" },
  { date: "20.11", time: "10:00", country: "TR", title: "TÜİK-TCMB tüketici güven endeksi", priority: 3, previous: "84,8" },
  { date: "16.11", time: "11:00", country: "TR", title: "Merkezi yönetim bütçe dengesi (mln TL)", priority: 3, actual: "−481.091", previous: "−532.242" },
];
export const TODAY = "18.11";

/** Aracı kurum önerileri (son hafta) */
export type BrokerRec = {
  symbol: string;
  broker: string;
  rating: string;
  tone: "positive" | "neutral" | "negative";
  target: number;
  date: string;
  reportUrl?: string;
};
export const brokerRecs: BrokerRec[] = [
  { symbol: "BIMAS", broker: "Gedik Yatırım", rating: "Endeks üstü getiri", tone: "positive", target: 620, date: "18.11.2026", reportUrl: "https://www.matriks.web.tr/mobilecms/admin/uploads/attachment/191355-30.pdf" },
  { symbol: "ASTOR", broker: "Gedik Yatırım", rating: "Endeks üstü getiri", tone: "positive", target: 363.9, date: "17.11.2026", reportUrl: "https://www.matriks.web.tr/mobilecms/admin/uploads/attachment/191329-666.pdf" },
  { symbol: "SAHOL", broker: "Deniz Yatırım", rating: "AL", tone: "positive", target: 139.5, date: "17.11.2026", reportUrl: "https://www.matriks.web.tr/mobilecms/admin/uploads/attachment/191327-500.pdf" },
  { symbol: "FROTO", broker: "QNB Invest", rating: "Endeks üstü getiri", tone: "positive", target: 112, date: "17.11.2026" },
  { symbol: "LKMNH", broker: "Kuveyt Türk Yatırım", rating: "AL", tone: "positive", target: 21, date: "16.11.2026", reportUrl: "https://www.matriks.web.tr/mobilecms/admin/uploads/attachment/191286-30.pdf" },
];

/** İndirilebilir raporlar (sayfada görüntülenmez, PDF olarak iner) */
export type Report = { title: string; broker: string; date: string; url?: string };
export const reports: Report[] = [
  { title: "Şirket güncelleme raporu: BİMAS", broker: "Gedik Yatırım", date: "18.11.2026", url: brokerRecs[0].reportUrl },
  { title: "Şirket raporu: ASTOR", broker: "Gedik Yatırım", date: "17.11.2026", url: brokerRecs[1].reportUrl },
  { title: "Şirket raporu: SAHOL", broker: "Deniz Yatırım", date: "17.11.2026", url: brokerRecs[2].reportUrl },
  { title: "Şirket raporu: LKMNH", broker: "Kuveyt Türk Yatırım", date: "16.11.2026", url: brokerRecs[4].reportUrl },
  // TODO: Aşağıdaki raporların dosya adresleri yok
  { title: "Günlük küresel piyasalar raporu", broker: "Deniz Yatırım", date: "18.11.2026" },
  { title: "Demir-çelik haftalık bülten", broker: "Kuveyt Türk Yatırım", date: "17.11.2026" },
];

/** Model portföylerde en çok yer alan hisseler (32 aracı kurumun güncel model portföyü; Matriks veri servisi,
 *  18.11.2026) */
export const MODEL_PORTFOLIO_AGENTS = 32;
export const modelPortfolioTop: { symbol: string; count: number }[] = [
  { symbol: "BIMAS", count: 20 },
  { symbol: "THYAO", count: 19 },
  { symbol: "AKBNK", count: 16 },
  { symbol: "TCELL", count: 14 },
  { symbol: "GARAN", count: 13 },
];

/** Sadece detay sayfasından ulaşılan haberler (örnek haberin "bir önceki haber" ve "ilgili haberler" alanlarındakiler;
 *  kullanıcının ilettiği içerikten). Haber numaraları yer tutucu */
export const extraNews: NewsArticle[] = [
  {
    ...toArticles([["ornek-1", "Borsa İstanbul günü 132,39 puan düşüşle kapattı", "GENEL", "Matriks", "14.10 · 18:06"]], 0)[0],
    lead: "BIST 100 yüzde 1,08 geriledi; Matriks Haber Anketi'nde beklenti 80,90 puanlık düşüştü.",
  },
  ...toArticles(
    [
      // İçerikte "Analiz"; haber sayfasındaki kategorilerden Yorum (bültenler veride de Yorum)
      ["ornek-2", "BIST Günlük Bülten (İntegral Yatırım)", "YORUM", "Matriks", "15.10 · 10:08"],
      ["ornek-3", "Günlük Hisse Senedi Piyasası Görünümü (Ak Yatırım)", "YORUM", "Matriks", "15.10 · 09:53"],
      ["ornek-4", "BIST50 Göstergeler Analizi (Aktif Yatırım)", "YORUM", "Matriks", "15.10 · 09:49"],
    ],
    5
  ),
];

/** Detay sayfası olan tüm haberler (adrese göre tekil; ilk geçen kazanır). Şirket haberleri "Şirket" kategorisinde */
export function allNews(): NewsArticle[] {
  const company = companyNews.map((n, i) => ({
    id: `sirket-${n.symbol.toLowerCase()}`,
    title: n.title,
    category: "SIRKET",
    source: n.source,
    time: n.time,
    image: img(i + 6),
    href: n.href,
  }));
  const list = [
    ...toArticles(breakingNews, 4),
    ...featuredNews,
    ...agendaNews,
    ...latestNews,
    ...sectorNews.flatMap((s) => s.items),
    ...company,
    ...specialNews,
    ...surveys,
    ...extraNews,
  ];
  const seen = new Set<string>();
  return list.filter((n) => !seen.has(n.href) && seen.add(n.href));
}
