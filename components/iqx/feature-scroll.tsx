"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

/** Başlık parçası. `muted` artık görünümü değiştirmez: başlık tek renk Text Primary (kullanıcı isteği) */
export type TitlePart = { text: string; muted?: boolean };

/** Sağ sütundaki liste satırı: 20px ikon + metin. mask: tek renk ikon yazı rengiyle boyanır; değilse kendi renkleriyle */
export type FeatureListItem = { icon: string; label: string; mask?: boolean };

export type Feature = {
  /** Sol sütunun üstündeki etiket (mavi nokta + Geist Mono) */
  eyebrow: string;
  /** Sol sütundaki başlık (35/44 SemiBold) */
  title: TitlePart[];
  /** Sağ sütun: açıklama (üstte) + liste (altta) ya da QR kodu (üstte) + açıklama (altta). "\n" satır sonu */
  right: { kind: "list"; text: string; items: FeatureListItem[] } | { kind: "qr"; text: string };
  /** Telefon ekranı (277 × 596) */
  screen: string;
  /** Son özellikte: bölüm koyu temaya dönünce telefonda gösterilecek (açık temalı) ekran */
  invertedScreen?: string;
  /** Telefonun kart içindeki dikey konumu (px; Figma'da her adımda farklı) */
  phoneTop: number;
};

const IMG = "/images/iqx/features";

// Figma ölçüleri (5681:78721): içerik 1232 × 550; sol sütun 340, kart 480, sağ sütun 330 (aralarında 41px); adımlar
// arası 300px
const CONTENT_W = 1232;
const PANEL_H = 550;
const STEP = PANEL_H + 300;
// Telefon geçişi (kullanıcı isteği): ekran telefonun içinde sabit; her geçişte eski telefon ekranıyla birlikte aşağı
// kayıp karttan çıkar, yenisi hemen üstünden PHONE_GAP aralıkla yukarıdan gelir (ikisi birlikte, kaydırmayla 1:1).
// Kayma mesafesi iki telefonun Figma'daki konumundan hesaplanır (travel)
const PHONE_GAP = 60;
// Telefon kutusunda çerçevenin üst / alt kenarı (px)
const FRAME_TOP = 79;
const FRAME_BOTTOM = 79 + 619;
/** k → k+1 geçişinde kayma: yeni telefonun çerçeve altı, eskisinin çerçeve üstünün PHONE_GAP üstünden başlar */
const travel = (from: number, to: number) => to + FRAME_BOTTOM - (from + FRAME_TOP) + PHONE_GAP;
// Her adım ortadayken bu kadar kaydırma (px) boyunca yerinde durur; ilk kaydırma oynatmaz, sonraki kaydırma bir
// sonrakine taşır. Geçişte sütunlar ve telefonlar kaydırmayla 1:1 hareket eder
const HOLD = 600;
// Son özellikte (invertedScreen varsa): bekledikten sonra koyu tema alttan yukarı WIPE px boyunca yayılır, ardından
// sahne END_HOLD px daha koyu halde bekler
const WIPE = 700;
const END_HOLD = 300;

const eyebrowClass = "font-mono text-xs leading-[14px] text-foreground-muted";
const titleClass = "text-[35px] leading-[44px] font-semibold tracking-[-1px] text-foreground";
const textClass = "text-sm leading-[19px] font-medium tracking-[-0.14px] whitespace-pre-line text-foreground-secondary";

function Eyebrow({ text }: { text: string }) {
  return (
    <p className="flex items-center gap-[7px]">
      <span aria-hidden="true" className="size-[9px] shrink-0 rounded-full bg-primary" />
      <span className={eyebrowClass}>{text}</span>
    </p>
  );
}

function Title({ parts, className }: { parts: TitlePart[]; className?: string }) {
  return (
    <h3 className={cn(titleClass, className)}>
      {parts.map((p, i) => (
        // Tek renk, Text Primary (kullanıcı isteği; eskiden muted parçalar soluktu)
        <span key={i}>{p.text}</span>
      ))}
    </h3>
  );
}

