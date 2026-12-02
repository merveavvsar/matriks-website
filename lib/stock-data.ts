// Hisse detay sayfası verileri.
// TODO: Gerçek (15 dk gecikmeli) veri servisine bağlanacak. Şimdilik fiyat geçmişi sembolden türetilen
// sabit "rastgele" serilerdir: son değer kartlardaki fiyat, bir önceki kapanış günlük değişimle tutarlı.
// Endeks/pazar/sektör bilgileri, hisse adetleri ve temel oranlar (PD/DD, kârlılık, dolaşım oranı) da geçici.
import { marketCards, type MarketCard } from "@/lib/market";

export type SeriesPoint = { t: number; value: number };

export type StockSeries = {
  /** Bugün 10:00–18:00, 5 dakikalık */
  intraday: SeriesPoint[];
  /** Son 5 işlem günü, saatlik */
  week: SeriesPoint[];
  /** Son ~5 yıl, günlük kapanış */
  daily: SeriesPoint[];
  prevClose: number;
  /** Günlük işlem hacmi, milyon ₺ */
  volume: number;
};

export type StockDetail = MarketCard & {
  slug: string;
  isIndex: boolean;
  /** Dahil olduğu endeksler (hisselerde) */
  indices?: string[];
  market?: string;
  sector: string;
  tradeType?: string;
  /** Hisse adedi (nominal 1 ₺; sermaye ve senet sayısı için) */
  shares?: number;
  /** PD/DD (özsermaye bundan türetiliyor) */
  pb?: number;
  /** Özsermaye kârlılığı (net kâr bundan türetiliyor) */
  roe?: number;
  /** Dolaşımdaki pay oranı, % */
  freeFloat?: number;
  /** Endekslerde bileşen sayısı */
  constituents?: number;
  /** Piyasalar tablosundaki grup: BIST 30 / BIST 100 (30 dışı) / BIST Diğer */
  group?: StockGroup;
  /** Ana sayfadaki kartlarda (ve detaydaki "Popüler Hisseler"de) yer alıyor */
  featured?: boolean;
};

export type StockGroup = "30" | "100" | "diger";

const INDICES: Record<StockGroup, string[]> = {
  "30": ["BIST TÜM", "BIST 50", "BIST 100", "BIST 30"],
  "100": ["BIST TÜM", "BIST 100"],
  diger: ["BIST TÜM"],
};
const stock = (sector: string, shares: number, pb: number, roe: number, freeFloat: number) => ({
  indices: INDICES["30"],
  group: "30" as const,
  market: "Yıldız Pazar",
  sector,
  tradeType: "Sürekli İşlem",
  shares,
  pb,
  roe,
  freeFloat,
});

const details: Record<string, Omit<StockDetail, keyof MarketCard | "slug" | "isIndex">> = {
  XU100: { sector: "Endeks", constituents: 100 },
  XU030: { sector: "Endeks", constituents: 30 },
  THYAO: stock("Ulaştırma ve Depolama", 1_380_000_000, 0.75, 0.12, 50.4),
  ASELS: stock("Savunma", 4_560_000_000, 3.4, 0.15, 25.8),
  EREGL: stock("Metal Ana Sanayi", 7_000_000_000, 0.6, 0.03, 47.6),
  GARAN: stock("Banka", 4_200_000_000, 1.4, 0.28, 13.9),
  AKBNK: stock("Banka", 5_200_000_000, 1.1, 0.22, 51.9),
  BIMAS: stock("Perakende Ticaret", 593_600_000, 2.6, 0.18, 70.3),
  KCHOL: stock("Holding ve Yatırım", 2_536_000_000, 0.85, 0.05, 22.4),
  TUPRS: stock("Kimya, Petrol, Kauçuk ve Plastik", 1_927_000_000, 1.3, 0.12, 49.4),
  PETKM: stock("Kimya, Petrol, Kauçuk ve Plastik", 2_534_000_000, 0.55, -0.04, 47.0),
  SAHOL: stock("Holding ve Yatırım", 2_100_000_000, 0.7, 0.04, 49.9),
};

export const stockSlug = (symbol: string) => symbol.toLowerCase();

