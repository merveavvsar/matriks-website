// Haber detay sayfasının verileri. Örnek haber (BIST 100 açılış haberi) kullanıcının ilettiği içerikten; tasarım site
// diliyle kuruldu. Diğer tüm haberlerin detayı lib/news.ts'deki veriden üretilir (başlık, kategori, kaynak, saat,
// görsel); haber metinleri henüz alınmadığı için gövdede yer tutucu görünür. TODO: Haber servisine bağlanacak.

import { stockPath } from "@/lib/market-lists";
import { domesticQuotes, globalQuotes } from "@/lib/markets-overview";
import { allNews, extraNews, newsPath, sectorNews, stamp, type NewsArticle } from "@/lib/news";
import { stocks } from "@/lib/stock-data";

export type MarketQuote = { label: string; value: string; change: number; href?: string };

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quotes"; rows: MarketQuote[] };

/** Haberin ilgili olduğu sembol (sitedeki hisse / endeks verisinden; detay sayfasına gider) */
export type ArticleSymbol = {
  symbol: string;
  /** Hapta görünen ad: hisse / endekste kod (THYAO), kur ve emtiada kısa ad (Dolar/TL) */
  label: string;
  name: string;
  change: number;
  href: string;
};

/** İlgili haber satırı: kategori anahtarı ve "18.11.2026 · 11:51" biçiminde tarih · saat */
export type RelatedArticle = { title: string; category: string; time: string; image: string; href: string };

export type Article = {
  slug: string;
  /** Kategori anahtarı (NEWS_CATEGORIES) */
  category: string;
  title: string;
  lead?: string;
  /** Yapay zeka özeti (görselin üstündeki kutu). TODO: Özet servisinden gelecek; örnek haber dışında yer tutucu */
  aiSummary?: string;
  author: { name: string; initials: string };
  /** "15.10.2026 · 09:56" */
  published: string;
  /** ISO tarih (time etiketi ve meta için) */
  publishedIso: string;
  /** TODO: Güncelleme tarihi içerikte yer tutucu ("(tarih, saat)"); yoksa gösterilmez */
  updated?: string;
  image: { src: string; caption?: string };
  body: ArticleBlock[];
  symbols: ArticleSymbol[];
  previous?: { title: string; summary?: string; category: string; date: string; image: string; href: string };
  attachments: { name: string; size?: string; url?: string }[];
  related: RelatedArticle[];
};

const quotes: MarketQuote[] = [
  { label: "BIST 100", value: "12.052,94", change: -0.54, href: "/piyasalar/endeksler/xu100" },
  { label: "Dolar/TL", value: "49,4174", change: 0.04, href: "/piyasalar/serbest-piyasa-kurlari" },
  { label: "Euro/TL", value: "55,5173", change: 0.73, href: "/piyasalar/serbest-piyasa-kurlari" },
  { label: "Ons altın", value: "4.135,58", change: 0.74 },
  { label: "Brent", value: "102,98", change: -1.46 },
];

const [previousNews, ...analysisNews] = extraNews;

/** Kur, parite, emtia ve kripto (Piyasalar özet kartlarındaki değerler). EUR/USD Euro/TL ÷ Dolar/TL'den türetildi;
 *  TODO: GBP/USD sitede yok, değeri örnek. Detay sayfaları olmadığı için kurlar serbest piyasa kurları listesine,
 *  pariteler pariteler listesine, emtia ve kripto Piyasalar sayfasına gider */
const usd = domesticQuotes.find((q) => q.symbol === "USDTRY")!;
const eur = domesticQuotes.find((q) => q.symbol === "EURTRY")!;
const QUOTE_LINKS: Record<string, string> = {
  USDTRY: "/piyasalar/serbest-piyasa-kurlari",
  EURTRY: "/piyasalar/serbest-piyasa-kurlari",
  EURUSD: "/piyasalar/pariteler",
  GBPUSD: "/piyasalar/pariteler",
};
const OTHER_RAW = [
  ...[...domesticQuotes, ...globalQuotes].filter((q) => !q.slug),
  { symbol: "EURUSD", name: "EUR/USD", price: eur.price / usd.price, change: Math.round((eur.change - usd.change) * 100) / 100, digits: 4 },
  { symbol: "GBPUSD", name: "GBP/USD", price: 1.315, change: -0.12, digits: 4 },
];
const OTHER_QUOTES: ArticleSymbol[] = OTHER_RAW.map((q) => ({
  symbol: q.symbol,
  label: q.name,
  name: q.name,
  change: q.change,
  href: QUOTE_LINKS[q.symbol] ?? "/piyasalar",
}));