function List({ items }: { items: FeatureListItem[] }) {
  return (
    <ul className="flex w-full flex-col">
      {items.map((item) => (
        <li
          key={item.label}
          className="flex items-center gap-3 border-b border-secondary-border py-3.5 text-[15px] leading-5 font-medium tracking-[-0.15px] text-foreground last:border-b-0"
        >
          {item.mask ? (
            <span
              aria-hidden="true"
              className="size-5 shrink-0 bg-current mask-contain mask-center mask-no-repeat"
              style={{ maskImage: `url(${item.icon})` }}
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={item.icon} alt="" width={20} height={21} className="block h-[21px] w-5 shrink-0 self-start" />
          )}
          {item.label}
        </li>
      ))}
    </ul>
  );
}

/** QR kodu (Figma "Qr"): beyaz kart (her temada), 24px iç boşluk ve köşe, hafif gölge; 133 × 134 görsel */
function QrCode() {
  return (
    <div className="shrink-0 rounded-[24px] bg-(--color-white) p-6 shadow-[0_1px_3px_rgb(0_0_0/0.1),0_1px_2px_rgb(0_0_0/0.06)]">
      <div className="relative h-[134px] w-[133px] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${IMG}/qr-v2.png`}
          alt="IQx'i indirmek için QR kodu"
          width={141}
          height={139}
          loading="lazy"
          className="absolute top-[-21.48%] left-[-20.38%] h-[138.43%] w-[141.62%] max-w-none"
        />
      </div>
    </div>
  );
}

/** Kart (480 × 550, 24px köşe, arka plan görseli) ve içinde telefonlar: her adımın kendi telefonu (Phone). `pos` yoksa
 *  yalnız ilk telefon yerinde gösterilir */
function PhoneCard({
  phones,
  card,
  pos,
}: {
  phones: { screen: string; top: number }[];
  card: string;
  /** Sürekli adım konumu */
  pos?: MotionValue<number>;
}) {
  return (
    <div className="relative h-[550px] w-[480px] shrink-0 overflow-hidden rounded-[24px] bg-background-muted">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={card}
        alt=""
        width={960}
        height={1098}
        loading="lazy"
        className="pointer-events-none absolute inset-0 size-full object-cover select-none"
      />
      {pos
        ? phones.map((ph, i) => (
            <SlidingPhone
              key={ph.screen}
              index={i}
              pos={pos}
              screen={ph.screen}
              top={ph.top}
              travelIn={i > 0 ? travel(phones[i - 1].top, ph.top) : 0}
              travelOut={i < phones.length - 1 ? travel(ph.top, phones[i + 1].top) : 0}
            />
          ))
        : phones[0] && <Phone screen={phones[0].screen} style={{ top: phones[0].top }} />}
    </div>
  );
}

