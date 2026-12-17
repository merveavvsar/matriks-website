import { MarketBreadcrumb } from "@/components/markets/market-breadcrumb";
import { VideoPlayer } from "@/components/egitim/videolar/video-player";
import { containerClass } from "@/components/egitim/videolar/video-ui";
import { getProduct, videoFullTitle, type EduVideo } from "@/lib/videolar";
import { cn } from "@/lib/utils";

/**
 * Video detayı (Figma "Eğitim / Eğitici Videolar / Video" 6570:37940, "Section: Eğitici videolar" 6570:37943; açık
 * tema): kırıntı menü (ev / Eğitim / Eğitici videolar / "<ürün> <n>.Bölüm"), 40px altında oynatıcı (1232 × 806), 40px
 * altında başlık (24/30 SemiBold) ve 20px altında açıklama paragrafları (18/24, ikincil); bölüm 80px alt boşlukla biter
 */
export function VideoDetail({ video }: { video: EduVideo }) {
  const title = videoFullTitle(video);
  const paragraphs = video.description ?? [video.summary];
  return (
    <div className={cn(containerClass, "pt-[calc(var(--nav-height)+32px)] pb-20")}>
      <MarketBreadcrumb
        plain
        items={[
          { label: "Eğitim", href: "/egitim/egitici-videolar" },
          { label: "Eğitici videolar", href: "/egitim/egitici-videolar" },
          { label: `${getProduct(video.product).label} ${video.episode}.Bölüm` },
        ]}
      />
      <div className="mt-10">
        <VideoPlayer video={video} title={title} />
      </div>
      <h1 className="mt-10 text-xl leading-[26px] font-semibold tracking-[-0.6px] text-foreground md:text-2xl md:leading-[30px] md:tracking-[-1px]">
        {title}
      </h1>
      <div className="mt-5 flex flex-col gap-5">
        {paragraphs.map((p, i) => (
          <p key={i} className="text-base leading-[23px] tracking-[-0.16px] text-foreground-secondary md:text-lg md:leading-6 md:tracking-[-0.18px]">
            {p}
          </p>
        ))}
      </div>
    </div>
  );
}
