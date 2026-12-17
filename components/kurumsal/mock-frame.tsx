import type { ReactNode } from "react";

// Temsili yönetim ekranlarının ortak çerçevesi (backoffice, CMS): solda lacivert yan menü (marka adı, bölüm etiketi,
// menü; seçili öğe açık mavi), sağda beyaz içerik alanı (başlık, "örnek" etiketi, içerik). Altında açıklama. Sabit
// renkler bilerek: bunlar örnek bir müşteri markasının (cryptoex) ürün çizimleri; sitenin kendi temasına bağlı değil ve
// açık zeminli kalır.
export const MOCK_NAVY = "#19226D";

export function MockFrame({
  ariaLabel,
  section,
  menu,
  active,
  title,
  subtitle,
  badge,
  caption,
  children,
}: {
  ariaLabel: string;
  /** Yan menüdeki bölüm etiketi, ör. "OPERASYON" */
  section: string;
  menu: string[];
  active: string;
  title: string;
  subtitle?: string;
  badge: string;
  caption: string;
  children: ReactNode;
}) {
  return (
    <figure className="m-0 flex flex-col gap-3">
      <div
        role="img"
        aria-label={ariaLabel}
        className="flex overflow-hidden rounded-[24px] border border-[#cdd2e0] bg-white text-left"
        style={{ color: MOCK_NAVY }}
      >
        {/* Yan menü */}
        <div className="hidden w-[150px] shrink-0 flex-col gap-3 p-4 text-white sm:flex" style={{ background: MOCK_NAVY }}>
          <p className="text-[17px] leading-6 font-bold tracking-[-0.3px]">cryptoex</p>
          <p className="mt-2 text-[10px] leading-4 font-bold tracking-[0.08em] text-[#7cc8f0]">{section}</p>
          <ul className="flex flex-col gap-1">
            {menu.map((item) => (
              <li
                key={item}
                className={
                  item === active
                    ? "rounded-lg bg-[#1fa7dd] px-2.5 py-2 text-xs leading-4 font-bold"
                    : "px-2.5 py-2 text-xs leading-4 text-white/85"
                }
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* İçerik */}
        <div className="flex min-w-0 flex-1 flex-col gap-4 p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <p className="text-base leading-6 font-bold">{title}</p>
              {subtitle && <p className="text-xs leading-4 text-[#5a6188]">{subtitle}</p>}
            </div>
            <span className="shrink-0 rounded-full bg-[#fdeadb] px-2.5 py-1 text-[10px] leading-3 font-bold tracking-[0.04em] text-[#8a3d0c]">
              {badge}
            </span>
          </div>
          {children}
        </div>
      </div>
      <figcaption className="text-xs leading-4 text-foreground-muted">{caption}</figcaption>
    </figure>
  );
}