/** Telefon (480 × 773'lük kutu): gölge (%50), çerçeve (300 × 619) ve ekran (277 × 596, 36px köşe); ekran sabit */
function Phone({ screen, style }: { screen: string; style: React.ComponentProps<typeof motion.div>["style"] }) {
  return (
    <motion.div style={style} className="absolute left-0 h-[773px] w-[480px]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${IMG}/phone-shadow.png`}
        alt=""
        width={2060}
        height={1546}
        loading="lazy"
        className="pointer-events-none absolute top-0 left-[-271px] h-[773px] w-[1030px] max-w-none opacity-50 select-none"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${IMG}/phone-frame.png`}
        alt=""
        width={600}
        height={1238}
        loading="lazy"
        className="pointer-events-none absolute top-[79px] left-[89px] h-[619px] w-[300px] max-w-none select-none"
      />
      <div className="absolute top-[90px] left-[100px] h-[596px] w-[277px] overflow-hidden rounded-[36px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={screen}
          alt=""
          width={831}
          height={1788}
          loading="lazy"
          className="block size-full max-w-none object-cover select-none"
        />
      </div>
    </motion.div>
  );
}

/** Adımın telefonu: kendi adımında Figma'daki konumunda (`top`); geçişte aşağı kayarak kartın dışına çıkar
 *  (travelOut) ya da yukarıdan gelir (travelIn). Kartın dışındayken gizli */
function SlidingPhone({
  screen,
  top,
  index,
  pos,
  travelIn,
  travelOut,
}: {
  screen: string;
  top: number;
  index: number;
  pos: MotionValue<number>;
  travelIn: number;
  travelOut: number;
}) {
  const offset = useTransform(pos, (p) => {
    const d = Math.max(-1, Math.min(1, p - index));
    return d < 0 ? d * travelIn : d * travelOut;
  });
  const visibility = useTransform(pos, (p) => (Math.abs(p - index) < 1 ? "visible" : "hidden"));
  return <Phone screen={screen} style={{ top, y: offset, visibility }} />;
}

/** Sol / sağ sütundaki bir adım (550px, üstte ve altta 16px). Ortadayken tam görünür, uzaklaştıkça soluklaşır */
function Step({
  index,
  pos,
  className,
  children,
}: {
  index: number;
  pos: MotionValue<number>;
  className?: string;
  children: React.ReactNode;
}) {
  const opacity = useTransform(pos, (v) => 1 - 0.85 * Math.min(1, Math.abs(v - index) / 0.6));
  return (
    <motion.div style={{ opacity }} className={cn("flex h-[550px] shrink-0 flex-col py-4", className)}>
      {children}
    </motion.div>
  );
}

/** Masaüstü sahnesi (1232 × 550): sol sütun, kart, sağ sütun. Sütunlar `y` ile birlikte kayar */
function Stage({
  features,
  phones,
  card,
  pos,
  y,
  zoom,
}: {
  features: Feature[];
  phones: { screen: string; top: number }[];
  card: string;
  pos: MotionValue<number>;
  y: MotionValue<number>;
  zoom: number;
}) {
  return (
    <div className="flex h-[550px] w-[1232px] shrink-0 items-start justify-between" style={{ zoom }}>
      <div className="relative z-10 h-full w-[340px] shrink-0">
        <motion.div style={{ y }} className="flex flex-col gap-[300px]">
          {features.map((f, i) => (
            <Step key={i} index={i} pos={pos} className="gap-[45px]">
              <Eyebrow text={f.eyebrow} />
              <Title parts={f.title} />
            </Step>
          ))}
        </motion.div>
      </div>
      <PhoneCard phones={phones} card={card} pos={pos} />
      <div className="relative z-10 h-full w-[330px] shrink-0">
        <motion.div style={{ y }} className="flex flex-col gap-[300px]">
          {features.map((f, i) => (
            <Step key={i} index={i} pos={pos} className="items-start justify-between">
              {f.right.kind === "list" ? (
                <>
                  <p className={textClass}>{f.right.text}</p>
                  <List items={f.right.items} />
                </>
              ) : (
                <>
                  <QrCode />
                  <p className={textClass}>{f.right.text}</p>
                </>
              )}
            </Step>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

// Öne çıkan özellikler (Figma "Section: Öne çıkan özellikler" 5681:78721; koyu son adım 5688:80107): düz Background
// Primary zemin (kullanıcı isteği; Figma'da beyazdan soluğa gradyan). Masaüstünde bölüme gelince sahne ekrana sabitlenir: solda etiket + başlık (340px), ortada
// arka plan görselli kart içinde telefon (480 × 550), sağda açıklama + liste ya da QR kodu + açıklama (330px). Her adım
// ortadayken bir süre bekler (ilk kaydırma oynatmaz), sonra sol ve sağ sütunlar kendi içinde bir sonraki adıma kayar;
// aynı anda telefon ekranıyla birlikte kartın dışına kayar, sıradaki telefon karşı kenardan gelip Figma'daki konumuna
// oturur (her geçişte aşağı yönde).
// Ortadan uzaklaşan adım soluklaşır. Son adımda koyu tema alttan yukarı yayılır (kart görseli koyu, telefonda açık
// temalı ekran). Ekran küçükse içerik orantılı küçülür (zoom). Tablet ve telefonda özellikler alt alta
export function FeatureScroll({
  id,
  eyebrow,
  features,
  className,
}: {
  id?: string;
  /** Bölümün erişilebilir adı (ör. "Öne çıkan özellikler") */
  eyebrow: string;
  features: Feature[];
  className?: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);

  // Kaydırma planı (px): her adımda HOLD kadar bekle, aradaki geçişte sütunlar ekrandaki hareketle aynı mesafe kayar
  const n = features.length;
  const inverted = features[n - 1]?.invertedScreen;
  const move = STEP * zoom;
  const wipe = inverted ? WIPE + END_HOLD : 0;
  const total = n * HOLD + (n - 1) * move + wipe;
  const plan = useRef({ n, move, wipe });
  useEffect(() => {
    plan.current = { n, move, wipe };
  }, [n, move, wipe]);

  // Sahne, bölümün başı ekranın üstüne gelince sabitlenir; ilerleme 0 → 1 kaydırma planı boyunca
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const scrolled = useTransform(scrollYProgress, (p) => {
    const { n, move, wipe } = plan.current;
    return p * (n * HOLD + (n - 1) * move + wipe);
  });
  // Sürekli adım konumu: 0 … n-1 (beklemelerde tam sayı)
  const pos = useTransform(scrolled, (s) => {
    const { n, move } = plan.current;
    const seg = HOLD + move;
    const i = Math.min(n - 1, Math.floor(s / seg));
    if (i === n - 1) return i;
    const within = s - i * seg;
    return i + (within <= HOLD ? 0 : Math.min(1, (within - HOLD) / move));
  });
  const y = useTransform(pos, (p) => -p * STEP);
  // Koyu tema alttan yukarı yayılır: 0 → 1 (son adımdaki bekleme bittikten sonra)
  const dark = useTransform(scrolled, (s) => {
    const { n, move } = plan.current;
    return Math.min(1, Math.max(0, (s - n * HOLD - (n - 1) * move) / WIPE));
  });
  const clipPath = useTransform(dark, (d) => `inset(${(1 - d) * 100}% 0 0 0)`);

  useEffect(() => {
    const measure = () => {
      const root = getComputedStyle(document.documentElement);
      const nav = parseFloat(root.getPropertyValue("--nav-height")) || 64;
      const pad = parseFloat(root.getPropertyValue("--container-padding")) || 40;
      setZoom(Math.min(1, (window.innerHeight - nav - 48) / PANEL_H, (window.innerWidth - 2 * pad) / CONTENT_W));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const phones = features.map((f) => ({ screen: f.screen, top: f.phoneTop }));
  const stage = { features, pos, y, zoom };

  return (
    <section
      id={id}
      aria-label={eyebrow}
      className={cn("bg-background text-foreground", className)}
    >
      {/* Masaüstü: ekran yüksekliğinde sabit sahne; altındaki boşluk kaydırma planı kadar */}
      <div ref={track} className="relative hidden lg:block" style={{ height: `calc(100vh + ${total}px)` }}>
        <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden px-(--container-padding) pt-(--nav-height)">
          <Stage {...stage} phones={phones} card={`${IMG}/card-light.jpg`} />
          {/* Koyu tema katmanı: aynı sahnenin koyu kopyası, alttan yukarı açılır; koyu kart görseli, telefonda açık
              temalı ekran (Figma 5688:80107) */}
          {inverted && (
            <motion.div
              data-theme="default"
              aria-hidden="true"
              style={{ clipPath }}
              className="absolute inset-0 z-20 flex items-center justify-center bg-background px-(--container-padding) pt-(--nav-height) text-foreground"
            >
              <Stage
                {...stage}
                phones={features.map((f, i) => ({
                  screen: (i === n - 1 && f.invertedScreen) || f.screen,
                  top: f.phoneTop,
                }))}
                card={`${IMG}/card-dark.jpg`}
              />
            </motion.div>
          )}
        </div>
      </div>

      {/* Tablet ve telefon: alt alta (QR kodu telefonda anlamsız olduğu için yok); kart %70 boyutunda */}
      <div className="px-(--container-padding) py-20 lg:hidden">
        <ol className="flex flex-col gap-16">
          {features.map((f, i) => (
            <li key={i} className="flex flex-col gap-6">
              <Eyebrow text={f.eyebrow} />
              <Title parts={f.title} className="text-[28px] leading-[34px]" />
              <p className={textClass}>{f.right.text}</p>
              {f.right.kind === "list" && <List items={f.right.items} />}
              <div className="h-[385px] w-[336px] max-w-full self-center overflow-hidden rounded-[17px]">
                <div className="origin-top-left scale-[0.7]">
                  <PhoneCard phones={[{ screen: f.screen, top: f.phoneTop }]} card={`${IMG}/card-light.jpg`} />
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
