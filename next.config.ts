import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // App in App ve Mobil SDK eskiden ayrı sayfalardı; artık "Kurum markalı uygulamalar" sayfasında sekme (2026-12-07)
  async redirects() {
    return [
      { source: "/urunler/app-in-app", destination: "/urunler/kurum-markali-uygulamalar#app-in-app", permanent: true },
      { source: "/urunler/mobil-sdk", destination: "/urunler/kurum-markali-uygulamalar#mobil-sdk", permanent: true },
      // Sayfanın kısa süre kullanılan ilk adresi ("Kurum markalı ürünler")
      { source: "/urunler/kurum-markali-urunler", destination: "/urunler/kurum-markali-uygulamalar", permanent: true },
      // Veri ve içerik sağlama ürünleri eskiden bu sayfada sekmeydi; artık ayrı sayfalar (2026-12-07). "#xml-feeder" gibi
      // eski sekme linklerinin hash'i sunucuya gelmez, hepsi ilk ürüne düşer
      { source: "/urunler/veri-ve-icerik-saglayici-servisler", destination: "/urunler/matriks-analist", permanent: true },
    ];
  },
};

export default nextConfig;
