// Qodi sohbetinin örnek cevapları (kullanıcı isteği: gerçekçi, uzun ve açıklayıcı olsun; gerçeği yansıtması gerekmez).
// Sorudaki anahtar kelimelere göre bir konu seçilir; eşleşme yoksa genel cevap verilir.
// TODO: tamamı demo içerik. Qodi bağlanınca bu dosya kaldırılacak, cevaplar Qodi'den gelecek

/** Cevap bölümü: başlık + paragraf, isteğe bağlı madde listesi (adımlar, seçenekler) */
export type Block = { title: string; text: string; items?: string[] };

type Topic = { keys: string[]; answer: Block[] };

const TOPICS: Topic[] = [
  {
    keys: ["merhaba", "selam", "günaydın", "iyi günler", "iyi akşamlar"],
    answer: [
      {
        title: "Merhaba, ben Qodi",
        text: "Matriks’in yapay zeka asistanıyım. Matriks ürünleri, lisans ve paketler, kurulum, hesap işlemleri, eğitim içerikleri ve destek kanalları hakkında merak ettiklerinizi yanıtlamak için buradayım. Sorularınızı günlük konuşma dilinde yazabilirsiniz; ne kadar ayrıntı verirseniz o kadar isabetli yardımcı olabilirim.",
      },
      {
        title: "Size nasıl yardımcı olabilirim?",
        text: "En sık yardımcı olduğum konulardan birkaçı:",
        items: [
          "İhtiyacınıza en uygun Matriks platformunu seçmek",
          "Uygulamayı indirmek, kurmak ve ilk kez giriş yapmak",
          "Lisans yenileme, paket değişikliği ve fatura işlemleri",
          "Şifre sıfırlama ve hesap güvenliği",
          "Eğitim videoları ve webinarlara ulaşmak",
        ],
      },
      {
        title: "Nereden başlayalım?",
        text: "Örneğin “Hangi ürün bana uygun?”, “Ücretsiz deneme nasıl başlar?” ya da “Lisansımı nasıl yenilerim?” diye sorabilirsiniz. Soldaki menüden eski sohbetlerinize de istediğiniz zaman dönebilirsiniz.",
      },
    ],
  },
  {
    keys: ["hangi ürün", "uygun", "tercih", "önerir", "seçmeli", "hangisini"],
    answer: [
      {
        title: "Önce kullanım şeklinize bakalım",
        text: "Matriks’te tek bir “en iyi” ürün yok; doğru seçim, piyasayı ne sıklıkla ve hangi cihazdan takip ettiğinize, ne kadar derin analiz yaptığınıza bağlı. Aşağıdaki özet çoğu kullanıcının kararını kolaylaştırıyor:",
        items: [
          "Matriks IQ: Gün içinde yoğun işlem yapan, çoklu ekran kullanan ve gelişmiş grafik, tarama ve algoritmik işlem araçlarına ihtiyaç duyan yatırımcılar için masaüstü platform.",
          "IQx: Matriks IQ’nun altyapısını kullanan, arayüzü sadeleştirilmiş sürüm. Yatırıma yeni başlayanlar ve temel analiz araçlarıyla yetinenler için ideal.",
          "WebTrader: Kurulum gerektirmeden tarayıcıdan çalışır. Farklı bilgisayarlardan erişenler ve Mac kullanıcıları için pratik.",
          "Mobil IQ: iOS ve Android için. Hareket halindeyken fiyatları, haberleri ve alarmları takip etmek isteyenler için.",
        ],
      },
      {
        title: "En yaygın tercih",
        text: "Kullanıcılarımızın büyük bölümü masaüstünde Matriks IQ’yu, dışarıdayken de aynı hesapla Mobil IQ’yu kullanıyor. İzleme listeleriniz, grafik şablonlarınız ve fiyat alarmlarınız iki platform arasında otomatik eşitlendiği için kaldığınız yerden devam edebiliyorsunuz.",
      },
      {
        title: "Karar vermeden önce deneyin",
        text: "Ürünler sayfasındaki karşılaştırma tablosunda tüm özellikleri yan yana görebilirsiniz. Matriks IQ’yu 14 gün boyunca ücretsiz deneyerek ihtiyacınızı karşılayıp karşılamadığını görmenizi öneririm; deneme sırasında yaptığınız tüm ayarlar paket aldığınızda korunur.",
      },
    ],
  },
  {
    keys: ["karşılaştır", "fark", "arasındaki"],
    answer: [
      {
        title: "Kısaca farklar",
        text: "Matriks platformları aynı veri altyapısını kullanır; aralarındaki fark, sundukları araçların derinliği ve hangi cihazda çalıştıklarıdır.",
        items: [
          "Matriks IQ: Windows için masaüstü uygulama. Yüzlerce teknik gösterge, gelişmiş hisse tarama, derinlik ve kademe analizi, algoritmik işlem modülü ve sınırsız pencere düzeni sunar.",
          "WebTrader: Tarayıcıda çalışır, kurulum gerektirmez. Temel ve orta seviye grafik araçları, izleme listeleri ve haber akışı içerir; algoritmik işlem modülü yoktur.",
          "Mobil IQ: Telefon ve tablet için. Anlık fiyatlar, grafikler, haberler ve bildirim tabanlı fiyat alarmlarına odaklanır.",
        ],
      },
      {
        title: "Performans ve kişiselleştirme",
        text: "Matriks IQ yerel olarak çalıştığı için çok sayıda grafik ve tarama aynı anda açıkken bile akıcıdır; çalışma alanlarınızı kaydedip tek tıkla geri yükleyebilirsiniz. WebTrader ise tarayıcı kaynaklarını kullandığından daha hafif bir deneyim sunar, ancak her yerden erişilebilir olması en büyük avantajıdır.",
      },
      {
        title: "Ortak noktalar",
        text: "Tüm platformlar aynı Matriks hesabıyla çalışır. İzleme listeleriniz, alarmlarınız ve grafik ayarlarınız cihazlar arasında otomatik eşitlenir; bir platformda yaptığınız değişiklik diğerlerinde de birkaç saniye içinde görünür.",
      },
    ],
  },
  {
    keys: ["indir", "kurulum", "kur ", "yükle", "install"],
    answer: [
      {
        title: "İndirme ve kurulum adımları",
        text: "Matriks IQ’yu birkaç dakika içinde kullanmaya başlayabilirsiniz:",
        items: [
          "Sitenin sağ üstündeki İndir menüsünü açın ve Matriks IQ’yu seçin.",
          "İnen kurulum dosyasını çalıştırın; Windows izin isterse “Evet” deyin.",
          "Kurulum sihirbazındaki adımları izleyin. Varsayılan klasörü değiştirmenize gerek yok.",
          "Kurulum bittiğinde masaüstündeki Matriks IQ simgesine çift tıklayın.",
          "Matriks hesabınızın e-posta adresi ve şifresiyle giriş yapın.",
        ],
      },
      {
        title: "Hesabınız yoksa",
        text: "Giriş ekranındaki “Hesap oluştur” bağlantısına tıklayarak birkaç dakika içinde yeni bir hesap açabilirsiniz. Hesap açtığınızda 14 günlük ücretsiz deneme otomatik olarak başlar; kart bilgisi istenmez.",
      },
      {
        title: "Kurulumda sorun yaşarsanız",
        text: "Kurulum yarıda kalırsa antivirüs yazılımınızın dosyayı engellemediğinden emin olun ve kurulumu yönetici olarak yeniden çalıştırın. Sorun devam ederse Destek sayfasından ekran görüntüsüyle birlikte talep oluşturabilirsiniz; ekibimiz uzaktan bağlanarak kurulumu sizinle birlikte tamamlayabilir.",
      },
    ],
  },
  {
    keys: ["sistem gereksinim", "bilgisayar", "mac", "windows", "işletim"],
    answer: [
      {
        title: "Önerilen sistem özellikleri",
        text: "Matriks IQ’nun akıcı çalışması için önerdiğimiz donanım:",
        items: [
          "İşletim sistemi: Windows 10 veya Windows 11 (64 bit)",
          "Bellek: En az 8 GB, çoklu ekran ve yoğun tarama için 16 GB",
          "İşlemci: Son beş yıl içinde üretilmiş 4 çekirdekli bir işlemci",
          "İnternet: Kesintisiz, en az 10 Mbps bağlantı",
        ],
      },
      {
        title: "Çoklu ekran kullanıyorsanız",
        text: "Üç ve daha fazla ekranla çalışıyorsanız ayrı bir ekran kartı kullanmanızı öneririz. Matriks IQ’da her ekran için ayrı çalışma alanı kaydedebilir, bilgisayarı her açtığınızda düzeninizi tek tıkla geri yükleyebilirsiniz.",
      },
      {
        title: "Mac kullanıcıları",
        text: "macOS’ta WebTrader’ı Safari, Chrome veya Edge üzerinden kurulum yapmadan kullanabilirsiniz. Masaüstü deneyimine yakın bir kullanım için tarayıcıyı tam ekran moduna almanızı ve WebTrader’ın çoklu pencere özelliğini kullanmanızı öneririz.",
      },
    ],
  },
  {
    keys: ["lisans", "yenile", "abonelik", "süre"],
    answer: [
      {
        title: "Lisansınızı yenilemek",
        text: "Lisans yenileme işlemini Matriks Store üzerinden birkaç adımda yapabilirsiniz:",
        items: [
          "Matriks Store’a hesabınızla giriş yapın.",
          "“Lisanslarım” bölümünde süresi dolmak üzere olan ürünü bulun.",
          "Aylık ya da yıllık yenileme seçeneğini belirleyin.",
          "Ödemeyi tamamlayın; lisansınız anında uzatılır.",
        ],
      },
      {
        title: "Otomatik yenileme",
        text: "Kart bilgilerinizi kaydederseniz lisansınız süre bitiminde otomatik olarak yenilenir ve platformu kesintisiz kullanmaya devam edersiniz. Süre bitmeden yedi gün önce e-posta ile hatırlatma gönderilir; otomatik yenilemeyi “Lisanslarım” sayfasından istediğiniz zaman kapatabilirsiniz.",
      },
      {
        title: "Lisansınızın süresi dolduysa",
        text: "Süre dolduktan sonra da yenileme yapabilirsiniz; ayarlarınız, izleme listeleriniz ve grafik şablonlarınız 90 gün boyunca saklanır. Kurumsal lisanslar için yenileme işlemleri satış ekibimiz üzerinden yürütülür.",
      },
    ],
  },
  {
    keys: ["fiyat", "ücret", "ne kadar", "paket", "kaç tl", "maliyet"],
    answer: [
      {
        title: "Paket seçenekleri",
        text: "Ürünlerimiz aylık ve yıllık paketlerle sunuluyor. Yıllık paketler, aylık ödemeye göre yaklaşık iki ay ücretsiz kullanıma denk gelen bir avantaj sağlıyor. Güncel fiyatları ve her paketin içeriğini Matriks Store’da görebilirsiniz.",
      },
      {
        title: "Veri paketleri ayrı seçilir",
        text: "Platform lisansının yanında hangi piyasaların verisine ihtiyaç duyduğunuzu ayrıca seçersiniz. Böylece kullanmadığınız veriler için ödeme yapmazsınız:",
        items: [
          "BIST Pay Piyasası canlı veri ve derinlik",
          "VİOP canlı veri",
          "Yurt dışı borsalar ve döviz",
          "Gecikmeli veri (ücretsiz)",
        ],
      },
      {
        title: "Size uygun paketi bulmak için",
        text: "Hangi paketin size uygun olduğundan emin değilseniz önce 14 günlük ücretsiz denemeyle başlayabilirsiniz. Deneme sırasında tüm veri paketleri açık olduğu için hangi verileri gerçekten kullandığınızı görüp ona göre karar verebilirsiniz.",
      },
    ],
  },
  {
    keys: ["deneme", "ücretsiz", "demo", "dene"],
    answer: [
      {
        title: "14 günlük ücretsiz deneme",
        text: "Matriks IQ’yu 14 gün boyunca tüm özellikleri ve veri paketleri açık şekilde ücretsiz deneyebilirsiniz. Deneme için kart bilgisi istenmez; süre sonunda otomatik ücretlendirme yapılmaz.",
      },
      {
        title: "Denemeyi başlatmak",
        text: "Denemeyi başlatmak yalnızca birkaç dakika sürer:",
        items: [
          "Ana sayfadaki “Ücretsiz dene” butonuna tıklayın.",
          "Ad, e-posta ve telefon bilgilerinizle hesabınızı oluşturun.",
          "E-postanıza gelen bağlantıyla hesabınızı doğrulayın.",
          "Matriks IQ’yu indirip hesabınızla giriş yapın.",
        ],
      },
      {
        title: "Deneme bittiğinde",
        text: "Deneme süresi dolduğunda ayarlarınız, izleme listeleriniz ve grafik şablonlarınız saklanır. Matriks Store’dan bir paket seçtiğiniz anda kaldığınız yerden devam edersiniz. Deneme sırasında sorunuz olursa destek ekibimize ücretsiz olarak ulaşabilirsiniz.",
      },
    ],
  },
  {
    keys: ["mobil", "telefon", "iphone", "android", "ios", "tablet", "uygulama"],
    answer: [
      {
        title: "Mobil IQ hangi cihazlarda çalışır?",
        text: "Mobil IQ, iOS 15 ve üzeri sürümlere sahip iPhone ve iPad’lerde, Android 9 ve üzeri sürümlere sahip telefon ve tabletlerde çalışır. Uygulamayı App Store ve Google Play’den ücretsiz indirebilirsiniz.",
      },
      {
        title: "Neler yapabilirsiniz?",
        text: "Mobil IQ, masaüstündeki temel araçları cebinize taşır:",
        items: [
          "Canlı fiyatları ve derinlik verisini izleme",
          "Teknik göstergelerle grafik analizi",
          "Fiyat ve haber alarmları kurma, bildirimle haberdar olma",
          "Şirket haberleri ve KAP bildirimlerini takip etme",
          "Aracı kurumunuz üzerinden emir iletme",
        ],
      },
      {
        title: "Masaüstüyle eşitleme",
        text: "Aynı Matriks hesabıyla giriş yaptığınızda masaüstünde oluşturduğunuz izleme listeleri ve alarmlar telefonunuzda da otomatik olarak görünür. Mobil IQ için ayrı lisans gerekmez; masaüstü lisansınız mobil kullanımı da kapsar.",
      },
    ],
  },
  {
    keys: ["destek", "ulaş", "iletişim", "yardım", "müşteri hizmet", "telefon numara", "numara"],
    answer: [
      {
        title: "Destek kanallarımız",
        text: "Size en uygun kanaldan bize ulaşabilirsiniz:",
        items: [
          "Canlı destek: Hafta içi 08.30–18.00 arası, platform içindeki sohbet simgesinden",
          "Telefon: Hafta içi 08.30–18.00 arası çağrı merkezimizden",
          "Destek formu: 7/24, Destek sayfasından; mesai dışındaki talepler ilk iş günü yanıtlanır",
          "E-posta: Ekran görüntüsü veya dosya göndermeniz gereken durumlar için",
        ],
      },
      {
        title: "Daha hızlı çözüm için",
        text: "Talebinizi oluştururken kullandığınız ürünü, sürüm numarasını ve sorunu yaşadığınız anı belirtirseniz ekibimiz sorununuzu çok daha hızlı çözebilir. Mümkünse hata mesajının ekran görüntüsünü de ekleyin; gerekirse uzaktan bağlantıyla doğrudan bilgisayarınızda yardımcı oluruz.",
      },
      {
        title: "Önce buraya bakabilirsiniz",
        text: "Sık sorulan sorular bölümünde kurulum, lisans, veri paketleri ve hesap işlemleriyle ilgili birçok sorunun yanıtını adım adım bulabilirsiniz. Bana da istediğiniz zaman sorabilirsiniz.",
      },
    ],
  },
  {
    keys: ["şifre", "parola", "giriş yapam", "hesab", "oturum"],
    answer: [
      {
        title: "Şifrenizi sıfırlamak",
        text: "Şifrenizi birkaç dakika içinde yenileyebilirsiniz:",
        items: [
          "Giriş ekranındaki “Şifremi unuttum” bağlantısına tıklayın.",
          "Hesabınıza kayıtlı e-posta adresini girin.",
          "E-postanıza gelen bağlantıyı açın; bağlantı 30 dakika geçerlidir.",
          "Yeni şifrenizi belirleyin ve tekrar giriş yapın.",
        ],
      },
      {
        title: "E-posta gelmediyse",
        text: "Gereksiz ve spam klasörlerini kontrol edin. Birkaç dakika içinde hâlâ gelmediyse hesabınızın farklı bir e-posta adresiyle açılmış olma ihtimali var; destek ekibimiz kimlik doğrulaması yaptıktan sonra e-posta adresinizi güncelleyebilir.",
      },
      {
        title: "Hâlâ giriş yapamıyorsanız",
        text: "Aynı lisansla aynı anda birden fazla cihazda oturum açılamaz. Diğer cihazdaki oturumu kapatıp tekrar deneyin. Hesabınızın güvenliği için iki adımlı doğrulamayı açmanızı da öneririz; bu ayarı Hesabım sayfasından birkaç saniyede etkinleştirebilirsiniz.",
      },
    ],
  },
  {
    keys: ["kurumsal", "şirket", "api", "entegrasyon", "veri servis", "kurum"],
    answer: [
      {
        title: "Kurumsal çözümlerimiz",
        text: "Aracı kurumlar, portföy yönetim şirketleri, bankalar ve fintech girişimleri için ölçeklenebilir altyapılar sunuyoruz:",
        items: [
          "Veri servisleri: Gerçek zamanlı ve tarihsel piyasa verisi",
          "REST API ve WebSocket: Kendi uygulamalarınıza kolay entegrasyon",
          "XML Feeder ve Stream Server: Yüksek hacimli veri dağıtımı",
          "Emir iletim ve risk yönetimi çözümleri",
        ],
      },
      {
        title: "Kurulum ve altyapı",
        text: "Altyapılar ihtiyacınıza göre kurum içinde ya da bulut üzerinde kurulabiliyor. Entegrasyon sürecinde teknik ekibimiz dokümantasyon, test ortamı ve örnek kodlarla yanınızda oluyor; çoğu kurum ilk entegrasyonu birkaç hafta içinde tamamlıyor.",
      },
      {
        title: "Nasıl başlarsınız?",
        text: "Kurumsal sayfasındaki formu doldurduğunuzda satış ekibimiz ihtiyaçlarınızı dinlemek için sizinle iletişime geçer. Kullanım hacminize ve ihtiyaç duyduğunuz veri setlerine göre size özel bir teklif hazırlanır.",
      },
    ],
  },
  {
    keys: ["eğitim", "video", "öğren", "webinar", "nasıl kullan"],
    answer: [
      {
        title: "Eğitim içerikleri",
        text: "Eğitim sayfasında platformlarımızı uçtan uca öğrenebileceğiniz içerikler var:",
        items: [
          "Başlangıç serisi: Arayüz, izleme listesi ve ilk grafiğinizi oluşturma",
          "Teknik analiz: Göstergeler, çizim araçları ve şablonlar",
          "Hisse tarama: Kendi kriterlerinizi oluşturma ve kaydetme",
          "Algoritmik işlem: Strateji yazma, geriye dönük test ve canlıya alma",
        ],
      },
      {
        title: "Canlı webinarlar",
        text: "Her ay uzman ekibimizle ücretsiz canlı webinarlar düzenliyoruz. Webinarlarda yeni özellikleri tanıtıyor, katılımcıların sorularını canlı yanıtlıyoruz. Kayıtlara Eğitim sayfasından ulaşabilir, kaçırdığınız webinarları sonradan izleyebilirsiniz.",
      },
      {
        title: "Platform içinde yardım",
        text: "Matriks IQ’da herhangi bir pencerede F1 tuşuna bastığınızda o araçla ilgili yardım içeriği açılır. Ayrıca bana bir özelliğin nasıl kullanıldığını sorarak adım adım anlatım isteyebilirsiniz.",
      },
    ],
  },
  {
    keys: ["yenilik", "yeni özellik", "güncelleme", "sürüm", "haber"],
    answer: [
      {
        title: "Son güncellemeyle gelenler",
        text: "Matriks IQ’nun son sürümünde öne çıkan yenilikler:",
        items: [
          "Yenilenen grafik motoru: Daha akıcı yakınlaştırma ve kaydırma",
          "Hisse taramada iki kat hızlı sonuç",
          "Qodi entegrasyonu: Platform içinden yapay zekaya soru sorma",
          "Çalışma alanlarını bulutta saklama ve cihazlar arası eşitleme",
        ],
      },
      {
        title: "Mobil IQ’da yenilikler",
        text: "Mobil IQ’ya karanlık mod, ana ekran widget’ları ve koşullu fiyat alarmları eklendi. Artık bir hisse belirlediğiniz fiyatı geçtiğinde ve hacim ortalamanın üzerine çıktığında tek bir bildirim alabilirsiniz.",
      },
      {
        title: "Takipte kalın",
        text: "Tüm sürüm notlarını Haberler sayfasında ve platform içindeki “Yenilikler” penceresinde bulabilirsiniz. Güncellemeler otomatik olarak indirilir; uygulamayı yeniden başlattığınızda yeni sürüm devreye girer.",
      },
    ],
  },
  {
    keys: ["qodi", "yapay zeka", "sen kimsin"],
    answer: [
      {
        title: "Ben Qodi",
        text: "Matriks’in yapay zeka asistanıyım. Matriks ürünleri, lisanslar, kurulum, hesap işlemleri, eğitim içerikleri ve destek kanalları hakkında sorularınızı yanıtlıyorum. Sitede ve Matriks platformlarının içinde bana istediğiniz zaman ulaşabilirsiniz.",
      },
      {
        title: "Neler yapabilirim?",
        text: "Size şu konularda yardımcı olabilirim:",
        items: [
          "Size uygun ürün ve paketi önermek",
          "Kurulum ve hesap işlemlerini adım adım anlatmak",
          "Bir özelliğin nasıl kullanıldığını açıklamak",
          "Doğru eğitim içeriğine ve destek kanalına yönlendirmek",
        ],
      },
      {
        title: "Bilmeniz gerekenler",
        text: "Yapay zekâ içerikleri hata içerebilir; önemli kararlarınızdan önce bilgileri ilgili sayfalardan doğrulamanızı öneririm. Sohbetleriniz bu tarayıcıda saklanır ve soldaki menüden eski sohbetlerinize dönebilirsiniz.",
      },
    ],
  },
  {
    keys: ["matriks iq", "iqx", "webtrader", "özellik", "neler yapabilir"],
    answer: [
      {
        title: "Matriks IQ ile neler yapabilirsiniz?",
        text: "Matriks IQ, piyasayı takip etmekten strateji geliştirmeye kadar tüm süreci tek ekranda toplar:",
        items: [
          "Canlı fiyatları, derinlik ve kademe verisini izleme",
          "Yüzlerce teknik gösterge ve çizim aracıyla grafik analizi",
          "Kendi kriterlerinizle hisse tarama ve sonuçları kaydetme",
          "Fiyat, gösterge ve haber alarmları kurma",
          "Şirket haberlerini, KAP bildirimlerini ve bilançoları takip etme",
        ],
      },
      {
        title: "İleri seviye araçlar",
        text: "Algoritmik işlem modülüyle kendi stratejilerinizi yazabilir, yıllara yayılan geçmiş veriler üzerinde test edip performansını raporlarla inceleyebilirsiniz. Uygun gördüğünüz stratejileri aracı kurumunuz üzerinden otomatik olarak çalıştırabilirsiniz.",
      },
      {
        title: "Çalışma alanınızı kişiselleştirin",
        text: "Pencereleri dilediğiniz gibi yerleştirip farklı çalışma alanları olarak kaydedebilir, çoklu ekranlarda her ekrana ayrı düzen atayabilirsiniz. Ayarlarınız buluta kaydedildiği için başka bir bilgisayardan giriş yaptığınızda da aynı düzenle karşılaşırsınız.",
      },
    ],
  },
];

