import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import { QodiSearch } from "@/components/layout/qodi-search";
import { QodiOverlay } from "@/components/qodi/qodi-overlay";
import { QodiPanel } from "@/components/qodi/qodi-panel";
import { QodiProvider } from "@/components/qodi/qodi-provider";
import "./globals.css";

// Ana yazı ve başlık fontu: Inter (kullanıcı isteği, 2026-10-22; önceden Geist)
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
});

// Geist Mono (değişmedi): sadece küçük teknik etiketler, üst başlıklar ve kod parçaları için
const geistMono = Geist_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  // Kanonik adresler için alan adı. TODO: Yayın alan adı geçici, doğrulanacak
  metadataBase: new URL("https://www.matriksdata.com"),
  title: "Matriks",
  description: "Matriks — finansal veri ve analiz platformu.",
  icons: { icon: "/logo.svg" },
};

// qodi: site içinden açılan Qodi cevabının alanı (parallel route app/@qodi; kullanıcı isteği, 2026-12-11)
export default function RootLayout({ children, qodi }: { children: React.ReactNode; qodi: React.ReactNode }) {
  return (
    <html lang="tr" className={`${inter.variable} ${geistMono.variable}`}>
      <body>
        {children}
        {/* Qodi yapay zeka arama kutusu (kullanıcı isteği): ana sayfa dahil her sayfada ekranın altında sabit; navbar gibi
            aşağı kaydırınca gizlenir, yukarı kaydırınca görünür */}
        {/* Qodi kutusu ve cevap katmanları ortak durumla (kullanıcı isteği, 2026-12-09) */}
        {/* Overlay (canvas) yan panelin solunda; panel ile aynı katman ailesinde (kullanıcı isteği, 2026-12-11) */}
        <QodiProvider>
          {qodi}
          <QodiSearch />
          <QodiOverlay />
          <QodiPanel />
        </QodiProvider>
      </body>
    </html>
  );
}
