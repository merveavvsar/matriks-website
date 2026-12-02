import { SYMBOL_ICONS } from "@/lib/symbol-icons";
import { cn } from "@/lib/utils";

/** Sembol logosu (Figma'dan) ya da baş harfler (zemin rengi className ile verilir) */
export function SymbolAvatar({ symbol, className }: { symbol: string; className?: string }) {
  const icon = SYMBOL_ICONS[symbol];
  return icon ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={icon} alt="" className={cn("shrink-0 rounded-full", className)} />
  ) : (
    <span
      aria-hidden="true"
      className={cn(
        "grid shrink-0 place-items-center rounded-full bg-background text-[12px] font-semibold tracking-wide text-foreground",
        className
      )}
    >
      {symbol.slice(0, 2)}
    </span>
  );
}
