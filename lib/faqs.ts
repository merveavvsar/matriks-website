import type { FaqItem } from "@/components/shared/faq-section";

// Ana sayfa ve ürün sayfalarındaki sık sorulan sorular (Figma 5420:41110 / 5420:41270)
// TODO: Sorular ve cevaplar geçici; gerçek içerikle güncellenecek
export const faqs: FaqItem[] = [
  {
    question: "Matriks ürünlerini ücretsiz deneyebilir miyim?",
    answer:
      "Evet. Bireysel ürünlerimizi deneme sürümüyle ücretsiz kullanabilir, size uygun paketi seçmeden önce tüm özellikleri inceleyebilirsiniz.",
  },
  {
    question: "Hangi ürün bana uygun?",
    answer:
      "Masaüstünde kapsamlı analiz için Matriks IQ, tarayıcıdan erişim için Web Trader, hareket halindeyken Mobil IQ ve IQx'i öneriyoruz. Kararsızsanız destek ekibimiz yardımcı olur.",
  },
  {
    question: "Piyasa verileri gerçek zamanlı mı?",
    answer:
      "Gerçek zamanlı veri, aboneliğinize ve veri paketinize göre sunulur. Ücretsiz içeriklerde BİST verileri 15 dakika gecikmelidir.",
  },
  {
    question: "Aynı hesabı masaüstü, web ve mobilde kullanabilir miyim?",
    answer:
      "Evet. Tek Matriks hesabıyla tüm platformlara giriş yapabilir; listeleriniz ve ayarlarınız cihazlar arasında senkronize olur.",
  },
  {
    question: "Aboneliğimi nasıl değiştirebilir veya iptal edebilirim?",
    answer:
      "Matriks Store'daki hesabım sayfasından paketinizi yükseltebilir, düşürebilir ya da yenilemeyi kapatabilirsiniz.",
  },
  {
    question: "Destek ekibine nasıl ulaşırım?",
    answer:
      "Hafta içi WhatsApp ve telefon hattımızdan bize ulaşabilir, kurulum için TeamViewer veya Alpemix ile uzaktan destek alabilirsiniz.",
  },
];

// Piyasalar sayfasındaki sık sorulan sorular (kullanıcı isteği; Figma'da yok)
// TODO: Sorular ve cevaplar geçici; gerçek içerikle güncellenecek
export const marketFaqs: FaqItem[] = [
  {
    question: "Piyasalar sayfasındaki veriler gerçek zamanlı mı?",
    answer:
      "Hayır. Borsa İstanbul verileri 15 dakika gecikmeli gösterilir. Gerçek zamanlı veri için Matriks ürünlerinden birine abone olabilirsiniz.",
  },
  {
    question: "Veriler nereden geliyor?",
    answer:
      "Borsa İstanbul ve diğer piyasalara ait veriler Matriks Finansal Teknolojiler A.Ş. tarafından sağlanır. BİST verilerinin kaynağı Borsa İstanbul A.Ş.'dir.",
  },
  {
    question: "Bir listenin tamamını nasıl görebilirim?",
    answer:
      "Her bölümün sağ üstündeki “Tümünü gör” linkiyle ilgili listenin sayfasına gidebilir, tüm hisseleri, endeksleri, sektörleri veya fonları görebilirsiniz.",
  },
  {
    question: "Bir hissenin detaylarına nasıl ulaşırım?",
    answer:
      "Listelerdeki bir hisseye ya da endekse tıklayarak grafik, temel veriler, finansal tablolar ve haberlerin yer aldığı detay sayfasını açabilirsiniz.",
  },
  {
    question: "Fon getirileri hangi dönemi kapsıyor?",
    answer:
      "Fonlar bölümünde 1 aylık, 3 aylık ve 1 yıllık getirileri seçebilirsiniz. Getiriler birim pay fiyatındaki değişime göre hesaplanır.",
  },
  {
    question: "Bu sayfadaki bilgiler yatırım tavsiyesi mi?",
    answer:
      "Hayır. Buradaki veriler yalnızca bilgilendirme amaçlıdır ve yatırım danışmanlığı kapsamında değildir.",
  },
];