const FALLBACK: Block[] = [
  {
    title: "Sorunuzu daha iyi anlamak istiyorum",
    text: "Bu konuda size en doğru bilgiyi verebilmem için sorunuzu biraz daha açabilir misiniz? Hangi ürünü kullandığınızı, neyi yapmaya çalıştığınızı ya da karşılaştığınız durumu kısaca anlatırsanız size adım adım yardımcı olabilirim.",
  },
  {
    title: "Yardımcı olabileceğim konular",
    text: "Şu konularda sorularınızı yanıtlayabilirim:",
    items: [
      "Ürün seçimi ve ürünler arasındaki farklar",
      "İndirme, kurulum ve sistem gereksinimleri",
      "Lisans, paketler ve ücretsiz deneme",
      "Şifre ve hesap işlemleri",
      "Eğitim içerikleri ve destek kanalları",
    ],
  },
  {
    title: "Doğrudan ekibimize de ulaşabilirsiniz",
    text: "Sorunuz bu konuların dışındaysa Destek sayfasından ekibimize ulaşabilirsiniz. Hafta içi 08.30–18.00 arasında canlı destek ve telefonla, diğer saatlerde destek formuyla talebinizi iletebilirsiniz.",
  },
];

/** Soruya en uygun örnek cevap (anahtar kelime eşleşmesi; en çok eşleşen konu, eşitlikte listede önce gelen) */
export function demoAnswer(question: string): Block[] {
  const q = ` ${question.toLocaleLowerCase("tr")} `;
  let best: Topic | null = null;
  let bestScore = 0;
  for (const t of TOPICS) {
    const score = t.keys.filter((k) => q.includes(k)).length;
    if (score > bestScore) {
      best = t;
      bestScore = score;
    }
  }
  return best ? best.answer : FALLBACK;
}

/** Cevabın düz metin hali (kopyalama ve indirme için) */
export function blocksToText(blocks: Block[]): string {
  return blocks
    .map((b) => [b.title, b.text, ...(b.items ?? []).map((i) => `• ${i}`)].join("\n"))
    .join("\n\n");
}

// Örnek geçmiş sohbetler: tarayıcıda kayıtlı sohbet yoksa "Son sohbetler"de görünür (Figma'da lorem)
export const SAMPLE_QUESTIONS = [
  "Hangi Matriks ürünü bana uygun?",
  "Matriks IQ ile WebTrader arasındaki fark ne?",
  "Matriks IQ’yu nasıl indiririm?",
  "Lisansımı nasıl yenilerim?",
  "Ücretsiz deneme süresi ne kadar?",
  "Mobil IQ hangi cihazlarda çalışır?",
  "Şifremi unuttum, ne yapmalıyım?",
  "Kurumsal API hizmetiniz var mı?",
  "Eğitim videolarına nereden ulaşırım?",
  "Destek ekibine nasıl ulaşırım?",
];