// Kartlarda olmayan diğer Borsa İstanbul hisseleri: piyasalar tablosu, arama ve detay sayfaları için.
// TODO: Fiyatlar/değişimler geçici; temel veriler (sermaye, PD/DD…) bu hisselerde yok, detayda "—" görünür.
type Listing = [symbol: string, name: string, price: number, change: number, sector: string, group: StockGroup];
const listings: Listing[] = [
  ["AEFES", "Anadolu Efes", 18.13, -0.11, "Gıda, İçecek ve Tütün", "30"],
  ["ALARK", "Alarko Holding", 96.4, 0.84, "Holding ve Yatırım", "30"],
  ["ASTOR", "Astor Enerji", 189.1, 2.27, "Metal Eşya, Makine", "30"],
  ["CCOLA", "Coca-Cola İçecek", 52.85, -0.38, "Gıda, İçecek ve Tütün", "30"],
  ["DOAS", "Doğuş Otomotiv", 198.2, 0.61, "Ticaret", "30"],
  ["EKGYO", "Emlak Konut GYO", 18.42, 1.32, "Gayrimenkul Yatırım Ortaklığı", "30"],
  ["ENKAI", "Enka İnşaat", 71.35, -0.49, "İnşaat ve Bayındırlık", "30"],
  ["FROTO", "Ford Otosan", 98.75, -1.12, "Metal Eşya, Makine", "30"],
  ["ISCTR", "İş Bankası (C)", 14.27, -1.86, "Banka", "30"],
  ["KRDMD", "Kardemir (D)", 27.94, 2.05, "Metal Ana Sanayi", "30"],
  ["MGROS", "Migros", 538.5, 0.47, "Perakende Ticaret", "30"],
  ["OYAKC", "Oyak Çimento", 24.9, 0.65, "Taş ve Toprağa Dayalı", "30"],
  ["PGSUS", "Pegasus", 248.75, 1.88, "Ulaştırma ve Depolama", "30"],
  ["SASA", "Sasa Polyester", 3.62, -2.43, "Kimya, Petrol, Kauçuk ve Plastik", "30"],
  ["SISE", "Şişecam", 41.06, -0.73, "Taş ve Toprağa Dayalı", "30"],
  ["TAVHL", "TAV Havalimanları", 312.25, 0.97, "Ulaştırma ve Depolama", "30"],
  ["TCELL", "Turkcell", 102.4, -0.68, "İletişim", "30"],
  ["TOASO", "Tofaş", 254, 1.4, "Metal Eşya, Makine", "30"],
  ["TTKOM", "Türk Telekom", 58.15, -0.26, "İletişim", "30"],
  ["YKBNK", "Yapı Kredi", 33.86, -1.51, "Banka", "30"],
  ["AKSEN", "Aksa Enerji", 38.66, 0.73, "Elektrik, Gaz ve Su", "100"],
  ["ARCLK", "Arçelik", 141.6, -0.84, "Metal Eşya, Makine", "100"],
  ["BRSAN", "Borusan Boru", 410.5, -1.37, "Metal Ana Sanayi", "100"],
  ["HALKB", "Halkbank", 27.48, -1.15, "Banka", "100"],
  ["OTKAR", "Otokar", 452.75, -0.99, "Metal Eşya, Makine", "100"],
  ["SOKM", "Şok Marketler", 51.7, 1.18, "Perakende Ticaret", "100"],
  ["TSKB", "TSKB", 12.84, -0.54, "Banka", "100"],
  ["ULKER", "Ülker", 118.3, 0.34, "Gıda, İçecek ve Tütün", "100"],
  ["VAKBN", "Vakıfbank", 29.12, -1.62, "Banka", "100"],
  ["VESTL", "Vestel", 61.25, 2.43, "Metal Eşya, Makine", "100"],
  ["ARENA", "Arena Bilgisayar", 38.12, 0.47, "Ticaret", "diger"],
  ["INDES", "İndeks Bilgisayar", 8.95, -0.67, "Ticaret", "diger"],
  ["KAREL", "Karel Elektronik", 12.37, 0.98, "Teknoloji", "diger"],
  ["LOGO", "Logo Yazılım", 132.9, -0.3, "Bilişim", "diger"],
  ["MTRKS", "Matriks Finansal Teknolojiler", 22.66, 1.43, "Bilişim", "diger"],
];

const BIST50_EXTRA = ["ARCLK", "HALKB", "SOKM", "ULKER", "VAKBN"];

// Kartlarda olmayan diğer BIST endeksleri (Piyasalar sayfasındaki Endeksler bölümü ve listesi).
// TODO: Değerler geçici; gerçek veriyle değiştirilecek.
type IndexListing = [symbol: string, name: string, price: number, change: number, constituents: number];
const indexListings: IndexListing[] = [
  ["XU050", "BIST 50", 13012.46, -0.74, 50],
  ["XBANK", "BIST Banka", 16904.18, -1.68, 13],
  ["XUSIN", "BIST Sınai", 15217.93, 0.42, 175],
  ["XUTEK", "BIST Teknoloji", 22806.35, 1.12, 33],
  ["XHOLD", "BIST Holding ve Yatırım", 15948.7, -1.21, 42],
  ["XELKT", "BIST Elektrik", 612.84, 0.86, 27],
  ["XMANA", "BIST Metal Ana", 18732.4, 1.47, 21],
];

