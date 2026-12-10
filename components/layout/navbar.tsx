"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { MarketBar } from "@/components/layout/market-bar";
import { NavMenuPanel } from "@/components/layout/nav-menu-panel";
import { navLinks } from "@/lib/navigation";
import { cn } from "@/lib/utils";

// Menü linki (Figma "Navbar" 5395:38033): 13/18 Inter Medium (harf aralığı -0.13px), ana yazı rengi; yanlarda 10px,
// üstte ve altta 6px; aralarında 4px. Hover'da soluk zemin, tam yuvarlak (kullanıcı isteği; Figma'da 6px köşe). Bir
// menü açıkken diğer linkler sönük (Text Dimmed)
const navItemClass =
  "inline-flex cursor-pointer items-center rounded-full px-2.5 py-1.5 font-sans text-[13px] leading-[18px] font-medium tracking-[-0.13px] text-foreground transition-colors hover:bg-background-muted";
// Sağdaki hap butonlar: 33px (üstte ve altta 7px), yanlarda 14px, tam yuvarlak; 14/19 Inter Medium
const pillClass =
  "inline-flex h-[33px] items-center gap-1.5 rounded-full px-3.5 text-sm leading-[19px] font-medium tracking-[-0.14px] whitespace-nowrap transition-opacity hover:opacity-85";

const menuId = (href: string) => `nav-menu-${href.slice(1)}`;

type NavZone = "dark" | "light";
// Kaydırma yönüne göre görünürlük (kullanıcı isteği): en üstte şerit + navbar, aşağı kaydırınca tamamen gizli, yukarı
// kaydırınca yalnızca navbar satırı (piyasa şeridi yukarıda kalır)
type Reveal = "full" | "compact" | "hidden";
// Yön değişimi için gereken en az kaydırma (küçük titreşimlerde gidip gelmesin)
const REVEAL_TOLERANCE = 6;

