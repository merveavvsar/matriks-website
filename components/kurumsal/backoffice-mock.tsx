import { MockFrame } from "@/components/kurumsal/mock-frame";

// Temsili backoffice ekranı (eski sitedeki "Backoffice" bölümünün görseli): cryptoex marka uyarlamasıyla örnek bir transfer
// operasyonu ekranı. Eski sitede de kodla çizilmişti; burada da görsel dosyası yerine bileşen (her ekranda net, metni
// seçilebilir). Veriler anonim örnek veridir.
const MENU = ["Genel görünüm", "Müşteriler", "Transferler", "Emirler", "Hesap hareketleri", "Ayarlar"];
const STATS = [
  { label: "İncelemede", value: "08" },
  { label: "İşlemde", value: "12" },
  { label: "Tamamlandı", value: "146" },
];
const ROWS = [
  { id: "TX-1042", account: "HSP-0031", asset: "USDT", amount: "2,500.00", status: "İncelemede" },
  { id: "TX-1043", account: "HSP-0032", asset: "BTC", amount: "0.1250", status: "Tamamlandı" },
  { id: "TX-1044", account: "HSP-0033", asset: "ETH", amount: "1.8000", status: "Tamamlandı" },
  { id: "TX-1045", account: "HSP-0034", asset: "USDT", amount: "840.00", status: "Tamamlandı" },
];

export function BackofficeMock() {
  return (
    <MockFrame
      ariaLabel="Temsili backoffice ekranı: transfer operasyonu, durum özetleri ve işlem listesi"
      section="OPERASYON"
      menu={MENU}
      active="Transferler"
      title="Transfer operasyonu"
      subtitle="Hesap, işlem veya varlık üzerinden inceleyin."
      badge="ÖRNEK VERİ"
      caption="Temsili backoffice · Örnek operasyon akışı ve anonim veriler"
    >
      <ul className="grid grid-cols-3 gap-2">
        {STATS.map((s) => (
          <li key={s.label} className="flex flex-col gap-1 rounded-xl bg-[#f3f5fa] p-3">
            <span className="text-[11px] leading-4 text-[#5a6188]">{s.label}</span>
            <span className="text-[22px] leading-7 font-bold tabular-nums">{s.value}</span>
          </li>
        ))}
      </ul>

      <table className="w-full border-collapse text-[11px] leading-4 tabular-nums">
        <thead>
          <tr className="text-left font-bold">
            <th className="py-2 pr-2 font-bold">İşlem</th>
            <th className="py-2 pr-2 font-bold">Hesap</th>
            <th className="py-2 pr-2 font-bold">Varlık</th>
            <th className="py-2 pr-2 text-right font-bold">Tutar</th>
            <th className="py-2 pl-2 font-bold">Durum</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r.id} className="border-t border-[#e6e9f2]">
              <td className="py-2 pr-2">{r.id}</td>
              <td className="py-2 pr-2">{r.account}</td>
              <td className="py-2 pr-2">{r.asset}</td>
              <td className="py-2 pr-2 text-right">{r.amount}</td>
              <td className="py-2 pl-2">
                <span
                  className={
                    r.status === "İncelemede"
                      ? "rounded-full bg-[#fdeadb] px-2 py-0.5 font-bold text-[#8a3d0c]"
                      : "rounded-full bg-[#dff1fb] px-2 py-0.5 font-bold text-[#0b4a70]"
                  }
                >
                  {r.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </MockFrame>
  );
}
