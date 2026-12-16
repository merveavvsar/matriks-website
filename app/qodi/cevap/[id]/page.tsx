import { redirect } from "next/navigation";
import { getStaticAnswerIds } from "@/lib/qodi/ask-qodi";

// Qodi cevabının adresi doğrudan açılınca ya da sayfa yenilenince (kullanıcı isteği, 2026-12-11): cevap ayrı bir tam web
// sayfası olarak gösterilmez, ana sayfanın üstünde overlay olarak açılır. Bu route ana sayfaya "?cevap=[id]" ile
// yönlendirir; QodiProvider adresi temizleyip cevabı overlay'de açar (geri / kapat ana sayfaya döner). Site içinden
// açılan cevap bu route'a hiç gelmez (app/@qodi intercepting route'u). Önceden burada navbar ve footer'lı tam sayfa
// cevap vardı

type Params = { id: string };

export function generateStaticParams(): Params[] {
  return getStaticAnswerIds().map((id) => ({ id }));
}

export default async function QodiAnswerRoute({ params }: { params: Promise<Params> }) {
  const { id } = await params;
  redirect(`/?cevap=${encodeURIComponent(id)}`);
}