export const stocks: StockDetail[] = [
  ...marketCards.map((card) => ({
    ...card,
    slug: stockSlug(card.symbol),
    isIndex: card.symbol.startsWith("XU"),
    featured: true,
    ...details[card.symbol],
  })),
  ...listings.map(([symbol, name, price, change, sector, group]) => ({
    symbol,
    name,
    price,
    change,
    slug: stockSlug(symbol),
    isIndex: false,
    sector,
    group,
    // BIST 100 grubundaki bazı hisseler BIST 50'de de (geçici seçim)
    indices: BIST50_EXTRA.includes(symbol) ? ["BIST TÜM", "BIST 50", "BIST 100"] : INDICES[group],
    market: group === "diger" ? "Ana Pazar" : "Yıldız Pazar",
    tradeType: "Sürekli İşlem",
  })),
  ...indexListings.map(([symbol, name, price, change, constituents]) => ({
    symbol,
    name,
    price,
    change,
    slug: stockSlug(symbol),
    isIndex: true,
    sector: "Endeks",
    constituents,
  })),
];

/** Borsa İstanbul fiyat adımı (alış/satış kademesi) */
export function tickSize(price: number) {
  if (price < 20) return 0.01;
  if (price < 50) return 0.02;
  if (price < 100) return 0.05;
  if (price < 250) return 0.1;
  if (price < 500) return 0.25;
  if (price < 1000) return 0.5;
  if (price < 2500) return 1;
  return 2.5;
}

export const getStock = (slug: string) => stocks.find((s) => s.slug === slug.toLowerCase());

// --- Fiyat serileri ---

// Sabit "bugün": 8 Ekim 2026, seans 10:00–18:00 (İstanbul = UTC+3)
const TODAY = Date.UTC(2026, 9, 8);
const HOUR = 3_600_000;
const OPEN_UTC = 7 * HOUR;
const CLOSE_UTC = 15 * HOUR;
const DAILY_LEN = 1260;

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const hash = (s: string) => [...s].reduce((a, c) => (Math.imul(a, 31) + c.charCodeAt(0)) >>> 0, 2166136261);

/** Normal dağılımlı gürültü (Box–Muller) */
const gaussian = (rand: () => number) => Math.sqrt(-2 * Math.log(rand() || 1e-9)) * Math.cos(2 * Math.PI * rand());

/** Logaritmik Brown köprüsü: `from`dan `to`ya, aradaki yol rastgele */
function bridge(rand: () => number, from: number, to: number, n: number, sigma: number) {
  const walk = [0];
  for (let i = 1; i < n; i += 1) walk.push(walk[i - 1] + gaussian(rand) * sigma);
  const a = Math.log(from);
  const b = Math.log(to);
  return walk.map((w, i) => {
    const k = n > 1 ? i / (n - 1) : 1;
    return Math.exp(a + (b - a) * k + (w - walk[n - 1] * k));
  });
}

/** Bugünden geriye işlem günleri (hafta sonları hariç), eskiden yeniye */
function tradingDays(count: number) {
  const days: number[] = [];
  for (let d = TODAY; days.length < count; d -= 86_400_000) {
    const wd = new Date(d).getUTCDay();
    if (wd !== 0 && wd !== 6) days.push(d);
  }
  return days.reverse();
}

const cache = new Map<string, StockSeries>();

