"use client";

import { useMemo, useRef, useState } from "react";
import { MarketBreadcrumb } from "@/components/markets/market-breadcrumb";
import { BlogPagination } from "@/components/egitim/blog/blog-pagination";
import { BlogSearch } from "@/components/egitim/blog/blog-search";
import {
  BlogSectionHeader,
  CategoryBadge,
  PopularCard,
  PostCard,
  PostDate,
  blogContainerClass,
} from "@/components/egitim/blog/blog-ui";
import { YearSelect, type YearOption } from "@/components/egitim/blog/year-select";
import { PillTabs } from "@/components/shared/pill-tabs";
import { BLOG_CATEGORIES, blogPath, postYear, type BlogPost } from "@/lib/blog";

/** Son yazılar ızgarasında sayfa başına yazı (Figma: 3 × 3) */
const PER_PAGE = 9;

const TABS = [{ label: "Tümü" }, ...BLOG_CATEGORIES.map((c) => ({ label: c.label }))];

/**
 * Öne çıkan yazı (Figma "Öne çıkan yazı" 6446:406): tam görsel kart (24px köşe), üstten %25'ten itibaren siyaha (%85)
 * inen gradyan; altta 40px boşlukla kategori rozeti, başlık (35/44 SemiBold), açıklama (18/24, ikincil) ve tarih;
 * aralarında 16px. Görselin üstünde olduğu için koyu tema renkleri (data-theme="default")
 */
function FeaturedPost({ post }: { post: BlogPost }) {
  return (
    <a
      href={blogPath(post.slug)}
      data-theme="default"
      className="group relative isolate flex min-h-[420px] flex-col justify-end gap-4 overflow-hidden rounded-[24px] bg-background p-6 text-foreground sm:p-10 lg:min-h-[542px]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={post.image}
        alt=""
        className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
      />
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-black/0 from-25% to-black/85" />
      <CategoryBadge category={post.category} className="self-start" />
      <span className="max-w-[700px] text-[28px] leading-9 font-semibold tracking-[-0.8px] text-foreground sm:text-[35px] sm:leading-[44px] sm:tracking-[-1px]">
        {post.title}
      </span>
      <span className="max-w-[640px] text-base leading-6 tracking-[-0.16px] text-foreground-secondary sm:text-lg sm:tracking-[-0.18px]">
        {post.summary}
      </span>
      <PostDate date={post.date} />
    </a>
  );
}

/**
 * Matriks Blog sayfası (Figma "Section: Blog" 6446:351): kırıntı menü (ev / Eğitim / Blog), 40px altında başlık
 * (35/44 SemiBold) + açıklama (15/23, ikincil; aralarında 8px) ve karşısında yıl süzgeci + arama (aralarında 12px);
 * 40px altında kategori sekmeleri, 40px altında öne çıkan yazı + Popüler içerikler (aralarında 24px), 40px altında
 * "Son yazılar" (24px altında 3 sütunlu ızgara, kartlar arası 24px) ve 48px altında sayfalama; altta 80px boşluk.
 * Sekmeler ve yıl süzgeci Son yazılar ızgarasını süzer (istemci tarafında); süzgeç değişince 1. sayfaya döner
 */
export function BlogPage({
  featured,
  popular,
  posts,
}: {
  featured: BlogPost;
  popular: BlogPost[];
  /** Son yazılar (yeniden eskiye; öne çıkan yazı hariç) */
  posts: BlogPost[];
}) {
  const [tab, setTab] = useState(0);
  const [year, setYear] = useState("");
  const [page, setPage] = useState(1);
  const gridRef = useRef<HTMLElement>(null);

  const years: YearOption[] = useMemo(
    () => [
      { value: "", label: "Tüm yıllar" },
      ...[...new Set([featured, ...posts].map(postYear))]
        .sort((a, b) => b.localeCompare(a))
        .map((y) => ({ value: y, label: y })),
    ],
    [featured, posts]
  );

  const filtered = useMemo(() => {
    const category = tab > 0 ? BLOG_CATEGORIES[tab - 1].key : null;
    return posts.filter((p) => (!category || p.category === category) && (!year || postYear(p) === year));
  }, [posts, tab, year]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = Math.min(page, totalPages);
  const visible = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  const goTo = (p: number) => {
    setPage(p);
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className={`${blogContainerClass} pt-[calc(var(--nav-height)+32px)] pb-20`}>
      <MarketBreadcrumb plain items={[{ label: "Eğitim" }, { label: "Blog" }]} />

      {/* Başlık (Figma "Header" 6446:368) */}
      <header className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <div className="min-w-0 max-w-[620px]">
          <h1 className="text-[35px] leading-[44px] font-semibold tracking-[-1px] text-foreground">Matriks Blog</h1>
          <p className="mt-2 text-[15px] leading-[23px] tracking-[-0.15px] text-foreground-secondary">
            Piyasaları daha iyi anlamak için ihtiyacınız olan her şey: teknik ve temel analiz rehberleri, yatırım
            stratejileri ve Matriks platformlarına dair ipuçları.
          </p>
        </div>
        {/* Sağ grup (Figma "Arama ve tarih" 6454:851): yıl süzgeci + 12px yanında arama */}
        <div className="flex shrink-0 items-center gap-3">
          <YearSelect
            options={years}
            value={year}
            onChange={(y) => {
              setYear(y);
              setPage(1);
            }}
          />
          <BlogSearch posts={[featured, ...posts]} />
        </div>
      </header>

      {/* Kategori sekmeleri (Figma 6442:34122): sitedeki hap sekmeler; Figma'da 44px yüksek ve seçili olmayanlar ana
          renkte */}
      <PillTabs
        label="Blog kategorileri"
        tabs={TABS}
        active={tab}
        onSelect={(i) => {
          setTab(i);
          setPage(1);
        }}
        className="mt-10 [&>button]:h-11 [&>button[aria-selected=false]]:text-foreground"
      />

      {/* Öne çıkanlar (Figma 6446:405): 828px öne çıkan yazı + 24px yanında 380px Popüler içerikler */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
        <FeaturedPost post={featured} />
        <PopularCard posts={popular} />
      </div>

      {/* Son yazılar (Figma 6447:405) */}
      <section ref={gridRef} aria-labelledby="son-yazilar" className="mt-10 scroll-mt-[calc(var(--nav-offset)+24px)]">
        <BlogSectionHeader id="son-yazilar" title="Son yazılar" />
        {visible.length ? (
          <ul className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((p) => (
              <li key={p.slug} className="min-w-0">
                <PostCard post={p} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-6 rounded-[24px] border border-secondary-border px-6 py-16 text-center text-sm text-foreground-muted">
            Bu süzgece uygun yazı bulunamadı.
          </p>
        )}
        <BlogPagination page={current} total={totalPages} onChange={goTo} className="mt-12" />
      </section>
    </div>
  );
}
