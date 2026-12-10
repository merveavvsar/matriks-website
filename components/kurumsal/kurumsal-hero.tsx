"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { kurumsalHero, kurumsalTabs, type KurumsalTab } from "@/lib/kurumsal";
import { cn } from "@/lib/utils";

// Kurumsal sayfalarının (Matriks'e bakış, Basında biz, Kilometre taşları, İletişim) ortak üst alanı: dağ sahnesi, slogan
// ve sayfa sekmeleri. İkisi de app/kurumsal/(sekmeler)/layout.tsx'te; sekmeler arasında gezerken sayfa yeniden yüklenmez, hero ve
// dağ yerinde kalır (başlık animasyonu tekrar oynamaz), yalnızca seçili sekme kayar ve alttaki içerik değişir

// Ana sayfadaki hero girişiyle aynı zamanlama (components/home/hero.tsx)
const TITLE_DELAY = 350;
const WORD_STAGGER = 80;

// Arkada ana sayfa hero'sundaki dağ görseli ekrana sabit durur ve kaydırdıkça zirveye doğru yaklaşır (büyür); metinler
// önünden geçer. Sahnenin içeriği okunurken zemin rengi bir katman dağı koyulaştırır, metin okunur kalır. Hareket
// azaltılmışsa dağ yerinde sabit kalır.
// Dağ ekranın altına değil, sekmelerin hemen altına yerleşir: hero kısa tutulduğu için slogan ile dağ arasında boşluk
// kalmaz. Görselin üst kenarı (gökyüzü) ve alt kenarı zemine erir; uzun ekranlarda alt kenar sert bitmez.
// Sahne bütün sayfayı sarar ama sahnenin sonu sayfanın işaretlediği yerdir (data-scene-end, ör. Matriks'e bakış'ta
// Kısaca Matriks'in bitişi): yaklaşma bu noktaya gelince tamamlanır. Sonraki bölümlerin zemini dolu olduğu için dağ
// onların arkasında kalır. İşaret sayfaya göre ayar da taşıyabilir: data-scene-zoom (yaklaşmanın sonundaki büyüme,
// varsayılan 2.6) ve data-scene-shade="none" (dağı koyulaştıran katman kapalı; Kilometre taşları'nda dağın üstüne çizim
// yapıldığı için).
// Görselin üstünde, onunla birlikte büyüyen boş bir katman var (MOUNTAIN_OVERLAY_ID): sayfa buraya kendi çizimini
// taşıyabilir (createPortal); çizim görselle aynı koordinatlarda kalır (Kilometre taşları'nda dağın çizgi hâli ve yol)
export const MOUNTAIN_OVERLAY_ID = "kurumsal-mountain-overlay";