export function getSeries(stock: MarketCard): StockSeries {
  const hit = cache.get(stock.symbol);
  if (hit) return hit;

  const rand = mulberry32(hash(stock.symbol));
  const price = stock.price;
  const prevClose = price / (1 + stock.change / 100);

  // Günlük: 5 yıl önce bugünün ~%25–45'i (enflasyonla büyüyen piyasa), dün = önceki kapanış
  const days = tradingDays(DAILY_LEN);
  const start = price * (0.25 + rand() * 0.2);
  const closes = [...bridge(rand, start, prevClose, DAILY_LEN - 1, 0.017), price];
  const daily = days.map((d, i) => ({ t: d + CLOSE_UTC, value: closes[i] }));

  // Gün içi: önceki kapanıştan hafif bir açılış boşluğuyla bugünkü fiyata
  const open = prevClose * (1 + gaussian(rand) * 0.004);
  const steps = (CLOSE_UTC - OPEN_UTC) / (5 * 60_000) + 1;
  const intradayValues = bridge(rand, open, price, steps, 0.0022);
  const intraday = intradayValues.map((value, i) => ({ t: TODAY + OPEN_UTC + i * 5 * 60_000, value }));

  // Haftalık: önceki 4 gün saatlik köprü (bir önceki kapanıştan günün kapanışına), bugün gün içi verisinden
  const week: SeriesPoint[] = [];
  for (let k = DAILY_LEN - 5; k < DAILY_LEN - 1; k += 1) {
    const values = bridge(rand, daily[k - 1].value, daily[k].value, 9, 0.006);
    const dayStart = days[k] + OPEN_UTC;
    values.forEach((value, h) => week.push({ t: dayStart + h * HOUR, value }));
  }
  intraday.forEach((p, i) => i % 12 === 0 && week.push(p));

  // Hacim (Mn. ₺): endekslerde (X ile başlayan BIST kodları) 60–140 milyar, hisselerde 0,5–20 milyar ₺
  const volume = stock.symbol.startsWith("X") ? 60_000 + rand() * 80_000 : 500 + rand() * 19_500;

  const series = { intraday, week, daily, prevClose, volume };
  cache.set(stock.symbol, series);
  return series;
}

// --- Haberler ---
// TODO: Matriks Haber / KAP akışına bağlanacak. Başlıklar şablondan, görseller sitedeki mevcut görsellerden (geçici).

/** Hisse haberi: `category` haber sayfasındaki kategori anahtarı (NEWS_CATEGORIES), `time` sitedeki tek tarih biçiminde
 *  ("18.11.2026 · 11:04"; veri anlık görüntüsü 18.11.2026) */
export type NewsItem = { title: string; source: string; category: string; time: string; image: string; href: string };

const NEWS_IMAGES = [
  "/images/what-we-do/gercek-zamanli-veri.webp",
  "/images/resources/blog-piyasa-dususu.webp",
  "/images/what-we-do/yapay-zeka-analiz.webp",
  "/images/resources/blog-yapay-zeka.webp",
];

export function getNews(stock: StockDetail): NewsItem[] {
  const titles = stock.isIndex
    ? [
        `${stock.name} güne yatay başladı; bankacılık hisseleri öne çıkıyor`,
        `Piyasalarda gözler Merkez Bankası faiz kararında: ${stock.name} için kritik seviyeler`,
        `Yabancı yatırımcılar geçen hafta ${stock.name} hisselerinde net alıcı oldu`,
        `${stock.name} haftayı nasıl kapatır? Analistlerin teknik görünüm değerlendirmesi`,
      ]
    : [
        `${stock.name} üçüncü çeyrek finansal sonuçlarını açıkladı`,
        `Aracı kurumlardan ${stock.symbol} için yeni hedef fiyat raporları`,
        `${stock.name} KAP'a yeni özel durum açıklaması gönderdi`,
        `Borsa İstanbul'da günün öne çıkan hisseleri arasında ${stock.symbol} de var`,
      ];
  // Önceki göreli zamanlar ("1 sa", "7 sa", "Dün", "Salı") 18.11.2026'ya göre tarihe çevrildi
  const meta = stock.isIndex
    ? [
        { source: "Matriks Haber", category: "GENEL", time: "18.11.2026 · 10:45" },
        { source: "Matriks Analiz", category: "EKONOMI", time: "18.11.2026 · 04:30" },
        { source: "Matriks Haber", category: "GENEL", time: "17.11.2026 · 18:20" },
        { source: "Matriks Haber", category: "YORUM", time: "17.11.2026 · 14:05" },
      ]
    : [
        { source: "Matriks Haber", category: "SIRKET", time: "18.11.2026 · 10:45" },
        { source: "Matriks Analiz", category: "YORUM", time: "18.11.2026 · 04:30" },
        { source: "KAP", category: "SIRKET", time: "17.11.2026 · 18:20" },
        { source: "Matriks Haber", category: "GENEL", time: "17.11.2026 · 14:05" },
      ];
  return titles.map((title, i) => ({ title, ...meta[i], image: NEWS_IMAGES[i], href: "#haberler" }));
}

