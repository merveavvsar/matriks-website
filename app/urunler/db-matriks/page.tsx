import type { Metadata } from "next";
import { DATA_ICONS as ICONS, DataServicePage } from "@/components/kurumsal/data-service-page";
import { DbMatriksDiagram } from "@/components/kurumsal/db-matriks-diagram";

export const metadata: Metadata = {
  title: "DB Matriks — Matriks",
  description:
    "DB Matriks: Matriks Veri Terminali’nin finansal verilerini gerçek zamanlı, gecikmeli, periyot bazlı veya belirli saatlerde veritabanı sistemlerine aktaran Finansal Veri Aktarım uygulaması.",
  alternates: { canonical: "/urunler/db-matriks" },
};

// Kurumsal ürün detay sayfası: DB Matriks (Kurumsal menü → Veri ve içerik sağlama). Eskiden "Veri ve içerik sağlayıcı
// servisler" sayfasında sekmeydi; metinler eski sitedeki sayfasından (matriksdata.com → Ürünlerimiz → Kurumsal Hizmet ve
// Servisler → Veri ve İçerik Sağlayıcı Servisler). Doküman düzeninde (2026-12-08): metindeki dört aktarım şekli girişteki
// şemada; donanım ve yazılım gereksinimleri yan yana kutularda
export default function DbMatriksPage() {
  return (
    <DataServicePage
      title="DB Matriks"
      // Giriş cümlesi ürün metninin ilk cümlesi
      lead="DB Matriks, Matriks Veri Terminali uygulamasının finansal verilerinin bir bölümünün veritabanı sistemlerine aktarımını sağlayan bir Finansal Veri Aktarım uygulamasıdır."
      productName="DB Matriks"
      intro={[
        {
          kind: "p",
          text: "Bu uygulama, verilerin gerçek zamanlı, gecikmeli, periyot bazlı veya belirli saatlerde parametrik olarak tanımlanabilen dört farklı şekilde veritabanına aktarılmasını sağlar.",
        },
        {
          kind: "p",
          text: "Veri aktarımının durumu, hata veya uyarı mesajları uygulama arayüzünden takip edilebilir ve bütün sürecin performans ölçümleri dahil log kayıtları günlük dosyalarda saklanır.",
        },
        // Eski sayfadaki uygulama ekranı yerine, metindeki aktarım akışını gösteren şema
        { kind: "visual", node: <DbMatriksDiagram /> },
      ]}
      sections={[
        {
          id: "icerikler",
          title: "DB Matriks ile sağlanan içerikler",
          menuLabel: "Sağlanan içerikler",
          blocks: [
            {
              kind: "items",
              items: [
                "BİST Pay Piyasası, Endeksler ve VIOP",
                "BİST Borçlanma Araçları Piyasası",
                "Serbest Piyasa Verileri ve Pariteler",
                "KAP ve Matriks Haberleri",
                "Grafik Verileri (1-5-30-60dk, Günlük, Haftalık, Aylık, Yıllık)",
                "Yatırım Fonu Bilgileri",
                "Dünya Borsa Endeksleri",
                "TCMB Döviz Kurları ve Sayfaları",
                "Sermaye Artırımları ve Bölünmeler",
                "Finansal Tablolar ve Şirket Kartları",
              ],
            },
          ],
        },
        {
          id: "ozellikler",
          title: "Özellikler",
          blocks: [
            {
              kind: "cards",
              columns: 3,
              items: [
                { title: "Tarihsel Grafik Verileri Kütüphanesi", icon: `${ICONS}/line-chart-up-01.svg` },
                { title: "Veri Güncelleme ve Sorgulama", icon: `${ICONS}/arrow-refresh-01.svg` },
                { title: "Esnek Ara Birim (SP/SQL)", icon: `${ICONS}/code-02.svg` },
                { title: "Veri Bütünlüğü ve Sağlığı", icon: `${ICONS}/shield-check.svg` },
                { title: "Kolektif Veri Tamamlama", icon: `${ICONS}/layers-03.svg` },
                { title: "Kolay ve Kişisel Veri Ara Yüzü", icon: `${ICONS}/layout-grid-01.svg` },
                { title: "5 Queue Veri İşleme", icon: `${ICONS}/sort-vertical-03.svg` },
              ],
            },
          ],
        },
        {
          id: "gereksinimler",
          // Bölüm başlığı eski sitedeki iki başlığın ("Donanım gereksinimleri", "Yazılım gereksinimleri") birleşimi
          title: "Donanım ve yazılım gereksinimleri",
          menuLabel: "Gereksinimler",
          blocks: [
            {
              kind: "checklist",
              groups: [
                {
                  title: "Donanım gereksinimleri",
                  items: ["CPU 4 Core ve üzeri işlemci", "Memory 16 GB", "HDD 50 GB", "VM Host üzerinde olabilir."],
                },
                {
                  title: "Yazılım gereksinimleri",
                  items: [
                    "DB Matriks lisanslı Matriks Terminali",
                    "Windows Server 2019 ve üzeri",
                    "Microsoft Message Queue",
                    "DB Matriks uygulaması",
                    "Database Server (MS SQL, ORACLE, SYBASE)",
                    "DB dosya boyutu maksimum 40 GB",
                  ],
                },
              ],
            },
          ],
        },
      ]}
    />
  );
}
