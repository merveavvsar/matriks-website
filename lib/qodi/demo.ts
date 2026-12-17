import type { QodiAnswer, QodiBlock, QodiContext } from "@/lib/qodi/types";
import { faqs } from "@/lib/faqs";
import { KURUMSAL_IMAGES, PRODUCT_IMAGES, TOPIC_IMAGES } from "@/lib/qodi/images";
import { findPage, searchPages } from "@/lib/qodi/site-pages";

// Qodi'nin demo cevapları (kullanıcı isteği: gerçekçi olsun, gerçeği yansıtması gerekmez; adres gibi bilgiler de örnek
// veri olabilir, 2026-12-09). Yalnızca lib/qodi/ask-qodi.ts kullanır; arayüz bu dosyayı bilmez.
// Sorudaki anahtar kelimelere göre bir konu seçilir (en çok eşleşen; eşitlikte listede önce gelen); eşleşme yoksa genel
// cevap. "... sayfasını aç" gibi isteklerde gerçek bir sayfa varsa oraya yönlendirilir.
// TODO: tamamı demo içerik. Qodi API'si bağlanınca bu dosya kaldırılacak

type DemoTopic = { keys: string[]; answer: Omit<QodiAnswer, "question"> };

// Ürün linkleri: sayfası olmayan bireysel ürünler ana sayfadaki bölümlerine gider (her sayfadan çalışsın diye "/#...")
// Ana sayfadaki bireysel ürünler bölümü. IQx dışındaki bireysel ürünlerin ayrı sayfası ve ana sayfada kendi bağlantı
// noktası yok: bağlantıları bu bölüme gider, görselleri karta açıkça verilir (kullanıcı isteği, 2026-12-11; önceden
// "/#matriks-mobil-iq" gibi var olmayan noktalara gidip sayfanın başına düşüyordu)
const HOME_PRODUCTS = "/#urunlerimiz";

const PRODUCTS = {
  iqx: {
    title: "IQx",
    description: "Yeni nesil yatırım deneyimi: sade arayüz, Matriks altyapısı.",
    href: "/urunler/iqx",
    image: PRODUCT_IMAGES.iqx,
  },
  mobil: {
    title: "Matriks Mobil IQ",
    description: "Fiyatları, haberleri ve alarmları hareket halindeyken takip edin.",
    href: HOME_PRODUCTS,
    image: PRODUCT_IMAGES.mobilIq,
  },
  web: {
    title: "Matriks Webtrader",
    description: "Kurulum gerektirmeden, tarayıcıdan izleyin ve emir iletin.",
    href: HOME_PRODUCTS,
    image: PRODUCT_IMAGES.webtrader,
  },
  iq: {
    title: "MatriksIQ Veri Terminali",
    description: "Derinlik, tarama, teknik analiz ve haber akışı tek ekranda.",
    href: HOME_PRODUCTS,
    image: PRODUCT_IMAGES.matriksIq,
  },
  prime: {
    title: "Prime Veri Terminali",
    description: "Kurumsal düzeyde derinlik, hız ve öncelikli destek.",
    href: HOME_PRODUCTS,
    image: PRODUCT_IMAGES.prime,
  },
};

const HFT_IMG = "/images/kurumsal/hft";
const IQX_IMG = "/images/iqx";

export const CONTACT_CTA: QodiBlock = {
  type: "cta",
  title: "Size uygun çözümü birlikte bulalım",
  text: "Ekibimiz ihtiyacınızı dinleyip doğru ürünü ve kurulumu önersin.",
  actions: [
    { title: "Demo talep et", href: "#iletisim", primary: true },
    { title: "Bize ulaşın", href: "#destek" },
  ],
};

