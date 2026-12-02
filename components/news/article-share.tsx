"use client";

import { useEffect, useState } from "react";
import { Check, Link2 } from "lucide-react";
import { LinkedIn, WhatsApp, X } from "@/components/layout/social-icons";
import { cn } from "@/lib/utils";

const buttonClass =
  "inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border border-primary-border px-3.5 text-[13px] leading-[18px] font-medium tracking-[-0.13px] whitespace-nowrap text-foreground transition-colors hover:bg-background-muted";

/** Haberi paylaş (içerikteki sıra: X, LinkedIn, WhatsApp, bağlantıyı kopyala): 36px çerçeveli hap butonlar (13/18
 *  Medium, 16px ikon; aralarında 8px). Paylaşım adresleri sayfa yüklenince tarayıcıdaki adresten kurulur */
export function ArticleShare({ title, className }: { title: string; className?: string }) {
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => setUrl(window.location.href), []);

  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const targets = [
    { label: "X'te paylaş", Icon: X, href: `https://x.com/intent/post?text=${t}&url=${u}`, icon: "size-3.5" },
    { label: "LinkedIn", Icon: LinkedIn, href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, icon: "size-4" },
    { label: "WhatsApp", Icon: WhatsApp, href: `https://wa.me/?text=${t}%20${u}`, icon: "size-4" },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Pano izni yok
    }
  };

  return (
    <div role="group" aria-label="Haberi paylaş" className={cn("flex flex-wrap gap-2", className)}>
      {targets.map(({ label, Icon, href, icon }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={buttonClass}>
          <Icon className={icon} />
          {label}
        </a>
      ))}
      <button type="button" onClick={copy} className={buttonClass}>
        {copied ? (
          <Check aria-hidden="true" strokeWidth={1.75} className="size-4 text-success" />
        ) : (
          <Link2 aria-hidden="true" strokeWidth={1.75} className="size-4" />
        )}
        <span aria-live="polite">{copied ? "Bağlantı kopyalandı" : "Bağlantıyı kopyala"}</span>
      </button>
    </div>
  );
}
