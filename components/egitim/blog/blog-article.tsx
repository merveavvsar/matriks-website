import { Info } from "lucide-react";
import { MarketBreadcrumb } from "@/components/markets/market-breadcrumb";
import { ShareButton } from "@/components/markets/share-button";
import { BlogToc } from "@/components/egitim/blog/blog-toc";
import {
  BlogSectionHeader,
  CategoryBadge,
  PopularCard,
  PostCard,
  PostDate,
  PostThumb,
  blogContainerClass,
} from "@/components/egitim/blog/blog-ui";
import { popularPosts, relatedPosts, type BlogBlock, type BlogPost } from "@/lib/blog";

const paragraphClass = "text-lg leading-6 tracking-[-0.18px] text-foreground-secondary";

/** Gövde parçaları (Figma "Yazı içeriği" 6448:835): paragraf 18/24 (ikincil); numaralı liste (6456:892): 28px daire
 *  (1px Secondary Border, 12/14 Geist Mono Medium "01") ve 14px yanında metin, adımlar arası 14px; yazı içi görsel
 *  (6456:905): 8px üst boşluk, 452px, 20px köşe; bilgi kutusu (6456:917): mavi %10 zemin, 16px köşe, 20px iç boşluk,
 *  20px bilgi ikonu ve 12px yanında başlık (15/23 SemiBold, ana renk) + 6px altında açıklama (14/19) */
function Block({ block: b }: { block: BlogBlock }) {
  switch (b.type) {
    case "p":
      return <p className={paragraphClass}>{b.text}</p>;
    case "ol":
      return (
        <ol className="flex flex-col gap-3.5">
          {b.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3.5">
              <span className="grid size-7 shrink-0 place-items-center rounded-full border border-secondary-border font-mono text-xs leading-[14px] font-medium text-foreground tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className={paragraphClass}>{item}</span>
            </li>
          ))}
        </ol>
      );
    case "img":
      return (
        <figure className="pt-2">
          <PostThumb src={b.src} alt={b.alt} className="aspect-[804/452] w-full rounded-[20px]" />
        </figure>
      );
    case "note":
      return (
        <aside className="flex items-start gap-3 rounded-[16px] bg-(--color-blue-600-a10) p-5">
          <Info aria-hidden="true" strokeWidth={1.75} className="size-5 shrink-0 text-primary" />
          <span className="flex min-w-0 flex-1 flex-col gap-1.5">
            <strong className="text-[15px] leading-[23px] font-semibold tracking-[-0.15px] text-primary">{b.title}</strong>
            <span className="text-sm leading-[19px] tracking-[-0.14px] text-foreground">{b.text}</span>
          </span>
        </aside>
      );
  }
}

/**
 * Blog detayı (Figma "Eğitim / Blog Detay" 6448:523): kırıntı menü (ev / Eğitim / Blog / yazı), 40px altında başlık
 * alanı (6448:796): kategori rozeti + 10px yanında tarih, 20px altında başlık (46/54 SemiBold; telefonda 32/40), 20px
 * altında giriş (18/24, ikincil); karşısında Paylaş butonu. 40px altında 560px kapak görseli (24px köşe), 40px altında
 * 804px metin + 48px yanında 380px sağ kolon (İçindekiler ve Popüler içerikler, aralarında 24px; masaüstünde yapışkan).
 * Bölümler arası 48px; ara başlık 24/30 SemiBold, 20px altında gövde (parçalar arası 16px). Metnin 48px altında koyu
 * uygulama kartı. Altta İlgili yazılar (80px üst, 120px alt boşluk; 3 yazı kartı)
 */
