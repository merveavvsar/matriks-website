import type { FaqItem } from "@/components/shared/faq-section";

// Sık sorulan sorular sayfası (/egitim/sikca-sorulan-sorular; Figma "Eğitim / Sık Sorulan Sorular – ana sayfa stili"
// 6679:2490). Sorular ve cevaplar mevcut siteden (matriksdata.com/website/egitim/sikca-sorulan-sorular) alındı; ürünlere
// göre beş kategori, sıralama sitedeki gibi.
// TODO: Cevaplardaki "buradan / buraya tıklayarak" ifadelerinin linkleri sitede vardı, burada henüz link yok
export type FaqCategory = { id: string; label: string; items: FaqItem[] };

export const faqCategories: FaqCategory[] = [
  {
    id: "matriksiq",
    label: "MatriksIQ Veri Terminali",
    items: [
      {
        question: "MatriksIQ üyeliği satın aldığımda Matriks Veri Terminali’ni de kullanabilir miyim?",
        answer:
          "Evet, MatriksIQ üyeliği olan kullanıcılarımız Matriks Veri Terminali kullanım hakkına da sahip olurlar. Tek bir şifre ile iki ürün ayrı ayrı kullanılabilir. Aynı bilgisayarda olmak şartıyla iki ürün aynı anda çalıştırılabilir.",
      },
      {
        question: "MatriksIQ Veri Terminali çalıştırmak için hangi sistem gereksinimlerine sahip olmak gerekir?",
        answer:
          "Minimum Sistem Gereksinimleri: CPU: Performans gereksinimleri sebebi ile laptoplar da H serisi önerilmektedir (i5 veya i7 5. Nesil veya üzeri). En az 2.5 GHz sistem temel hızı ile 8GB Ram önermekteyiz. Disk olarak ssd veya M2 ssd yanısıra Matriks için 40GB disk alanı gerekmektedir.\nİnternet Bağlantısı: Kota sınırsız, minimum 16 Mbps internet erişimi\nLaptoplar için önerilen: CPU: Algoritmik işlemler için H serisi önerilmektedir (11700h ve üzeri gibi). En az 2.5 GHz sistem temel hızı ile 16GB Ram önermekteyiz. Disk olarak ssd veya M2 ssd yanısıra Matriks için 40GB disk alanı gerekmektedir. Harici ekran kartı olan modeller tercih edilmelidir.\nMasaüstü Pc için önerilen: CPU: Algoritmik işlemler için K serisi önerilmektedir (11700k ve üzeri gibi). En az 2.5 GHz sistem temel hızı ile 16GB Ram önermekteyiz. Disk olarak ssd veya M2 ssd yanısıra Matriks için 40GB disk alanı gerekmektedir. Harici ekran kartı (3050/3060/4050/4060) olan modeller tercih edilmelidir.\nTercih edeceğiniz cihazlar ile alakalı satın almadan önce donanım bilgisini teknik ekibimizden destek alarak teyit edebilirsiniz.",
      },
      {
        question: "Matriks Prime ile sunulan özellikler MatriksIQ’da bulunuyor mu?",
        answer:
          "Evet, Matriks Prime kapsamındaki özellikler MatriksIQ ile sunulmaktadır.",
      },
      {
        question: "MatriksIQ ile sunulan ek özellikler nelerdir?",
        answer:
          "MatriksIQ ile pek çok yeni özellik sunulmaktadır. Formüllü fiyat penceresi, yapay zekâ yön tahmini, kapsamlı alarm sistemi, algoritmik trading, otomatik emir ve hızlı emir giriş ekranları ile gelişmiş işlem özellikleri, bildirimlerin e-posta ve mobil uygulamaya push mesaj olarak iletilmesi, sesli komut özelliği, bulut desteği öne çıkan ek özellikler arasındadır.",
      },
      {
        question: "MatriksIQ’da algo işlemleri yapmak için satın almam gereken lisanslar nelerdir?",
        answer:
          "MatriksIQ’da algoritmik işlemleri gerçek kurum hesaplarında çalıştırabilmek için MatriksIQ üyeliği ile Algo lisansına da sahip olmanız gerekir. Algo lisansı satın almadan algoritmik trading yapılarını test ortamlarında çalıştırabilirsiniz. Algoritmik trading dışında sunulan otomatik emir gönderim yapılarını ek bir lisans ihtiyacı olmadan kullanabilirsiniz.",
      },
      {
        question: "MatriksIQ’da algoritma oluşturmak için kodlama bilgisine sahip olmak gerekir mi?",
        answer:
          "MatriksIQ’da algoritmaları C# ile oluşturabileceğiniz geniş bir alt yapı sunulmaktadır. Ancak sihirbaz ekranları sayesinde hiç kodlama gereği olmadan kolayca algoritmalar oluşturabilirsiniz. Ayrıca MatriksIQ’da kullanımınıza sunulan pek çok örnek hazır algoritma bulunmaktadır.",
      },
      {
        question: "MatriksIQ’da algo lisansı almadan otomatik emir göndermek mümkün müdür?",
        answer:
          "Evet, algoritmik trading yapıları dışında MatriksIQ’da otomatik emirler üretip, işlem stratejilerinizi uygulayabileceğiniz pek çok özellik sunulmaktadır. Bunlar Formüllü Fiyat Penceresi emir gönderim fonksiyonları, Alarmlar, Kar/Al-Zarar/Durdur, İz Süren Stop gibi sentetik emir yapıları olarak özetlenebilir.",
      },
      {
        question: "MatriksIQ’da yapay zekâ özelliklerinden nasıl faydalanabilirim?",
        answer:
          "MatriksIQ yapay zekâ tahmin modülü ile enstrümanların hangi yönde hareket edeceğini olasılık oranlarıyla birlikte sunar. Modellerinizi oluşturarak tahmin sonuçlarınızı iyileştirebilir, birden fazla yapay zekâ modelini optimize edebilir, geriye dönük tahminleri incelemek için backtest yapabilirsiniz. Yapay zekâ sonuçlarını algoritmalarınıza tek tıklama ile kolayca dahil ederek işlemlerinizi gerçekleştirebilirsiniz.",
      },
      {
        question: "MatriksIQ’da veri tamamlama ihtiyacı yaşar mıyım?",
        answer:
          "Hayır, MatriksIQ uygulamasında veri tamamlama ihtiyacı yoktur. Grafik, analiz gibi geçmiş verileri içeren ekranlarda veriler otomatik olarak tamamlanmış şekilde kullanımınıza sunulur.",
      },
      {
        question: "MatriksIQ üzerinden hangi piyasalara emir gönderebilirim?",
        answer:
          "MatriksIQ uygulamasında Borsa İstanbul Pay Senetleri ve Vadeli İşlem ve Opsiyon Piyasası işlemlerini gerçekleştirebilirsiniz.",
      },
    ],
  },
  {
    id: "mobil-iq",
    label: "Matriks Mobil IQ",
    items: [
      {
        question: "Matriks Mobil IQ için yenilik ve kampanyalardan nasıl haberdar olabilirim?",
        answer:
          "Twitter hesabımızı buradan takip edebilirsiniz.",
      },
      {
        question: "Matriks Mobil IQ uygulamasından hangi verileri izleyebilirim?",
        answer:
          "Borsa İstanbul hisse piyasası, vadeli işlem ve opsiyon piyasası, kripto paralar, varantlar, yabancı endeksler, pariteler, serbest piyasa kurları, tahvil ve bono verileri ve bunun gibi daha birçok farklı piyasaya ait verileri görebilirsiniz. Matriks Mobil IQ’yu Google Play Store, Apple App Store, Huawei App Gallery den ücretsiz olarak hemen indirebilir, lisans satın almadan da kullanarak piyasa verilerini gecikmeli olarak takip edebilirsiniz.",
      },
      {
        question: "Prime lisansı ile hangi özelliklere sahip olurum?",
        answer:
          "Prime gösterge paneli, yabancı takas analizi, indikatör sinyalleri, temel analiz kısayolları, kurum önerileri, para giriş-çıkış analizi, dedektör mesajları, formasyon analizi özelliklerine sahip olursunuz.",
      },
      {
        question: "Matriks Mobil IQ hangi mobil cihazlarda kullanılabiliyor, ürünün kullanımı için cihazın özellikleri ne olmalı?",
        answer:
          "Cihaz özellikleri için herhangi bir kısıtlama bulunmuyor. Sadece cihaz sürümü ile kısıtlama bulunmaktadır. iOS 12 ve üzeri, Android 7.0 ve üzeri.",
      },
      {
        question: "Matriks Mobil IQ uygulamasında öne çıkan özellikler nelerdir?",
        answer:
          "- Temel analiz sayfaları\n- Teknik analiz sayfaları\n- Gelişmiş grafik araçları (NetDania ve TradingView)\n- Formasyon analizi\n- Para giriş-çıkış analizi\n- Aracı kurum önerileri\n- Halka arz takip ekranı\n- Yatırım fonları\n- Gelişmiş ve hızlı emir ekranları\n- Haberler ve Ekonomik takvim ekranları\n- Bütün aracı kurumlardaki hesaplarınız ile emir gönderme imkanı",
      },
      {
        question: "Matriks Mobile IOS uygulamasını nereden yükleyebilirim?",
        answer:
          "Matriks Mobil Finans uygulaması, diğer iPhone uygulamaları gibi cihazların ana menüsünde bulunan App Store üzerinden yüklenebilmektedir.\nApp Store içerisinde ekranın üst kısmında bulunan arama çubuğuna anahtar kelime olarak “Matriks” yazılır. Arama sayfasında otomatik olarak listrelenen sonuçlardan “Matriks Mobil Finans” ibaresine ve ardından “Matriks Mobil Finans” uygulaması üzerine tıklanır.\nUygulamaya ilişkin detayların yer aldığı “Bilgi” ekranının sağ üst kısmında bulunan “FREE” butonu , ardından “INSTALL” butonu tıklanır.\nTamamlanan bu adımlardan sonra iPhone ana menüsüne “İndiriliyor” ve ardından “Yükleniyor” ibaresi ile birlikte Matriks Mobil Finans uygulamasının ikonu gelecektir.\nYükleme işleminin tamamlanmasıyla birlikte Matriks Mobil Finans kullanıma hazır duruma gelecektir. MatriksMobile ikonu üzerine tıklanarak uygulama açılır ve bu şekilde derhal kullanılabilir.",
      },
      {
        question: "Matriks Mobile Android uygulamasını nereden yükleyebilirim?",
        answer:
          "Kurulum, hem https://play.google.com/store adresi üzerinden search kısmına “Matriks Mobile” yazılarak bilgisayarınıza indirilen uygulamanın USB kablosu ile senkronize yapılmasıyla, hem de android işletim sistemine sahip cihazlarınızdaki “Google Play store” üzerinde “Matriks Mobile” uygulamasını indirerek gerçekleştirilebilir.",
      },
      {
        question: "Uygulamayı yükledim ücret ödeyecek miyim?",
        answer:
          "Uygulamayı yüklediğinizde verileri 15 dakika gecikmeli olarak izleyebilirsiniz ve herhangi bir ücret talep edilmez.",
      },
      {
        question: "Yüklerken sözleşme çıktı kabul edersem ücret mi ödeyeceğim?",
        answer:
          "Uygulamayı yüklediğinizde verileri 15 dakika gecikmeli olarak izleyebilirsiniz ve herhangi bir ücret talep edilmez.",
      },
      {
        question: "Yüklerken ad soyad istiyorsunuz sebebi nedir?",
        answer:
          "BIST’e uygulamamızı kullanan herkes için ad soyad bildirmek zorunludur.",
      },
      {
        question: "Uygulamayı yukledim verileri 15 dakika gecikmeli izleyebiliyorum. Verileri anlık izlemek için ne yapmalıyım?",
        answer:
          "Anlık data almak için uygulamayı satın almanız gerekmektedir. İnternet sitemiz üzerinden ya da 0212 354 5454 nolu telefondan bize ulaşarak, kredi kartı veya havale ile satın alma yapabilirsiniz.",
      },
      {
        question: "Hesabım güvende mi, verilerim korunuyor mu?",
        answer:
          "Bütün bilgiler cihazınızdan direk aracı kurumunuza iletilir. Matriks üzerinden bir veri geçişi yoktur. Bütün sistemler üst düzey güvenlik sistemleriyle korunmaktadır.",
      },
      {
        question: "Hangi finansal marketlerin bilgilerine erişimim var?",
        answer:
          "Borsa İstanbul da işlem gören bütün varlıkların bilgilerine ulaşabilirsiniz. Ayrıca kripto paralar, pariteler, serbest piyasa kurları, merkez bankası kurları, dünya borsa endekslerine de erişim imkanı sunulmaktadır.",
      },
      {
        question: "Bir hesabı aynı anda birden fazla cihazda kullanabilir miyim?",
        answer:
          "Bir hesap aynı anda sadece bir cihazda kullanılabilir. Son giriş yapılan cihazdan veri izleme devam edecektir.",
      },
    ],
  },
  {
    id: "web-trader",
    label: "Matriks Web Trader",
    items: [
      {
        question: "Matriks Web Trader için yenilik ve kampanyalardan nasıl haberdar olabilirim?",
        answer:
          "Twitter hesabımızı buradan takip edebilirsiniz.",
      },
      {
        question: "Şifremi unuttum, ne yapmam gerekiyor?",
        answer:
          "Müşterimiz buraya tıklayarak şifrelerini öğrenebilirler.",
      },
      {
        question: "Uygulama hangi tarayıcıları destekliyor?",
        answer:
          "Chrome, Edge, Safari, Yandex, Firefox, Opera gibi tüm modern tarayıcılarda çalışır. Internet Explorer'ı desteklemez.",
      },
      {
        question: "Uygulamayı telefonuma kurarak mobil uygulama gibi kullanabilir miyim?",
        answer:
          "Evet yukarıda verilen bağlantıları kullanarak cihazınıza uygulamayı kurup hızlı bir şekilde erişmeniz mümkündür.",
      },
      {
        question: "Uygulamayı bilgisayarıma yükleyerek, tarayıcıya adres yazmama gerek kalmadan çalıştırabilir miyim?",
        answer:
          "Matriks Web Trader bilgisayarınıza kurularak çalıştırılabilmektedir.\nYükleme adımları için tıklayınız.",
      },
    ],
  },
  {
    id: "prime",
    label: "Matriks Prime Veri Terminali",
    items: [
      {
        question: "Matriks Prime Veri Terminali kullanımını nereden öğrenebilirim?",
        answer:
          "Matriks Prime Veri Terminali'nde Matriks eğitimlerine erişmek için özel bir menü bulunmaktadır. Bu menü, kullanıcıların eğitim temelli videoları ve dokümanları bulabileceği bir kaynak sunar. Ayrıca, Matriks Prime Veri Terminali'nin kullanımını öğrenmek isteyenler için web sitemizin Yardım Dokümantasyonu ve Eğitici Videolar sayfaları da mevcuttur. Bu kaynaklar, Matriks Prime Veri Terminali'nin nasıl kullanılacağı konusunda detaylı bilgiler sunmaktadır.\nEğer herhangi bir konuda merak ettiğiniz veya anlamakta zorlandığınız konular varsa, eğitim birimimize e-posta yoluyla (egitim@matriksdata.com) sorularınızı gönderebilirsiniz.",
      },
      {
        question: "Matriks Prime Veri Terminali çalıştırmak için hangi sistem gereksinimlerine sahip olmak gerekir?",
        answer:
          "Minimum Sistem Gereksinimleri: CPU: Performans gereksinimleri sebebi ile laptoplar da H serisi önerilmektedir (i5 veya i7 5. Nesil veya üzeri). En az 2.5 GHz sistem temel hızı ile 8GB Ram önermekteyiz. Disk olarak ssd veya M2 ssd yanısıra Matriks için 40GB disk alanı gerekmektedir.\nİnternet Bağlantısı: Kota sınırsız, minimum 16 Mbps internet erişimi\nLaptoplar için önerilen: CPU: Algoritmik işlemler için H serisi önerilmektedir (11700h ve üzeri gibi). En az 2.5 GHz sistem temel hızı ile 16GB Ram önermekteyiz. Disk olarak ssd veya M2 ssd yanısıra Matriks için 40GB disk alanı gerekmektedir. Harici ekran kartı olan modeller tercih edilmelidir.\nMasaüstü Pc için önerilen: CPU: Algoritmik işlemler için K serisi önerilmektedir (11700k ve üzeri gibi). En az 2.5 GHz sistem temel hızı ile 16GB Ram önermekteyiz. Disk olarak ssd veya M2 ssd yanısıra Matriks için 40GB disk alanı gerekmektedir. Harici ekran kartı (3050/3060/4050/4060) olan modeller tercih edilmelidir.\nTercih edeceğiniz cihazlar ile alakalı satın almadan önce donanım bilgisini teknik ekibimizden destek alarak teyit edebilirsiniz.",
      },
      {
        question: "Matriks Prime Veri Terminali versiyonumu nasıl güncelleyebilirim?",
        answer:
          "Versiyonunuzu Matriks/Ayarlar/Matriks Veri Kütüphanesi içinden ya da web sitesindeki 'İndir' başlığı altından kolayca güncelleyebilirsiniz.",
      },
      {
        question: "Matriks Prime Veri Terminali'nde robot çalıştırma / otomatik emir gönderimi yapılabiliyor mu?",
        answer:
          "Evet, sistemler kurgulayabilir ve otomatik emir gönderimi yapabilirsiniz.\nAyrıca hazır algoritma ve indikatörleri www.algokutuphanesi.com sitesinden yükleyebilirsiniz.",
      },
      {
        question: "Kahin altındaki menüler nasıl kullanılır?",
        answer:
          "Grafik penceresi üst bandında bulunan butonlardan KHN(KAHİN) butonu altında teknik analiz ile ilgili modüller sunmaktayız.\nBunların kullanımı için gereken bilgileri Matriks Prime Veri Terminali İleri Teknik Analiz Modülleri Eğitim Dokümani'nda bulabilirsiniz. Ayrıca eğitim videoları içerisinde Kahin Teknik Analiz Videoları başlığından konuyla ilgili videolara ulaşabilirsiniz.",
      },
      {
        question: "Otomatik al-sat nasıl yapılır?",
        answer:
          "Matriks Prime Veri terminali programı içinde System Tester modülü üzerinden ve Gelişmiş Alarm modülü üzerinden emirlerinizi otomatik olarak gönderebilmeniz mümkündür.\nBu konuda ayrıntılı bilgi için Matriks Prime Veri Terminali Otomatik Emir Gönderimi Dokumanı'nı ve Otomatik Emir Gönderimi videosunu inceleyebilirsiniz.",
      },
      {
        question: "Formül nasıl yazılır?",
        answer:
          "Programımız içinde var olan indikatörleri kullanabileceğiniz gibi kendiniz de indikatör oluşturabilir ve sistem yazabilirsiniz. Bunun için var olan indikatörleri, alanları, operatörleri ve fonksiyonları kullanabilirsiniz.\nBu konudaki detaylı bilgi Matriks Prime Veri Terminali İleri Teknik Analiz Modülleri Eğitimi Dokumanı'nda Indikatör Builder başlığında anlatılmıştır. Ayrıca eğitim videoları içerisinde Kahin Teknik Analiz Videoları başlığından konuyla ilgili videolara ulaşabilirsiniz.",
      },
      {
        question: "Matriks Prime Veri Terminali’nde algo işlemleri yapmak için satın almam gereken lisanslar nelerdir?",
        answer:
          "Bir satın alma gerekmiyor. Aracı kurumunuz anlaşmalı olduğumuz kurumlar içinde ise, öncelikle kurumunuz ile görüşüp otomatik işlem lisansınızın açılması için tarafımıza bir yazı gönderilmesi gerekir. En az anlık veri izleme lisansınızın olması gerekir. Hacim içeren bir indikatör kullanıyor iseniz en az tek kademe derinlik lisansınızın olması gereklidir.",
      },
      {
        question: "Matrisk Prime Dashboard İle sunulan veriler nelerdir?",
        answer:
          "- Portföy Optimizasyonu\n- Dedektif Modülü\n- Endeks, Sektör ve Sembole Ait Temel Rasyolar ve Büyüme Oranlarına Ait Göstergeler\n- Güç Göstergesi\n- Hareketlilik Göstergesi\n- Kısa, Orta ve Uzun Vade İçin Trend Göstergeleri\n- Pivot, Destek ve Direnç Seviyeleri\n- İndikatör Sinyalleri\n- Yabancı Takas Verileri\n- Haber Fiyat Analiz Modülü\n- Kurum Önerileri\n- Olaylar (Dedektör Mesajları, Trend Bildirimleri, Formasyon Bildirimleri, Pair Önerileri, Kurum Önerileri)\n- Olaylar Üzerinden İlgili Ekranlara Erişim (Pair Emir Penceresi, Trend/Formasyon Grafiği vb.)\n- Aktif İşlemlerin Grafiksel Gösterimi\n- Piston İle Derinlik Kademelerinin Grafiksel Gösterimi\n- Piyasalara İlişkin Genel Veriler ve Bildirimler\n- Sembol Fiyat Bilgileri\n- Kurumsal İçerikler\n- Model Portföy\n- Tavsiye Listesi\n- Raporlar/Analizler\n- Mesajlar\n- Video\n- Gün İçi Al/Sat Önerileri",
      },
      {
        question: "Hangi saatlerin içinde teknik veya eğitim desteği alabilirim?",
        answer:
          "24 saat teknik destek alabilirsiniz. Eğitim desteği ise hafta içi saat 9:00 ile 18:30 arasında verilmektedir.",
      },
      {
        question: "Matriks Prime Veri Terminali'nde veri tamamlama ihtiyacı yaşar mıyım?",
        answer:
          "Hayır, Matriks Prime Analist versiyonu ile veri tamamlama ihtiyacı ortadan kalkmıştır. Grafik, analiz gibi geçmiş verileri içeren ekranlarda veriler otomatik olarak tamamlanır. Yeni kurulumlar analist olarak yapılmaktadır.\nHenüz Analist versiyonuna geçmedi iseniz, teknik birimden destek alabilirsiniz.",
      },
      {
        question: "Matriks Prime Veri Terminali üzerinden hangi piyasalara emir gönderebilirim?",
        answer:
          "Matriks Prime Veri Terminali uygulamasında Borsa İstanbul Pay Senetleri ve Vadeli İşlem ve Opsiyon Piyasası işlemlerini gerçekleştirebilirsiniz. Ayrıca kripto para tarafında, BTCTürk Spot piyasa sembollerine emir gönderebilirsiniz.",
      },
      {
        question: "Matriks Prime Veri Terminali uygulamasında robot kullanmak için ne yapmalıyım.",
        answer:
          "Matriks Prime Veri Terminali uygulamasında anlaşmalı aracı kurumlar üzerinden emir gönderebilirsiniz. Kurumunuzdan otomatik emir gönderiminin açılması için bize talep gelmelidir. Kurumunuz ile görüşüp, bu talebin gönderilmesini sağlayabilirsiniz.\nAnlaşmalı aracı kurumlar için: www.matriksdata.com",
      },
      {
        question: "Matriks Prime Veri Terminali uygulamasında 2 veya daha fazla aracı kurum hesabımı açabilir miyim?",
        answer:
          "Evet aynı anda birden fazla aracı kurum hesabınıza erişebilirsiniz.",
      },
      {
        question: "Matriks Prime Veri Terminali uygulamasında temel ve teknik analiz yapabilir miyim?",
        answer:
          "Matriks Prime Veri Terminali uygulamasında temel ve teknik analiz için çok sayıda hazır uygulama vardır.",
      },
      {
        question: "Matriks Prime Veri Terminali uygulamasındaki güncellemeleri nereden takip edebilirim?",
        answer:
          "Matriks Prime Veri Terminali uygulamasının içinden ''Yenilikler'' sayfasına, Matriks > Hakkımızda > Yenilikler menüsünü tıklayarak ulaşabilirsiniz Uygulamanın dışında ise buraya tıklayarak en yeni versiyonda yer alan yenilikleri inceleyebilirsiniz.",
      },
    ],
  },
  {
    id: "veri-servisleri",
    label: "Veri ve İçerik Servisleri",
    items: [
      {
        question: "Bireysel veya kurumsal kullanım için API ile veri aktarımı yapabilir miyim?",
        answer:
          "Evet, bireysel veya kurumsal kullanıma uygun veri servislerimiz satılmaktadır.",
      },
      {
        question: "API hizmetiniz için fiyatlarınız nasıl belirlenmektedir?",
        answer:
          "Sağlanacak verinin kapsamına, canlı/gecikmeli olmasına ve yazılımına göre değişmektedir.",
      },
      {
        question: "API hizmeti fiyat teklifinizi nasıl alabilirim?",
        answer:
          "İletişim sayfamızdaki form üzerinden istediğiniz veri içeriğinin detaylarını ileterek fiyat teklifi alabilirsiniz.",
      },
      {
        question: "API ile sağladığım verileri uygulama geliştirmekte kullanabilir miyim?",
        answer:
          "Evet, Borsa’nın gösterimli veri kullanımı kurallarına uyumlu şekilde kullanabilirsiniz.",
      },
      {
        question: "API servislerini satın almadan test etme imkanı bulunmakta mıdır?",
        answer:
          "Evet, iletişim sayfamızdaki form üzerinden istediğiniz veri içeriğinin detaylarını ileterek test süreci başlatabilirsiniz.",
      },
      {
        question: "API ile sağladığım verileri yeniden dağıtma imkanı bulunmakta mıdır?",
        answer:
          "Sağlanan verilerin yeniden dağıtma opsiyonu ile sağlanmamaktadır.",
      },
      {
        question: "API olarak hangi teknolojiler ile veri aktarımı yapılmaktadır?",
        answer:
          "XML web servis, MQTT/socket ve Rest API servisleri ile veri sağlanmaktadır.",
      },
      {
        question: "API dokümantasyonunuz bulunmakta mıdır?",
        answer:
          "API servislerimize ait teknik detaylara bu portaldan ulaşabilirsiniz.",
      },
      {
        question: "API ile veri satın aldığımda ek herhangi bir ödeme yapmam gerekir mi?",
        answer:
          "Sağlanan verinin içeriğine göre Borsa İstanbul tarafından belirlenen lisans ücretleri uygulanmaktadır.",
      },
    ],
  },
];
