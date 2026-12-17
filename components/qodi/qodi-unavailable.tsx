"use client";

import { useState } from "react";
import Link from "next/link";
import { searchPages, SITE_PAGES } from "@/lib/qodi/site-pages";

const PILL =
  "inline-flex h-9 w-fit cursor-pointer items-center rounded-full bg-background px-4 text-[13px] leading-[18px] font-medium tracking-[-0.13px] transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

/** Qodi'ye ulaşılamadı: sade mesaj, "Tekrar dene" (onRetry; kullanıcı isteği, 2026-12-11) ve "Sayfalarda ara" alternatifi
 *  (sorudaki kelimelerle menüdeki sayfalar) */
export function QodiUnavailable({
  question,
  onLinkClick,
  onRetry,
}: {
  question: string;
  onLinkClick?: () => void;
  onRetry?: () => void;
}) {
  const [searching, setSearching] = useState(false);
  const found = searchPages(question);
  const pages = found.length ? found : SITE_PAGES.slice(0, 5);
  return (
    <div role="alert" className="flex flex-col gap-3">
      <p className="text-sm leading-[21px] tracking-[-0.14px]">
        Qodi’ye şu an ulaşılamıyor. Biraz sonra tekrar deneyin.
      </p>
      {searching ? (
        <ul className="flex flex-col gap-1">
          {pages.map((p) => (
            <li key={p.href}>
              <Link
                href={p.href}
                onClick={onLinkClick}
                className="flex items-baseline justify-between gap-3 rounded-xl px-3 py-2 text-sm leading-5 font-medium tracking-[-0.14px] transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-primary"
              >
                {p.title}
                {p.group && <span className="text-xs leading-4 font-normal text-foreground-muted">{p.group}</span>}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-wrap gap-2">
          {onRetry && (
            <button type="button" onClick={onRetry} className={PILL}>
              Tekrar dene
            </button>
          )}
          <button type="button" onClick={() => setSearching(true)} className={PILL}>
            Sayfalarda ara
          </button>
        </div>
      )}
    </div>
  );
}
