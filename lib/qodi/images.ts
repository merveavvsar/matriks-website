import type { QodiImage } from "@/lib/qodi/types";

// Qodi cevaplarındaki kartların görselleri: ürün / sayfa adresi → sitedeki görsel (kullanıcı isteği, 2026-12-11). Yalnızca
// public/images altındaki görseller (dış görsel yok). Cevaptaki kartta görsel verilmemişse arayüz kartın linkine göre
// buradan bulur (gerçek Qodi API'si yalnızca link döndürse de görseller gelir); tabloda olmayan ürünlerde kart görselsiz.
// fit "contain": şeffaf zeminli çizimler (kırpılmadan, soluk zeminde boşluklu); diğerleri alanı doldurur ("cover").

const img = (src: string, alt: string, width: number, height: number, fit?: QodiImage["fit"]): QodiImage => ({
  src,
  alt,
  width,
  height,
  ...(fit ? { fit } : {}),
});

/** Bireysel ürünler (ana sayfadaki ürün kartlarının görselleri) */
export const PRODUCT_IMAGES = {
  iqx: img("/images/products-v6/iqx.jpg", "IQx uygulama ekranı", 928, 756),
  matriksIq: img("/images/products-v6/matriks-iq.jpg", "MatriksIQ Veri Terminali ekranı", 928, 756),
  mobilIq: img("/images/products-v6/mobil-iq.jpg", "Matriks Mobil IQ ekranı", 928, 756),
  prime: img("/images/products-v6/prime.jpg", "Prime Veri Terminali ekranı", 928, 756),
  webtrader: img("/images/products-v6/webtrader.jpg", "Matriks Webtrader ekranı", 928, 756),
};

/** Ana sayfadaki "Ne yapıyoruz" kartlarının görselleri (konu görselleri) */
export const TOPIC_IMAGES = {
  kurumsal: img("/images/what-we-do-v5/card-corporate.png", "Telefonundan piyasayı takip eden kişi", 557, 800),
  veri: img("/images/what-we-do-v5/card-data.jpg", "Dizüstü bilgisayarda veri ekranları", 640, 800),
  algo: img("/images/what-we-do-v5/card-algo.jpg", "Algoritmik işlem emir adımları", 696, 1000),
  ekranlar: img("/images/what-we-do-v5/card-screens.jpg", "Masada grafik açık bir ekran", 1400, 1120),
};

const K = "/images/kurumsal";

/** Kurumsal ürünler (public/images/kurumsal klasörleri) */
export const KURUMSAL_IMAGES = {
  hft: img(`${K}/hft/full-fpga-neden.webp`, "Emir başına gecikme grafiği", 1200, 800),
  hftKontrol: img(`${K}/hft/full-fpga-kontrol-yazilimi.webp`, "HFT kontrol yazılımı ekranı", 1220, 687),
  hftLob: img(`${K}/hft/full-fpga-lob.webp`, "Emir defteri (LOB) güncelleme grafiği", 1200, 900),
  fxTrader: img(`${K}/fx-trader/gorsel.webp`, "FX Trader masaüstü ve mobil ekranları", 750, 430, "contain"),
  kripto: img(`${K}/kripto-borsa-altyapisi/web-ekran.webp`, "Kripto borsa web ekranı", 1276, 1233),
  kurumMarkali: img(
    `${K}/kurum-markali-uygulamalar/app-in-app-kirpilmis.webp`,
    "Kurum markalı mobil uygulama ekranları",
    1830,
    1450,
    "contain"
  ),
  cms: img(`${K}/icerik-yonetim-sistemi/gorsel.webp`, "İçerik yönetim sistemi çizimi", 1630, 1218, "contain"),
  veriHesaplama: img(`${K}/veri-hesaplama/gorsel.webp`, "Veri hesaplama çizimi", 1433, 1258, "contain"),
  veriServisleri: img(`${K}/veri-servisleri/hero.jpg`, "Fiyat grafiği", 3316, 960),
};

/** Adres → görsel. Sayfası olmayan bireysel ürünler ana sayfanın ürünler bölümüne ("/#urunlerimiz") gider; bu adres
 *  birden çok ürünün olduğu için tabloda yok, görselleri kartta açıkça verilir (2026-12-11) */
const BY_HREF: Record<string, QodiImage> = {
  "/urunler/iqx": PRODUCT_IMAGES.iqx,
  "/urunler/hft": KURUMSAL_IMAGES.hft,
  "/urunler/fx-trader": KURUMSAL_IMAGES.fxTrader,
  "/urunler/finalgo": TOPIC_IMAGES.algo,
  "/urunler/kripto-borsa-altyapisi": KURUMSAL_IMAGES.kripto,
  "/urunler/kurum-markali-uygulamalar": KURUMSAL_IMAGES.kurumMarkali,
  "/urunler/icerik-yonetim-sistemi": KURUMSAL_IMAGES.cms,
  "/urunler/veri-hesaplama-ve-yayinlama": KURUMSAL_IMAGES.veriHesaplama,
  "/urunler/xml-feeder": KURUMSAL_IMAGES.veriServisleri,
  "/urunler/stream-server": KURUMSAL_IMAGES.veriServisleri,
  "/urunler/emir-yonetim-sistemleri": TOPIC_IMAGES.kurumsal,
};

/** Kartın linkine göre görsel (adres sonundaki "/" ve sorgu yok sayılır); yoksa undefined */
export function imageForHref(href?: string): QodiImage | undefined {
  if (!href) return undefined;
  const key = href.split("?")[0].replace(/(.)\/$/, "$1");
  return BY_HREF[key];
}
