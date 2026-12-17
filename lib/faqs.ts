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

// Ana sayfadaki sık sorulan sorular (Figma "Section: SSK" 5493:50354, 2026-12-03): sorular Figma'dan; ürün sayfaları
// yukarıdaki `faqs` listesini kullanmaya devam eder
// TODO: Cevaplar Figma'da yok, geçici; gerçek içerikle güncellenecek
export const homeFaqs: FaqItem[] = [
  {
    question: "Matriks nedir?",
    answer:
      "Matriks, yatırımcılara ve kurumlara uzun yıllardır gerçek zamanlı veri, analiz ve işlem altyapısı sunan bir finansal teknoloji şirketidir.",
  },
  {
    question: "Matriks kimlere hizmet verir?",
    answer:
      "Bireysel yatırımcılardan aracı kurumlara, bankalardan kurumsal müşterilere kadar piyasada karar vermesi gereken herkese hizmet verir.",
  },
  {
    question: "Matriks yalnızca Borsa İstanbul verilerini mi sunar?",
    answer:
      "Hayır. Borsa İstanbul'un yanında döviz, altın, emtia, kripto ve yurt dışı piyasalara ait veriler de sunulur; kapsam aboneliğinize göre değişir.",
  },
  {
    question: "Matriks ücretli mi, ücretsiz deneme imkânı var mı?",
    answer:
      "Ürünlerimiz abonelik esaslıdır. Bireysel ürünlerimizi deneme sürümüyle ücretsiz inceleyebilir, size uygun paketi seçebilirsiniz.",
  },
  {
    question: "Matriks’i hangi platformlarda kullanabilirim?",
    answer:
      "Masaüstünde MatriksIQ ve Prime, tarayıcıda WebTrader, mobilde Matriks Mobile IQ ve IQx ile; tek hesapla tüm platformlara giriş yapabilirsiniz.",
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

// Veri ve içerik sağlayıcı servisler sayfası: eski sitedeki (matriksdata.com → Ürünlerimiz → Kurumsal Hizmet ve Servisler →
// Veri ve İçerik Sağlayıcı Servisler) "Sıkça Sorulan Sorular" bölümünün metinleri, olduğu gibi
export const dataServicesFaqs: FaqItem[] = [
  {
    question: "Bireysel veya kurumsal kullanım için API ile veri aktarımı yapabilir miyim?",
    answer: "Evet, bireysel veya kurumsal kullanıma uygun veri servislerimiz satılmaktadır.",
  },
  {
    question: "API hizmetiniz için fiyatlarınız nasıl belirlenmektedir?",
    answer: "Sağlanacak verinin kapsamına, canlı/gecikmeli olmasına ve yazılımına göre değişmektedir.",
  },
  {
    question: "API hizmeti fiyat teklifinizi nasıl alabilirim?",
    answer:
      "İletişim sayfamızdaki form üzerinden istediğiniz veri içeriğinin detaylarını ileterek fiyat teklifi alabilirsiniz.",
  },
  {
    question: "API ile sağladığım verileri uygulama geliştirmekte kullanabilir miyim?",
    answer: "Evet, Borsa’nın gösterimli veri kullanımı kurallarına uyumlu şekilde kullanabilirsiniz.",
  },
  {
    question: "API servislerini satın almadan test etme imkanı bulunmakta mıdır?",
    answer:
      "Evet, iletişim sayfamızdaki form üzerinden istediğiniz veri içeriğinin detaylarını ileterek test süreci başlatabilirsiniz.",
  },
  {
    question: "API ile sağladığım verileri yeniden dağıtma imkanı bulunmakta mıdır?",
    answer: "Sağlanan verilerin yeniden dağıtma opsiyonu ile sağlanmamaktadır.",
  },
  {
    question: "API olarak hangi teknolojiler ile veri aktarımı yapılmaktadır?",
    answer: "XML web servis, MQTT/socket ve Rest API servisleri ile veri sağlanmaktadır.",
  },
  {
    question: "API dokümantasyonunuz bulunmakta mıdır?",
    answer: "API servislerimize ait teknik detaylara bu portaldan ulaşabilirsiniz.",
  },
  {
    question: "API ile veri satın aldığımda ek herhangi bir ödeme yapmam gerekir mi?",
    answer: "Sağlanan verinin içeriğine göre Borsa İstanbul tarafından belirlenen lisans ücretleri uygulanmaktadır.",
  },
];
