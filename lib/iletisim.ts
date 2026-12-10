// İletişim (navbar → Bize Ulaşın → Kurumsal → İletişim). İçerik mevcut matriksdata.com İletişim sayfasından: başlık,
// açıklama, teknik destek hattı, adresler, destek saatleri ve formdaki seçenekler.
// Destek saatleri sitedeki "Bilgilendirme" cümlelerinden gün + saat satırlarına çevrildi (anlam aynı).

export const contactIntro = {
  title: "Bizimle iletişime geçin",
  description: "Ürünlerimiz, hizmetlerimiz ve size özel geliştirebileceğimiz çözümler için şimdi konuşalım.",
};

// WhatsApp: mevcut sitede destek hattının WhatsApp'ta da aynı numarayla çalıştığı yazıyor ("Matriks Destek Artık
// WhatsApp'ta", 0212 354 54 54); Figma yorumu "wp ekleyelim daha belli olsun" (2026-12-07)
export const supportLine = {
  title: "Teknik destek hattı",
  phone: "+90 212 354 54 54",
  email: "destek@matriksdata.com",
  whatsapp: "+90 212 354 54 54",
};

// Her birim için gün aralığı + saat satırları. Teknik destek sitedeki cümleye göre pazar 22:00'de açılıp cuma 00:00'a
// (perşembeyi cumaya bağlayan gece yarısı) kadar kesintisiz sürüyor; cumartesi ayrıca gündüz açık.
// TODO: Sitede cuma gündüz ve pazar gündüz için destek yok görünüyor; ekiple teyit edilmeli
export type SupportUnit = { unit: string; note?: string; rows: { days: string; time: string }[] };

export const supportHours: SupportUnit[] = [
  {
    unit: "Teknik destek",
    rows: [
      { days: "Pazar 22:00 – Cuma 00:00", time: "Kesintisiz" },
      { days: "Cumartesi", time: "10:00 – 17:00" },
    ],
  },
  { unit: "Mobil destek", rows: [{ days: "Hafta içi", time: "09:00 – 18:30" }] },
  {
    unit: "Eğitim birimi",
    note: "Formül, Sistem Tester, Explorer vb.",
    rows: [{ days: "Hafta içi", time: "09:00 – 18:30" }],
  },
];

export type Office = { name: string; address: string; phone: string; fax: string };

export const offices: Office[] = [
  {
    name: "Genel Müdürlük",
    address: "İzzetpaşa Mahallesi Yeni Yol Cad. No:3 Nurol Tower Kat:18 D:125 Ofis 1808 34381 Şişli / İstanbul",
    phone: "+90 212 354 54 54",
    fax: "+90 212 356 47 88",
  },
  {
    name: "Ar-Ge Birimi",
    address: "İTÜ Ayazağa Yerleşkesi Koru Yolu ARI 3 Binası K:10 No:1001 34396 Maslak / İstanbul",
    phone: "+90 212 354 54 54",
    fax: "+90 212 356 47 88",
  },
  {
    // Ad ekip incelemesiyle "Şubesi" yerine "Ofisi" (2026-12-07). TODO: kat bilgisi gelecek (kullanıcı ekleyecek)
    name: "Nurol Tower İstanbul Ofisi",
    address: "İzzet Paşa Mah. Yeni Yol Cad. Nurol Tower No:3 İç Kapı No:165 Şişli / İstanbul",
    phone: "+90 212 354 54 54",
    fax: "+90 212 356 47 88",
  },
];

// Formdaki ürün seçenekleri: ekip incelemesiyle üç gruba indirildi (2026-12-07). "Bize nereden ulaştınız" alanı kaldırıldı
export const contactProducts = ["Bireysel ürünler", "Kurumsal ürünler", "Diğer"];

/** WhatsApp sohbet bağlantısı (ülke koduyla, yalnızca rakamlar) */
export const whatsappHref = (phone: string) => `https://wa.me/${phone.replace(/\D/g, "")}`;

/** tel: bağlantısı için boşluksuz numara */
export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;

/** Adresi Google Haritalar'da aratan bağlantı */
export const mapHref = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Matriks ${address}`)}`;
