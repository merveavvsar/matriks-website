import { QodiOverlayRoute } from "@/components/qodi/qodi-overlay";
import { getQodiAnswer } from "@/lib/qodi/ask-qodi";

// Site içinden açılan Qodi cevabı (kullanıcı isteği, 2026-12-11): Next.js intercepting + parallel route. Adres çubuğu
// /qodi/cevap/[id] olur ama arkadaki sayfa değişmez; cevap yan panelin solunda overlay (canvas) olarak açılır
// (components/qodi/qodi-overlay.tsx). Link doğrudan açılınca ya da sayfa yenilenince bu route devreye girmez, tam sayfa
// cevap gösterilir (app/qodi/cevap/[id]); içerik bileşeni ikisinde ortak (components/qodi/answer-page.tsx AnswerArticle).
// Bu sayfa yalnızca hangi cevabın açık olduğunu bildirir; overlay kök düzendeki QodiOverlay'de çizilir (cevaplar arasında
// geçerken kabuk yeniden açılmasın, kapanırken animasyon oynasın)

type Params = { id: string };

export default async function QodiOverlayPage({ params }: { params: Promise<Params> }) {
  const { id } = await params;
  const answer = await getQodiAnswer(id);
  return <QodiOverlayRoute id={id} initial={answer} />;
}
