import { ArrowUpRight, FileText } from "lucide-react";
import { irDocUrl, type IrDocGroup } from "@/lib/yatirimci-iliskileri";

/**
 * Belge listesi (Faaliyet raporları, Mali tablolar, Sorumluluk beyanları …): yıllara göre gruplar, yeniden eskiye.
 * Yıl başlığı 17/22 SemiBold; 16px altında belge satırları, masaüstünde iki sütun (12px boşluk); gruplar arası 40px.
 * Satır haber detayındaki "Ekler" satırının dili (components/news/news-article.tsx): 1px çerçeve, 16px köşe, 16px iç
 * boşluk; 40px soluk dairede dosya ikonu, belge adı (14/19 SemiBold) ve tarih · PDF (13/16 Geist Mono, soluk); sağda
 * arrow-up-right. Satırın tamamı bağlantı, PDF yeni sekmede açılır; hover'da çerçeve Primary Border. Hareket yok.
 * Adresi olmayan belge (mevcut sitede kırık) pasif: soluk, "Belge hazırlanıyor". Grup başlığı yıl ya da kısa ad
 * (Kurumsal yönetim: "2022 · Bedelsiz pay"); boş başlıklı grup başlıksız listelenir (Politikalar)
 */
const groupId = (label: string, i: number) =>
  `grup-${i}-${label.toLocaleLowerCase("tr").replace(/[^a-z0-9ğüşıöç]+/g, "-")}`;

export function IrDocList({ groups }: { groups: IrDocGroup[] }) {
  return (
    <div className="flex flex-col gap-10">
      {groups.map((g, i) => (
        <section
          key={`${i}-${g.year}`}
          aria-labelledby={g.year ? groupId(g.year, i) : undefined}
        >
          {g.year && (
            <h2
              id={groupId(g.year, i)}
              className="text-[17px] leading-[22px] font-semibold tracking-[-0.17px] text-foreground tabular-nums"
            >
              {g.year}
            </h2>
          )}
          <ul
            className={
              g.year
                ? "mt-4 grid gap-3 md:grid-cols-2"
                : "grid gap-3 md:grid-cols-2"
            }
          >
            {g.docs.map((d) => {
              const meta = [d.date, "PDF"].filter(Boolean).join(" · ");
              const body = (
                <>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-background-muted text-foreground-secondary">
                    <FileText
                      aria-hidden="true"
                      strokeWidth={1.75}
                      className="size-[18px]"
                    />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="text-sm leading-[19px] font-semibold tracking-[-0.14px] text-foreground">
                      {d.title}
                    </span>
                    <span className="font-mono text-[13px] leading-4 text-foreground-muted">
                      {d.href ? meta : [d.date, "Belge hazırlanıyor"].filter(Boolean).join(" · ")}
                    </span>
                  </span>
                </>
              );
              return (
                <li key={`${d.title}-${d.date}`}>
                  {d.href ? (
                    <a
                      href={irDocUrl(d.href)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${d.title}${d.date ? ` ${d.date}` : ""} (PDF, yeni sekmede açılır)`}
                      className="group flex items-center gap-3 rounded-[16px] border border-secondary-border p-4 transition-colors hover:border-primary-border"
                    >
                      {body}
                      <ArrowUpRight
                        aria-hidden="true"
                        strokeWidth={1.75}
                        className="size-5 shrink-0 text-foreground-muted transition-colors group-hover:text-foreground"
                      />
                    </a>
                  ) : (
                    <div className="flex items-center gap-3 rounded-[16px] border border-secondary-border p-4 opacity-60">
                      {body}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
