import type { Metadata } from "next";
import { DATA_ICONS as ICONS, DataServicePage } from "@/components/kurumsal/data-service-page";

export const metadata: Metadata = {
  title: "Stream Server — Matriks",
  description:
    "Stream Server: gerçek zamanlı ham finansal veri, BİST gerçekleşen işlem verileri ve grafik verileri sağlayan, Türkiye’deki pek çok banka ve aracı kurumun kullandığı Matriks servisi.",
  alternates: { canonical: "/urunler/stream-server" },
};

// Kurumsal ürün detay sayfası: Stream Server (Kurumsal menü → Veri ve içerik sağlama). Eskiden "Veri ve içerik sağlayıcı
// servisler" sayfasında sekmeydi; metinler eski sitedeki sayfasından (matriksdata.com → Ürünlerimiz → Kurumsal Hizmet ve
// Servisler → Veri ve İçerik Sağlayıcı Servisler). Doküman düzeninde (2026-12-08): üç temel hizmet girişte bölümlerine
// giden kartlar, her biri ayrı bölüm; kartlardaki küçük bilgiler hizmet metinlerinden
export default function StreamServerPage() {
  return (
    <DataServicePage
      title="Stream Server"
      // Giriş cümlesi ürün metninin ilk cümlesi
      lead="Stream Server firmaların finansal veri ihtiyaçlarını karşılamak için Matriks tarafından geliştirilmiş bir servistir."
      productName="Stream Server"
      intro={[
        { kind: "p", text: "Türkiye’deki pek çok önemli banka ve aracı kurum tarafından kullanılmaktadır." },
        { kind: "p", text: "Bu servisin 3 temel hizmeti vardır:" },
        {
          kind: "cards",
          columns: 3,
          items: [
            {
              title: "Gerçek Zamanlı Ham Finansal Veri Hizmeti",
              meta: "1500’den fazla finansal enstrüman",
              icon: `${ICONS}/activity.svg`,
              href: "#ham-veri",
            },
            {
              title: "BİST Gerçekleşen İşlem Verileri",
              meta: "Pay ve VİOP işlemleri",
              icon: `${ICONS}/bar-chart-square-up-01.svg`,
              href: "#gerceklesen-islemler",
            },
            {
              title: "Grafik Verileri",
              meta: "1, 5, 60 ve günlük periyot",
              icon: `${ICONS}/line-chart-up-01.svg`,
              href: "#grafik-verileri",
            },
          ],
        },
      ]}
      sections={[
        {
          id: "ham-veri",
          title: "Gerçek Zamanlı Ham Finansal Veri Hizmeti",
          menuLabel: "Ham finansal veri",
          blocks: [
            {
              kind: "p",
              text: "Matriks’in geniş veri içeriğine sahip yayını özel bir formatta anlık olarak sunulmaktadır. Yurt içi ve yurt dışı finansal piyasalara ait 1500’den fazla finansal enstrümanın çok çeşitli ve detaylı veri içeriği bu hizmet kapsamında yer almaktadır.",
            },
          ],
        },
        {
          id: "gerceklesen-islemler",
          title: "BİST Gerçekleşen İşlem Verileri",
          menuLabel: "Gerçekleşen işlemler",
          blocks: [
            {
              kind: "p",
              text: "BİST'te gerçekleşen işlemlerin kullanıcı uygulamalarından gelen isteklere bağlı olarak gönderimini içermektedir. Uygulamalar, BİST'de gerçekleşmiş olan Pay ve VİOP işlemlerini sembol bazında, aracı kurum bazında veya herhangi bir işlem numarası aralığında bu servisten talep edebilmektedirler.",
            },
          ],
        },
        {
          id: "grafik-verileri",
          title: "Grafik Verileri",
          blocks: [
            {
              kind: "p",
              text: "Kullanıcı uygulamalarından gelen istekler çerçevesinde BİST ve diğer piyasalara ait sembollerin 1, 5, 60 ve günlük periyottaki grafik verileri sağlanmaktadır.",
            },
          ],
        },
        {
          id: "icerikler",
          title: "Stream Server üzerinden sunulan içerikler",
          menuLabel: "Sunulan içerikler",
          blocks: [
            {
              kind: "items",
              items: [
                "Piyasalara (BİST Pay Piyasası, VİOP, Borsa Endeksleri, Pariteler, Serbest Piyasa, TCMB Kurları, Kripto Paralar vb.) ait gerçek zamanlı ve gecikmeli veriler",
                "Gerçekleşen İşlemler (BİST PAY, VİOP)",
                "25 Kademe Derinlik (BİST Pay, VİOP)",
                "Haberler",
                "Grafik verileri (1-5-60dk, Günlük)",
                "BİST Pay Piyasası Veri Analitikleri",
              ],
            },
          ],
        },
      ]}
    />
  );
}
