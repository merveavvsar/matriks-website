// "White-label" bölümünün sağ görseli (eski sitedeki gibi): markaya uyarlanmış mobil ekran ve yanında "Marka uyarlaması"
// özeti (zemin, vurgu, metin renkleri ve logo + yazı). Mobil ekran cryptoex marka uyarlaması; renk örnekleri o markanın
// renkleri, bu yüzden sabit (sitenin kendi temasına bağlı değil).
const SWATCHES = [
  { label: "Zemin", color: "#1b1650" },
  { label: "Vurgu", color: "#00c81e" },
  { label: "Metin", color: "#ffffff" },
];

export function BrandAdaptation({ phone }: { phone: { src: string; width: number; height: number; alt: string } }) {
  return (
    <div className="flex items-end gap-4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={phone.src}
        alt={phone.alt}
        width={phone.width}
        height={phone.height}
        loading="lazy"
        className="w-[140px] shrink-0 rounded-[22px] select-none sm:w-[150px]"
      />
      <div className="flex flex-col gap-4 pb-2">
        <p className="text-[10px] leading-4 font-bold tracking-[0.08em] whitespace-nowrap text-foreground-secondary uppercase">
          Marka uyarlaması
        </p>
        <ul className="flex flex-col gap-3 text-sm leading-[19px] font-medium tracking-[-0.14px] text-foreground-secondary">
          {SWATCHES.map((s) => (
            <li key={s.label} className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="size-6 shrink-0 rounded-md border border-primary-border"
                style={{ background: s.color }}
              />
              {s.label}
            </li>
          ))}
          <li className="flex items-center gap-3 font-bold text-foreground">
            <span
              aria-hidden="true"
              className="grid size-6 shrink-0 place-items-center rounded-md bg-[#1b1650] text-[10px] leading-none font-bold text-white"
            >
              Aa
            </span>
            Logo + yazı
          </li>
        </ul>
      </div>
    </div>
  );
}
