"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
};

// 12 sütunlu grid'de masaüstü genişlikleri
const SPANS = {
  4: "lg:col-span-4",
  5: "lg:col-span-5",
  7: "lg:col-span-7",
} as const;

export interface BentoCardProps {
  title: string;
  description: string;
  href?: string;
  /** Masaüstünde 12 sütunun kaçını kaplasın */
  colSpan?: keyof typeof SPANS;
  /** Üzerine gelince ortada çıkan butonun metni */
  cta?: string;
  className?: string;
  /** Kartın alt kısmındaki illüstrasyon; kartın alt kenarından taşabilir */
  children?: React.ReactNode;
}

export function BentoCard({ title, description, href, colSpan = 4, cta = "İncele", className, children }: BentoCardProps) {
  const Wrapper = href ? "a" : "div";
  return (
    <motion.div variants={itemVariants} className={cn("md:col-span-1", SPANS[colSpan], className)}>
      <Wrapper
        {...(href && { href })}
        className="group relative flex h-full min-h-[387px] flex-col overflow-hidden rounded-[28px] bg-background-secondary outline-none lg:h-[387px]"
      >
        {/* Kart içeriği: üzerine gelince bulanıklaşıp soluyor */}
        <div className="flex flex-1 flex-col transition-[filter,opacity] duration-300 group-hover:opacity-60 group-hover:blur-[6px] group-focus-visible:opacity-60 group-focus-visible:blur-[6px] motion-reduce:transition-none">
          <div className="px-6 pt-6">
            {/* Bireysel Ürünler kartlarıyla aynı: başlık Inter 17/24 medium, açıklama Inter 14/22 */}
            <h3 className="font-sans text-[17px] leading-6 font-medium text-foreground">{title}</h3>
            <p className="mt-2 max-w-[440px] text-sm leading-[22px] text-foreground-secondary">{description}</p>
          </div>
          {/* İllüstrasyon */}
          <div aria-hidden="true" className="relative mt-8 flex flex-1 flex-col justify-end px-6">
            {children}
          </div>
        </div>

        {/* Bulanıklığın üzerinde ortada beliren buton (kartın kendisi link olduğu için span) */}
        {href && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
          >
            <span
              className={cn(
                buttonVariants(),
                "translate-y-1 shadow-[0_8px_24px_-8px] shadow-grey-1100/30 transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0"
              )}
            >
              {cta}
              <ChevronRight className="size-4" />
            </span>
          </span>
        )}
      </Wrapper>
    </motion.div>
  );
}
