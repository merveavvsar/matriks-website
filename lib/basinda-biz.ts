// Basında biz (navbar → Bize Ulaşın → Kurumsal → Basında biz). İçerik mevcut matriksdata.com Basında Biz sayfasından
// (45 kayıt, 8 sayfa) birebir alındı: başlık, tarih, kısa metin, görsel ve haberin adresi. Sıra sitedekiyle aynı (yeniden
// eskiye). Mevcut sitedeki etiketler (Haber, Finans, Matriks, Piyasa…) neredeyse her kayıtta üst üste kullanıldığı için
// süzgece yaramıyor; kayıtlar yalnızca bu sayfa için üç türe ayrıldı: haber, röportaj / yayın, finansal sonuç.
// Yayın kuruluşu (outlet) başlıkta ya da metinde geçiyorsa yazıldı.
// Haber detayları: metni yeni siteye taşınmış kayıtlar kendi sayfasında açılır (/kurumsal/basinda-biz/[slug];
// lib/basinda-biz-detay.ts). Diğerleri şimdilik mevcut sitedeki haberi yeni sekmede açar.
// TODO: Görseller mevcut sitedeki adreslerinden gösteriliyor; yeni siteye taşınırsa PRESS_ORIGIN ve image alanları
// güncellenmeli

import { pressArticles } from "@/lib/basinda-biz-detay";

export const PRESS_ORIGIN = "https://www.matriksdata.com";
const DETAIL_BASE = `${PRESS_ORIGIN}/website/hakkimizda/kurumsal/basindamatriks/`;

export type PressKind = "news" | "interview" | "results";

export type PressItem = {
  title: string;
  /** Sitedeki gösterimiyle (ör. 16 Haziran 2026) */
  date: string;
  kind: PressKind;
  outlet?: string;
  excerpt: string;
  /** Mevcut sitedeki görsel yolu (PRESS_ORIGIN'e göre) */
  image: string;
  /** Mevcut sitedeki adresin son parçası; yeni sitedeki detay sayfası da aynı adla */
  slug: string;
  /** Haberin adresi: detayı varsa yeni sitedeki sayfa, yoksa mevcut sitedeki haber */
  href: string;
  /** Mevcut sitede açılır (yeni sekme) */
  external: boolean;
};

/** Basında biz haber detayının adresi */
export const pressPath = (slug: string) => `/kurumsal/basinda-biz/${slug}`;

export const pressKinds: { kind: PressKind | "all"; label: string }[] = [
  { kind: "all", label: "Tümü" },
  { kind: "news", label: "Haberler" },
  { kind: "interview", label: "Röportajlar" },
  { kind: "results", label: "Finansal sonuçlar" },
];

export const pressKindLabel: Record<PressKind, string> = {
  news: "Haber",
  interview: "Röportaj",
  results: "Finansal sonuç",
};

/** Görsel yolunda boşluk ve Türkçe karakterler var; tarayıcıya güvenli adres olarak verilir. Sunucudaki dosya adları
 *  ayrışık Unicode biçiminde (ü = u + ¨, NFD); birleşik yazılırsa (NFC) görsel bulunamıyor */
export function pressImageUrl(item: PressItem) {
  return PRESS_ORIGIN + encodeURI(item.image.normalize("NFD"));
}

type Row = [title: string, date: string, kind: PressKind, slug: string, image: string, excerpt: string, outlet?: string];

