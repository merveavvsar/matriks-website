import { ChevronRight, Play } from "lucide-react";
import { cn } from "@/lib/utils";

// Kaynak türü → etiket rengi (token renkleri)
const TYPES = {
  blog: { label: "Blog", className: "text-orange-700" },
  egitim: { label: "Eğitim", className: "text-primary" },
  youtube: { label: "YouTube", className: "text-red-600" },
} as const;

export type ResourceItem = {
  id: string;
  type: keyof typeof TYPES;
  title: string;
  description: string;
  href: string;
  /** Görsel; yoksa yer tutucu (hero görselinin farklı bir kesiti) */
  src?: string;
  /** Görselin kırpma noktası (ör. "0% 50%"); yer tutucuda yakınlaştırılacak nokta */
  focus?: string;
  /** YouTube videoları için süre etiketi */
  duration?: string;
  external?: boolean;
};

type ResourcesSectionProps = {
  id?: string;
  title: string;
  description?: string;
  /** Başlığın sağındaki link (varsa alt metin yerine gösterilir) */
  action?: { label: string; href: string };
  items: ResourceItem[];
  className?: string;
};

export function ResourcesSection({ id, title, description, action, items, className }: ResourcesSectionProps) {
  return (
    <section id={id} data-theme="inverse" className={cn("bg-background text-foreground", className)}>
      <div className="mx-auto w-full max-w-[1280px] px-(--container-padding)">
        {/* Bireysel / Kurumsal Çözümler ile aynı başlık yerleşimi */}
        {/* Başlık solda; sağda link ya da alt metin */}
        <div className="mb-12 grid items-center gap-4 md:mb-16 lg:grid-cols-12 lg:gap-5">
          <h2 className="text-[44px] leading-[1.1] text-foreground lg:col-span-7">{title}</h2>
          {action ? (
            // Yazı + chevron
            <a
              href={action.href}
              className="group inline-flex items-center gap-1 justify-self-start text-[15px] leading-6 font-semibold text-strong lg:col-span-5 lg:justify-self-end"
            >
              {action.label}
              <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          ) : (
            description && (
              <p className="w-full max-w-[420px] text-[15px] leading-relaxed text-foreground-secondary lg:col-span-5 lg:justify-self-end">
                {description}
              </p>
            )
          )}
        </div>

        <ul className="grid gap-x-5 gap-y-12 md:grid-cols-3">
          {items.map((item) => {
            const type = TYPES[item.type];
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  {...(item.external && { target: "_blank", rel: "noopener noreferrer" })}
                  className="group block"
                >
                  <div className="relative aspect-3/2 overflow-hidden rounded-[12px] bg-background-muted">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.src ?? "/images/hero/layer-1.webp"}
                      alt=""
                      loading="lazy"
                      className={cn(
                        "absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none",
                        // Yer tutucu: aynı fotoğrafın farklı bir noktasına yakınlaşıp hafif bulanıklaştırıyoruz
                        !item.src && "scale-[2.4] blur-[2px] group-hover:scale-[2.5]"
                      )}
                      // Gerçek görselde `focus` kırpma noktası (object-position), yer tutucuda yakınlaşma noktası
                      style={item.src ? { objectPosition: item.focus } : { transformOrigin: item.focus ?? "50% 50%" }}
                    />
                    {item.type === "youtube" && (
                      <>
                        <span className="absolute inset-0 grid place-items-center">
                          <span className="grid size-14 place-items-center rounded-full bg-white/90 text-grey-1100 shadow-[0_8px_24px_-8px] shadow-grey-1100/50 transition-transform duration-300 group-hover:scale-105">
                            <Play className="ml-0.5 size-5 fill-current" strokeWidth={0} />
                          </span>
                        </span>
                        {item.duration && (
                          <span className="absolute right-3 bottom-3 rounded-md bg-grey-1100/70 px-2 py-0.5 font-mono text-[11px] text-white">
                            {item.duration}
                          </span>
                        )}
                      </>
                    )}
                  </div>

                  <p className={cn("mt-6 font-heading text-[15px] leading-5", type.className)}>
                    {type.label}
                  </p>
                  <h3 className="mt-3 font-sans text-[20px] leading-[1.35] font-medium text-foreground transition-colors group-hover:text-strong">
                    {item.title}
                  </h3>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
