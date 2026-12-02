// Piyasalar (genel bakış) sayfasının verileri: piyasa özeti kartları, sektör özetleri ve fonlar.
// Hisse ve endeks verileri lib/stock-data.ts'ten gelir.
import { getSeries, stocks } from "@/lib/stock-data";

/** Piyasa özeti kartı (BIST 100, döviz, emtia, kripto) */
export type OverviewQuote = {
  /** Seriyi üretmek için sabit anahtar */
  symbol: string;
  name: string;
  price: number;
  change: number;
  /** Değerin önündeki birim (₺, $) */
  unit?: string;
  /** Ondalık basamak (kurlar 4) */
  digits?: number;
  /** Detay sayfası varsa (BIST 100) */
  slug?: string;
};

// Piyasa özeti sekmeleri. Yurt içi değerleri piyasa şeridiyle (lib/market.ts) aynı.
// TODO: Gerçek (15 dk gecikmeli) veriye bağlanacak; Gümüş ons, Brent petrol ve Bitcoin değerleri örnek.
export const domesticQuotes: OverviewQuote[] = [
  { symbol: "XU100", name: "BIST 100", price: 14484.52, change: -0.71, slug: "xu100" },
  { symbol: "USDTRY", name: "Dolar/TL", price: 44.8757, change: 0.04, unit: "₺", digits: 4 },
  { symbol: "EURTRY", name: "Euro/TL", price: 52.9222, change: 0.28, unit: "₺", digits: 4 },
  { symbol: "GAUTRY", name: "Gram altın", price: 6925.63, change: -0.62, unit: "₺" },
];

export const globalQuotes: OverviewQuote[] = [
  { symbol: "XAUUSD", name: "Ons altın", price: 4800.18, change: -0.66, unit: "$" },
  { symbol: "XAGUSD", name: "Ons gümüş", price: 57.42, change: 1.18, unit: "$" },
  { symbol: "BRENT", name: "Brent petrol", price: 64.82, change: -0.38, unit: "$" },
  { symbol: "BTCUSD", name: "Bitcoin", price: 96418.5, change: 2.34, unit: "$" },
];

/** Gün içi seri (mini grafik); hisse serileriyle aynı üretici */
export const quoteSeries = (q: OverviewQuote) => getSeries(q).intraday.map((p) => p.value);

// --- Sektörler ---

export type SectorSummary = {
  name: string;
  /** Sektördeki hisse sayısı */
  count: number;
  /** Hisselerin ortalama günlük değişimi, % */
  change: number;
  /** Toplam günlük işlem hacmi, ₺ */
  volume: number;
};

/** Sektör özetleri: hisselerin sektörüne göre gruplanır (eşit ağırlıklı ortalama değişim). Yükselişe göre sıralı.
 *  TODO: Gerçek sektör endeksi verisine bağlanacak */
export function getSectors(): SectorSummary[] {
  const map = new Map<string, SectorSummary>();
  for (const s of stocks) {
    if (s.isIndex) continue;
    const row = map.get(s.sector) ?? { name: s.sector, count: 0, change: 0, volume: 0 };
    row.count += 1;
    row.change += s.change;
    row.volume += getSeries(s).volume * 1e6;
    map.set(s.sector, row);
  }
  return [...map.values()].map((r) => ({ ...r, change: r.change / r.count })).sort((a, b) => b.change - a.change);
}

// --- Fonlar ---

export type Fund = {
  code: string;
  name: string;
  /** Fon türü (TEFAS şemsiye fon kategorisi, kısa) */
  type: string;
  /** Birim pay fiyatı, ₺ */
  price: number;
  /** Getiriler, % */
  month: number;
  quarter: number;
  year: number;
};

// Matriks veri servisinden alınan anlık görüntü (17.11.2026; yatırım fonları, kategorilerinde 1 yıllık getiride ilk
// sıralardakiler). Serbest fonlar (nitelikli yatırımcıya özel, aşırı uç getiriler) dahil değil. Adlardaki "(Hisse Senedi
// Yoğun Fon)" eki kısalık için çıkarıldı. TODO: Canlı veriye bağlanacak.
type FundListing = [
  code: string,
  name: string,
  type: string,
  price: number,
  month: number,
  quarter: number,
  year: number,
];
const fundListings: FundListing[] = [
  ["AES", "Ak Portföy Petrol Yabancı BYF Fon Sepeti Fonu", "Fon sepeti", 0.20741, -5.34, 19.56, 113.21],
  ["PTO", "Pardus Portföy Temettü Ödeyen Şirketler Hisse Senedi Fonu", "Hisse senedi", 1.973859, 4.98, 7.74, 84.07],
  ["CPT", "Rota Portföy Çip Teknolojileri Değişken Fon", "Değişken", 3.363579, -7.2, -14.23, 64.66],
  ["CPU", "Aktif Portföy Teknoloji Katılım Fonu", "Katılım", 3.695824, -4.09, -5.78, 64.36],
  ["YIT", "Garanti Portföy Yarı İletken Teknolojileri Değişken Fon", "Değişken", 2.330544, -8.78, -15.85, 61.05],
  ["BIH", "Pardus Portföy Birinci Hisse Senedi (TL) Fonu", "Hisse senedi", 8.868931, 1.16, 1.31, 60.36],
  ["DGF", "A1 Capital Portföy Değişken Fon", "Değişken", 1.615418, 2.62, 14.79, 60.29],
  ["BTK", "BV Portföy Teknoloji Katılım Fonu", "Katılım", 1.547533, -8.74, -8.97, 54.77],
  ["RHI", "Re-Pie Portföy Birinci Hisse Senedi (TL) Fonu", "Hisse senedi", 1.65553, 4.86, -1.22, 52.93],
  ["SRL", "Pardus Portföy Sürdürülebilirlik Hisse Senedi (TL) Fonu", "Hisse senedi", 1.762271, 3.9, -0.63, 48.63],
];

/** Fonlar, 1 yıllık getiriye göre büyükten küçüğe */
export const funds: Fund[] = fundListings
  .map(([code, name, type, price, month, quarter, year]) => ({ code, name, type, price, month, quarter, year }))
  .sort((a, b) => b.year - a.year);
