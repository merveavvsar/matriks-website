import { cn } from "@/lib/utils";

type MarqueeProps = {
  children: React.ReactNode;
  /** Bir turun saniye cinsinden süresi */
  speed?: number;
  /** Öğeler arası boşluk (px) */
  gap?: number;
  className?: string;
};

// İçeriği iki kez yan yana koyup sonsuz döngüde kaydırır; kenarlarda yumuşak geçiş
export function Marquee({ children, speed = 40, gap = 16, className }: MarqueeProps) {
  return (
    <div
      className={cn(
        "group flex overflow-hidden mask-x-from-90% mask-x-to-100%",
        className
      )}
    >
      {[0, 1].map((copy) => (
        <div
          key={copy}
          aria-hidden={copy === 1}
          className="flex shrink-0 animate-marquee items-center group-hover:[animation-play-state:paused] motion-reduce:animate-none"
          style={{ animationDuration: `${speed}s`, gap, paddingRight: gap }}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
