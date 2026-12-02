"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

// Şirket tanıtımı (Figma "Şirket Hakkında", 5279:9639): 14/19 soluk metin, kapalıyken iki satır (sonu "…"); 4px altında
// mavi "Daha fazla gör" + aşağı ok; tıklayınca metnin tamamı açılır
export function StockAbout({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col items-start gap-1">
      <p
        className={cn(
          "text-sm leading-[19px] tracking-[-0.14px] text-foreground-muted",
          !open && "line-clamp-2"
        )}
      >
        {text}
      </p>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex cursor-pointer items-center gap-1 text-sm leading-[19px] font-semibold tracking-[-0.14px] text-primary transition-opacity hover:opacity-80"
      >
        {open ? "Daha az gör" : "Daha fazla gör"}
        <ChevronDown
          aria-hidden="true"
          strokeWidth={1.75}
          className={cn("size-5 transition-transform duration-200", open && "rotate-180")}
        />
      </button>
    </div>
  );
}
