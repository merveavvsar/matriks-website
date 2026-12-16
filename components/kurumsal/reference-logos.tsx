// Referans projeler (eski sitedeki kaydırmalı logo şeridinin yerine düz ızgara, soluk zeminli kutuda): her proje kendi
// uygulama ikonuyla, beyaz kare zeminli (ikonlar beyaz zeminli 350 × 350 görseller; koyu temada da aynı görünür)
export type ReferenceLogo = { src: string; name: string };

export function ReferenceLogos({ items, caption }: { items: ReferenceLogo[]; caption?: string }) {
  return (
    <div className="flex flex-col gap-4 rounded-[20px] bg-background-muted p-5 md:p-6">
      {caption && (
        <p className="text-sm leading-[19px] font-medium tracking-[-0.14px] text-foreground-secondary">{caption}</p>
      )}
      <ul className="grid grid-cols-4 gap-3 sm:grid-cols-5">
        {items.map((item) => (
          <li key={item.name} className="aspect-square overflow-hidden rounded-[16px] bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.src}
              alt={item.name}
              title={item.name}
              width={350}
              height={350}
              loading="lazy"
              className="size-full object-cover select-none"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
