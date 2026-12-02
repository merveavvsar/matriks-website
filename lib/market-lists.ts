// Piyasalar listeleri. Her liste kendi sayfası: /piyasalar/{liste} (SEO için ayrı sayfalar); /piyasalar genel bakış
// sayfasındaki bölümlerin "Tümünü gör" linkleri buralara gelir.
// Sembol sayfaları listenin altında: /piyasalar/{liste}/{sembol}; kırıntı menü sembolün açıldığı listeyi gösterir.
// Bir sembol birden çok listede olabilir; kanonik adres içinde bulunduğu ilk liste (primaryList).
import { getSeries, getStock, stocks, type StockDetail, type StockGroup } from "@/lib/stock-data";

export type MarketRow = {
  symbol: string;
  name: string;
  slug: string;
  /** Endeks satırı mı (Endeksler listesi) */
  isIndex: boolean;
  group?: StockGroup;
  /** Dahil olduğu endeksler (BIST 50 vb.) */
  indices?: string[];
  market?: string;
  price: number;
  change: number;
  low: number;
  high: number;
  /** Günlük işlem hacmi (₺) */
  volume: number;
  time: string;
};

/** Liste filtresinin baktığı alanlar: hem tablo satırında hem hisse verisinde var */
type ListMember = Pick<StockDetail, "isIndex" | "group" | "indices" | "market" | "change">;

/** Piyasalar listesi */
export type MarketList = {
  id: string;
  label: string;
  /** Listede gösterilecek satırlar; yoksa henüz veri yok (boş durum) */
  filter?: (r: ListMember) => boolean;
  /** Satır sırası (varsayılan: sembole göre alfabetik) */
  sort?: (a: MarketRow, b: MarketRow) => number;
  /** Hisse/endeks tablosu yerine özel tablo (sektör özetleri, fonlar) */
  kind?: "sectors" | "funds";
  /** Başlığın altındaki kısa açıklama */
  description?: string;
  /** Tablonun üstündeki sekmeler (ilki varsayılan); seçili sekmenin filtresi liste filtresine eklenir */
  tabs?: { label: string; filter: (r: ListMember) => boolean }[];
  /** Tablonun üstündeki sekmeler başka liste sayfalarına link (ör. Yükselen / Düşen hisseler); etkin olan bu liste */
  linkTabs?: { label: string; listId: string }[];
  /** Tablonun üstündeki "tabloda ara" kapalı (Endeksler, kullanıcı isteği) */
  noSearch?: boolean;
  /** Footer'ın üstünde sık sorulan sorular (Piyasalar sayfasındaki bölümlerin detay sayfaları) */
  faq?: boolean;
  /** İlk kolonun başlığı */
  firstColumn?: string;
  /** BIST listesi: endeks (dip–zirve) kartları gösterilir */
  bist?: boolean;
};

const stock = (r: ListMember) => !r.isIndex;

// Piyasa listeleri (kullanıcının ilettiği liste; eskiden sol menüdeydi): "Pazarlar ve Endeksler" grubu + diğer öğeler.
// TODO: Filtresi olmayan listelerin verileri gelecek.
export const MARKET_GROUP: { label: string; items: MarketList[] } = {
  label: "Pazarlar ve Endeksler",
  items: [
    { id: "bist-30", label: "BIST 30", bist: true, filter: (r) => stock(r) && r.group === "30" },
    { id: "bist-50", label: "BIST 50", bist: true, filter: (r) => stock(r) && !!r.indices?.includes("BIST 50") },
    { id: "bist-100", label: "BIST 100", bist: true, filter: (r) => stock(r) && r.group !== "diger" },
    { id: "yildiz-pazar", label: "Yıldız Pazar", filter: (r) => stock(r) && r.market === "Yıldız Pazar" },
    { id: "ana-pazar", label: "Ana Pazar", filter: (r) => stock(r) && r.market === "Ana Pazar" },
    { id: "alt-pazar", label: "Alt Pazar" },
    { id: "poip", label: "Piyasa Öncesi İşlem Platformu" },
    { id: "katilim-endeksi", label: "Katılım Endeksi" },
    { id: "halka-arz", label: "Halka Arz" },
    { id: "yakin-izleme-pazari", label: "Yakın İzleme Pazarı" },
    {
      id: "endeksler",
      label: "Endeksler",
      description: "Borsa İstanbul'un ana ve sektör endekslerinin günlük performansı. Veriler 15 dakika gecikmelidir.",
      filter: (r) => r.isIndex,
      firstColumn: "Endeks",
      noSearch: true,
      faq: true,
    },
    {
      id: "sektorler",
      label: "Sektörler",
      description: "Sektörlerin günlük ortalama değişimi ve toplam işlem hacmi. Veriler 15 dakika gecikmelidir.",
      kind: "sectors",
      faq: true,
    },
  ],
};

