import {
  MarketBreadcrumb,
  type Crumb,
} from "@/components/markets/market-breadcrumb";

/**
 * Yatırımcı ilişkileri sayfa başlığı (kullanıcı isteği, 2026-12-10: hero yok, bilgi sayfası olduğu için sade). Kırıntı
 * menü (sembol detayındaki gibi çerçevesiz; tablet ve üstünde), 24px altında başlık (28/36 SemiBold, −0.8px; telefonda 24/30) ve 8px
 * altında kısa açıklama (16/26, ikincil renk, en çok 640px). Hareket yok
 */
export function IrHeader({
  crumbs,
  title,
  description,
}: {
  crumbs: Crumb[];
  title: string;
  description?: string;
}) {
  return (
    <header>
      {/* Telefonda kırıntı menü yok: bölüm adı hemen üstteki açılır listede, dar ekranda adımlar alt satıra kırılıyordu */}
      <div className="mb-6 hidden md:block">
        <MarketBreadcrumb plain items={crumbs} />
      </div>
      <h1 className="text-2xl leading-[30px] font-semibold tracking-[-0.6px] text-foreground md:text-[28px] md:leading-9 md:tracking-[-0.8px]">
        {title}
      </h1>
      {description && (
        <p className="mt-2 max-w-[640px] text-base leading-[26px] tracking-[-0.16px] text-foreground-secondary">
          {description}
        </p>
      )}
    </header>
  );
}
