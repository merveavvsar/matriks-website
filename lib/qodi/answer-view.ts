import type { QodiAnswer, QodiBlock } from "@/lib/qodi/types";

// Sohbet ve sayfa ayrımı (kullanıcı isteği, 2026-12-11): sohbette (yan panel, kısa kart, /qodi) cevabın yalnızca yazı hali
// görünür; tablo, kart, görsel, galeri, rakam, adım, SSS ve widget gibi detaylar sayfaya (overlay / tam sayfa) kalır.
// Detaylı içeriği olan cevapta sohbet "detaylı sayfa oluşturayım mı?" diye sorar; sayfa istenince oluşur.
// Cevabın blokları sayfanın tamamıdır; sohbetteki hali buradan türetilir (geçmişte kayıtlı cevaplar da aynı kurala uyar).

/** Sohbette de gösterilen yazı blokları */
const TEXT_TYPES = new Set<QodiBlock["type"]>(["text", "list", "sources", "navigate"]);

/** Sayfaya kalan detay blokları ve sohbetteki "sayfada neler var" etiketleri */
const DETAIL_LABELS: Partial<Record<QodiBlock["type"], string>> = {
  comparison: "karşılaştırma tablosu",
  table: "tablo",
  productCards: "ürün kartları",
  bento: "kartlar",
  media: "görseller",
  gallery: "görseller",
  stats: "rakamlar",
  steps: "adımlar",
  faq: "sık sorulan sorular",
  widget: "grafik ve şemalar",
};

/** Yalnızca sayfada gösterilen detay bloğu mu */
export function isDetailBlock(block: QodiBlock): boolean {
  return block.type in DETAIL_LABELS;
}

/** Sayfada sohbettekinden fazlası var mı (detay bloğu) */
export function hasDetailPage(answer: Pick<QodiAnswer, "blocks">): boolean {
  return answer.blocks.some(isDetailBlock);
}

/** Sayfada sohbettekinin dışında neler var: "karşılaştırma tablosu, görseller ve sık sorulan sorular" */
export function detailSummary(answer: Pick<QodiAnswer, "blocks">): string {
  const labels = [...new Set(answer.blocks.map((b) => DETAIL_LABELS[b.type]).filter(Boolean))] as string[];
  if (labels.length <= 1) return labels[0] ?? "";
  return `${labels.slice(0, -1).join(", ")} ve ${labels.at(-1)}`;
}

/** Sohbetteki hali: hero başlık ve özet metne, öne çıkanlar maddelere dönüşür; yazı blokları ve kaynaklar kalır, detaylar
 *  çıkar. Zengin olmayan (yalnızca yazı) cevap olduğu gibi */
export function chatBlocks(answer: Pick<QodiAnswer, "blocks">): QodiBlock[] {
  const rich = answer.blocks.some((b) => b.type === "hero" || b.type in DETAIL_LABELS || b.type === "cta");
  if (!rich) return answer.blocks;
  return answer.blocks.flatMap((b): QodiBlock[] => {
    if (b.type === "hero")
      return [
        { type: "text", title: b.title, text: b.summary },
        ...(b.highlights?.length ? [{ type: "list" as const, items: b.highlights }] : []),
      ];
    return TEXT_TYPES.has(b.type) ? [b] : [];
  });
}
