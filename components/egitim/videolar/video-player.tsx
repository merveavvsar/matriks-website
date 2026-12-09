"use client";

import { useState } from "react";
import { Duration, PlayBadge } from "@/components/egitim/videolar/video-ui";
import type { EduVideo } from "@/lib/videolar";

/**
 * Video oynatıcı (Figma "Öne çıkan video" 6570:37959): 1232 × 806, 24px köşe; kapak görseli üzerinde üstten %25'ten
 * itibaren siyaha (%51) geçiş, 80px oynat düğmesi tam ortada (kullanıcı isteği), süre sağ altta (40px içeride, 15/18). Oynat'a
 * basınca YouTube gömülü oynatıcısı (youtube-nocookie, otomatik başlar) aynı kutuda açılır.
 * TODO: Videoların YouTube kimlikleri verilmedi; kimlik yokken düğme pasif (kapak + oynat görünümü)
 */
export function VideoPlayer({ video, title }: { video: EduVideo; title: string }) {
  const [playing, setPlaying] = useState(false);
  const id = video.youtubeId;

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[24px] bg-(--color-grey-1100) md:aspect-[1232/806]">
      {playing && id ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          disabled={!id}
          aria-label={id ? `Videoyu oynat: ${title}` : "Video yakında"}
          title={id ? undefined : "Video yakında"}
          className="group absolute inset-0 cursor-pointer disabled:cursor-default"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={video.image} alt="" className="absolute inset-0 size-full object-cover" />
          <span aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-(--color-black)/0 from-25% to-(--color-black)/50" />
          <PlayBadge
            size="lg"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          />
          <Duration value={video.duration} size="lg" className="right-4 bottom-4 md:right-10 md:bottom-10" />
        </button>
      )}
    </div>
  );
}