/** Haberler bölümü: hisseyle ilgili tüm haberler (en yeniler + daha eskiler). TODO: Geçici şablon haberler */
export function getAllNews(stock: StockDetail): NewsItem[] {
  const older: [title: string, source: string, category: string, time: string][] = [
    [`${stock.name} yönetim kurulundan temettü dağıtım önerisi`, "KAP", "SIRKET", "03.10.2026 · 18:40"],
    [`${stock.symbol} hisselerinde yabancı payı son bir ayda arttı`, "Matriks Analiz", "YORUM", "01.10.2026 · 10:15"],
    [`${stock.name} ikinci çeyrekte beklentilerin üzerinde kâr açıkladı`, "Matriks Haber", "SIRKET", "14.08.2026 · 18:30"],
    [`${stock.name} yeni yatırım planını paylaştı`, "KAP", "SIRKET", "05.08.2026 · 17:45"],
    [`Analistler ${stock.symbol} için görünümü güncelledi`, "Matriks Analiz", "YORUM", "28.07.2026 · 09:20"],
    [`${stock.name} olağan genel kurul toplantısı tamamlandı`, "KAP", "SIRKET", "12.06.2026 · 16:10"],
    [`${stock.symbol} teknik görünüm: kısa vadede izlenecek seviyeler`, "Matriks Analiz", "YORUM", "03.06.2026 · 09:05"],
    [`${stock.name} ilk çeyrek finansal sonuçlarını açıkladı`, "Matriks Haber", "SIRKET", "14.05.2026 · 18:25"],
  ];
  return [
    ...getNews(stock),
    ...older.map(([title, source, category, time], i) => ({
      title,
      source,
      category,
      time,
      image: NEWS_IMAGES[i % NEWS_IMAGES.length],
      href: "#haberler",
    })),
  ];
}

// --- Aralık kartı (Piyasalar endeks kartı + sembol detayındaki dip–zirve analizi) ---

export type RangeKey = "gunluk" | "aylik" | "yillik";
export type RangeStats = { low: number; high: number; /** Dönem ortalaması (A. Ort.) */ avg: number };

export type RangeCardData = {
  symbol: string;
  name: string;
  slug: string;
  price: number;
  change: number;
  prevClose: number;
  ranges: Record<RangeKey, RangeStats>;
  /** İşlem adedi ve hacmi (₺). TODO: Geçici; işlem adedi hacimden türetiliyor */
  trades: number;
  volume: number;
  /** Verinin saati (15 dk gecikmeli) */
  time: string;
};

const CARD_TIME = new Intl.DateTimeFormat("tr-TR", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Istanbul" });

const rangeStats = (values: number[]): RangeStats => ({
  low: Math.min(...values),
  high: Math.max(...values),
  avg: values.reduce((a, v) => a + v, 0) / values.length,
});

export function getRangeCard(stock: StockDetail): RangeCardData {
  const { intraday, daily, prevClose, volume } = getSeries(stock);
  const day = intraday.map((p) => p.value);
  return {
    symbol: stock.symbol,
    name: stock.name,
    slug: stock.slug,
    price: stock.price,
    change: stock.change,
    prevClose,
    ranges: {
      gunluk: rangeStats(day),
      aylik: rangeStats([...daily.slice(-22).map((p) => p.value), ...day]),
      yillik: rangeStats([...daily.slice(-252).map((p) => p.value), ...day]),
    },
    trades: Math.round((volume * 1e6) / 26.3),
    volume: volume * 1e6,
    time: CARD_TIME.format(intraday[intraday.length - 1].t),
  };
}

/** Şirket Hakkında: kısa tanıtım ve kuruluş tarihi. THYAO Figma'daki metinden; diğerleri sektör ve pazardan üretilen
 *  geçici metin. TODO: Gerçek şirket tanıtımları ve kuruluş tarihleri */
const ABOUT: Record<string, { text: string; founded: string }> = {
  THYAO: {
    text: "Türk Hava Yolları, Türkiye'nin ulusal, bayrak taşıyıcı hava yolu şirketidir. Merkezi İstanbul'da bulunan şirketin uçuş ağı Avrupa, Orta Doğu, Uzak Doğu, Kuzey Afrika, Orta Afrika, Güney Afrika, Okyanusya, Kuzey ve Güney Amerika'ya kadar uzanmaktadır.",
    founded: "30.01.1960",
  },
};

export function getAbout(stock: StockDetail): { text: string; founded: string } {
  return (
    ABOUT[stock.symbol] ?? {
      text: `${stock.name}, ${stock.sector.toLocaleLowerCase("tr-TR")} sektöründe faaliyet gösteren ve hisseleri Borsa İstanbul${stock.market ? ` ${stock.market}` : ""}'da işlem gören bir şirkettir.`,
      founded: "—",
    }
  );
}