const fmtPrice = (v: number, digits = 2) =>
  v.toLocaleString("tr-TR", { minimumFractionDigits: digits, maximumFractionDigits: digits });
/** Sembolün son değeri (piyasa tablosu için): hisse / endeks sitedeki veriden, kur / emtia Piyasalar özetinden */
function priceOf(code: string): string | undefined {
  const s = stocks.find((x) => x.symbol === code);
  if (s) return fmtPrice(s.price);
  const q = OTHER_RAW.find((x) => x.symbol === code);
  return q && fmtPrice(q.price, q.digits ?? 2);
}

/** Sembol kodlarından sembol kartı verisi: hisse / endeks (sitedeki veri) ya da kur / emtia; bulunamayanlar atlanır */
function toSymbols(codes: string[]): ArticleSymbol[] {
  return [...new Set(codes)].flatMap((code) => {
    const s = stocks.find((x) => x.symbol === code);
    if (s) return [{ symbol: s.symbol, label: s.symbol, name: s.name, change: s.change, href: stockPath(s.slug) }];
    const q = OTHER_QUOTES.find((x) => x.symbol === code);
    return q ? [q] : [];
  });
}

/** Haber → ilgili semboller (hisse, endeks, kur, parite, emtia, kripto). TODO: Haber servisinden gelecek; şimdilik elle
 *  eşleştirme (haber no → sembol), şirket haberlerinin hissesi, sektör haberlerinin sektör endeksi, başlıkta geçen hisse
 *  kodu / adı; hiçbiri yoksa kategoriye göre (CATEGORY_SYMBOLS) — her haberde en az bir sembol olur */
const SYMBOLS_BY_ID: Record<string, string[]> = {
  "6912345": ["XU100", "EURUSD"],
  "6912297": ["XBANK", "USDTRY"],
  "6912298": ["XBANK", "USDTRY"],
  "6912263": ["XBANK"],
  // Dış ekonomi / makro
  "6912582": ["EURUSD", "EURTRY"],
  "6912579": ["GBPUSD"],
  "6912549": ["EURUSD", "XAUUSD"],
  "6912550": ["EURUSD", "XAUUSD"],
  "6912551": ["EURUSD", "XU100"],
  "6912454": ["GBPUSD"],
  "6912528": ["XAUUSD", "BRENT"],
  "6912426": ["EURUSD", "XAUUSD"],
  "6912488": ["EURUSD", "USDTRY"],
  "6912500": ["EURUSD", "XAUUSD"],
  "6912437": ["XU100", "USDTRY"],
  "6912335": ["BRENT", "XELKT"],
  // Piyasa raporları ve bültenler
  "6912484": ["USDTRY", "EURTRY", "EURUSD"],
  "6912397": ["XU100", "XAUUSD", "BRENT"],
  "6912538": ["XAUUSD", "XAGUSD", "BRENT"],
  // Kripto, perakende, emtia
  "6912505": ["BTCUSD"],
  "6912374": ["BIMAS", "MGROS", "SOKM"],
  "6911860": ["GAUTRY", "XAUUSD"],
  "6911785": ["XAUUSD", "GAUTRY"],
  "6911584": ["XMANA"],
  "6910249": ["XMANA"],
  "6911053": ["GARAN", "XBANK"],
  "6912309": ["FROTO", "TOASO", "DOAS"],
  "6912514": ["FROTO", "TOASO", "DOAS"],
  "6912424": ["ASELS", "OTKAR"],
  "6912350": ["EKGYO"],
  "6911675": ["EREGL", "KRDMD", "XMANA"],
  "6911550": ["XAUUSD", "GAUTRY", "XMANA"],
  "ornek-1": ["XU100", "XU030"],
  "ornek-2": ["XU100"],
  "ornek-3": ["XU100"],
  "ornek-4": ["XU050"],
};
const CATEGORY_SYMBOLS: Record<string, string[]> = {
  GENEL: ["XU100"],
  EKONOMI: ["XU100", "USDTRY"],
  SIYASI: ["XU100", "USDTRY"],
  MAKRO_VERILER: ["USDTRY", "XU100"],
  YORUM: ["XU100"],
  SIRKET: ["XU100"],
  ENERJI: ["XELKT", "BRENT"],
  DIS_EKONOMI: ["EURUSD", "XAUUSD"],
  GELISMEKTE_OLAN_ULKELER: ["USDTRY", "EURUSD"],
  EMTIA: ["XAUUSD", "BRENT"],
  METAL: ["XMANA", "XAUUSD"],
  FX: ["USDTRY", "EURTRY", "EURUSD"],
  TAHVIL_BONO: ["USDTRY", "XBANK"],
  KRIPTO_PARALAR: ["BTCUSD"],
};
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function symbolsFor(n: NewsArticle): ArticleSymbol[] {
  const codes = [...(SYMBOLS_BY_ID[n.id] ?? [])];
  if (n.id.startsWith("sirket-")) codes.unshift(n.id.slice(7).toUpperCase());
  const sector = sectorNews.find((sec) => sec.items.some((x) => x.href === n.href));
  if (sector) codes.push(sector.index);
  for (const s of stocks) {
    if (s.isIndex) continue;
    const re = new RegExp(`(^|[^\\p{L}])(${escapeRe(s.symbol)}|${escapeRe(s.name.replace(/ \(.\)$/, ""))})($|[^\\p{L}])`, "u");
    if (re.test(n.title)) codes.push(s.symbol);
  }
  return toSymbols(codes.length ? codes : (CATEGORY_SYMBOLS[n.category] ?? []));
}