// Kullanıcının istediği örnek sorular (2026-12-09): ürün kartları, karşılaştırma (tam sayfa), kurumsal OMS (panel),
// adres (kısa); yönlendirme aşağıda navigateAnswer'da.
// Zengin cevaplar (kullanıcı isteği, 2026-12-11): sayfa ve panel cevapları hero + 2-3 farklı blok tipiyle. "IQ ve Prime
// farkı?" ardından "Peki kurumsal ihtiyaçlar için?" art arda sorulabilen iki ilişkili sayfa cevabı (overlay geçişi için).
// Rakamlar ve kurulum süreleri demo veridir. Görseller kart linkine göre lib/qodi/images.ts'ten gelir
const TOPICS: DemoTopic[] = [
  {
    keys: ["hangi ürün", "uygun", "tercih", "önerir", "seçmeli", "hangisini"],
    answer: {
      id: "urun-secimi",
      title: "Size uygun Matriks ürünü",
      summary: "Kullanım şeklinize göre IQx, Mobil IQ, Webtrader ya da MatriksIQ Veri Terminali.",
      mode: "panel",
      blocks: [
        {
          type: "hero",
          eyebrow: "Ürün seçimi",
          title: "Size uygun Matriks ürünü",
          summary:
            "Doğru seçim, piyasayı hangi cihazdan ve ne yoğunlukta takip ettiğinize bağlı. Çoğu kullanıcı masaüstünde bir terminal, dışarıdayken de aynı hesapla Mobil IQ kullanıyor.",
          highlights: [
            "Yeni başlıyorsanız IQx",
            "Gün içinde sık işlem yapıyorsanız MatriksIQ Veri Terminali",
            "Kurulum istemiyorsanız Webtrader",
            "Hareket halindeyken Mobil IQ",
          ],
          actions: [{ title: "Ürünlerimiz", href: "/#urunlerimiz", primary: true }],
        },
        { type: "productCards", title: "Ürünler", items: [PRODUCTS.iqx, PRODUCTS.iq, PRODUCTS.mobil, PRODUCTS.web] },
        {
          type: "stats",
          title: "Bir bakışta",
          items: [
            { value: "4", title: "Platform", description: "Masaüstü, web, mobil ve IQx" },
            { value: "1", title: "Hesap", description: "Tüm ürünlerde aynı kullanıcı" },
            { value: "25", unit: "kademe", title: "Derinlik", description: "MatriksIQ Veri Terminali’nde" },
          ],
        },
        { type: "sources", items: [{ title: "Ürünlerimiz", href: "/#urunlerimiz" }] },
      ],
    },
  },
  {
    keys: ["prime", "iq ve prime", "iq ile prime"],
    answer: {
      id: "iq-prime-farki",
      title: "MatriksIQ ve Prime Veri Terminali karşılaştırması",
      summary:
        "İki terminal de aynı Matriks veri altyapısını kullanır. MatriksIQ aktif bireysel yatırımcıya, Prime ise kurumsal düzeyde derinlik, hız ve destek arayan profesyonellere yöneliktir.",
      mode: "page",
      blocks: [
        {
          type: "hero",
          eyebrow: "Ürün karşılaştırması",
          title: "MatriksIQ ve Prime Veri Terminali karşılaştırması",
          summary:
            "İki terminal de aynı Matriks veri altyapısını kullanır. MatriksIQ aktif bireysel yatırımcıya, Prime ise kurumsal düzeyde derinlik, hız ve destek arayan profesyonellere yöneliktir.",
          highlights: [
            "Aynı veri altyapısı ve hesap",
            "Prime’da emir bazlı derinlik",
            "Prime’da düşük gecikmeli yayın",
            "Prime’da öncelikli destek",
          ],
          actions: [
            { title: "Demo talep et", href: "#iletisim", primary: true },
            { title: "MatriksIQ Veri Terminali", href: PRODUCTS.iq.href },
          ],
        },
        {
          type: "comparison",
          title: "MatriksIQ ve Prime",
          columns: [{ title: "MatriksIQ Veri Terminali" }, { title: "Prime Veri Terminali", highlight: true }],
          rows: [
            { label: "Kimler için", values: ["Aktif bireysel yatırımcılar", "Profesyonel ve kurumsal kullanıcılar"] },
            { label: "Derinlik", values: ["25 kademe derinlik", "Tüm kademeler ve emir bazlı derinlik"] },
            { label: "Veri yayını", values: ["Gerçek zamanlı", "Düşük gecikmeli, öncelikli yayın"] },
            {
              label: "Analiz",
              values: ["Teknik analiz, tarama, alarmlar", "Tümü + gelişmiş tarama ve formül editörü"],
            },
            { label: "Algoritmik işlem", values: ["Temel strateji modülü", "Gelişmiş strateji ve geriye dönük test"] },
            { label: "Çalışma alanı", values: ["Çoklu pencere", "Çoklu ekran, kayıtlı çalışma alanları"] },
            { label: "Destek", values: ["Standart destek", "Öncelikli destek ve müşteri temsilcisi"] },
          ],
        },
        {
          type: "bento",
          title: "Hangisini seçmeli?",
          items: [
            {
              title: "Prime Veri Terminali",
              description:
                "Emir bazlı derinlik, çoklu ekran ve düşük gecikme sizin için kritikse; kurum adına çok kullanıcılı kullanımda kurumsal lisansla.",
              href: PRODUCTS.prime.href,
              image: PRODUCTS.prime.image,
            },
            {
              title: "MatriksIQ Veri Terminali",
              description: "Gün içinde birkaç kez piyasaya bakıp teknik analiz yapıyorsanız yeterli.",
              href: PRODUCTS.iq.href,
              image: PRODUCTS.iq.image,
            },
            {
              title: "Matriks Mobil IQ",
              description: "İki terminalle de aynı hesapla çalışır; dışarıdayken takip için.",
              href: PRODUCTS.mobil.href,
              image: PRODUCTS.mobil.image,
            },
          ],
        },
        {
          type: "sources",
          items: [
            { title: "MatriksIQ Veri Terminali", href: PRODUCTS.iq.href },
            { title: "Prime Veri Terminali", href: PRODUCTS.prime.href },
          ],
        },
        CONTACT_CTA,
      ],
    },
  },
  {
    // "IQ ve Prime farkı?" cevabından sonra sorulabilecek ilişkili sayfa cevabı (2026-12-11). "kurumsal" eski kurumsal
    // cevabında da var; bu soru buraya düşsün diye birleşik anahtarlar
    keys: ["kurumsal ihtiyaç", "peki kurumsal", "kurum için", "kurumlar için", "kurumsal için", "kurumsal çözüm"],
    answer: {
      id: "kurumsal-ihtiyaclar",
      title: "Kurumsal ihtiyaçlar için Matriks",
      summary:
        "Aracı kurumlar, bankalar ve portföy yöneticileri için veri, emir yönetimi, algoritmik işlem ve kurum markalı uygulamalar.",
      mode: "page",
      blocks: [
        {
          type: "hero",
          eyebrow: "Kurumsal çözümler",
          title: "Kurumsal ihtiyaçlar için Matriks",
          summary:
            "Prime’ın kurumsal lisansı tek masadaki ekipler için yeterli. Kurumun tamamı için veri yayını, emir yönetimi, algoritmik işlem ve kendi markanızla uygulama altyapısı sunuyoruz.",
          highlights: [
            "Kurum içi ya da bulutta kurulum",
            "Mevcut sistemlerle entegrasyon",
            "Kurumunuza özel geliştirme",
            "7/24 izleme ve destek",
          ],
          actions: [
            { title: "Demo talep et", href: "#iletisim", primary: true },
            { title: "Emir yönetim sistemleri", href: "/urunler/emir-yonetim-sistemleri" },
          ],
        },
        {
          type: "bento",
          title: "Öne çıkan kurumsal ürünler",
          items: [
            {
              title: "Kurum markalı uygulamalar",
              description: "Müşterilerinize kendi markanızla mobil ve web işlem uygulaması.",
              href: "/urunler/kurum-markali-uygulamalar",
            },
            {
              title: "HFT",
              description: "Çok düşük gecikmeli, kural temelli emir gönderen altyapı.",
              href: "/urunler/hft",
            },
            {
              title: "FX Trader",
              description: "Döviz işlemleri için masaüstü ve mobil platform.",
              href: "/urunler/fx-trader",
            },
            {
              title: "Emir yönetim sistemleri",
              description: "Çok kanallı emir toplama, yönlendirme ve izleme.",
              href: "/urunler/emir-yonetim-sistemleri",
            },
            {
              title: "Veri hesaplama ve yayınlama",
              description: "Endeks, gösterge ve türev verilerin hesaplanıp yayınlanması.",
              href: "/urunler/veri-hesaplama-ve-yayinlama",
            },
          ],
        },
        {
          type: "stats",
          title: "Rakamlarla",
          items: [
            { value: "25+", unit: "yıl", title: "Deneyim", description: "Sermaye piyasalarında teknoloji" },
            { value: "60+", title: "Kurum", description: "Aracı kurum, banka ve portföy şirketi" },
            { value: "7/24", title: "İzleme", description: "Canlı sistemler için destek" },
          ],
        },
        {
          type: "media",
          image: KURUMSAL_IMAGES.hftKontrol,
          title: "Tek ekrandan izleme",
          text: "Kurumsal sistemlerde emirler, riskler ve bağlantılar tek kontrol ekranından izlenir; uyarılar anında ilgili ekibe gider.",
          href: "/urunler/hft",
        },
        CONTACT_CTA,
      ],
    },
  },
  {
    // "kurumsal" ve "kurum" eski kurumsal cevabında da var; OMS sorusu bu cevaba düşsün diye birleşik anahtarlar
    keys: ["oms", "kurumsal oms", "oms ürün", "emir yönetim", "emir iletim"],
    answer: {
      id: "kurumsal-oms",
      title: "Kurumsal emir yönetimi (OMS) ürünleri",
      summary:
        "Aracı kurumlar ve portföy yöneticileri için emir yönetimi, risk kontrolü ve borsa bağlantısını kapsayan ürün ailesi.",
      mode: "panel",
      blocks: [
        {
          type: "hero",
          eyebrow: "Emir yönetimi",
          title: "Kurumsal emir yönetimi (OMS) ürünleri",
          summary:
            "Matriks’in kurumsal emir yönetimi ürünleri; müşteri emirlerinin toplanmasından risk kontrolüne ve borsaya iletilmesine kadar tüm akışı tek altyapıda yönetmenizi sağlar. Ürünler birlikte ya da ayrı ayrı kurulabilir.",
          highlights: [
            "BIST Pay ve VİOP piyasalarına doğrudan bağlantı",
            "Kurum içi ya da bulutta kurulum",
            "Mevcut arka ofis ve CRM sistemleriyle entegrasyon",
            "7/24 izleme ve raporlama ekranları",
          ],
          actions: [{ title: "Demo talep et", href: "#iletisim", primary: true }],
        },
        {
          type: "bento",
          title: "Ürünler",
          items: [
            {
              title: "Emir yönetim sistemleri",
              description: "Çok kanallı emir toplama, yönlendirme ve izleme.",
              href: "/urunler/emir-yonetim-sistemleri",
            },
            {
              title: "Portföy risk yönetim sistemleri",
              description: "Emir öncesi ve sonrası risk kontrolleri, limit yönetimi.",
              href: "/urunler/portfoy-risk-yonetim-sistemleri",
            },
            {
              title: "FIX gateway sistemleri",
              description: "Borsa ve karşı taraflarla FIX protokolü üzerinden bağlantı.",
              href: "/urunler/fix-gateway-sistemleri",
            },
            {
              title: "Piyasa yapıcılığı",
              description: "Fast OMS Market Maker ile otomatik kotasyon ve piyasa yapıcılığı.",
              href: "/urunler/fast-oms-market-maker",
            },
          ],
        },
        {
          type: "steps",
          title: "Kurulum süreci",
          items: [
            { title: "İhtiyaç analizi", text: "Piyasalar, kanallar ve mevcut sistemler birlikte çıkarılır." },
            { title: "Test ortamı", text: "Birkaç gün içinde kurumunuza özel test ortamı hazırlanır." },
            { title: "Entegrasyon", text: "Arka ofis, CRM ve risk sistemleriyle bağlantılar kurulur." },
            { title: "Canlıya geçiş", text: "Çoğu kurum birkaç hafta içinde canlıya geçer." },
          ],
        },
        {
          type: "sources",
          items: [
            { title: "Emir yönetim sistemleri", href: "/urunler/emir-yonetim-sistemleri" },
            { title: "Fast OMS Market Maker", href: "/urunler/fast-oms-market-maker" },
          ],
        },
        CONTACT_CTA,
      ],
    },
  },
  // Widget, tablo, galeri ve SSS blokları (kullanıcı isteği, 2026-12-11): sitedeki bileşenler ve görsellerle zengin sayfa
  // cevapları. Metinler, rakamlar ve görseller HFT ve IQx sayfalarından (app/urunler/hft, app/urunler/iqx); SSS sitedeki
  // ortak sorular (lib/faqs.ts)
  {
    keys: ["hft", "fpga", "düşük gecikme", "yüksek frekans", "piyasa yapıcı", "tick to trade"],
    answer: {
      id: "hft",
      title: "Matriks HFT platformları",
      summary:
        "Matriks HFT platformu çok düşük gecikmeli ve kural temelli emir gönderebilen bir altyapıdır. Full FPGA ve Hibrit olmak üzere iki platform sunar.",
      mode: "page",
      blocks: [
        {
          type: "hero",
          eyebrow: "Algoritmik işlem",
          title: "Matriks HFT platformları",
          summary:
            "Matriks HFT platformu çok düşük gecikmeli ve kural temelli emir gönderebilen bir altyapıdır. Full FPGA ve Hibrit olmak üzere iki platform sunar.",
          highlights: [
            "Full FPGA’da < 200 ns tick-to-trade",
            "Hibrit’te ortalama ≤ 2.5 µs tick-to-trade",
            "Nanosaniyeler içinde risk ve limit kontrolü",
            "BIST Pay ve VİOP piyasaları",
          ],
          actions: [
            { title: "Demo talep et", href: "#iletisim", primary: true },
            { title: "HFT sayfası", href: "/urunler/hft" },
          ],
        },
        {
          type: "stats",
          title: "Full FPGA rakamlarla",
          items: [
            { value: "<200", unit: "ns", title: "Tick-to-Trade", description: "Uçtan uca, ortalama 148 ns" },
            { value: "<70", unit: "ns", title: "LOB Güncelleme", description: "Derinlikli emir defteri oluşturma" },
            { value: "1024", title: "Enstrüman", description: "Eş zamanlı emir defteri takibi" },
            { value: "0", title: "Jitter", description: "Donanımsal deterministik çalışma" },
          ],
        },
        { type: "widget", widget: "latency", title: "Uçtan uca gecikme karşılaştırması", href: "/urunler/hft" },
        {
          type: "table",
          title: "Hangi HFT platformu size uygun?",
          columns: ["Özellik", "Hibrit HFT ve Piyasa Yapıcılık", "Full FPGA HFT ve Piyasa Yapıcılık"],
          highlight: 2,
          rows: [
            [
              "Mimari",
              "Emir defteri FPGA’da; OUCH, strateji ve risk yönetimi CPU üzerinde",
              "Uçtan uca FPGA, kritik yolda CPU yok",
            ],
            ["Tick-to-trade", "Ortalama ≤ 2.5 µs", "< 200 ns (ortalama 148 ns)"],
            ["Emir defteri (LOB)", "FPGA’da, < 70 ns · 144 enstrüman", "FPGA’da, < 70 ns · 1024 enstrüman"],
            [
              "Öne çıkan kullanım",
              "Algoritmik trading, arbitraj, pairs trading, kolokasyon",
              "Piyasa yapıcılık, spread ve hedge, gecikmeye en duyarlı stratejiler",
            ],
            [
              "Kimler için?",
              "Esneklik ve hızı birlikte arayan kurumlar",
              "Her nanosaniyenin önemli olduğu kurumsal HFT masaları",
            ],
          ],
        },
        {
          type: "widget",
          widget: "fpgaDiagram",
          title: "Full FPGA mimarisi",
          text: "CPU kritik yoldan çıkar; her işlem aynı sürede, deterministik olarak tamamlanır.",
          href: "/urunler/hft",
        },
        {
          type: "gallery",
          title: "Platform modülleri",
          shape: "landscape",
          items: [
            {
              src: `${HFT_IMG}/full-fpga-lob.webp`,
              alt: "LOB motoru: ITCH / GLIMPSE akışından oluşturulan alış-satış emir defteri",
              width: 1200,
              height: 900,
              caption: "Limit Emir Defteri Yönetimi",
            },
            {
              src: `${HFT_IMG}/full-fpga-strateji.webp`,
              alt: "Strateji motoru: kotasyon koridoru, satış ve alış kademeleri, hedge emirleri",
              width: 1200,
              height: 900,
              caption: "Donanımda Koşan Stratejiler",
            },
            {
              src: `${HFT_IMG}/full-fpga-tcp.webp`,
              alt: "TCP motoru: FPGA'dan borsaya OUCH 5.0 paketleri, 16 eş zamanlı oturum",
              width: 1200,
              height: 900,
              caption: "Doğrudan ve Güvenli Ağ İletişimi",
            },
            {
              src: `${HFT_IMG}/full-fpga-risk.webp`,
              alt: "Donanımsal risk motoru: emirler pozisyon, fiyat ve hız limitlerinden geçer, limit dışı emirler bloke edilir",
              width: 1200,
              height: 900,
              caption: "Nanosaniyeler İçinde Risk ve Limit Kontrolü",
            },
          ],
        },
        {
          type: "steps",
          title: "Nasıl çalışır?",
          items: [
            {
              title: "Piyasa Verisi Girişi",
              text: "Borsadan gelen ITCH / GLIMPSE verisi donanım seviyesinde ayrıştırılır, emir defteri anında güncellenir.",
            },
            {
              title: "Donanımsal Karar",
              text: "Strateji motoru en iyi fiyat seviyelerini işler; risk motoru limitleri aynı saat döngüsünde denetler.",
            },
            {
              title: "Emir İletimi",
              text: "OUCH emri donanımda paketlenir ve yerleşik TCP motoru ile doğrudan borsaya gönderilir.",
            },
          ],
        },
        {
          type: "sources",
          items: [
            { title: "HFT", href: "/urunler/hft" },
            { title: "Emir yönetim sistemleri", href: "/urunler/emir-yonetim-sistemleri" },
          ],
        },
        CONTACT_CTA,
      ],
    },
  },
  {
    // "özellik" tek başına yok: "MatriksIQ'nun özellikleri" bu cevaba düşmesin
    keys: ["iqx", "iqx in", "iqx özellik", "uygulama ekran"],
    answer: {
      id: "iqx-ozellikleri",
      title: "IQx’in özellikleri",
      summary: "Gerçek zamanlı veri, grafik ve haberlerle piyasayı cebinden yönet.",
      mode: "page",
      blocks: [
        {
          type: "hero",
          eyebrow: "Mobil uygulama",
          title: "IQx’in özellikleri",
          summary: "Gerçek zamanlı veri, grafik ve haberlerle piyasayı cebinden yönet.",
          highlights: [
            "Hissenin yapay zeka skoru",
            "Haberin yapay zeka özeti",
            "Derinlik, aracı kurum ve takas dağılımı",
            "Widget tabanlı, kişiselleştirilebilir ana ekran",
          ],
          actions: [
            { title: "IQx sayfası", href: "/urunler/iqx", primary: true },
            { title: "Uygulamayı indir", href: "/urunler/iqx#indir" },
          ],
        },
        {
          type: "gallery",
          title: "Öne çıkan özellikler",
          shape: "portrait",
          items: [
            {
              src: `${IQX_IMG}/features/screen-ai.jpg`,
              alt: "IQx yapay zeka ekranı",
              width: 831,
              height: 1788,
              caption: "Yapay zeka desteği",
            },
            {
              src: `${IQX_IMG}/features/screen-derinlik.jpg`,
              alt: "IQx derinlik analizi ekranı",
              width: 831,
              height: 1788,
              caption: "Gelişmiş analizler",
            },
            {
              src: `${IQX_IMG}/features/screen-sayfam.jpg`,
              alt: "IQx kişiselleştirilebilir ana ekranı",
              width: 831,
              height: 1788,
              caption: "Kişiselleştirilebilir ekranlar",
            },
          ],
        },
        {
          // Kart görselleri (zemin ve çizim; üstte boşluk) kendi oranında: bento'da kırpılıyordu
          type: "gallery",
          title: "Tüm piyasalar tek uygulamada",
          shape: "portrait",
          items: [
            {
              src: `${IQX_IMG}/assets/borsa-istanbul.png`,
              alt: "",
              width: 592,
              height: 800,
              caption: "Borsa İstanbul",
              text: "Piyasalardaki hisseleri ve endeksleri keşfet",
            },
            {
              src: `${IQX_IMG}/assets/global.jpg`,
              alt: "",
              width: 592,
              height: 800,
              caption: "Global Piyasalar",
              text: "Küresel piyasalardaki gelişmeleri keşfet",
            },
            {
              src: `${IQX_IMG}/assets/fonlar.png`,
              alt: "",
              width: 592,
              height: 800,
              caption: "Yatırım Fonları",
              text: "Yatırım fonlarını keşfet, incele ve karşılaştır",
            },
            {
              src: `${IQX_IMG}/assets/viop.png`,
              alt: "",
              width: 592,
              height: 800,
              caption: "VİOP, Varant ve fazlası...",
              text: "Vadeli işlemleri, varantları ve diğer araçları takip et",
            },
          ],
        },
        {
          type: "media",
          image: {
            src: `${IQX_IMG}/features/screen-portfoy.jpg`,
            alt: "IQx portföy ekranı",
            width: 812,
            height: 1207,
            fit: "contain",
          },
          title: "Portföyünüzü tek ekrandan yönetin",
          text: "Anlaşmalı aracı kurumlarınız üzerinden işlem yapın, portföyünüzü takip edin ve performansınızı karşılaştırın.",
          href: "/urunler/iqx",
        },
        { type: "faq", title: "Sık sorulan sorular", items: faqs },
        { type: "sources", items: [{ title: "IQx", href: "/urunler/iqx" }] },
      ],
    },
  },
  {
    // MatriksIQ Veri Terminali (kullanıcı isteği, 2026-12-11). Sitede ayrı sayfası yok: metinler ana sayfadaki ürün kartından
    // ve Qodi'nin eski demo cevaplarından; bağlantılar ana sayfanın "Ürünlerimiz" bölümüne. "matriks iq" eski cevapta da
    // var; eşitlikte bu cevap önce gelir
    keys: ["matriksiq", "matriks iq", "iq nun", "iq özellik", "veri terminali özellik", "neler yapabilir"],
    answer: {
      id: "matriksiq-ozellikleri",
      title: "MatriksIQ Veri Terminali’nin özellikleri",
      summary:
        "Derinlik, tarama, teknik analiz ve haber akışı tek ekranda. Yapay zeka destekli analizler, bulut desteği ve sesli komutla masaüstünde profesyonel bir deneyim.",
      mode: "page",
      blocks: [
        {
          type: "hero",
          eyebrow: "Masaüstü veri terminali",
          title: "MatriksIQ Veri Terminali’nin özellikleri",
          summary:
            "Derinlik, tarama, teknik analiz ve haber akışı tek ekranda. Yapay zeka destekli analizler, bulut desteği ve sesli komutla masaüstünde profesyonel bir deneyim.",
          highlights: [
            "Canlı fiyatları, derinlik ve kademe verisini izleme",
            "Yüzlerce teknik gösterge ve çizim aracıyla grafik analizi",
            "Kendi kriterlerinizle hisse tarama",
            "Fiyat, gösterge ve haber alarmları",
          ],
          actions: [{ title: "Ürünlerimiz", href: HOME_PRODUCTS, primary: true }],
        },
        {
          type: "media",
          image: { ...PRODUCT_IMAGES.matriksIq },
          title: "Çalışma alanınızı kişiselleştirin",
          text: "Pencereleri dilediğiniz gibi yerleştirip farklı çalışma alanları olarak kaydedebilir, çoklu ekranlarda her ekrana ayrı düzen atayabilirsiniz. Ayarlarınız buluta kaydedildiği için başka bir bilgisayardan giriş yaptığınızda da aynı düzenle karşılaşırsınız.",
        },
        {
          type: "bento",
          title: "Neler yapabilirsiniz?",
          items: [
            {
              title: "Grafik analizi",
              description: "Yüzlerce teknik gösterge ve çizim aracıyla grafik analizi yapın.",
              // Büyük kart görselsiz boş kalıyordu: ana sayfadaki grafik ekranı görseli
              image: TOPIC_IMAGES.ekranlar,
            },
            { title: "Tarama", description: "Kendi kriterlerinizle hisse tarayın ve sonuçları kaydedin." },
            { title: "Alarmlar", description: "Fiyat, gösterge ve haber alarmları kurun." },
            {
              title: "Haber ve bildirimler",
              description: "Şirket haberlerini, KAP bildirimlerini ve bilançoları takip edin.",
            },
            {
              title: "Algoritmik işlem",
              description:
                "Kendi stratejilerinizi yazın, geçmiş veriler üzerinde test edin ve aracı kurumunuz üzerinden otomatik çalıştırın.",
            },
          ],
        },
        {
          type: "table",
          title: "Önerilen sistem özellikleri",
          caption: "Üç ve daha fazla ekranla çalışıyorsanız ayrı bir ekran kartı kullanmanızı öneririz.",
          columns: ["Bileşen", "Önerilen"],
          rows: [
            ["İşletim sistemi", "Windows 10 veya Windows 11 (64 bit)"],
            ["Bellek", "En az 8 GB, çoklu ekran ve yoğun tarama için 16 GB"],
            ["İşlemci", "Son beş yıl içinde üretilmiş 4 çekirdekli bir işlemci"],
            ["İnternet", "Kesintisiz, en az 10 Mbps bağlantı"],
          ],
        },
        {
          type: "faq",
          title: "Sık sorulan sorular",
          items: faqs.filter((f) => !f.question.startsWith("Destek")),
        },
        { type: "sources", items: [{ title: "Ürünlerimiz", href: HOME_PRODUCTS }] },
      ],
    },
  },
  {
    // Mobil uygulamalar: IQx ve Matriks Mobil IQ (kullanıcı isteği, 2026-12-11). Metinler IQx sayfasından, ana sayfadaki
    // ürün kartlarından ve Qodi'nin eski demo cevabından. "mobil uygulam" yazım hatalı soruyu da ("uygulamalr") yakalar
    keys: [
      "mobil uygulam",
      "uygulamalar arası",
      "arasındaki fark",
      "mobil fark",
      "iqx ve mobil",
      "iqx ile mobil",
      "mobil iq ve iqx",
      "mobil iq ile iqx",
      "mobil iq fark",
      "iqx fark",
    ],
    answer: {
      id: "mobil-uygulamalar",
      title: "IQx ve Matriks Mobil IQ arasındaki fark",
      summary:
        "İki uygulama da Matriks altyapısını kullanır. IQx, sade arayüzü ve akıllı araçlarıyla portföyünüzü tek ekrandan yönetmeniz için; Matriks Mobil IQ ise BIST Pay ve VİOP’ta her yerden işlem yapmanız için.",
      mode: "page",
      blocks: [
        {
          type: "hero",
          eyebrow: "Mobil uygulamalar",
          title: "IQx ve Matriks Mobil IQ arasındaki fark",
          summary:
            "İki uygulama da Matriks altyapısını kullanır. IQx, sade arayüzü ve akıllı araçlarıyla portföyünüzü tek ekrandan yönetmeniz için; Matriks Mobil IQ ise BIST Pay ve VİOP’ta her yerden işlem yapmanız için.",
          highlights: [
            "IQx: hissenin ve haberin yapay zeka özeti",
            "IQx: widget tabanlı, kişiselleştirilebilir ana ekran",
            "Mobil IQ: 80’den fazla indikatör ve fiyat alarmları",
            "Mobil IQ: tek dokunuşla emir",
          ],
          actions: [
            { title: "IQx sayfası", href: PRODUCTS.iqx.href, primary: true },
            { title: "Ürünlerimiz", href: HOME_PRODUCTS },
          ],
        },
        {
          type: "comparison",
          title: "IQx ve Matriks Mobil IQ",
          columns: [{ title: "IQx", highlight: true }, { title: "Matriks Mobil IQ" }],
          rows: [
            {
              label: "Öne çıkan",
              values: ["Yeni nesil yatırım deneyimi (beta)", "Borsa, döviz, altın ve kripto verileri cebinizde"],
            },
            {
              label: "Piyasalar",
              values: [
                "Borsa İstanbul, global piyasalar, yatırım fonları, VİOP ve varantlar",
                "Borsa, döviz, altın ve kripto",
              ],
            },
            {
              label: "Analiz",
              values: [
                "Hissenin yapay zeka skoru, haberin yapay zeka özeti; derinlik, aracı kurum ve takas dağılımı",
                "80’den fazla indikatör ve fiyat alarmları",
              ],
            },
            {
              label: "İşlem",
              values: [
                "Anlaşmalı aracı kurumlarınız üzerinden işlem, portföy takibi",
                "Tek dokunuşla emir, BIST Pay ve VİOP",
              ],
            },
            {
              label: "Ana ekran",
              values: ["Widget tabanlı, kişiselleştirilebilir", "Hazır listeler ve izleme ekranları"],
            },
          ],
        },
        {
          type: "bento",
          title: "Hangisini seçmeli?",
          items: [
            {
              title: "IQx",
              description:
                "Portföyünüzü tek ekrandan yönetmek, yapay zeka özetleriyle piyasayı hızlıca anlamak istiyorsanız.",
              href: PRODUCTS.iqx.href,
            },
            {
              title: "Matriks Mobil IQ",
              description: "İndikatörler, alarmlar ve hızlı emirle BIST Pay ve VİOP’ta aktif işlem yapıyorsanız.",
              href: HOME_PRODUCTS,
              // Bağlantı ana sayfanın ürünler bölümüne; görsel adresten bulunamadığı için açıkça (yoksa kart boş kalıyordu)
              image: PRODUCT_IMAGES.mobilIq,
            },
          ],
        },
        {
          type: "faq",
          title: "Sık sorulan sorular",
          items: faqs.filter((f) => /hesab|deneyebilir|gerçek zamanlı/i.test(f.question)),
        },
        {
          type: "sources",
          items: [
            { title: "IQx", href: PRODUCTS.iqx.href },
            { title: "Ürünlerimiz", href: HOME_PRODUCTS },
          ],
        },
      ],
    },
  },
  {
    // TODO: örnek adres (kullanıcı isteği: gerçek veri gerekmez)
    keys: ["adres", "adresi", "ofis", "konum", "nerede"],
    answer: {
      id: "matriks-adresi",
      title: "Matriks’in adresi",
      summary: "Genel merkez: Örnek Mah. Finans Cad. No: 10, 34394 Şişli / İstanbul.",
      mode: "short",
      blocks: [
        {
          type: "text",
          text: "Genel merkezimiz İstanbul’da: Örnek Mah. Finans Cad. No: 10, 34394 Şişli / İstanbul. Hafta içi 09.00–18.00 arasında ziyaret edebilirsiniz; gelmeden önce randevu almanızı öneririz.",
        },
        { type: "sources", items: [{ title: "İletişim", href: "#iletisim" }] },
      ],
    },
  },
  {
    keys: ["bu sayfa", "bu ürün", "burada ne", "bu bölüm"],
    // Metni soru anında sayfaya göre doldurulur (contextAnswer)
    answer: { id: "bu-sayfa", title: "", summary: "", mode: "short", blocks: [] },
  },
];

