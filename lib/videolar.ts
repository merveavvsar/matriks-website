import { slugify } from "@/lib/news";

// Eğitici videolar verisi (/egitim/egitici-videolar ve /egitim/egitici-videolar/[slug]; Figma 6544:929, 6570:37940).
// İçerik Figma'dan: öne çıkan video (21. bölüm), "En çok izlenenler" (8, 14, 11, 7. bölümler) ve video ızgarası
// (20–12. bölümler). TODO: Gerçek video adresleri (YouTube) ve sayfalama verisi API'den gelecek; şimdilik sabit liste.

/** Ürün sekmeleri (Figma "Kategori sekmeleri" 6717:2849): her video bir ürüne ait. `badge` kart üzerindeki ürün rozeti
 *  (Figma "Ürün rozeti", haber kategori rozetiyle aynı yapı) ve tonu */
export const VIDEO_PRODUCTS = [
  { key: "matriksiq", label: "MatriksIQ Veri Terminali", badge: "MatriksIQ", tone: "warning", series: "MatriksIQ Kullanıcı Eğitimleri" },
  { key: "prime", label: "Matriks Prime Veri Terminali", badge: "Prime", tone: "primary", series: "Matriks Prime Eğitimleri" },
  { key: "fx-trader", label: "FX Trader", badge: "FX Trader", tone: "success", series: "FX Trader Eğitimleri" },
] as const;

export type VideoProductKey = (typeof VIDEO_PRODUCTS)[number]["key"];
export type VideoProduct = (typeof VIDEO_PRODUCTS)[number];

export type EduVideo = {
  /** Bölüm numarası (ürün serisinde) */
  episode: number;
  product: VideoProductKey;
  /** Kısa başlık (kartlarda); detayda seri adı ve bölümle birlikte yazılır */
  title: string;
  /** Kart özeti (en çok 2–3 satır) */
  summary: string;
  /** Detay sayfasındaki açıklama paragrafları; yoksa özet kullanılır */
  description?: string[];
  /** Yayın tarihi, "05.12.2024" */
  date: string;
  /** Süre, "54:10" ya da "1:02:37" */
  duration: string;
  image: string;
  /** YouTube video kimliği. TODO: Figma'da gerçek video yok; verilince oynatıcı gömülü YouTube'a geçer */
  youtubeId?: string;
};

const IMG = "/images/egitim/videolar";

const VIDEOS: EduVideo[] = [
  {
    episode: 21,
    product: "matriksiq",
    title: "Kurum Takip ile Akıllı Emir Stratejileri",
    summary:
      "Seçilen kurumun senette yaptığı işlem adetlerini ve hacimlerini nasıl takip edebileceğinizi, belirlenen kriterlere göre alım/satım emirlerini nasıl gönderebileceğinizi öğrenin.",
    date: "02.12.2026",
    duration: "58:24",
    image: `${IMG}/masa-monitor.jpg`,
  },
  {
    episode: 20,
    product: "matriksiq",
    title: "MatriksIQ Mobil Bildirimlerle Piyasaları Anlık Takip",
    summary:
      "Mobil ve masaüstü senkronizasyonu ile push bildirimlerinizi her yerden nasıl takip edebileceğinizi öğrenin.",
    date: "05.12.2024",
    duration: "54:10",
    image: `${IMG}/piyasa-ekrani.jpg`,
  },
  {
    episode: 19,
    product: "matriksiq",
    title: "MatriksIQ Grid Trading Bot Soru-Cevap Bölümü",
    summary:
      "Yatay piyasalarda tepede satıp dipte alan Grid Trading Bot hakkında sizden gelen soruları yanıtlıyoruz.",
    date: "28.11.2024",
    duration: "1:02:37",
    image: `${IMG}/masa-monitor.jpg`,
  },
  {
    episode: 18,
    product: "matriksiq",
    title: "Takas ve Aracı Kurum Dağılımı Analizi Nasıl Yapılır?",
    summary: "Takas ve aracı kurum dağılımı analiziyle yatırım kararlarınıza yeni bir perspektif kazandırın.",
    date: "21.11.2024",
    duration: "49:52",
    image: `${IMG}/ofis-sunum.jpg`,
  },
  {
    episode: 17,
    product: "matriksiq",
    title: "Zengin Analiz Seçenekleri ve Anlık İşlem Hacimleri Analizi",
    summary: "Anlık İşlem Hacimleri Analizi ile piyasa hareketlerini anında takip etmenin yollarını keşfedin.",
    date: "14.11.2024",
    duration: "57:18",
    image: `${IMG}/ai-arama-mavi.jpg`,
  },
  {
    episode: 16,
    product: "matriksiq",
    title: "Çoklu Grafik Penceresi ile Piyasa Takibi ve Analizi",
    summary: "Çoklu grafik penceresiyle birden fazla enstrümanı aynı anda takip edip analiz edin.",
    date: "07.11.2024",
    duration: "51:44",
    image: `${IMG}/siluet-grafik.jpg`,
  },
  {
    episode: 15,
    product: "matriksiq",
    title: "Grafik Ayarları, Çizim Araçları ve Grafik Üzerinden İşlem",
    summary: "Grafik ayarlarını, çizim araçlarını ve grafik üzerinden emir düzenlemeyi adım adım inceliyoruz.",
    date: "31.10.2024",
    duration: "55:03",
    image: `${IMG}/yatirimci.jpg`,
  },
  {
    episode: 14,
    product: "matriksiq",
    title: "MatriksIQ ile Emir Gönderimi Nasıl Yapılır?",
    summary: "İhtiyacınıza uygun emir tipini seçin, zengin emir seçenekleriyle işlemlerinizde hız kazanın.",
    // Figma video detayındaki (6570:38602) paragraf bu bölümü anlatıyor
    description: [
      "MatriksIQ Kullanıcı Eğitimleri'nin 14. Bölüm’ünde ihtiyaçlarınıza uygun emir tipini nasıl seçeceğinizi ve emir gönderimini nasıl yapacağınızı anlatacağız. MatriksIQ’nun zengin emir tipi seçenekleriyle stratejinize uygun emri belirleyin ve işlemlerinizde hız kazanın!",
    ],
    date: "24.10.2024",
    duration: "47:26",
    image: `${IMG}/ai-arama-yesil.jpg`,
  },
  {
    episode: 13,
    product: "matriksiq",
    title: "Portföy ve Piyasaları Takip Etmenin En Pratik Yolları",
    summary: "Fiyat Penceresi’nin kullanıcı dostu özellikleriyle favori sembollerinizi ve portföyünüzü takip edin.",
    date: "17.10.2024",
    duration: "50:12",
    image: `${IMG}/algo-akis.jpg`,
  },
  {
    episode: 12,
    product: "matriksiq",
    title: "Haber Alarmı Kurulumu ve Diğer Alarm Seçenekleri",
    summary: "Haber alarmı kurulumunu ve MatriksIQ’daki diğer alarm seçeneklerini detaylıca ele alıyoruz.",
    date: "10.10.2024",
    duration: "53:39",
    image: `${IMG}/piyasa-ekrani.jpg`,
  },
  // 11, 8 ve 7. bölümler Figma'da sadece "En çok izlenenler"de (başlık, tarih, görsel). TODO: Özet ve süre Figma'da yok;
  // özetler başlıktan yazıldı, süreler yer tutucu
  {
    episode: 11,
    product: "matriksiq",
    title: "Piyasa Takibinde Alarm Stratejileri Nasıl Uygulanır?",
    summary: "Fiyat, hacim ve indikatör alarmlarıyla piyasayı ekran başında beklemeden takip etmenin yollarını inceliyoruz.",
    date: "24.10.2024",
    duration: "48:15",
    image: `${IMG}/ai-arama-mavi.jpg`,
  },
  {
    episode: 8,
    product: "matriksiq",
    title: "Formüllü Fiyat Penceresi Nedir, Nasıl Kullanılır?",
    summary: "Formüllü Fiyat Penceresi ile kendi hesaplamalarınızı oluşturup sembolleri tek ekranda izlemeyi öğrenin.",
    date: "03.10.2024",
    duration: "45:30",
    image: `${IMG}/piyasa-ekrani.jpg`,
  },
  {
    episode: 7,
    product: "matriksiq",
    title: "Explorer Sihirbazı ile Oluşturulan Taramaların Düzenlenmesi",
    summary: "Explorer sihirbazıyla oluşturduğunuz taramaları düzenleyip kendi kriterlerinize göre nasıl güncelleyeceğinizi gösteriyoruz.",
    date: "26.09.2024",
    duration: "46:05",
    image: `${IMG}/siluet-grafik.jpg`,
  },
];