// TODO: Haber metinleri yok; veriden üretilen detaylarda spot ve gövde yer tutucu (lorem ipsum)
const PLACEHOLDER_LEAD =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.";
// TODO: Yapay zeka özeti servisten gelecek (Figma örneğindeki gibi yer tutucu)
const PLACEHOLDER_AI_SUMMARY =
  "Lorem ipsum dolor sit amet consectetur. Platea aliquet et est sed lorem felis. Pharetra at id velit volutpat vel sed adipiscing. Tellus eget diam risus ut felis. Eget pharetra integer leo fringilla posuere mollis fermentum nisi. Sed sed eleifend sodales erat sed. Quam fermentum id orci at nisl id pellentesque. Volutpat sit vulputate magna adipiscing nec quis. Et semper mus eu tortor suspendisse. Placerat viverra ac gravida condimentum imperdiet arcu pretium mauris arcu. Risus feugiat neque tempus tristique vitae ut, quam at placerat ac sapien libero.";
const PLACEHOLDER_BODY: ArticleBlock[] = [
  {
    type: "p",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  },
  {
    type: "p",
    text: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },
  { type: "h2", text: "Ara başlık" },
  {
    type: "p",
    text: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
  },
  {
    type: "p",
    text: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.",
  },
];
/** Piyasa tablosu (kullanıcı isteği: tablo, ek ve bir önceki haber daha çok haberde görünsün): önce haberin ilgili
 *  sembolleri, en az 5 satıra kadar temel göstergelerle tamamlanır (en çok 6 satır) */
const CORE_QUOTES = ["XU100", "USDTRY", "EURTRY", "XAUUSD", "BRENT"];
function quoteRows(symbols: ArticleSymbol[]): MarketQuote[] {
  const extra = toSymbols(CORE_QUOTES.filter((c) => !symbols.some((s) => s.symbol === c)));
  return [...symbols, ...extra].slice(0, Math.min(6, Math.max(5, symbols.length))).flatMap((s) => {
    const value = priceOf(s.symbol);
    // Endekslerde kod yerine ad (BIST 100), hisselerde kod
    const label = stocks.find((x) => x.symbol === s.symbol && x.isIndex)?.name ?? s.label;
    return value ? [{ label, value, change: s.change, href: s.href }] : [];
  });
}

