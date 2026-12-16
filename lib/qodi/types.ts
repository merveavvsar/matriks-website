// Qodi cevap modeli (kullanıcı isteği, 2026-12-09: "A seçeneği" akışı). Cevaplar tipli bloklardan oluşur; arayüz
// (popover, yan panel, tam sayfa, /qodi sohbeti) yalnızca bu tipleri bilir, cevabın nereden geldiğini bilmez.

/** Cevabın nasıl gösterilmesinin önerildiği: kutuya bağlı kısa kart, yan panel ya da tam sayfa */
export type QodiMode = "short" | "panel" | "page";

export type QodiLink = { title: string; href: string };

/** Sitedeki bir görsel (public/images; dış görsel yok). fit "contain": şeffaf zeminli çizimler kırpılmadan, boşluklu */
export type QodiImage = { src: string; alt: string; width: number; height: number; fit?: "cover" | "contain" };

export type QodiAction = QodiLink & { primary?: boolean };

/** Kart (bento, ürün kartı): görsel verilmezse arayüz href'e göre lib/qodi/images.ts tablosundan bulur; yoksa görselsiz */
export type QodiCard = { title: string; description: string; href?: string; image?: QodiImage };

/** Cevaba gömülebilen site bileşenleri (yalnızca bu liste; components/qodi/answer-widgets.tsx). latency: HFT gecikme
 *  karşılaştırması; fpgaDiagram / hybridDiagram: HFT mimari şemaları */
export type QodiWidget = "latency" | "fpgaDiagram" | "hybridDiagram";

// Zengin bloklar (kullanıcı isteği, 2026-12-11): hero, media, bento, stats, steps; ürün kartlarına görsel. Yan panelde ve
// kısa kartta sade (compact), overlay ve tam sayfada web sayfası düzeninde çizilir (components/qodi/answer-blocks.tsx)
export type QodiBlock =
  /** Sayfa cevabının girişi: küçük mavi etiket (konu), büyük başlık, 1-2 satırlık özet, onay işaretli öne çıkanlar, butonlar */
  | {
      type: "hero";
      eyebrow: string;
      title: string;
      summary: string;
      highlights?: string[];
      actions?: QodiAction[];
    }
  /** Sitedeki bir görsel + başlık + açıklama */
  | { type: "media"; image: QodiImage; title: string; text?: string; href?: string }
  /** 2-5 kart; geniş alanda bir büyük + yanında iki küçük, kalanlar altta */
  | { type: "bento"; title?: string; items: QodiCard[] }
  /** 2-4 rakam kartı (components/kurumsal/stat-grid.tsx) */
  | { type: "stats"; title?: string; items: { value: string; unit?: string; title: string; description: string }[] }
  /** Numaralı adımlar: geniş alanda yatay zaman çizgisi, dar alanda dikey */
  | { type: "steps"; title?: string; items: { title: string; text: string }[] }
  /** Başlık (isteğe bağlı) + paragraf */
  | { type: "text"; title?: string; text: string }
  /** Madde listesi; ordered ise adım adım numaralı */
  | { type: "list"; title?: string; items: string[]; ordered?: boolean }
  /** Karşılaştırma tablosu (components/kurumsal/comparison-table.tsx ile çizilir) */
  | {
      type: "comparison";
      title: string;
      columns: { title: string; highlight?: boolean }[];
      rows: { label: string; values: string[] }[];
    }
  /** Ürün kartları: ad, kısa açıklama, link, görsel (verilmezse href'e göre tablodan; 2026-12-11) */
  | { type: "productCards"; title?: string; items: (QodiCard & { href: string })[] }
  /** Kaynaklar / ilgili sayfalar */
  | { type: "sources"; items: QodiLink[] }
  /** Demo talep et / iletişim çağrısı */
  | { type: "cta"; title: string; text?: string; actions: QodiAction[] }
  /** Genel tablo (2026-12-11): sütun başlıkları ve satırlar; highlight vurgulanan sütunun sırası (0'dan) */
  | { type: "table"; title?: string; caption?: string; columns: string[]; rows: string[][]; highlight?: number }
  /** Görsel galerisi (2026-12-11): yatay kayan şerit; shape "portrait" telefon ekranları, "landscape" ekran görüntüleri */
  | {
      type: "gallery";
      title?: string;
      shape?: "portrait" | "landscape";
      /** caption: görselin altındaki başlık; text: altında kısa açıklama */
      items: (QodiImage & { caption?: string; text?: string })[];
    }
  /** Sık sorulan sorular (2026-12-11): açılır liste */
  | { type: "faq"; title?: string; items: { question: string; answer: string }[] }
  /** Sitedeki hazır bir bileşen (2026-12-11): grafik, şema vb.; title / text üstte, href "Sayfada gör" bağlantısı */
  | { type: "widget"; widget: QodiWidget; title?: string; text?: string; href?: string }
  /** Kullanıcıyı doğrudan bir sayfaya götürür (cevap yerine) */
  | { type: "navigate"; title: string; href: string };

export type QodiAnswer = {
  /** Tam sayfa adresi: /qodi/cevap/[id] */
  id: string;
  question: string;
  title: string;
  /** Kısa özet (tam sayfanın üstünde, sohbet listesinde) */
  summary: string;
  mode: QodiMode;
  blocks: QodiBlock[];
};

/** Sorunun sorulduğu yer: Qodi cevabı buna göre şekillendirebilir */
export type QodiContext = {
  pathname: string;
  pageTitle?: string;
  /** Kutunun altındaki bölümün başlığı */
  section?: string;
};
