import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { VideoDetail } from "@/components/egitim/videolar/video-detail";
import { YouTubeBand } from "@/components/egitim/videolar/video-ui";
import { getVideo, isoDate, videoFullTitle, videoPath, videoSlugs } from "@/lib/videolar";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return videoSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const v = getVideo((await params).slug);
  if (!v) return {};
  const title = videoFullTitle(v);
  return {
    title: `${title} — Matriks Eğitim`,
    description: v.summary,
    alternates: { canonical: videoPath(v) },
    openGraph: { type: "video.episode", title, description: v.summary, images: [v.image] },
  };
}

/** "54:10" / "1:02:37" → ISO 8601 süre ("PT54M10S" / "PT1H2M37S") */
const isoDuration = (d: string) => {
  const [s = 0, m = 0, h = 0] = d.split(":").map(Number).reverse();
  return `PT${h ? `${h}H` : ""}${m}M${s}S`;
};

// Video detayı (/egitim/egitici-videolar/[slug]; Figma 6570:37940): liste sayfasıyla aynı açık tema; altta koyu YouTube
// kanalı bandı (Figma 6570:37996, bu sayfaya özel metin)
export default async function EgiticiVideoPage({ params }: { params: Promise<Params> }) {
  const v = getVideo((await params).slug);
  if (!v) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: videoFullTitle(v),
    description: v.summary,
    thumbnailUrl: [v.image],
    uploadDate: isoDate(v.date),
    duration: isoDuration(v.duration),
    ...(v.youtubeId ? { embedUrl: `https://www.youtube-nocookie.com/embed/${v.youtubeId}` } : {}),
  };

  return (
    <>
      <Navbar />
      <main data-theme="inverse" className="bg-background text-foreground">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <VideoDetail video={v} />
        <YouTubeBand
          title="Canlı yayın eğitimlerini kaçırmayın"
          description="MatriksIQ Kullanıcı Eğitimleri her hafta canlı yayında. Kanala abone olun, yeni bölümlerden ilk siz haberdar olun."
        />
      </main>
      <Footer />
    </>
  );
}