/** Veriden üretilen detayların gövdesi: iki paragraf, "Piyasalarda son durum" tablosu, ara başlık ve iki paragraf */
const bodyWith = (rows: MarketQuote[]): ArticleBlock[] => [
  ...PLACEHOLDER_BODY.slice(0, 2),
  { type: "h2", text: "Piyasalarda son durum" },
  { type: "quotes", rows },
  ...PLACEHOLDER_BODY.slice(2),
];

/** TODO: Ek dosyalar haber servisinden gelecek; şimdilik kategoriye göre yer tutucu ad */
const ATTACHMENT_BY_CATEGORY: Record<string, string> = {
  SIRKET: "[KAP bildirimi].pdf",
  YORUM: "[Analiz raporu].pdf",
  MAKRO_VERILER: "[Veri bülteni].pdf",
  EKONOMI: "[Kurum açıklaması].pdf",
  TAHVIL_BONO: "[İhale sonuçları].pdf",
};

/** "18.11.2026 · 11:04" → sıralama anahtarı "2026.11.18 11:04" */
const sortKey = (time: string) => {
  const [d, m, y, hh = "00", mm = "00"] = stamp(time).match(/\d+/g) ?? [];
  return `${y}.${m}.${d} ${hh}:${mm}`;
};

const toRelated = (x: NewsArticle): RelatedArticle => ({
  title: x.title,
  category: x.category,
  time: stamp(x.time),
  image: x.image,
  href: x.href,
});

const SAMPLE_SLUG = "borsa-istanbul-gune-65-35-puan-dususle-basladi";

export const articles: Article[] = [
  {
    slug: SAMPLE_SLUG,
    // İçerikte "Borsa"; haber sayfasındaki kategorilerden Genel. TODO: Kesin kategori haber servisinden
    category: "GENEL",
    title: "Borsa İstanbul güne 65,35 puan düşüşle başladı",
    lead: "BIST 100 endeksi açılışta yüzde 0,54 gerileyerek 12.052,94 puana indi. Matriks Haber Anketi'nde beklenti 6,21 puanlık düşüş yönündeydi.",
    aiSummary:
      "BIST 100 endeksi, önceki işlem gününü 12.118,29 puandan tamamlamasının ardından güne %0,54 düşüşle 12.052,94 puandan başladı ve açılışta 65,35 puan kaybetti. Düşüş, Matriks Haber Anketi'ne katılan analistlerin beklediği 6,21 puanlık gerilemenin oldukça üzerinde gerçekleşti. Avrupa borsalarının da güne ekside başlaması, yurt içindeki satış baskısıyla paralel bir görünüm oluşturdu. Döviz tarafında dolar/TL 49,42, euro/TL 55,52 seviyesinde işlem görürken ons altın 4.135 dolar civarında alıcı buldu.",
    author: { name: "Matriks Haber Merkezi", initials: "MH" },
    published: "15.10.2026 · 09:56",
    publishedIso: "2026-10-15T09:56:00+03:00",
    // TODO: Görsel kaynağı / lisansı içerikte yer tutucu
    image: { src: "/images/resources/blog-piyasa-dususu.webp", caption: "Görsel: (kaynak / lisans)" },
    body: [
      {
        type: "p",
        text: "Borsa İstanbul'da BIST 100 endeksi güne yüzde 0,54 düşüşle 12.052,94 puandan başladı. Endeks önceki işlem gününü 12.118,29 puandan tamamlamıştı.",
      },
      {
        type: "p",
        text: "Matriks Haber Anketi'ne katılan analistler, endeksin açılışta 6,21 puan düşmesini bekliyordu. Avrupa borsaları da güne düşüşle başladı.",
      },
      { type: "h2", text: "Açılışta piyasalar" },
      { type: "quotes", rows: quotes },
      {
        type: "p",
        text: "Açılış saatlerinde dolar/TL 49,4174, euro/TL 55,5173 seviyesinde işlem gördü. Ons altın 4.135,58 dolardan alıcı buldu.",
      },
    ],
    previous: {
      title: previousNews.title,
      summary: previousNews.lead,
      category: "GENEL",
      date: "14.10.2026 · 18:06",
      image: "/images/what-we-do-v2/card-screens.jpg",
      href: previousNews.href,
    },
    // TODO: Ek dosya adı, boyutu ve adresi içerikte yer tutucu
    attachments: [{ name: "[Ek dosya adı].pdf" }],
    symbols: toSymbols(["XU100", "XU030", "USDTRY", "EURTRY", "XAUUSD"]),
    related: [
      // Avrupa borsaları haberi Matriks Haber sayfasındaki haberin detayına gider
      { title: "Avrupa borsaları düşüşle açıldı", category: "DIS_EKONOMI", time: "15.10.2026 · 10:04", image: "/images/what-we-do/gercek-zamanli-veri.webp", href: newsPath("6912345", "Avrupa borsaları düşüşle açıldı") },
      ...analysisNews.map(toRelated),
    ],
  },
];

