// HFT sayfası, "Uçtan uca gecikme karşılaştırması" (eski sitedeki çubuk grafik): üç sistemin uçtan uca gecikmesi yatay
// çubuklarla; çubuk uzunluğu gecikmeyle orantılı (50 µs = tam genişlik). FPGA çubuğu orantılı olarak çok kısa (%0,4), görünsün
// diye en az 6px. Altında eski sitedeki açıklama ve "50×" vurgusu. Değerler ve metinler eski siteden
const ROWS = [
  { label: "Geleneksel CPU", value: "~50 µs", ns: 50_000 },
  { label: "GPU Hızlandırmalı", value: "~10 µs", ns: 10_000 },
  { label: "Matriks Full FPGA", value: "<200 ns", ns: 200, highlight: true },
];
const MAX = 50_000;

export function LatencyComparison() {
  return (
    <figure className="m-0 flex flex-col gap-8 rounded-[16px] bg-background-muted p-6 md:p-8">
      <div className="flex flex-col gap-5">
        {ROWS.map((r) => (
          <div key={r.label} className="flex flex-col gap-2">
            <div className="flex items-baseline justify-between gap-4 text-sm leading-[19px] tracking-[-0.14px]">
              <span className={r.highlight ? "font-semibold text-foreground" : "font-medium text-foreground-secondary"}>
                {r.label}
              </span>
              <span className={r.highlight ? "font-mono font-semibold text-foreground" : "font-mono text-foreground-secondary"}>
                {r.value}
              </span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-background">
              <div
                className={r.highlight ? "h-full rounded-full bg-primary" : "h-full rounded-full bg-foreground-muted"}
                style={{ width: `max(6px, ${(r.ns / MAX) * 100}%)` }}
              />
            </div>
          </div>
        ))}
      </div>
      <figcaption className="text-[13px] leading-[18px] text-foreground-muted">
        Daha kısa çubuk = daha düşük gecikme · Matriks iç test ölçümleri
      </figcaption>
      <div className="flex flex-col gap-4 border-t border-secondary-border pt-6 sm:flex-row sm:items-center sm:gap-8">
        <p className="flex shrink-0 items-baseline gap-2 text-foreground">
          <span className="text-[46px] leading-[54px] font-semibold tracking-[-1px]">50×</span>
          <span className="text-sm leading-[19px] font-medium">kata varan gecikme avantajı</span>
        </p>
        <p className="text-[15px] leading-5 tracking-[-0.15px] text-foreground-secondary">
          Matriks Full FPGA altyapısı, geleneksel sistemlere kıyasla 50 kata varan gecikme avantajı sağlar. Sıfır jitter ile en
          volatil piyasa koşullarında bile tutarlı performans sunar.
        </p>
      </div>
    </figure>
  );
}
