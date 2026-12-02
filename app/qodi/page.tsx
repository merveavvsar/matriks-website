import type { Metadata } from "next";
import { QodiChat } from "@/components/qodi/qodi-chat";

// Qodi sohbet sayfası: sitedeki Qodi inputuna tıklayınca açılır (Figma 6123:65331). Tam ekran uygulama görünümü;
// sitenin navbar'ı, footer'ı ve alttaki Qodi inputu bu sayfada yok
export const metadata: Metadata = {
  title: "Qodi — Matriks",
  description: "Matriks hakkında merak ettiklerinizi Qodi’ye sorun.",
};

export default function QodiPage() {
  return <QodiChat />;
}
