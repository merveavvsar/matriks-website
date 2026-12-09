import { ChevronRight } from "lucide-react";
import { blogCategory, blogPath, isoDate, type BlogPost, type BlogTone } from "@/lib/blog";
import { cn } from "@/lib/utils";

// Blog sayfaları (Matriks Blog ve blog detayı) için ortak parçalar. "use client" yok: hem istemci bileşeni (BlogPage)
// hem sunucu bileşeni (blog detayı) kullanıyor.

/** Sayfa alanı: ortalı 1232px (haber sayfalarıyla aynı) */
export const blogContainerClass = "mx-auto w-full max-w-[calc(1232px+2*var(--container-padding))] px-(--container-padding)";

/** Rozet tonları (Figma "Haber/Kategori rozeti" 6159:1702; lib/news'teki rozetlerle aynı renkler) */
const TONE_CLASS: Record<BlogTone, string> = {
  warning: "bg-(--color-orange-500-a10) text-warning",
  primary: "bg-(--color-blue-600-a10) text-primary",
  error: "bg-(--color-red-500-a10) text-error",
  success: "bg-(--color-green-500-a10) text-success",
  gold: "bg-(--color-gold-400-a10) text-(--color-gold-700)",
};

/** Kategori rozeti: 4px köşe, 4px yan / 2px dikey boşluk, %10–15 zeminli; 13/16 Geist Mono */
export function CategoryBadge({ category, className }: { category: string; className?: string }) {
  const c = blogCategory(category);
  return (
    <span
      className={cn(
        "inline-flex rounded-[4px] px-1 py-0.5 font-mono text-[13px] leading-4 whitespace-nowrap",
        TONE_CLASS[c.tone],
        className
      )}
    >
      {c.label}
    </span>
  );
}

/** Tarih (Figma "Künye" 6445:3): 12/14 Geist Mono, ikincil renk */
export function PostDate({ date, className }: { date: string; className?: string }) {
  return (
    <time
      dateTime={isoDate(date)}
      className={cn("font-mono text-xs leading-[14px] text-foreground-secondary tabular-nums", className)}
    >
      {date}
    </time>
  );
}

/** Görsel kutusu: kapak, köşe yuvarlak; hover'da hafif büyür (kartın group'u ile) */
export function PostThumb({ src, alt = "", className }: { src: string; alt?: string; className?: string }) {
  return (
    <span className={cn("relative block shrink-0 overflow-hidden bg-background-muted", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="absolute inset-0 size-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
      />
    </span>
  );
}

/** Bölüm başlığı (Figma "Haber/Bölüm başlığı" 6159:1712): 20/26 SemiBold ve karşısında isteğe bağlı "Tümünü gör" */
export function BlogSectionHeader({ id, title, link }: { id: string; title: string; link?: { label: string; href: string } }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
      <h2 id={id} className="text-xl leading-[26px] font-semibold tracking-[-1px] text-foreground">
        {title}
      </h2>
      {link && (
        <a
          href={link.href}
          className="inline-flex shrink-0 items-center gap-1 text-sm leading-[19px] font-semibold tracking-[-0.14px] text-primary transition-opacity hover:opacity-80"
        >
          {link.label}
          <ChevronRight aria-hidden="true" strokeWidth={1.75} className="size-5" />
        </a>
      )}
    </div>
  );
}

/**
 * Yazı kartı (Figma "Blog/Yazı kartı", 6454:860): 1px çerçeve (Secondary Border), 24px köşe, 12px iç boşluk; 222px
 * görsel (16px köşe); altında 20px üst / 8px yan-alt boşluklu içerik: kategori rozeti + 8px yanında tarih, 12px altında
 * 1px ayırıcı, başlık (18/24 SemiBold) ve özet (14/19, ikincil); aralarında 12px
 */
export function PostCard({ post, className }: { post: BlogPost; className?: string }) {
  return (
    <a
      href={blogPath(post.slug)}
      className={cn(
        "group flex h-full flex-col rounded-[24px] border border-secondary-border bg-background p-3 transition-colors hover:border-primary-border",
        className
      )}
    >
      <PostThumb src={post.image} className="h-[222px] w-full rounded-[16px]" />
      <span className="flex flex-col gap-3 px-2 pt-5 pb-2">
        <span className="flex flex-wrap items-center gap-2">
          <CategoryBadge category={post.category} />
          <PostDate date={post.date} />
        </span>
        <span aria-hidden="true" className="h-px w-full bg-secondary-border" />
        <span className="text-lg leading-6 font-semibold tracking-[-0.18px] text-foreground transition-colors group-hover:text-foreground-secondary">
          {post.title}
        </span>
        <span className="line-clamp-4 text-sm leading-[19px] tracking-[-0.14px] text-foreground-secondary">
          {post.summary}
        </span>
      </span>
    </a>
  );
}

/**
 * Popüler içerikler kartı (Figma "Popüler yazılar" 6446:419 / detayda 6449:690): beyaz zemin, 1px çerçeve, 24px köşe,
 * 24px dikey / 20px yan boşluk; başlık (16/25 SemiBold), 16px altında satırlar (Figma "Blog/Popüler satır"): 88px
 * görsel (14px köşe) ve 16px yanında kategori (12/14 Geist Mono Medium, büyük harf, ana renk) · tarih (12/14 Geist
 * Mono), 6px altında başlık (15/23 SemiBold); satırlar arasında 1px ayırıcı (16px boşlukla)
 */
export function PopularCard({
  posts,
  title = "Popüler içerikler",
  className,
}: {
  posts: BlogPost[];
  title?: string;
  className?: string;
}) {
  return (
    <aside
      aria-labelledby="populer-icerikler"
      className={cn("flex flex-col rounded-[24px] border border-secondary-border bg-background px-5 py-6", className)}
    >
      <h2 id="populer-icerikler" className="text-base leading-[25px] font-semibold tracking-[-0.16px] text-foreground">
        {title}
      </h2>
      <ul className="mt-4 flex flex-1 flex-col justify-between">
        {posts.map((p) => (
          <li key={p.slug} className="border-b border-secondary-border py-4 first:pt-0 last:border-b-0 last:pb-0">
            <a href={blogPath(p.slug)} className="group flex items-center gap-4">
              <PostThumb src={p.image} className="size-[88px] rounded-[14px]" />
              <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                <span className="flex flex-wrap gap-x-1.5 font-mono text-xs leading-[14px]">
                  <span className="font-medium text-primary uppercase">
                    {blogCategory(p.category).label.toLocaleUpperCase("tr-TR")}
                  </span>
                  <PostDate date={p.date} />
                </span>
                <span className="line-clamp-2 text-[15px] leading-[23px] font-semibold tracking-[-0.15px] text-foreground transition-colors group-hover:text-foreground-secondary">
                  {p.title}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
