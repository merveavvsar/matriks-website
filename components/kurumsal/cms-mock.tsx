import { MockFrame } from "@/components/kurumsal/mock-frame";

// Temsili CMS ekranı (eski sitedeki "CMS ve Platform Yönetimi" bölümünün görseli): cryptoex marka uyarlamasıyla örnek bir
// platform içerikleri listesi. Backoffice çizimiyle aynı çerçeveyi kullanır.
const MENU = ["İçerikler", "Diller", "Kullanıcılar", "Roller ve izinler", "Parametreler"];
const ROWS = ["Ana sayfa içeriği", "Hakkımızda", "Yardım metinleri", "Duyurular"];

export function CmsMock() {
  return (
    <MockFrame
      ariaLabel="Temsili CMS ekranı: platform içerikleri ve dilleri"
      section="CMS"
      menu={MENU}
      active="İçerikler"
      title="Platform içerikleri"
      badge="ÖRNEK GÖRÜNÜM"
      caption="Temsili CMS · Örnek içerik görünümü"
    >
      <table className="w-full border-collapse text-xs leading-4">
        <thead>
          <tr className="text-left font-bold">
            <th className="py-2 pr-2 font-bold">İçerik</th>
            <th className="py-2 pl-2 font-bold">Dil</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r} className="border-t border-[#e6e9f2]">
              <td className="py-2.5 pr-2">{r}</td>
              <td className="py-2.5 pl-2">
                <span className="rounded-full bg-[#dff1fb] px-2 py-0.5 font-bold text-[#0b4a70]">TR / EN</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </MockFrame>
  );
}