/** Örnek haber, liste kartı olarak (diğer haberlerin "ilgili haberler"inde görünebilsin diye) */
const sampleCard: NewsArticle = {
  id: "ornek-0",
  title: articles[0].title,
  category: "GENEL",
  source: "Matriks",
  time: "15.10 · 09:56",
  image: articles[0].image.src,
  href: `/haberler/${SAMPLE_SLUG}`,
  lead: articles[0].lead,
};

const pool = () => [sampleCard, ...allNews()];
const slugOf = (n: NewsArticle) => n.href.replace(/^\/haberler\//, "");

/** Kaynak adı → yazar (Matriks → Matriks Haber Merkezi; diğerleri kaynak adıyla) */
const authorOf = (source: string) =>
  source === "Matriks"
    ? { name: "Matriks Haber Merkezi", initials: "MH" }
    : { name: source, initials: source.slice(0, 2).toLocaleUpperCase("tr-TR") };

/** Veriden detay (tarih "18.11.2026 · 11:51"); ilgili haberler aynı kategoriden (yetmezse en yeniler) */
function fromNews(n: NewsArticle, all: NewsArticle[]): Article {
  const s = stamp(n.time);
  const [d, m, y, hh = "00", mm = "00"] = s.match(/\d+/g) ?? [];
  // Aynı haber numarası farklı başlıkla da geçebiliyor (ör. Akkuyu haberi): onu da çıkar
  const others = all.filter((x) => x.href !== n.href && x.id !== n.id);
  // Bu konudaki bir önceki haber: aynı kategoriden bu haberden önceki en yeni haber; yoksa aynı kategoriden zamanca en yakın
  const key = sortKey(n.time);
  const sameCat = others.filter((x) => x.category === n.category);
  const prev =
    sameCat.filter((x) => sortKey(x.time) < key).sort((a, b) => sortKey(b.time).localeCompare(sortKey(a.time)))[0] ??
    sameCat.sort((a, b) => sortKey(a.time).localeCompare(sortKey(b.time)))[0];
  const symbols = symbolsFor(n);
  // İlgili haberler bir önceki haberi tekrar etmez
  const rest = others.filter((x) => x.href !== prev?.href);
  const related = [...rest.filter((x) => x.category === n.category), ...rest.filter((x) => x.category !== n.category)]
    .slice(0, 4)
    .map(toRelated);
  return {
    slug: slugOf(n),
    category: n.category,
    title: n.title,
    lead: n.lead ?? PLACEHOLDER_LEAD,
    aiSummary: PLACEHOLDER_AI_SUMMARY,
    author: authorOf(n.source),
    published: stamp(n.time),
    publishedIso: `${y}-${m}-${d}T${hh}:${mm}:00+03:00`,
    image: { src: n.image },
    body: bodyWith(quoteRows(symbols)),
    previous: prev && {
      title: prev.title,
      summary: prev.lead,
      category: prev.category,
      date: stamp(prev.time),
      image: prev.image,
      href: prev.href,
    },
    attachments: [{ name: ATTACHMENT_BY_CATEGORY[n.category] ?? "[Ek dosya adı].pdf" }],
    symbols,
    related,
  };
}

export const articleSlugs = () => [...articles.map((a) => a.slug), ...allNews().map(slugOf)];

export function getArticle(slug: string): Article | undefined {
  const rich = articles.find((a) => a.slug === slug);
  if (rich) return rich;
  const all = pool();
  const n = all.find((x) => slugOf(x) === slug);
  return n && fromNews(n, all);
}

export const articlePath = (a: Article) => `/haberler/${a.slug}`;