export const MARKET_ITEMS: MarketList[] = [
  { id: "varantlar", label: "Varantlar" },
  { id: "borsa-yatirim-fonlari", label: "Borsa Yatırım Fonları" },
  { id: "sertifikalar", label: "Sertifikalar" },
  { id: "vadeli-islem-sozlesmeleri", label: "Vadeli İşlem Sözleşmeleri" },
  { id: "opsiyon-sozlesmeleri", label: "Opsiyon Sözleşmeleri" },
  { id: "dunya-borsa-endeksleri", label: "Dünya Borsa Endeksleri" },
  { id: "dunya-vadeli-piyasalari", label: "Dünya Vadeli Piyasaları" },
  { id: "pariteler", label: "Pariteler" },
  { id: "serbest-piyasa-kurlari", label: "Serbest Piyasa Kurları" },
  { id: "merkez-bankasi-kurlari", label: "Merkez Bankası Kurları" },
];

const HISSE_DESCRIPTION = "Borsa İstanbul'da günün en çok yükselen ve düşen hisseleri. Veriler 15 dakika gecikmelidir.";

// Hisseler bölümünün detay sayfaları arasında sekmeler (kullanıcı isteği; kartla aynı seçenekler)
const HISSE_TABS = [
  { label: "Yükselenler", listId: "yukselenler" },
  { label: "Düşenler", listId: "dusenler" },
];

// Genel bakış sayfasındaki bölümlerin listeleri. Sembolün kanonik listesi (primaryList) ilk eşleşen liste olduğu için
// bunlar en sonda: THYAO'nun kanonik adresi yine BIST 30 altında kalır.
export const OVERVIEW_LISTS: MarketList[] = [
  {
    // Canlı borsa bölümünün detay sayfası (kullanıcı isteği): tablonun üstünde BIST 100 / BIST 30 dip–zirve kartları,
    // tabloda BIST 30 / 100 / Tüm / Diğer sekmeleri; hacme göre sıralı
    id: "canli-borsa",
    label: "Canlı Borsa",
    description: "Borsa İstanbul'da günün en çok işlem gören hisseleri. Veriler 15 dakika gecikmelidir.",
    bist: true,
    faq: true,
    filter: stock,
    sort: (a, b) => b.volume - a.volume,
    tabs: [
      { label: "BIST 30", filter: (r) => r.group === "30" },
      { label: "BIST 100", filter: (r) => r.group !== "diger" },
      { label: "BIST Tüm", filter: () => true },
      { label: "BIST Diğer", filter: (r) => r.group === "diger" },
    ],
  },
  {
    id: "yukselenler",
    // Başlık iki sayfada da "Hisseler" (kullanıcı isteği); yön sekmede seçili
    label: "Hisseler",
    description: HISSE_DESCRIPTION,
    filter: (r) => stock(r) && r.change > 0,
    sort: (a, b) => b.change - a.change,
    linkTabs: HISSE_TABS,
    faq: true,
  },
  {
    id: "dusenler",
    label: "Hisseler",
    description: HISSE_DESCRIPTION,
    filter: (r) => stock(r) && r.change < 0,
    sort: (a, b) => a.change - b.change,
    linkTabs: HISSE_TABS,
    faq: true,
  },
  {
    id: "yatirim-fonlari",
    // Başlık Piyasalar sayfasındaki kartla aynı: "Fonlar" (kullanıcı isteği; adres değişmedi)
    label: "Fonlar",
    description: "Yatırım fonlarının 1 aylık, 3 aylık ve 1 yıllık getirileri. Fon verileri 17.11.2026 tarihlidir.",
    kind: "funds",
    faq: true,
  },
];

export const MARKET_LISTS: MarketList[] = [...MARKET_GROUP.items, ...MARKET_ITEMS, ...OVERVIEW_LISTS];

/** /piyasalar açıldığında gösterilen liste */
export const DEFAULT_MARKET_LIST = MARKET_LISTS[0];

export const getMarketList = (id: string) => MARKET_LISTS.find((l) => l.id === id);

export const marketListPath = (list: MarketList) => `/piyasalar/${list.id}`;

/** Sembolün kanonik listesi: içinde bulunduğu ilk liste (THYAO → BIST 30, endeksler → Endeksler) */
export const primaryList = (s: StockDetail) => MARKET_LISTS.find((l) => l.filter?.(s)) ?? DEFAULT_MARKET_LIST;

/** Sembol sayfasının adresi; liste verilmezse kanonik liste */
export function stockPath(slug: string, list?: MarketList) {
  const s = getStock(slug);
  return `/piyasalar/${(list ?? (s ? primaryList(s) : DEFAULT_MARKET_LIST)).id}/${slug}`;
}

/** Listedeki semboller (sayfa üretimi için) */
export const listStocks = (list: MarketList) => (list.filter ? stocks.filter(list.filter) : []);

const TIME = new Intl.DateTimeFormat("tr-TR", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Istanbul" });

/** Piyasalar tablosu satırları: tüm hisseler ve endeksler; listeye göre süzülür */
export function getMarketRows(): MarketRow[] {
  return stocks.map((s) => {
    const { intraday, volume } = getSeries(s);
    const values = intraday.map((p) => p.value);
    return {
      symbol: s.symbol,
      name: s.name,
      slug: s.slug,
      isIndex: s.isIndex,
      group: s.group,
      indices: s.indices ?? [],
      market: s.market,
      price: s.price,
      change: s.change,
      low: Math.min(...values),
      high: Math.max(...values),
      volume: volume * 1e6,
      time: TIME.format(intraday[intraday.length - 1].t),
    };
  });
}
