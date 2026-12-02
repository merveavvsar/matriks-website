import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import { QodiSearch } from "@/components/layout/qodi-search";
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${inter.variable} ${geistMono.variable}`}>
      <body>
        {children}
        {/* Qodi yapay zeka arama kutusu (kullanıcı isteği): ana sayfa dahil her sayfada ekranın altında sabit; navbar gibi
            aşağı kaydırınca gizlenir, yukarı kaydırınca görünür */}
        <QodiSearch />
      </body>
    </html>
  );
}
