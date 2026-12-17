import type { QodiAnswer, QodiBlock, QodiContext } from "@/lib/qodi/types";
import { DEMO_ANSWER_IDS, demoAnswer, demoAnswerById, SAMPLE_QUESTIONS } from "@/lib/qodi/demo";

// Qodi'ye erişimin tek kapısı (kullanıcı isteği, 2026-12-09). Arayüz cevapları yalnızca buradan alır; gerçek Qodi API'si
// bağlanırken yalnızca bu dosyadaki fonksiyonların içi değişir (demo.ts kaldırılır).
// TODO: Qodi API'si bağlanacak. Şimdilik demo cevaplar, rastgele bir hazırlanma süresiyle döner

/** Qodi'ye ulaşılamadı (ağ / sunucu hatası); arayüz "Sayfalarda ara" alternatifini gösterir */
export class QodiUnavailableError extends Error {
  constructor() {
    super("Qodi'ye ulaşılamıyor");
    this.name = "QodiUnavailableError";
  }
}

const DEMO_DELAY_MS: [min: number, max: number] = [900, 1800];
// Akışta (onEvent) bloklar arasındaki demo gecikmesi (2026-12-11)
const DEMO_BLOCK_DELAY_MS: [min: number, max: number] = [160, 380];

/** Cevabın akışı (kullanıcı isteği, 2026-12-11: gerçek streaming'e hazır). Önce başlık, özet ve mod ("start"; blocks
 *  boş), ardından bloklar geldikçe tek tek ("block"). Arayüzdeki oluşma animasyonu bu olaylara bağlıdır */
export type QodiStreamEvent =
  { type: "start"; answer: QodiAnswer } | { type: "block"; block: QodiBlock; index: number };

const wait = (ms: number, signal?: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    if (signal?.aborted) return reject(signal.reason);
    const id = window.setTimeout(resolve, ms);
    signal?.addEventListener("abort", () => {
      window.clearTimeout(id);
      reject(signal.reason);
    });
  });

/** Soruyu bağlamıyla (sayfa, bölüm) Qodi'ye sorar. onEvent verilirse cevap akış olarak da iletilir (start, sonra bloklar
 *  tek tek); dönen değer her durumda tam cevaptır. TODO: Qodi API'si bağlanınca olaylar API'nin akışından gelecek */
export async function askQodi(
  question: string,
  context: QodiContext,
  options: { signal?: AbortSignal; onEvent?: (event: QodiStreamEvent) => void } = {}
): Promise<QodiAnswer> {
  const [min, max] = DEMO_DELAY_MS;
  await wait(min + Math.random() * (max - min), options.signal);
  // Demo: bağlantı yoksa ya da soru "hata testi" içeriyorsa ulaşılamıyor durumu (hata ekranını denemek için)
  if (!navigator.onLine || question.toLocaleLowerCase("tr").includes("hata testi")) throw new QodiUnavailableError();
  const answer = demoAnswer(question, context);
  const { onEvent } = options;
  if (onEvent) {
    // Demo akışı: bloklar küçük gecikmelerle "gelir"
    onEvent({ type: "start", answer: { ...answer, blocks: [] } });
    const [bMin, bMax] = DEMO_BLOCK_DELAY_MS;
    for (const [index, block] of answer.blocks.entries()) {
      if (index > 0) await wait(bMin + Math.random() * (bMax - bMin), options.signal);
      onEvent({ type: "block", block, index });
    }
  }
  return answer;
}

/** Tam sayfa cevabın altındaki iletişim çağrısı (cevapta yoksa eklenir). TODO: Qodi API'si bağlanınca API'den gelebilir */
export { CONTACT_CTA as QODI_CONTACT_CTA } from "@/lib/qodi/demo";

/** Kimliğiyle bir cevap (tam sayfa: /qodi/cevap/[id]); bulunamazsa null */
export async function getQodiAnswer(id: string): Promise<QodiAnswer | null> {
  return demoAnswerById(id);
}

/** Önceden sayfası üretilebilecek cevap kimlikleri (gerçek API'de boş dönebilir) */
export function getStaticAnswerIds(): string[] {
  return DEMO_ANSWER_IDS;
}

/** /qodi'de kayıtlı sohbet yoksa gösterilen örnek geçmiş (gerçek API'de kullanıcının geçmişi gelecek) */
export function getSampleHistory(): { question: string; answer: QodiAnswer }[] {
  return SAMPLE_QUESTIONS.map((q) => ({ question: q, answer: demoAnswer(q, { pathname: "/qodi" }) }));
}

/** Geçmiş boşken yan panelde önerilen 3 örnek soru (2026-12-11). TODO: Qodi API'si bağlanınca API'den gelebilir */
export function getSuggestedQuestions(): string[] {
  return ["Hangi Matriks ürünü bana uygun?", "IQ ve Prime farkı?", "Kurumsal OMS ürünleriniz neler?"];
}

/** Cevabın düz metin hali (kopyalama ve indirme için) */
export function answerToText(answer: Pick<QodiAnswer, "blocks">): string {
  const block = (b: QodiBlock): string[] => {
    switch (b.type) {
      case "hero":
        return [b.eyebrow, b.title, b.summary, ...(b.highlights ?? []).map((h) => `✓ ${h}`)];
      case "media":
        return [b.title, ...(b.text ? [b.text] : [])];
      case "bento":
        return [...(b.title ? [b.title] : []), ...b.items.map((i) => `• ${i.title}: ${i.description}`)];
      case "stats":
        return [
          ...(b.title ? [b.title] : []),
          ...b.items.map((i) => `• ${i.title}: ${i.value}${i.unit ? ` ${i.unit}` : ""} (${i.description})`),
        ];
      case "steps":
        return [...(b.title ? [b.title] : []), ...b.items.map((i, n) => `${n + 1}. ${i.title}: ${i.text}`)];
      case "text":
        return [b.title, b.text].filter(Boolean) as string[];
      case "list":
        return [...(b.title ? [b.title] : []), ...b.items.map((i, n) => (b.ordered ? `${n + 1}. ${i}` : `• ${i}`))];
      case "comparison":
        return [
          b.title,
          ["Özellik", ...b.columns.map((c) => c.title)].join(" | "),
          ...b.rows.map((r) => [r.label, ...r.values].join(" | ")),
        ];
      case "productCards":
        return [...(b.title ? [b.title] : []), ...b.items.map((i) => `• ${i.title}: ${i.description}`)];
      case "sources":
        return ["Kaynaklar", ...b.items.map((i) => `• ${i.title}`)];
      case "cta":
        return [b.title, ...(b.text ? [b.text] : [])];
      case "table":
        return [...(b.title ? [b.title] : []), b.columns.join(" | "), ...b.rows.map((r) => r.join(" | "))];
      case "gallery":
        return [
          ...(b.title ? [b.title] : []),
          ...b.items.map((i) => `• ${[i.caption ?? i.alt, i.text].filter(Boolean).join(": ")}`),
        ];
      case "faq":
        return [...(b.title ? [b.title] : []), ...b.items.flatMap((i) => [`S: ${i.question}`, `C: ${i.answer}`])];
      case "widget":
        return [b.title, b.text].filter(Boolean) as string[];
      case "navigate":
        return [`${b.title} sayfasına gidiliyor`];
    }
  };
  return answer.blocks.map((b) => block(b).join("\n")).join("\n\n");
}
