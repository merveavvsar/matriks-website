"use client";

import { useMemo, useRef, useState } from "react";
import { MarketBreadcrumb } from "@/components/markets/market-breadcrumb";
import { PillTabs } from "@/components/shared/pill-tabs";
import { Pagination } from "@/components/egitim/videolar/pagination";
import { SortDropdown } from "@/components/egitim/videolar/sort-dropdown";
import { containerClass, FeaturedVideo, PopularVideos, VideoCard } from "@/components/egitim/videolar/video-ui";
import { VideoSearch } from "@/components/egitim/videolar/video-search";
import {
  allVideos,
  dateKey,
  popularVideos,
  VIDEO_PRODUCTS,
  videoFullTitle,
  videoPath,
  type VideoProductKey,
} from "@/lib/videolar";
import { cn } from "@/lib/utils";

const ALL = "Tümü";
const SORTS = ["En yeni", "En eski"] as const;
/** Izgarada sayfa başına video (Figma: 3 × 3) */
const PER_PAGE = 9;

/**
 * Eğitici videolar (Figma "Eğitim / Eğitici Videolar" 6544:929, "Section: Eğitici videolar" 6544:932; açık tema).
 * Sırayla: kırıntı menü, 40px altında başlık + açıklama (karşısında sıralama ve arama), 40px altında ürün sekmeleri,
 * 40px altında öne çıkan video + En çok izlenenler, 40px altında "Videolar" ızgarası (3 sütun, 24px aralık) ve
 * sayfalama. Ürün sekmesi öne çıkanları ve ızgarayı süzer; sıralama ızgaraya uygulanır (öne çıkan hep en yeni bölüm).
 */
export function VideosPage() {
  const [product, setProduct] = useState<VideoProductKey | null>(null);
  const [sort, setSort] = useState<(typeof SORTS)[number]>("En yeni");
  const [page, setPage] = useState(1);
  const gridRef = useRef<HTMLElement>(null);

  const tabs = [ALL, ...VIDEO_PRODUCTS.map((p) => p.label)];
  const videos = useMemo(() => allVideos(), []);
  const filtered = useMemo(() => (product ? videos.filter((v) => v.product === product) : videos), [videos, product]);

  // Öne çıkan: süzülen listenin en yeni bölümü (Figma'da "Yeni bölüm" rozetli); ızgarada geri kalanlar
  const featured = filtered[0];
  const rest = useMemo(() => {
    const list = filtered.slice(1);
    return sort === "En yeni" ? list : [...list].sort((a, b) => dateKey(a.date).localeCompare(dateKey(b.date)) || a.episode - b.episode);
  }, [filtered, sort]);
  // En çok izlenenler: seçili ürünün popüler videoları (öne çıkan hariç); yoksa genel liste
  const popular = useMemo(() => {
    const list = popularVideos().filter((v) => (!product || v.product === product) && v !== featured);
    return list.length ? list : popularVideos().slice(0, 4);
  }, [product, featured]);

  const totalPages = Math.max(1, Math.ceil(rest.length / PER_PAGE));
  const current = Math.min(page, totalPages);
  const pageItems = rest.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  const changePage = (p: number) => {
    setPage(p);
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className={cn(containerClass, "pt-[calc(var(--nav-height)+32px)] pb-20")}>
      {/* Kırıntı menü (Figma 6544:933; çerçevesiz): ev / Eğitim / Eğitici videolar. TODO: /egitim sayfası yok; "Eğitim"
          navbar'daki gibi bu sayfaya gider */}
      <MarketBreadcrumb
        plain
        items={[{ label: "Eğitim", href: "/egitim/egitici-videolar" }, { label: "Eğitici videolar" }]}
      />

      {/* Başlık (Figma 6544:934): 35/44 SemiBold, 8px altında açıklama (15/23, ikincil); sağda sıralama ve arama (12px) */}
      <header className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <div className="min-w-0">
          <h1 className="text-[28px] leading-9 font-semibold tracking-[-0.8px] text-foreground md:text-[35px] md:leading-[44px] md:tracking-[-1px]">
            Eğitim Videoları
          </h1>
          <p className="mt-2 text-[15px] leading-[23px] tracking-[-0.15px] text-foreground-secondary">
            İzleyin, öğrenin, uygulayın. Matriks platformları için adım adım eğitim videoları ve kullanım ipuçları.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <SortDropdown
            label="Sıralama"
            options={SORTS}
            value={sort}
            onChange={(s) => {
              setSort(s);
              setPage(1);
            }}
          />
          <VideoSearch items={videos} />
        </div>
      </header>

      {/* Ürün sekmeleri (Figma 6717:2849): sitedeki hap sekmeler, Figma'daki gibi 44px yükseklikte; sığmazsa kayar */}
      <div className="mt-10 flex">
        <PillTabs
          label="Ürünler"
          tabs={tabs.map((label) => ({ label }))}
          active={product ? VIDEO_PRODUCTS.findIndex((p) => p.key === product) + 1 : 0}
          onSelect={(i) => {
            setProduct(i === 0 ? null : VIDEO_PRODUCTS[i - 1].key);
            setPage(1);
          }}
          className="[&>[role=tab]]:h-11"
        />
      </div>

      {featured ? (
        <>
          {/* Öne çıkanlar (Figma 6544:957): 828px öne çıkan video + 24px yanında 380px En çok izlenenler, eşit boyda */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
            <FeaturedVideo key={videoPath(featured)} v={featured} title={videoFullTitle(featured)} />
            <PopularVideos items={popular} />
          </div>

          {/* Videolar (Figma "Tüm bölümler" 6544:973): başlık (20/26 SemiBold), 24px altında 3 sütunlu ızgara (24px
              aralık), 24px altında sayfalama (üstünde 24px) */}
          {rest.length > 0 && (
            <section ref={gridRef} aria-labelledby="videolar" className="mt-10 scroll-mt-[calc(var(--nav-height)+24px)]">
              <h2 id="videolar" className="text-xl leading-[26px] font-semibold tracking-[-1px] text-foreground">
                Videolar
              </h2>
              <ul className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {pageItems.map((v) => (
                  <li key={videoPath(v)} className="min-w-0">
                    <VideoCard v={v} />
                  </li>
                ))}
              </ul>
              <Pagination page={current} total={totalPages} onChange={changePage} className="mt-12" />
            </section>
          )}
        </>
      ) : (
        <p className="mt-10 rounded-[24px] border border-secondary-border py-16 text-center text-sm text-foreground-muted">
          {/* TODO: Matriks Prime ve FX Trader videoları Figma'da yok; veri gelince listelenecek */}
          {tabs[VIDEO_PRODUCTS.findIndex((p) => p.key === product) + 1]} için henüz video eklenmedi.
        </p>
      )}
    </div>
  );
}