export function BlogArticleView({ post }: { post: BlogPost }) {
  const sections = post.body ?? [];
  const popular = popularPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);
  const related = relatedPosts(post);

  return (
    <>
      <div className={`${blogContainerClass} pt-[calc(var(--nav-height)+32px)]`}>
        <MarketBreadcrumb
          plain
          items={[{ label: "Eğitim" }, { label: "Blog", href: "/egitim/blog" }, { label: post.title }]}
        />

        <article className="mt-10">
          <header className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="flex max-w-[940px] min-w-0 flex-col gap-5">
              <span className="flex flex-wrap items-center gap-2.5">
                <CategoryBadge category={post.category} />
                <PostDate date={post.date} />
              </span>
              <h1 className="text-[32px] leading-10 font-semibold tracking-[-1px] text-foreground md:text-[46px] md:leading-[54px]">
                {post.title}
              </h1>
              <p className="max-w-[860px] text-lg leading-6 tracking-[-0.18px] text-foreground-secondary">
                {post.lead ?? post.summary}
              </p>
            </div>
            <ShareButton title={post.title} className="self-start hover:bg-background-muted" />
          </header>

          {/* Kapak görseli (Figma 6448:831) */}
          <PostThumb
            src={post.cover ?? post.image}
            alt=""
            className="mt-10 aspect-[16/9] w-full rounded-[24px] md:aspect-auto md:h-[560px]"
          />

          {/* Metin + sağ kolon (Figma "Container" 6448:834) */}
          <div className="mt-10 grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,1fr)_380px]">
            <div className="flex min-w-0 flex-col gap-12">
              {sections.length ? (
                sections.map((s) => (
                  <section key={s.id} aria-labelledby={s.id} className="flex flex-col gap-5">
                    <h2
                      id={s.id}
                      className="scroll-mt-[calc(var(--nav-offset)+24px)] text-2xl leading-[30px] font-semibold tracking-[-1px] text-foreground"
                    >
                      {s.title}
                    </h2>
                    <div className="flex flex-col gap-4">
                      {s.blocks.map((b, i) => (
                        <Block key={i} block={b} />
                      ))}
                    </div>
                  </section>
                ))
              ) : (
                // TODO: Yazının tam metni içerik yönetim sisteminden gelecek; şimdilik özet
                <p className={paragraphClass}>{post.summary}</p>
              )}

              {/* Uygulama kartı (Figma 6456:934): koyu (Background Secondary), 24px köşe, 28px iç boşluk; başlık (20/26
                  SemiBold) + 6px altında açıklama (14/19, ikincil); 24px yanında beyaz hap buton (44px) */}
              {post.promo && (
                <aside
                  data-theme="default"
                  className="flex flex-col gap-6 rounded-[24px] bg-background-secondary p-7 text-foreground sm:flex-row sm:items-center"
                >
                  <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                    <strong className="text-xl leading-[26px] font-semibold tracking-[-1px] text-foreground">
                      {post.promo.title}
                    </strong>
                    <span className="text-sm leading-[19px] tracking-[-0.14px] text-foreground-secondary">
                      {post.promo.text}
                    </span>
                  </span>
                  <a
                    href={post.promo.href}
                    className="inline-flex h-11 shrink-0 items-center self-start rounded-full bg-background-inverse px-[22px] text-sm leading-[19px] font-medium tracking-[-0.14px] whitespace-nowrap text-foreground-inverted transition-opacity hover:opacity-85 sm:self-center"
                  >
                    {post.promo.cta}
                  </a>
                </aside>
              )}
            </div>

            {/* Sağ kolon (Figma 6449:672) */}
            <div className="flex flex-col gap-6 lg:sticky lg:top-[calc(var(--nav-offset)+24px)]">
              {sections.length > 1 && <BlogToc items={sections.map(({ id, title }) => ({ id, title }))} className="max-lg:hidden" />}
              <PopularCard posts={popular} className="px-6" />
            </div>
          </div>
        </article>
      </div>

      {/* İlgili yazılar (Figma "Section: İlgili yazılar" 6449:735) */}
      {related.length > 0 && (
        <section aria-labelledby="ilgili-yazilar" className={`${blogContainerClass} pt-20 pb-[120px]`}>
          <BlogSectionHeader id="ilgili-yazilar" title="İlgili yazılar" link={{ label: "Tümünü gör", href: "/egitim/blog" }} />
          <ul className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug} className="min-w-0">
                <PostCard post={p} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