export function MountainScene({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const pathname = usePathname();
  // Sahnedeki ilerleme (0–1): kaydırma / sahne sonunun ekranın altına geldiği kaydırma miktarı (eskiden sahne öğesinde
  // "end end" ile aynı). Sahne sonu sayfaya göre değiştiği için ölçülür ve kaydırmayla birlikte doğrudan hesaplanır
  const scale = useMotionValue(1);
  const shade = useMotionValue(0);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    let end = 1;
    let zoom = 2.6;
    let shadeOn = true;
    // Zirve görselde yaklaşık %52 yatay, %25 dikey noktada ve dağ sekmelerin altına yerleştiği için ekranın ortasına
    // yakın duruyor. Büyüme tam zirveden yapılır ve görsel yukarı kaydırılmaz: kaydırdıkça zirve yerinde kalır, çevresi
    // büyür; zirveye yaklaşılıyormuş gibi hissedilir. Koyulaştırma ilerlemenin %25–60'ı arasında 0 → 0.55
    const update = () => {
      const p = Math.min(1, Math.max(0, window.scrollY / end));
      scale.set(1 + (zoom - 1) * p);
      shade.set(shadeOn ? Math.min(1, Math.max(0, (p - 0.25) / 0.35)) * 0.55 : 0);
    };
    const measure = () => {
      const marker = root.querySelector<HTMLElement>("[data-scene-end]");
      const bottom = marker ? marker.getBoundingClientRect().top + window.scrollY : root.offsetHeight;
      end = Math.max(1, bottom - window.innerHeight);
      zoom = Number(marker?.dataset.sceneZoom) || 2.6;
      shadeOn = marker?.dataset.sceneShade !== "none";
      update();
    };
    measure();
    // Sekme değişince yeni sayfanın yüksekliği farklı; içerik yüklendikçe (görseller) de değişebilir
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", update);
    };
  }, [pathname, scale, shade]);

  return (
    // overflow-clip: sabit katmanın negatif alt boşluğu sahnenin sonunda bir sonraki bölümün üstüne taşmasın
    // (clip kaydırma kabı oluşturmadığı için sticky çalışmaya devam eder)
    <div ref={ref} className="relative overflow-clip">
      <div aria-hidden="true" className="pointer-events-none sticky top-0 -mb-[100vh] h-screen overflow-hidden">
        <motion.div
          style={reduce ? undefined : { scale }}
          className="absolute inset-x-0 top-[calc(var(--nav-height)+340px)] flex origin-[52%_25%] justify-center md:top-[calc(var(--nav-height)+250px)] lg:top-[calc(var(--nav-height)+230px)]"
        >
          <div className="relative w-full min-w-[900px] shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hero-v3/mountain.jpg"
              alt=""
              width={2065}
              height={631}
              fetchPriority="high"
              className="block h-auto w-full animate-hero-fade select-none mask-y-from-70% mask-y-to-100% motion-reduce:animate-none"
            />
            <div id={MOUNTAIN_OVERLAY_ID} className="absolute inset-0" />
          </div>
        </motion.div>
        <motion.div style={reduce ? undefined : { opacity: shade }} className="absolute inset-0 bg-background opacity-0" />
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

// Hero: zemini şeffaf (arkada dağ sahnesi). Ekran boyunda değil, içeriği kadar yüksek + dağın zirvesinin göründüğü
// pay. Yazı hiyerarşisi IQx hero'su gibi (components/iqx/iqx-hero.tsx): etiket yok; büyük başlık (slogan, 57/62
// SemiBold, iki satır; kelimeler ana sayfa hero'su gibi bulanık ve eğik başlayıp sırayla yerine oturur), 16px altında
// alt metin (16/21 Medium), 32px altında sayfa sekmeleri. Kaydırınca yazı yukarı kayıp soluklaşır.
// Başlık, alt metin ve sekmeler Kariyer düzeninde de kullanılır (app/kariyer/(sekmeler)/layout.tsx); verilmezse Kurumsal.
// align="left": yazı ve sekmeler sola yaslı, 1232px'lik alanda (Kariyer: sağ tarafta kapı sahnesine yer açılır); masaüstünde
// yazı biraz daha aşağıdan başlar
export function KurumsalHero({
  title = kurumsalHero.title,
  subtitle = kurumsalHero.subtitle,
  tabs = kurumsalTabs,
  label = "Kurumsal sayfalar",
  align = "center",
}: {
  title?: string[];
  subtitle?: string;
  tabs?: KurumsalTab[];
  label?: string;
  align?: "center" | "left";
} = {}) {
  const left = align === "left";
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const pathname = usePathname();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const words = title.map((line) => line.split(" "));
  const afterTitle = TITLE_DELAY + words.flat().length * WORD_STAGGER;

  return (
    <section ref={ref} className="relative flex h-[620px] flex-col text-foreground md:h-[620px] lg:h-[min(72vh,700px)] lg:min-h-[600px]">
      <motion.div
        style={reduce ? undefined : { y: textY, opacity: textOpacity }}
        className={cn(
          "mx-auto flex w-full flex-col gap-8 px-(--container-padding) pt-[calc(var(--nav-height)+40px)] md:pt-[calc(var(--nav-height)+64px)]",
          left ? "max-w-[1232px] items-start text-left lg:pt-[calc(var(--nav-height)+140px)] xl:px-0" : "max-w-[1080px] items-center text-center"
        )}
      >
        <div className={cn("flex flex-col gap-4", left ? "items-start" : "items-center")}>
          <h1 className="text-[40px] leading-[44px] font-semibold tracking-[-1px] md:text-[57px] md:leading-[62px]">
            {words.map((line, l) => {
              const offset = words.slice(0, l).reduce((n, prev) => n + prev.length, 0);
              return (
                <span key={l} className="sm:block">
                  {line.map((word, i) => (
                    <span key={i}>
                      <span
                        className="inline-block animate-hero-word motion-reduce:animate-none"
                        style={{ animationDelay: `${TITLE_DELAY + (offset + i) * WORD_STAGGER}ms` }}
                      >
                        {word}
                      </span>
                      {i < line.length - 1 && " "}
                    </span>
                  ))}
                  {l < words.length - 1 && " "}
                </span>
              );
            })}
          </h1>
          <p
            className="max-w-[680px] animate-hero-fade text-[15px] leading-[21px] font-medium tracking-[-0.16px] text-foreground-secondary motion-reduce:animate-none md:text-base"
            style={{ animationDelay: `${afterTitle}ms` }}
          >
            {subtitle}
          </p>
        </div>

        {/* Sayfa sekmeleri: Veri servisleri sayfasındaki ürün sekmeleriyle aynı haplar (seçili ters zemin). Seçili zemin
            sekmeler arasında kayarak yer değiştirir. Sayfa geçişinde (app/kurumsal/(sekmeler)/kurumsal.css) sekmeler ekran
            görüntüsüyle soluklaşmasın diye kendi adlarıyla geçişin dışında tutulur; kayan zemin canlı görünür.
            scroll={false}: sekmeler hero'da olduğundan geçişte sayfa yerinde kalır, içerik sekmelerin altında değişir */}
        <nav
          aria-label={label}
          className="animate-hero-fade motion-reduce:animate-none [view-transition-name:kurumsal-tabs]"
          style={{ animationDelay: `${afterTitle + 150}ms` }}
        >
          <ul className={cn("flex flex-wrap gap-3", left ? "justify-start" : "justify-center")}>
            {tabs.map((tab) => {
              const selected = pathname === tab.href;
              return (
                <li key={tab.href}>
                  <Link
                    href={tab.href}
                    scroll={false}
                    aria-current={selected ? "page" : undefined}
                    className={cn(
                      "relative inline-flex h-[35px] items-center rounded-full border px-[22px] text-sm leading-[19px] font-medium tracking-[-0.14px] whitespace-nowrap transition-colors duration-300",
                      selected
                        ? "border-transparent text-foreground-inverted"
                        : "border-primary-border text-foreground-dimmed hover:text-foreground-secondary"
                    )}
                  >
                    {selected && (
                      <motion.span
                        layoutId="kurumsal-tab"
                        aria-hidden="true"
                        className="absolute -inset-px rounded-full bg-background-inverse"
                        transition={reduce ? { duration: 0 } : { type: "spring", bounce: 0.15, duration: 0.5 }}
                      />
                    )}
                    <span className="relative">{tab.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </motion.div>
    </section>
  );
}
