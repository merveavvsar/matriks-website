import { cn } from "@/lib/utils";

// Rakam kartları: değer (isteğe bağlı birimle), altında başlık ve kısa açıklama. Eski sitedeki HFT "Genel Bakış"
// bölümünün altındaki koyu mavi şeridin (Tick-to-Trade, LOB Güncelleme, Enstrüman…) sitenin diliyle yeniden düzeni
// (kullanıcı isteği, 2026-12-07). Kullanıcı isteğiyle kart yapısında ama sitedeki diğer kartlardan (gri dolgulu, üstte
// ikonlu) farklı: zeminsiz, ince çerçeveli; üstte kısa marka renginde vurgu çizgisi, büyük değer ve ince ayırıcının
// altında başlık ile açıklama. Geniş ekranda 3, mobilde 2 sütun. Birim (ör. "ns") açık mavi (koyu zeminde okunur),
// değerin yanında küçük.

export type Stat = {
  value: string;
  unit?: string;
  title: string;
  description: string;
};

export function StatGrid({ items, label }: { items: Stat[]; label?: string }) {
  // 4 öğe: geniş ekranda tek satırda 4 sütun (ör. HFT Hibrit); diğerleri 3 sütun
  return (
    <ul
      aria-label={label}
      className={cn(
        "grid grid-cols-2 gap-3 sm:gap-4",
        items.length === 4 ? "lg:grid-cols-4" : "sm:grid-cols-3"
      )}
    >
      {items.map((s) => (
        <li
          key={s.title}
          className="flex flex-col gap-4 rounded-[16px] border border-secondary-border bg-background p-5"
        >
          <div className="flex flex-col gap-3">
            <span aria-hidden="true" className="block h-0.5 w-6 rounded-full bg-primary" />
            <p className="flex items-baseline gap-1 text-foreground">
              <span className="text-[28px] leading-8 font-medium tracking-[-0.7px] tabular-nums">{s.value}</span>
              {s.unit && (
                <span className="text-[13px] leading-4 font-semibold text-blue-200 in-data-[theme=inverse]:text-primary">
                  {s.unit}
                </span>
              )}
            </p>
          </div>
          <div className="flex flex-col gap-1 border-t border-secondary-border pt-4">
            <p className="text-sm leading-[19px] font-semibold tracking-[-0.14px]">{s.title}</p>
            <p className="text-[13px] leading-[18px] font-medium tracking-[-0.13px] text-foreground-secondary">
              {s.description}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
