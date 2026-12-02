"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

// Sayfayı paylaş (Figma 5903:19862): 44px çerçeveli hap buton, 22px yan boşluk, 18px "share" ikonu ve 6px yanında
// 14/19 Medium yazı. Destekleyen cihazlarda sistem paylaşım menüsü, diğerlerinde bağlantıyı kopyalar.
export function ShareButton({ title, className }: { title: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Kullanıcı paylaşımı iptal etti
    }
  };

  return (
    <button
      type="button"
      onClick={share}
      className={cn(
        "inline-flex h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-primary-border px-[22px] text-sm leading-[19px] font-medium tracking-[-0.14px] whitespace-nowrap text-foreground transition-colors hover:bg-background",
        className
      )}
    >
      <svg aria-hidden="true" viewBox="0 0 18 18" fill="none" className="size-[18px] shrink-0">
        <path
          d="M15.75 8.59 8.55 3.83v2.7c-6.3 1.35-6.3 7.65-6.3 7.65s2.7-3.6 6.3-3.15v2.79l7.2-5.22Z"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
      </svg>
      <span aria-live="polite">{copied ? "Bağlantı kopyalandı" : "Paylaş"}</span>
    </button>
  );
}
