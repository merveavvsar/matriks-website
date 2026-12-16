import type { Metadata } from "next";
import { DocCode } from "@/components/kurumsal/doc-content";
import { DATA_ICONS as ICONS, DataServicePage } from "@/components/kurumsal/data-service-page";

export const metadata: Metadata = {
  title: "XML Feeder — Matriks",
  description:
    "XML Feeder: piyasa verilerini web servisler aracılığıyla request/response yapısında ve XML formatta; anlık, gecikmeli ya da gün sonu kapanış seçenekleriyle sağlar.",
  alternates: { canonical: "/urunler/xml-feeder" },
};

// Kurumsal ürün detay sayfası: XML Feeder (Kurumsal menü → Veri ve içerik sağlama). Eskiden "Veri ve içerik sağlayıcı
// servisler" sayfasında sekmeydi; metinler eski sitedeki sayfasından (matriksdata.com → Ürünlerimiz → Kurumsal Hizmet ve
// Servisler → Veri ve İçerik Sağlayıcı Servisler). Doküman düzeninde (2026-12-08): girişteki özet, metindeki format, yapı,
// veri seçenekleri ve sorgulama bilgilerini öne çıkarır; değerler sayfadaki metinlerden
export default function XmlFeederPage() {
  return (
    <DataServicePage
      title="XML Feeder"
      // Giriş cümlesi ürün metninin ilk cümlesi
      lead="Veriler, web servisler aracılığı ile request/response yapısında ve XML formatta sağlanır."
      productName="XML Feeder"
      intro={[
        {
          kind: "specs",
          items: [
            { label: "Format", value: <DocCode>XML</DocCode> },
            { label: "Yapı", value: "Web servisler aracılığı ile request/response" },
            { label: "Veri seçenekleri", value: "Anlık, gecikmeli ya da gün sonu kapanış" },
            { label: "Sorgulama", value: "Market bazında ya da sembol bazında" },
          ],
        },
        {
          kind: "p",
          // Metnin veri seçenekleri ve sorgulama cümleleri yukarıdaki özette
          text: "Uygulamalar, verileri güncellemek için periyodik olarak servislere istekte bulunurlar.",
        },
        {
          kind: "p",
          text: "XML Feeder servisleri, geliştirme ortamından bağımsız olarak bütün ortamlarda kullanılabilir.",
        },
        {
          kind: "callout",
          text: "Eşanlı veri güncelleme ve stream veri akışı gerektirmeyen platformlar için kullanımı ve entegrasyonu kolay bir seçenektir.",
        },
      ]}
      sections={[
        {
          id: "icerikler",
          title: "XML Feeder ile sağlanan içerikler",
          menuLabel: "Sağlanan içerikler",
          blocks: [
            {
              kind: "items",
              items: [
                "BIST ve VIOP Piyasası (Gecikmeli, Kapanış)",
                "Pariteler (Anlık, Gecikmeli, Kapanış)",
                "Serbest Piyasa (Anlık, Gecikmeli, Kapanış)",
                "TCMB Kurları",
                "Grafik Verileri (1-5-30-60dk, Günlük, Haftalık, Aylık, Yıllık)",
                "Haberler (Gecikmeli)",
                "Sermaye Artırımları ve Bölünme Oranları",
                "Şirket Kartları",
                "Yükselen/Düşen Listeleri (Gecikmeli)",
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
              items: [
                { title: "Kolay Kullanım ve Entegrasyon", icon: `${ICONS}/link.svg` },
                { title: "Yaygın Veri Formatları", icon: `${ICONS}/code-02.svg` },
                { title: "Geçmiş Ham Veri", icon: `${ICONS}/file-search-01.svg` },
                { title: "Güvenli Erişim", icon: `${ICONS}/lock-01.svg` },
              ],
            },
          ],
        },
      ]}
    />
  );
}