/** "En çok izlenenler" (Figma 6544:964): bölüm sırası Figma'daki gibi. TODO: izlenme verisi gelince ona göre sıralanacak */
const POPULAR: { product: VideoProductKey; episode: number }[] = [
  { product: "matriksiq", episode: 8 },
  { product: "matriksiq", episode: 14 },
  { product: "matriksiq", episode: 11 },
  { product: "matriksiq", episode: 7 },
];

export const getProduct = (key: VideoProductKey): VideoProduct => VIDEO_PRODUCTS.find((p) => p.key === key)!;

/** Detaydaki tam başlık (Figma 6544:961): "MatriksIQ Kullanıcı Eğitimleri – 21. Bölüm: Kurum Takip ile …" */
export const videoFullTitle = (v: EduVideo) => `${getProduct(v.product).series} – ${v.episode}. Bölüm: ${v.title}`;

/** Adres parçası: ürün, bölüm ve başlık ("matriksiq-21-bolum-kurum-takip-ile-akilli-emir-stratejileri") */
export const videoSlug = (v: EduVideo) => `${v.product}-${v.episode}-bolum-${slugify(v.title)}`;
export const videoPath = (v: EduVideo) => `/egitim/egitici-videolar/${videoSlug(v)}`;

/** "05.12.2024" → sıralama anahtarı "2024.12.05" */
export const dateKey = (date: string) => date.split(".").reverse().join(".");
/** "05.12.2024" → ISO "2024-12-05" (<time dateTime>) */
export const isoDate = (date: string) => date.split(".").reverse().join("-");

/** Tüm videolar, en yeniden eskiye (aynı gün ise bölüm numarası büyük olan önce) */
export const allVideos = () =>
  [...VIDEOS].sort((a, b) => dateKey(b.date).localeCompare(dateKey(a.date)) || b.episode - a.episode);

export const popularVideos = () =>
  POPULAR.map((p) => VIDEOS.find((v) => v.product === p.product && v.episode === p.episode)).filter(
    (v): v is EduVideo => !!v
  );

export const videoSlugs = () => VIDEOS.map(videoSlug);
export const getVideo = (slug: string) => VIDEOS.find((v) => videoSlug(v) === slug);

/** YouTube kanalı. TODO: Gerçek kanal adresi verilmedi (footer'daki "#youtube" ile aynı yer tutucu) */
export const YOUTUBE_CHANNEL_URL = "#youtube";
