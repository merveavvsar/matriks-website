// Piyasa şeridi verileri.
// TODO: Gerçek (15 dk gecikmeli) veri servisine bağlanacak; şimdilik ürün ekran görüntülerindeki değerler.
export type MarketQuote = {
  symbol: string;
  /** Ekranda gösterilen değer (Türkçe biçimli) */
  value: string;
  /** Günlük yüzde değişim */
  change: number;
};

export const marketQuotes: MarketQuote[] = [
  { symbol: "BIST 100", value: "14.484,52", change: -0.71 },
  { symbol: "BIST 30", value: "16.591,08", change: -0.79 },
  { symbol: "MTRKS", value: "22,66", change: 1.43 },
  { symbol: "Dolar/TL", value: "44,8757", change: 0.04 },
  { symbol: "Euro/TL", value: "52,9222", change: 0.28 },
  { symbol: "Gram Altın", value: "6.925,63", change: -0.62 },
  { symbol: "Ons Altın", value: "4.800,18", change: -0.66 },
  { symbol: "EUR/USD", value: "1,1785", change: 0.16 },
  // TODO: Brent petrol değeri örnek (gerçek veriyle değiştirilecek)
  { symbol: "Brent Petrol", value: "64,82", change: -0.38 },
];

// Piyasalar bölümündeki kartlar (BIST endeksleri + BIST 30 hisseleri)
// TODO: Gerçek veri servisine bağlanacak; şimdilik ürün ekran görüntülerindeki değerler.
export type MarketCard = {
  symbol: string;
  name: string;
  /** Son fiyat / endeks değeri */
  price: number;
  /** Günlük yüzde değişim */
  change: number;
};

export const marketCards: MarketCard[] = [
  { symbol: "XU100", name: "BIST 100", price: 14484.52, change: -0.71 },
  { symbol: "XU030", name: "BIST 30", price: 16591.08, change: -0.79 },
  { symbol: "THYAO", name: "Türk Hava Yolları", price: 332.0, change: 1.23 },
  { symbol: "ASELS", name: "Aselsan", price: 408.0, change: -1.45 },
  { symbol: "EREGL", name: "Ereğli Demir Çelik", price: 33.3, change: 3.93 },
  { symbol: "GARAN", name: "Garanti BBVA", price: 144.0, change: -1.64 },
  { symbol: "AKBNK", name: "Akbank", price: 81.85, change: -2.03 },
  { symbol: "BIMAS", name: "BİM Mağazalar", price: 756.0, change: -1.18 },
  { symbol: "KCHOL", name: "Koç Holding", price: 208.0, change: -1.79 },
  { symbol: "TUPRS", name: "Tüpraş", price: 256.5, change: -1.29 },
  { symbol: "PETKM", name: "Petkim", price: 22.48, change: 2.27 },
  { symbol: "SAHOL", name: "Sabancı Holding", price: 102.9, change: -2.09 },
];