// Navbar (Figma "Navbar" 5214:2305; kullanıcı isteği): hero'ların ve Matriks AI bölümünün üzerinde tamamen saydam
// (zemin ve bulanıklık yok); bu bölümler `data-nav-zone="dark" | "light"` ile işaretli, yazılar bölümün rengine göre
// (koyuda beyaz, açıkta koyu). Diğer tüm bölümlerde açık tema: beyaz zemin, kaydırınca altında ince çizgi. Açılır ve
// mobil menü açıkken açık tema (beyaz paneller)
// `overHero`: sayfa işaretli bir hero ile başlıyorsa ilk çizimden itibaren o bölgede başlasın (true = koyu); yoksa önce
// beyaz çizilip sonra saydama geçiyor, tepede bant gibi görünüyordu
// `dark`: koyu temalı sayfalarda (sembol detayı denemesi) saydam bölge dışında da koyu tema (koyu zemin, beyaz yazı)
// `muted`: Piyasalar sayfalarında (liste ve sembol detay dahil; Figma 5918:35979) navbar zemini sayfayla aynı
// (Background Secondary, kullanıcı isteği), Matriks Store beyaz, link hover'ı beyaz. Açılır / mobil menü açıkken beyaz
export function Navbar({
  overHero = false,
  dark = false,
  muted = false,
}: { overHero?: boolean | NavZone; dark?: boolean; muted?: boolean } = {}) {
  const [scrolled, setScrolled] = useState(false);
  // Navbar'ın altındaki saydam bölge (yoksa null: açık tema, beyaz zemin)
  const [zone, setZone] = useState<NavZone | null>(overHero === true ? "dark" : overHero || null);
  const [open, setOpen] = useState(false);
  // Masaüstünde açık olan açılır menü (linkin href'i)
  const [menu, setMenu] = useState<string | null>(null);
  // Mobil menüde açık olan alt liste
  const [mobileMenu, setMobileMenu] = useState<string | null>(null);
  const [reveal, setReveal] = useState<Reveal>("full");
  const headerRef = useRef<HTMLElement>(null);
  // Kaydırma dinleyicisi için güncel değerler
  const revealRef = useRef<Reveal>("full");
  const lockedRef = useRef(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const openMenu = (href: string) => {
    clearTimeout(closeTimer.current);
    setMenu(href);
  };
  // Fare linkten panele geçerken menü kapanmasın diye kısa bir gecikme
  const scheduleClose = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMenu(null), 150);
  };
  const closeMenu = () => {
    clearTimeout(closeTimer.current);
    setMenu(null);
  };

  // Açılır menü: Esc ile ve dışarı tıklayınca kapat
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      closeMenu();
      document.querySelector<HTMLElement>(`[aria-controls="${menuId(menu)}"]`)?.focus();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) closeMenu();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menu]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  // Görünen yükseklik (--nav-offset): yapışkan öğeler (tablo başlıkları) navbar'ın hemen altında dursun
  useEffect(() => {
    document.documentElement.style.setProperty(
      "--nav-offset",
      reveal === "full" ? "var(--nav-height)" : reveal === "compact" ? "calc(var(--nav-height) - var(--ticker-height))" : "0px"
    );
  }, [reveal]);

  // Menü açıkken navbar kaydırmayla gizlenmez
  useEffect(() => {
    lockedRef.current = open || !!menu;
  }, [open, menu]);

  // Kaydırınca alt çizgi; aşağı kaydırınca gizlenir, yukarı kaydırınca yalnızca navbar satırı görünür; navbar'ın
  // ortasındaki çizgi işaretli bir bölgenin içindeyse o bölgenin saydam modu
  useEffect(() => {
    let anchorY = window.scrollY;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      const full = headerRef.current?.offsetHeight ?? 64;

      let nextReveal = revealRef.current;
      if (y <= 8) {
        nextReveal = "full";
        anchorY = y;
      } else if (lockedRef.current) {
        anchorY = y;
      } else if (Math.abs(y - anchorY) >= REVEAL_TOLERANCE) {
        // Aşağı: navbar'ın boyunu geçtikten sonra gizlen; yukarı: yalnızca navbar satırı
        if (y > anchorY) {
          if (y > full) nextReveal = "hidden";
        } else nextReveal = "compact";
        anchorY = y;
      }
      if (nextReveal !== revealRef.current) {
        revealRef.current = nextReveal;
        setReveal(nextReveal);
      }

      // Navbar satırının (64px) ortası; kompakt modda şerit yukarıda olduğu için satır en üstte
      const line = (nextReveal === "full" ? full : 64) - 32;
      let next: NavZone | null = null;
      for (const el of document.querySelectorAll<HTMLElement>("[data-nav-zone]")) {
        const r = el.getBoundingClientRect();
        if (r.top <= line && r.bottom >= line) {
          next = el.dataset.navZone === "light" ? "light" : "dark";
          break;
        }
      }
      setZone(next);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Mobil menü: sayfa kaydırmayı kilitle, Esc ile kapat, masaüstüne geçince kapat
  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add("overflow-hidden");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => e.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onChange);
    return () => {
      document.documentElement.classList.remove("overflow-hidden");
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onChange);
    };
  }, [open]);

  return (
    <>
      {/* Menü açıkken sayfanın üzerinde koyu katman (Overlay, koyu temadaki %50 değeriyle; Figma'daki gibi 6px bulanıklık);
          tıklayınca menü kapanır */}
      <div
        aria-hidden="true"
        data-theme="default"
        className={cn(
          "fixed inset-0 z-99 hidden bg-overlay backdrop-blur-[6px] transition-[opacity,visibility] duration-200 motion-reduce:transition-none lg:block",
          menu ? "visible opacity-100" : "invisible opacity-0"
        )}
      />

      <header
        ref={headerRef}
        // Koyu saydam bölgede koyu tema (beyaz yazı); diğer her durumda açık tema
        data-theme={(zone === "dark" || (dark && !zone)) && !open && !menu ? undefined : "inverse"}
        onFocus={() => {
          // Klavyeyle navbar'a gelinirse gizliyse görünür olsun
          if (revealRef.current !== "hidden") return;
          revealRef.current = "compact";
          setReveal("compact");
        }}
        onBlur={(e) => {
          // Klavyeyle menünün dışına çıkılınca kapat
          if (!e.currentTarget.contains(e.relatedTarget as Node)) closeMenu();
        }}
        className={cn(
          "fixed inset-x-0 top-0 z-100 flex h-(--nav-height) flex-col border-b border-transparent bg-background transition-[background-color,border-color,translate] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
          // Kompakt: piyasa şeridi kadar yukarı (telefonda şerit yok, 0); gizli: tamamen yukarıda
          reveal === "compact" && "-translate-y-(--ticker-height)",
          reveal === "hidden" && "-translate-y-full",
          (scrolled || open) && "border-secondary-border",
          muted && !open && !menu && "bg-background-secondary",
          // Açılır menü açıkken panel navbar'la tek parça (çizgi yok)
          menu && "border-transparent",
          // Hero / Matriks AI üzerinde tamamen saydam: zemin, çizgi ve bulanıklık yok
          zone && !open && !menu && "border-transparent bg-transparent"
        )}
      >
        {/* Figma "Navbar" (5214:2305): 64px; içerik 1232px'lik alanda (Figma 5509:53397). Solda logo (96 × 16, dikey merkezin 1px
          üstünde), ortada menü, sağda hap butonlar (aralarında 8px) */}
        {/* Piyasa verileri şeridi (navbar'ın üstünde, her zaman koyu; telefonda gizli) */}
        <MarketBar collapsed={reveal !== "full"} />
        <div className="mx-auto grid min-h-0 w-full max-w-[calc(1232px+2*var(--container-padding))] flex-1 grid-cols-[1fr_auto] items-center px-(--container-padding) lg:grid-cols-[1fr_auto_1fr]">
          <a
            href="/"
            aria-label="Matriks ana sayfa"
            className="-mt-0.5 inline-flex justify-self-start text-strong transition-colors"
          >
            <Logo className="block h-auto w-[84px] md:w-[96px]" />
          </a>

          <nav aria-label="Ana menü" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => (
                <li
                  key={link.href}
                  onPointerEnter={() => (link.menu ? openMenu(link.href) : closeMenu())}
                  onPointerLeave={link.menu ? scheduleClose : undefined}
                >
                  {link.menu ? (
                    <button
                      type="button"
                      aria-expanded={menu === link.href}
                      aria-controls={menuId(link.href)}
                      onClick={() => (menu === link.href ? closeMenu() : openMenu(link.href))}
                      className={cn(
                        navItemClass,
                        muted && !menu && "hover:bg-background",
                        menu && menu !== link.href && "text-foreground-dimmed"
                      )}
                    >
                      {/* Figma'da aşağı ok yok; açılır menü hover'da açılır */}
                      {link.label}
                    </button>
                  ) : (
                    <a
                      href={link.href}
                      className={cn(navItemClass, muted && !menu && "hover:bg-background", menu && "text-foreground-dimmed")}
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 justify-self-end">
            {/* Figma 5214:2305 / 5636:70890: Matriks Store ikincil buton ("Background Primary - Muted": koyu bölgede beyaz,
              açık temada Grey 200; siyah yazı);
              İndir marka mavisi (Primary), beyaz yazı, sağında 18px beyaz aşağı ok */}
            <a
              href="#matriks-store"
              className={cn(
                pillClass,
                "hidden bg-background-primary-muted text-black sm:inline-flex",
                // Soluk zeminde beyaz (Figma 5918:35979)
                muted && !open && !menu && "bg-background"
              )}
            >
              Matriks Store
            </a>
            {/* TODO: Aşağı ok platform seçimi (masaüstü / mobil) için; şimdilik tüm hap tek link */}
            <a href="#indir" className={cn(pillClass, "bg-primary text-(--color-white)")}>
              İndir
              <ChevronDown aria-hidden="true" strokeWidth={2} className="size-[18px]" />
            </a>
            <button
              type="button"
              aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
              aria-expanded={open}
              aria-controls="nav-mobile"
              onClick={() => setOpen((v) => !v)}
              className="relative size-9 cursor-pointer rounded-full bg-background-muted text-strong lg:hidden"
            >
              <span
                className={cn(
                  "absolute left-[11px] h-[1.5px] w-3.5 bg-current transition-transform duration-300",
                  open ? "top-[17.25px] rotate-45" : "top-[14.25px]"
                )}
              />
              <span
                className={cn(
                  "absolute left-[11px] h-[1.5px] w-3.5 bg-current transition-transform duration-300",
                  open ? "top-[17.25px] -rotate-45" : "top-[20.25px]"
                )}
              />
            </button>
          </div>
        </div>

        {navLinks.map(
          (link) =>
            link.menu && (
              <NavMenuPanel
                key={link.href}
                id={menuId(link.href)}
                menu={link.menu}
                open={menu === link.href}
                onPointerEnter={() => openMenu(link.href)}
                onPointerLeave={scheduleClose}
                onNavigate={closeMenu}
              />
            )
        )}

        <div
          id="nav-mobile"
          className={cn(
            "absolute inset-x-0 top-full h-[calc(100dvh-var(--nav-height))] overflow-y-auto bg-background px-(--container-padding) pt-2 pb-8 transition-[opacity,transform,visibility] duration-300 lg:hidden",
            open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
          )}
          data-lenis-prevent
        >
          <nav aria-label="Mobil menü">
            <ul>
              {navLinks.map((link) => (
                <li key={link.href} className="border-b border-primary-border">
                  {link.menu ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={mobileMenu === link.href}
                        onClick={() => setMobileMenu((v) => (v === link.href ? null : link.href))}
                        className="flex w-full cursor-pointer items-center justify-between py-5 text-left font-sans text-xl text-foreground-secondary transition-colors hover:text-strong"
                      >
                        {link.label}
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          aria-hidden="true"
                          className={cn("size-4 transition-transform", mobileMenu === link.href && "rotate-180")}
                        >
                          <path
                            d="M4 6l4 4 4-4"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                      {mobileMenu === link.href && (
                        <div className="space-y-6 pb-6">
                          {link.menu.columns.map((group) => (
                            <div key={group.label ?? "links"}>
                              {group.label && (
                                <p className="mb-2 text-[13px] leading-5 text-foreground-muted">{group.label}</p>
                              )}
                              <ul>
                                {group.items.map((item) => (
                                  <li key={item.href}>
                                    <a
                                      href={item.href}
                                      onClick={() => setOpen(false)}
                                      // Site dışı bağlantılar (Yatırımcı ilişkileri: KAP, MKK) yeni sekmede
                                      {...(/^https?:/.test(item.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                      className="block py-2 text-sm leading-[22px] text-foreground transition-colors hover:text-strong"
                                    >
                                      {item.title}
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                          {/* Öne çıkan alan mobilde kart yerine link olarak */}
                          {link.menu.feature && (
                            <a
                              href={link.menu.feature.href}
                              onClick={() => setOpen(false)}
                              {...(link.menu.feature.external && { target: "_blank", rel: "noopener noreferrer" })}
                              className="flex items-center justify-between border-t border-primary-border pt-4 text-sm leading-[22px] text-foreground transition-colors hover:text-strong"
                            >
                              {link.menu.feature.title}
                              <span aria-hidden="true">→</span>
                            </a>
                          )}
                        </div>
                      )}
                    </>
                  ) : (
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block py-5 font-sans text-xl text-foreground-secondary transition-colors hover:text-strong"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          {/* Dar ekranlarda üst barda yer olmadığı için Matriks Store burada */}
          <a
            href="#matriks-store"
            onClick={() => setOpen(false)}
            className="mt-8 flex h-12 items-center justify-center rounded-[10px] border border-primary-border bg-background-translucent text-sm font-medium text-strong transition-colors hover:bg-background-muted sm:hidden"
          >
            Matriks Store
          </a>
        </div>
      </header>
    </>
  );
}
