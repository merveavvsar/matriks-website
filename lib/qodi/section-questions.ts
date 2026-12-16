// Qodi kutusunun bölüme özel soruları (kullanıcı isteği, 2026-12-09): kutu bir bölümün üstüne gelince placeholder'da o
// bölümle ilgili soru daktiloyla yazılır; kutu boşken gönderilirse bu soru sorulur. Sorular kullanıcının sitede merak
// edebileceği Matriks soruları (finans / piyasa sorusu değil). Bölüm, kutunun altındaki öğenin id'li atalarından bulunur:
// önce sayfaya özel liste, sonra her sayfada geçerli liste; bir bileşen kendi sorusunu data-qodi-question ile de verebilir.
// TODO: sorular geçici (demo); içerik ekibinin listesiyle değiştirilecek

/** Bölüme özel soru yoksa (Figma'daki metin) */
export const DEFAULT_QUESTION = "Qodi’ye Matriks hakkında istediğinizi sor...";

// Sayfaya özel: "hero" ana sayfada kutu hero'dayken; diğerleri bölüm id'leri
const PAGE_QUESTIONS: Record<string, Record<string, string>> = {
  "/": {
    hero: "Hangi Matriks ürünü bana uygun?",
    "ne-yapiyoruz": "Matriks hangi alanlarda çözüm sunuyor?",
    piyasalar: "Piyasa verileri neden 15 dakika gecikmeli?",
    urunlerimiz: "IQ ve Prime arasındaki fark ne?",
    rakamlar: "Matriks kaç yıldır bu alanda?",
    "yapay-zeka": "Matriks AI ile neler yapabilirim?",
    sss: "Lisansımı nasıl yenilerim?",
  },
};

// Her sayfada aynı id'li bölümler
const SHARED_QUESTIONS: Record<string, string> = {
  iletisim: "Demo talebi nasıl oluşturulur?",
  karsilastirma: "Bu ürünlerden hangisi bana uygun?",
  sss: "Lisansımı nasıl yenilerim?",
};

// Sayfanın geneli (bölüm eşleşmezse)
function pageQuestion(pathname: string, pageHeading?: string): string {
  if (pathname.startsWith("/urunler/") && pageHeading) return `${pageHeading} nedir?`;
  if (pathname.startsWith("/piyasalar")) return "Piyasa verileri neden 15 dakika gecikmeli?";
  if (pathname.startsWith("/haberler")) return "Matriks’te haberleri nereden takip ederim?";
  return DEFAULT_QUESTION;
}

/** Kutunun altındaki öğeye göre soru. `hero`: ana sayfada kutu hero'daki yerinde */
export function sectionQuestion(
  pathname: string,
  under: Element | null | undefined,
  { hero = false, pageHeading }: { hero?: boolean; pageHeading?: string } = {}
): string {
  const page = PAGE_QUESTIONS[pathname] ?? {};
  if (hero && page.hero) return page.hero;
  for (let el = under ?? null; el; el = el.parentElement) {
    const own = el.getAttribute("data-qodi-question");
    if (own) return own;
    if (el.id) {
      const q = page[el.id] ?? SHARED_QUESTIONS[el.id];
      if (q) return q;
    }
  }
  return pageQuestion(pathname, pageHeading);
}