const rows: Row[] = [
  ["Matriks, Matriks AI ile Sermaye Piyasalarında Yapay Zekâ Dönüşümüne Hız Kazandırdı", "16 Haziran 2026", "news", "matriks-zirve-2026-sermaye-piyasalarinin-yapay-zeka-ile-donusumu", "/website/uploads/about-us/WhatsApp Image 2026-06-16 at 11.45.00.jpeg", "Sermaye piyasalarında yeni nesil yapay zekâ dönemini tanıtan Matriks, yatırımcılar ve sektör paydaşlarıyla birlikte geleceğin finans ekosistemine yön vermeyi hedefliyor."],
  ["Matriks 2025'te Net Kârını 241 Milyon TL’ye Çıkardı", "05 Mart 2026", "results", "matriks-2025-te-net-karini-241-milyon-tlye-cikardi", "/website/uploads/about-us/MTX_Bilanco_Image3.jpg", "Matriks Finansal Teknolojiler A.Ş.’nin %100 bağlı ortaklığı Rootech Kripto Varlık Alım Satım Platformu A.Ş., 2025 yılında Sermaye Piyasası Kurulu’na faaliyet izni başvurusunu gerçekleştirdi. Açıklamada, lisanslama sürecine ilişkin süreçlerin titizlikle takip edildiği belirtildi."],
  ["Matriks Finansal Teknolojiler A.Ş. Genel Müdürü Arkın Şengönül Oldu", "14 Ekim 2025", "news", "matriks-finansal-teknolojiler-a-s-genel-muduru-arkin-sengonul-oldu", "/website/uploads/ArkınSengonul.jpg", "Matriks Finansal Teknolojiler A.Ş.’de Genel Müdürlük görevini yürüten, aynı zamanda İcra Kurulu ve Yönetim Kurulu Başkanlığı görevlerinde bulunan Sayın Reha Gülerman, 13.10.2025 tarihi itibarıyla Genel Müdürlük görevinden ayrılmış olup şirketimizde İcra Kurulu Başkanlığı ve Yönetim Kurulu Başkanlığı görevlerine devam edecektir."],
  ["Matriks’in ilk üç aylık net karı 44,7 milyon TL", "12 Mayıs 2025", "results", "matriksin-ilk-uc-aylik-net-kari-44-7-milyon-tl", "/website/uploads/Matriksinilküçaylıknetkarı44,7milyonTL_Thumbnail.webp", "Matriks, 2025 yılının ilk çeyreğine ilişkin finansal sonuçlarını açıkladı. İlk çeyrekte satışlarını 262,1 milyon TL’ye ulaştıran Matriks’in, söz konusu dönemdeki net karı ise 44,7 milyon TL oldu."],
  ["Matriks’in 2024 yılı hasılatı 1 Milyar TL seviyesine yaklaştı", "10 Mart 2025", "results", "matriksin-2024-yili-hasilati-1-milyar-tl-seviyesine-yaklasti", "/website/uploads/Matriks’in-2024-yılı-hasılatı-1-Milyar-TL-seviyesine-yaklaştı.jpg", "Matriks, 2024 yılının on iki aylık finansal sonuçlarını açıkladı. 2024 yılında toplam satışlarını 980 milyon TL’nin üzerine çıkaran Matriks’in, on iki aylık dönemdeki net kârı ise 130 milyon TL’yi aştı."],
  ["Finansal Teknolojiler Ekosistemine İş Birliği Çağrısı!", "24 Aralık 2024", "news", "finansal-teknolojiler-ekosistemine-is-birligi-cagrisi", "/website/uploads/Big_Bang_2024.webp", "Matriks Farklı Alanlardaki Girişimlere Destek Verirken Finansal Teknolojiler Alanındaki Ekosistem Programıyla İş Birliği Çağrısı’nı da Sürdürüyor!"],
  ["Matriks’in 9 aylık cirosu 714 milyon TL", "11 Kasım 2024", "results", "matriksin-9-aylik-cirosu-714-milyon-tl", "/website/uploads/Matriksinnetkarı2022deyüzde127artarak58_7milyonTLoldu.webp", "Matriks, 2024 yılının dokuz ayına ilişkin finansal sonuçlarını açıkladı. Buna göre Matriks’in hasılatı geçen yılın aynı döneminin enflasyon düzeltmesi..."],
  ["Matriks yılın ilk yarısını 456 milyon TL ciro ile kapattı", "27 Eylül 2024", "results", "matriks-yilin-ilk-yarisini-456-milyon-tl-ciro-ile-kapatti", "/website/uploads/Matriksin9aylıknetkarıyüzde102artışla42milyonTLyiaştı.webp", "Matriks, 2024 yılının ilk altı aylık finansal sonuçlarını açıkladı. Buna göre Matriks’in hasılatı yılın ilk altı ayında bir önceki yılın aynı döneminin enflasyon düzeltmesi uygulanmış sonuçlarına göre yüzde..."],
  ["Gelin Birlikte Büyüyelim!", "12 Eylül 2024", "news", "gelin-birlikte-buyuyelim", "/website/uploads/Matriks_Ekosistem_BültenCover.jpg", "Türk yazılım mühendisleri tarafından geliştirilen, sermaye ve para piyasalarına yönelik geliştirdiği ürün ve hizmetlerle ülkemizde finansal teknolojiler alanındaki birçok ilke imza atan Matriks..."],
  ["Matriks Bilgi Dağıtım Hizmetleri ünvanını Matriks Finansal Teknolojiler olarak değiştirdi!", "26 Temmuz 2024", "news", "matriks-bilgi-dagitim-hizmetleri-unvanini-matriks-finansal-teknolojiler-olarak-degistirdi", "/website/uploads/Matriks Bilgi Dağıtım Hizmetleri ünvanını Matriks Finansal Teknolojiler olarak değiştirdi.jpg", "Güçlü altyapısı, müşteri odaklı yüksek hizmet kalitesi, kuvvetli kurumsal ilişkileri ve 21 yıldır finansal teknolojiler alanında geliştirdiği ürün ve hizmetleriyle sektörün öncüsü Matriks..."],
  ["Matriks'in ilk 3 aylık net karı 31 milyon lirayı aştı", "24 Haziran 2024", "results", "matriks-in-ilk-3-aylik-net-kari-31-milyon-lirayi-asti", "/website/uploads/Matriksinilküçaylıkcirosuyüzde104artışla104_3milyonTLyeulaştı.webp", "Matriks Yönetim Kurulu Üyesi ve Genel Müdür Yardımcısı Cem Tutar, \"Enflasyon düzeltmesinin sektörel bazda farklılaşan etkilerini 2024 yılının ilk dönem verileriyle birlikte daha net görüyoruz\" değerlendirmesinde bulundu."],
  ["Matriks, 2023 yılında 98,1 milyon lira net kar elde etti", "29 Nisan 2024", "results", "matriks-2023-yilinda-98-1-milyon-lira-net-kar-elde-etti", "/website/uploads/2023Bilanço.webp", "Matriks Bilgi Dağıtım Hizmetleri'nden, şirketin 2023 yılı finansal sonuçlarına ilişkin açıklama yapıldı. Matriks'in net karı 2023'te önceki yıla göre yüzde 62 artarak 98 milyon 137 bin liraya yükseldi."],
  ["Algoritmik işlemlerde yapay zekanın rolü günden güne güçleniyor, AA - Kıvanç Özbilgiç", "22 Nisan 2024", "interview", "algoritmik-islemlerde-yapay-zekanin-rolu-gunden-gune-gucleniyor-aa-kivanc-ozbilgic", "/website/uploads/_Algoritmik-işlemlerde-yapay-zekanın.webp", "Tarihte ilk kez Harezmi tarafından 9. yüzyılda ortaya konulan algoritmalar, yapay zeka projelerinden bugüne kadar birçok alanda kullanılırken son dönemde borsalarda işlem yapan...", "Anadolu Ajansı"],
  ["Matriks Haber Servisi’nin PPK Anketi sonuçlandı, faizde 250 baz puan artış bekleniyor", "24 Ocak 2024", "news", "matriks-haber-servisinin-ppk-anketi-sonuclandi-faizde-250-baz-puan-artis-bekleniyor", "/website/uploads/MatriksHaberServisi_Thumbnail.webp", "Güçlü altyapısı, müşteri odaklı yüksek hizmet kalitesi, kuvvetli kurumsal ilişkileri ve 20 yıldır finansal teknolojiler alanında geliştirdiği ürün ve hizmetleriyle sektörün öncüsü Matriks’in..."],
  ["Sefer Levent ile Ekonomi Notları, Hürriyet - Cem Tutar", "12 Ocak 2024", "interview", "sefer-levent-ile-ekonomi-notlari-hurriyet-cem-tutar", "/website/uploads/Sefer-Levent-ile-Ekonomi-Notları---Cem-Tutar.webp", "Düşünün Türkiye’de 3.5 milyon kullanıcı bir veri şirketine günde 4 milyar adet bağlantı talebi iletiyor. O şirketin elinde nasıl bir data seti, istatistiksel bilgi olur. Bahsettiğim şirket uçtan uca veri çözümleri üreten, finansal teknoloji şirketi Matriks.", "Hürriyet"],
  ["Serkan Arman ile Ekonomi Servisi, Milliyet - Cem Tutar", "12 Ocak 2024", "interview", "serkan-arman-ile-ekonomi-servisi-milliyet-cem-tutar", "/website/uploads/Serkan-Arman-ile-Ekonomi-Servisi---Cem-Tutar.webp", "Başta Borsa İstanbul olmak üzere piyasalarda hareketliliğin yaşandığı kasımda 3.5 milyon kullanıcıya 4 milyar işlem yaptıran Matriks, girişimciliğe kapıyı araladı.", "Milliyet"],
  ["Vahap Munyar ile İş Dünyasında Diyalog, Nasıl Bir Ekonomi - Cem Tutar", "12 Ocak 2024", "interview", "vahap-munyar-ile-is-dunyasinda-diyalog-nasil-bir-ekonomi-cem-tutar", "/website/uploads/Vahap-Munyar-ile-İş-Dünyasında-Diyalog---Cem-Tutar.webp", "Uçtan uca veri çözümleri üreten finansal teknoloji şirketi Matriks Bilgi Dağıtım Hizmetleri A.Ş., 2003 yılında 19 ortaklı bir yapı olarak yola çıktı. İlk günlerde kadro 30 kişiydi. Zamanla 110’u yazılım ve Ar-Ge ekibi olmak üzere 200’ü aşan bir kadroya ulaştı.", "Nasıl Bir Ekonomi"],
  ["Bilal Emin Turan, Posta Gazetesi, Borsada duygularına yenilen çabuk pes ediyor.", "11 Ocak 2024", "interview", "bilal-emin-turan-posta-gazetesi-borsada-duygularina-yenilen-cabuk-pes-ediyor", "/website/uploads/Borsadaduygularınayenilençabukpesediyor.png", "Borsadaki dalgalanmalara dayanamayan küçük yatırımcılar, son 2 ayda gemiyi ilk terk edenler oldu. En çok hesap kapatma 1.000 lira ile 5.000 lira arasında parası olanlarda görüldü.", "Posta"],
  ["Matriks’in, Ar-Ge ve Teknoloji Yatırımları Son 5 Yılda 10 Milyon Doları Geçti", "11 Aralık 2023", "news", "matriksin-ar-ge-ve-teknoloji-yatirimlari-son-5-yilda-10-milyon-dolari-gecti", "/website/uploads/Matriks’in-Ar-Ge-ve-Teknoloji-Yatırımları.webp", "Güçlü altyapısı, müşteri odaklı yüksek hizmet kalitesi, kuvvetli kurumsal ilişkileri ve 20 yıldır finansal teknolojiler alanında geliştirdiği ürün ve hizmetleriyle sektörün öncüsü Matriks..."],
  ["Funda Güleç Yalçın, Fintechtime - Cem Tutar", "01 Aralık 2023", "interview", "funda-gulec-yalcin-fintechtime-cem-tutar", "/website/uploads/FintechtimeDergiThumb.webp", "Yirmi yıldır olduğu gibi günün bir adım ötesinde yeni nesil inovatif ürünler, hizmetler ve çözümlerimizle bireysel ve kurumsal müşterilerimizin yanında olmayı hedefliyoruz.", "Fintechtime"],
  ["Matriks’in 9 aylık net karı yüzde 71 artışla 71,7 milyon TL oldu", "03 Kasım 2023", "results", "matriksin-9-aylik-net-kari-yuzde-71-artisla-71-7-milyon-tl-oldu", "/website/uploads/Matriksin9aylıknetkarıyüzde71artışla71_7milyonTLoldu.webp", "Güçlü altyapısı, müşteri odaklı yüksek hizmet kalitesi, kuvvetli kurumsal ilişkileri ve 20 yıldır finansal teknolojiler alanında geliştirdiği..."],
  ["Dijital Finans, Ekotürk TV - Cem Tutar", "28 Ağustos 2023", "interview", "dijital-finans-ekoturk-tv-cem-tutar", "/website/uploads/EkotürkTVDijitalFinansCemTutar.webp", "Yönetim Kurulu Üyemiz ve Genel Müdür Yardımcımız Cem Tutar, Ekotürk TV'de İskender Ada’nın sunduğu...", "Ekotürk TV"],
  ["Matriks yılın ilk yarısını 204,6 milyon TL ciro ile kapattı", "11 Ağustos 2023", "results", "matriks-yilin-ilk-yarisini-204-6-milyon-tl-ciro-ile-kapatti", "/website/uploads/Matriksyılınilkyarısını204_6milyonTLciroilekapattı.webp", "Matriks, 2023 yılının ilk altı aylık finansal sonuçlarını açıkladı. Buna göre Matriks yılın ilk altı ayında satışlarını bir önceki yılın aynı dönemine..."],
  ["Matriks’ten Kadın Yazılımcılara Destek Programı", "01 Ağustos 2023", "news", "matriksten-kadin-yazilimcilara-destek-programi", "/website/uploads/MatrikstenKadınYazılımcılaraDestekProgramı.webp", "Türk yazılım mühendisleri tarafından Türkiye’de geliştirilen, big data tabanlı altyapılardan beslenen, sektörün ilk mobil uygulaması..."],
  ["Finansal okur yazarlığın önemi, TRT Haber", "09 Temmuz 2023", "interview", "finansal-okur-yazarligin-onemi-trt-haber", "/website/uploads/cemtutar_trt.webp", "Yönetim Kurulu Üyemiz ve Genel Müdür Yardımcımız Cem Tutar, 9 Temmuz 2023 tarihinde TRT Haber'e konuk oldu. Cem Tutar haberde yatırımcıların finansal piyasalara...", "TRT Haber"],
  ["Matriks’in 9 aylık net karı yüzde 102 artışla 42 milyon TL’yi aştı", "16 Haziran 2023", "results", "matriksin-9-aylik-net-kari-yuzde-102-artisla-42-milyon-tlyi-asti", "/website/uploads/Matriksin9aylıknetkarıyüzde102artışla42milyonTLyiaştı.webp", "Matriks Bilgi Dağıtım Hizmetleri A.Ş., bu yılın 9 aylık döneminde net karını yüzde 102 artırarak 42 milyon 26 bin 558 liraya yükseltti."],
  ["A Para, Paranın Rotası - Cem Tutar", "15 Haziran 2023", "interview", "a-para-paranin-rotasi-cem-tutar", "/website/uploads/AParaParanınRotasıCem Tutar.webp", "Yönetim Kurulu Üyemiz ve Genel Müdür Yardımcımız Cem Tutar, 15 Haziran Perşembe günü A Para’da Paranın Rotası programında Erdoğan Turan ve Özlem Doğaner’in canlı yayın konuğu oldu.", "A Para"],
  ["Matriks, fikri ve projesi olan herkesi ekosistemine davet ediyor", "15 Haziran 2023", "news", "matriks-fikri-ve-projesi-olan-herkesi-ekosistemine-davet-ediyor", "/website/uploads/Matriksfikriveprojesiolanherkesiekosisteminedavetediyor.webp", "Yapay zekâ destekli finansal veri izleme-işlem platformu Matriks, para ve sermaye piyasaları konusunda fikri ya da projesi olan herkesi ‘Matriks Ekosistemini Genişletiyor’ projesine davet ediyor."],
  ["Bloomberg HT, Piyasa Hattı - Cem Tutar", "06 Haziran 2023", "interview", "bloomberg-ht-piyasa-hatti-cem-tutar", "/website/uploads/BloombergHTPiyasa HattıCem Tutar.webp", "Yönetim Kurulu Üyemiz ve Genel Müdür Yardımcımız Cem Tutar, 6 Haziran Salı günü Bloomberg HT Piyasa Hattı programında Gözde Kuyumcu’nun canlı yayın konuğu oldu.", "Bloomberg HT"],
  ["Matriks Android Yazılımcı Meslek Edindirme Programı’yla kadın istihdamını artıracak", "05 Haziran 2023", "news", "matriks-android-yazilimci-meslek-edindirme-programiyla-kadin-istihdamini-artiracak", "/website/uploads/MatriksAndroidYazılımcıMeslekEdindirmeProgramıyla.webp", "Türk yazılım mühendisleri tarafından Türkiye’de geliştirilen, big data tabanlı altyapılardan beslenen, sektörün ilk mobil uygulaması ve yapay zekâ destekli finansal veri izleme-işlem platformunun mimarı Matriks; 20’nci yılında sektöre yeni kadın yazılımcılar kazandırmak için ‘Android Yazılımcı Meslek Edindirme’ programını başlatıyor."],
  ["Matriks’in ilk üç aylık cirosu yüzde 104 artışla 104,3 milyon TL’ye ulaştı.", "06 Mayıs 2023", "results", "matriksin-ilk-uc-aylik-cirosu-yuzde-104-artisla-104-3-milyon-tlye-ulasti", "/website/uploads/Matriksinilküçaylıkcirosuyüzde104artışla104_3milyonTLyeulaştı.webp", "Matriks, 2023 yılının ilk üç aylık finansal sonuçlarını açıkladı. İlk üç ayda satışlarını bir önceki yılın aynı dönemine göre yüzde 104’lük artışla 104,3 milyon TL’ye ulaştıran Matriks’in, ilk üç aylık dönemdeki net kârı ise 22,1 milyon TL oldu."],
  ["Bilal Emin Turan ile Hayatımız Tasarruf", "07 Nisan 2023", "interview", "bilal-emin-turan-ile-hayatimiz-tasarruf", "/website/uploads/BilalEminTuranile_HayatımızTasarruf.webp", "Borsa, tasarrufların değerlendirildiği ve artırıldığı bir mecra. Bilgi sahibi olanlar, finansal okuryazarlık konusunda kendini geliştirenler ve en önemlisi borsadaki dalgalanmalar karşısında duygularını kontrol edenler bir adım önde oluyor."],
  ["Matriks'in net karı 2022'de yüzde 127 artarak 58,7 milyon TL oldu", "14 Mart 2023", "results", "matriks-in-net-kari-2022-de-yuzde-127-artarak-58-7-milyon-tl-oldu", "/website/uploads/Matriksinnetkarı2022deyüzde127artarak58_7milyonTLoldu.webp", "Matriks Bilgi Dağıtım Hizmetleri AŞ'nin net karı 2022'de bir önceki yıla göre yüzde 127 artışla 58 milyon 694 bin 313 lira oldu."],
  ["Finansal Okuryazarlığa Odaklandık", "01 Mart 2023", "interview", "matriks-finansal-okuryazarliga-odaklandik", "/website/uploads/FinansalOkuryazarlığaOdaklandık.webp", "Matriks Yönetim Kurulu Üyesi ve Genel Müdür Yardımcısı Cem Tutar diyor ki: ''Finansal okuryazarlığa odaklandık.''"],
  ["Sermaye piyasaları dijitalleşmede öncü", "24 Ocak 2023", "interview", "sermaye-piyasalari-dijitallesmede-oncu", "/website/uploads/Sermayepiyasalarıdijitalleşmedeöncü.webp", "Start-up olarak yola çıkan ve 2021 yılında halka açılan Matriks, 20’inci yılında finansal okur yazarlığı artırmayı hedeflediğini açıkladı."],
  ["Finansal okuryazarlığı artırmayı hedefliyor", "20 Ocak 2023", "interview", "finansal-okuryazarligi-artirmayi-hedefliyor", "/website/uploads/Finansalokuryazarlığıartırmayıhedefliyor.webp", "Finansal veri ve haber servisleri, emir–risk yönetim yazılımları, veri analiz ve işlem platformları başta olmak üzere, finans sektörüne yönelik..."],
  ["Sermaye piyasalarında Türkiye'nin önü açık", "19 Ocak 2023", "news", "sermaye-piyasalarinda-turkiye-nin-onu-acik", "/website/uploads/SermayepiyasalarındaTürkiyeninönüaçık.webp", "Borsa İstanbul’a olan ilgi her geçen gün artıyor. Sermaye piyasalarına olan bu iştah yatırımcı sayısındaki artışta da kendisini gösteriyor."],
  ["Matriks, Algoritma Kütüphanesini Yatırımcıya Açıyor", "19 Ocak 2023", "news", "matriks-algoritma-kutuphanesini-yatirimciya-aciyor", "/website/uploads/MatriksAlgoritmaKütüphanesiniYatırımcıyaAçıyor.webp", "Türk yazılım mühendisleri tarafından Türkiye'de geliştirilen big data ve yapay zeka tabanlı ilk mobil finansal veri izleme ve işlem platformunun mimarı Matriks..."],
  ["Matriks'in hayali gerçek oldu, ekrana ismini yazdırdı", "29 Aralık 2022", "interview", "matriks-in-hayali-gercek-oldu-ekrana-ismini-yazdirdi", "/website/uploads/Matriksinhayaligerçekolduekranaisminiyazdırdı.webp", "Matriks, kuruluşundan 20 yıl sonra aynı piyasada kendi verisini de yayınlamaya başladı. Kuruluşundan, halka arzına ve bundan sonraki..."],
  ["Türkiye'nin 'IQ'sunu dünyaya açacak - Hürriyet - Cem Tutar", "27 Ekim 2022", "interview", "turkiye-nin-iq-sunu-dunyaya-acacak-hurriyet-cem-tutar", "/website/uploads/news/cem_tutar_reha_gulerman.webp", "Finansal teknoloji alanında yüzde yüz yerli sermayeyle faaliyetlerini sürdüren Matriks, 2020 yılında geliştirdiği yeni nesil yatırımcılara...", "Hürriyet"],
  ["Matriks olarak finansal veriyi demokratikleştirdik! Habertürk - Cem Tutar", "17 Ekim 2022", "interview", "matriks-olarak-finansal-veriyi-demokratiklestirdik-haberturk-cem-tutar", "/website/uploads/Matriksolarakfinansalveriyidemokratikleştirdik.webp", "Matriks Yönetim Kurulu Üyesi ve Genel Müdür Yardımcı Cem Tutar, Matriks'in veri dağıtım firması olarak kurulduğu 2003 yılından sonra...", "Habertürk"],
  ["Finansal teknoloji şirketi Matriks halka arz ediliyor", "29 Mart 2021", "news", "finansal-teknoloji-sirketi-matriks-halka-arz-ediliyor", "/website/uploads/FinansalteknolojişirketiMatrikshalkaarzediliyor.webp", "Matriks Bilgi Dağıtım Hizmetleri AŞ’den yapılan açıklamaya göre, bankacılık ve finans alanında faaliyet gösteren kişi, kurum..."],
  ["Halka arz edilecek ilk finansal teknoloji firması SPK'dan onay aldı", "27 Mart 2021", "news", "halka-arz-edilecek-ilk-finansal-teknoloji-firmasi-spk-dan-onay-aldi", "/website/uploads/HalkaarzedilecekilkfinansalteknolojifirmasıSPKdanonayaldı.webp", "Finansal teknoloji şirketi Matriks Bilgi Dağıtım Hizmetleri AŞ’nin şirket paylarının halka arzı için yaptığı başvuru, Sermaye Piyasası Kurulu..."],
  ["Kripto Gündem canlı yayın konuğu Cem Tutar", "11 Haziran 2019", "interview", "kripto-gundem-canli-yayin-konugu-cem-tutar", "/website/uploads/KRİPTOGÜNDEMcanlıyayınkonuğuMatriksGMYCem Tutar.webp", "Matriks Bilgi Dağıtım Genel Müdür Yardımcısı Cem Tutar, 04.10.2019 15:00'de Ekotürk'te yayınlanan Murat Tufan’ın sunuculuğunu...", "Ekotürk"],
  ["Matriks, 15'inci yılında sınırları kaldırıyor", "05 Haziran 2018", "interview", "matriks-15-inci-yilinda-sinirlari-kaldiriyor", "/website/uploads/Matriks15inciyılındasınırlarıkaldırıyor.webp", "45 milyon lira ciroya sahip Matriks, 15'inci yılında büyük bir dönüşüme girdi. Yapay zeka, blok zinciri ve kitle fonlamasının entegre edildiği..."],
];

export const pressItems: PressItem[] = rows.map(([title, date, kind, slug, image, excerpt, outlet]) => ({
  title,
  date,
  kind,
  outlet,
  excerpt,
  image,
  slug,
  href: pressArticles[slug] ? pressPath(slug) : DETAIL_BASE + slug,
  external: !pressArticles[slug],
}));

export const getPressItem = (slug: string) => pressItems.find((item) => item.slug === slug);

// Başlık Figma'daki güncel metinden ("Basında Matriks"; eski "Konuşulan ve konuşturan veri teknolojileri" yerine,
// kullanıcı isteği 2026-12-14). Açıklama mevcut sitedeki sayfa açıklamasından.
export const basindaBizIntro = {
  title: "Basında Matriks",
  description: "Matriks hakkında yazılı ve görsel basında çıkan haber, röportaj ve bildirimler.",
};