// Eski sohbet sayfasının uzun cevapları (başlık + paragraf + madde) yeni modele çevrilir; yan panelde açılır
type LegacySection = { title: string; text: string; items?: string[] };
type LegacyTopic = { keys: string[]; answer: LegacySection[] };

const LEGACY_TOPICS: LegacyTopic[] = [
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

const LEGACY_FALLBACK: LegacySection[] = [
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

const slug = (s: string) =>
  s
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Bu uzunluğun üstündeki eski cevaplar doğrudan yan panelde açılır; altındakiler kısa kartta kalır, kullanıcı isterse
// panele geçer (kullanıcı isteği, 2026-12-09; önceden hepsi panelde açılıyordu)
const LONG_ANSWER_CHARS = 1000;

function fromLegacy(sections: LegacySection[], id?: string): Omit<QodiAnswer, "question"> {
  const blocks: QodiBlock[] = [];
  for (const s of sections) {
    blocks.push({ type: "text", title: s.title, text: s.text });
    if (s.items) blocks.push({ type: "list", items: s.items });
  }
  return {
    id: id ?? slug(sections[0].title),
    title: sections[0].title,
    summary: sections[0].text,
    mode:
      sections.reduce((n, s) => n + s.title.length + s.text.length + (s.items?.join("").length ?? 0), 0) >
      LONG_ANSWER_CHARS
        ? "panel"
        : "short",
    blocks,
  };
}

const ALL_TOPICS: DemoTopic[] = [
  ...TOPICS,
  ...LEGACY_TOPICS.map((t) => ({ keys: t.keys, answer: fromLegacy(t.answer) })),
];
// Eşleşme yoksa: kısa kartta kalacak kadar (ilk iki bölüm)
const FALLBACK = { ...fromLegacy(LEGACY_FALLBACK.slice(0, 2), "genel"), mode: "short" as const };

const lower = (s: string) => ` ${s.toLocaleLowerCase("tr").replace(/[?!.,’']/g, " ")} `;

// "HFT sayfasını aç", "Piyasalar'a git" gibi istekler
const NAVIGATE_VERBS = /( aç | açar | açın | git | gidelim | götür|yönlendir|sayfasın[aı]| sayfası )/;

function navigateAnswer(question: string): Omit<QodiAnswer, "question"> | null {
  const q = lower(question);
  if (!NAVIGATE_VERBS.test(q)) return null;
  const page = findPage(question);
  if (page) {
    return {
      id: `git-${slug(page.title)}`,
      title: `${page.title} sayfasına gidiliyor`,
      summary: `${page.title} sayfasına gidiliyor.`,
      mode: "short",
      blocks: [{ type: "navigate", title: page.title, href: page.href }],
    };
  }
  // Sitede böyle bir sayfa yok (ör. "Yatırımcı ilişkilerine git"): benzer sayfalar önerilir
  const similar = searchPages(question, 4);
  return {
    id: "sayfa-bulunamadi",
    title: "Bu sayfayı bulamadım",
    summary: "Aradığınız sayfa sitede henüz yok.",
    mode: "short",
    blocks: [
      {
        type: "text",
        text: "Aradığınız sayfa sitede henüz yok. Menüden ilgili bölüme ulaşabilir ya da sorunuzu bana yazabilirsiniz.",
      },
      ...(similar.length ? [{ type: "sources" as const, items: similar }] : []),
    ],
  };
}

// Finans soruları yanıtlanmaz (kullanıcı isteği, 2026-12-11): Qodi bu sitede yalnızca Matriks ürünleri, hizmetleri ve site
// içeriğiyle ilgili soruları yanıtlar. Piyasa yorumu, fiyat / kur sorusu, al-sat ya da yatırım tavsiyesi isteyen sorular
// kısa bir bilgiyle geri çevrilir; güncel veriler için sitedeki Piyasalar sayfası önerilir. Ürün soruları ("Kripto borsa
// altyapısı nedir?", "FX Trader") etkilenmesin diye bir piyasa kelimesiyle birlikte bir finans niyeti aranır
const MARKET_WORDS =
  /( hisse| bist| endeks| borsa | dolar| euro| avro| sterlin| altın| gümüş| bitcoin| btc | kripto para| coin| faiz| kur | kuru | enflasyon| fon )/;
const FINANCE_INTENT =
  /( ne olur| ne kadar| kaç | kaçtan| yükselir| düşer| yükselecek| düşecek| artar| azalır| alınır| satılır| almalı| satmalı| alayım| satayım| al mı| sat mı| tavsiye| öneri| yorum| tahmin| hedef| bugün| yarın| nasıl gider| nasıl olur| kazandırır| yatırım yap)/;
const FINANCE_ONLY = /( hangi hisse| ne almalı| neye yatırım| yatırım tavsiye| portföyüme ne| hisse öner)/;
// Hisse kodu ("THYAO alınır mı?"): 4-6 büyük harf ve al-sat / fiyat niyeti (ürün kısaltmaları hariç)
const TICKER = /(^|\s)(?!IQX|VIOP|VİOP|FPGA|MTRKS\b)[A-ZÇĞİÖŞÜ]{4,6}(?=\s|$|[?!.,’'])/;
const TICKER_INTENT = /( alınır| satılır| al mı| sat mı| almalı| satmalı| yükselir| düşer| hedef| ne olur| kaç olur)/;
// ı / i farkı yok sayılır ("BIST" küçük harfte "bıst" olur)
const dotless = (s: string) => s.replace(/ı/g, "i");
const undot = (re: RegExp) => new RegExp(dotless(re.source));
const [MARKET_RE, INTENT_RE, ONLY_RE, TICKER_INTENT_RE] = [
  MARKET_WORDS,
  FINANCE_INTENT,
  FINANCE_ONLY,
  TICKER_INTENT,
].map(undot);

function financeAnswer(question: string): Omit<QodiAnswer, "question"> | null {
  const q = dotless(lower(question));
  const finance =
    ONLY_RE.test(q) || (MARKET_RE.test(q) && INTENT_RE.test(q)) || (TICKER.test(question) && TICKER_INTENT_RE.test(q));
  if (!finance) return null;
  return {
    id: "finans-sorusu",
    title: "Bu soruyu yanıtlayamıyorum",
    summary: "Qodi bu sitede yalnızca Matriks ürünleri, hizmetleri ve site içeriğiyle ilgili soruları yanıtlıyor.",
    mode: "short",
    blocks: [
      {
        type: "text",
        text: "Bu sitede yalnızca Matriks ürünleri, hizmetleri ve site içeriğiyle ilgili sorularınızı yanıtlayabiliyorum; piyasa yorumu, fiyat tahmini ya da yatırım tavsiyesi veremiyorum. Güncel piyasa verilerine Piyasalar sayfasından ulaşabilirsiniz.",
      },
      { type: "sources", items: [{ title: "Piyasalar", href: "/piyasalar" }] },
    ],
  };
}

function contextAnswer(context: QodiContext): Omit<QodiAnswer, "question"> {
  const page = context.pageTitle ?? "Bu sayfa";
  const where = context.section ? `, “${context.section}” bölümüne bakıyorsunuz` : "";
  return {
    id: "bu-sayfa",
    title: `${page} hakkında`,
    summary: `Şu an ${page} sayfasındasınız.`,
    mode: "short",
    blocks: [
      {
        type: "text",
        text: `Şu an ${page} sayfasındasınız${where}. Bu sayfadaki ürün ve hizmetler hakkında merak ettiklerinizi sorabilirsiniz; isterseniz sizi ilgili ekiple de buluşturabilirim.`,
      },
      { type: "sources", items: [{ title: page, href: context.pathname }] },
    ],
  };
}

/** Soruya demo cevap */
export function demoAnswer(question: string, context: QodiContext): QodiAnswer {
  const finance = financeAnswer(question);
  if (finance) return { ...finance, question };
  const nav = navigateAnswer(question);
  if (nav) return { ...nav, question };
  // Eşleşmede ı / i farkı yok sayılır: Türkçe küçük harfte "IQx" → "ıqx" olur, "iqx" anahtarıyla eşleşmiyordu (2026-12-11)
  const q = dotless(lower(question));
  let best: DemoTopic | null = null;
  let bestScore = 0;
  for (const t of ALL_TOPICS) {
    const score = t.keys.filter((k) => q.includes(dotless(k))).length;
    if (score > bestScore) {
      best = t;
      bestScore = score;
    }
  }
  if (best?.answer.id === "bu-sayfa") return { ...contextAnswer(context), question };
  return { ...(best ? best.answer : FALLBACK), question };
}

/** Kimliğiyle demo cevap (tam sayfa adresi doğrudan açılınca) */
export function demoAnswerById(id: string): QodiAnswer | null {
  const t = ALL_TOPICS.find((x) => x.answer.id === id && x.answer.id !== "bu-sayfa");
  return t ? { ...t.answer, question: t.answer.title } : null;
}

/** Tam sayfa adresleri önceden üretilebilen demo cevaplar */
export const DEMO_ANSWER_IDS = ALL_TOPICS.map((t) => t.answer.id).filter((id) => id !== "bu-sayfa");

// Örnek geçmiş sohbetler: tarayıcıda kayıtlı sohbet yoksa /qodi'de "Son sohbetler"de görünür (Figma'da lorem)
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
