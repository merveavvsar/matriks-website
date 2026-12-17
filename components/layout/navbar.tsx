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
// menü açıkken açık olan link ana yazı renginde, diğerleri soluk (Figma Navbar Text Muted, 2026-12-09)
const navItemClass =
  "inline-flex cursor-pointer items-center rounded-full px-2.5 py-1.5 font-sans text-[13px] leading-[18px] font-medium tracking-[-0.13px] text-foreground transition-colors hover:bg-background-muted";
// Sağdaki hap butonlar: 33px (üstte ve altta 7px), yanlarda 14px, tam yuvarlak; 14/19 Inter Medium
const pillClass =
  "inline-flex h-[33px] items-center gap-1.5 rounded-full px-3.5 text-sm leading-[19px] font-medium tracking-[-0.14px] whitespace-nowrap transition-opacity hover:opacity-85";

const menuId = (href: string) => `nav-menu-${href.slice(1)}`;

type NavZone = "dark" | "light";

// Navbar'ın arkasında (ekranın ortasında, verilen yükseklikte) kalan bölümün tonu: navbar dışındaki en üstteki öğeden
// yukarı doğru ilk saydam olmayan zemin rengine bakılır; koyuysa "dark"
function toneAt(y: number, header: HTMLElement | null): NavZone {
  for (const el of document.elementsFromPoint(window.innerWidth / 2, y)) {
    if (header?.contains(el)) continue;
    for (let node: Element | null = el; node; node = node.parentElement) {
      // "rgb(a)(…)" ya da (color-mix sonucu) "color(srgb r g b / a)" biçiminde
      const bg = getComputedStyle(node).backgroundColor;
      const m = bg.match(/[\d.]+/g)?.map(Number);
      if (!m || m.length < 3 || !/^(rgb|color\(srgb)/.test(bg) || (m.length === 4 && m[3] < 0.5)) continue;
      const k = bg.startsWith("color") ? 255 : 1;
      const [r, g, b] = [m[0] * k, m[1] * k, m[2] * k];
      return 0.2126 * r + 0.7152 * g + 0.0722 * b < 110 ? "dark" : "light";
    }
    break;
  }
  return "light";
}
// Navbar her zaman sabit, kaydırınca gizlenmez (kullanıcı isteği, 2026-12-09; referans video: önceden aşağı kaydırınca
// gizlenip yukarı kaydırınca geri geliyordu). En üstte şerit + navbar; sayfa kaydırılınca piyasa şeridi yukarı çekilir,
// navbar satırı ekranda kalır
type Reveal = "full" | "compact";

// Navbar (Figma "Navbar" 5214:2305; kullanıcı isteği): hero'ların ve Matriks AI bölümünün üzerinde tamamen saydam
// (zemin ve bulanıklık yok); bu bölümler `data-nav-zone="dark" | "light"` ile işaretli, yazılar bölümün rengine göre
// (koyuda beyaz, açıkta koyu). Diğer bölümlerde açık tema: sayfanın en üstünde düz zemin; kaydırınca referanstaki gibi
// yarı saydam zemin ve arkası bulanık, altında çizgi yok. Açılır ve mobil menü açıkken açık tema (beyaz paneller)
// `overHero`: sayfa işaretli bir hero ile başlıyorsa ilk çizimden itibaren o bölgede başlasın (true = koyu); yoksa önce
// beyaz çizilip sonra saydama geçiyor, tepede bant gibi görünüyordu
// `dark`: koyu temalı sayfalarda (sembol detayı denemesi) saydam bölge dışında da koyu tema (koyu zemin, beyaz yazı)
// `muted`: Piyasalar sayfalarında (liste ve sembol detay dahil; Figma 5918:35979) navbar zemini sayfayla aynı
// (Background Secondary, kullanıcı isteği), Matriks Store beyaz, link hover'ı beyaz. Açılır / mobil menü açıkken beyaz.
// `muted="zemin"`: yalnızca zemin sayfayla aynı (Background Secondary); Matriks Store ve hover varsayılan renkte kalır
// (Matriks Haber ve haber detayı; Figma güncellemesi, 2026-12-10)
export function Navbar({
  overHero = false,
  dark = false,
  muted = false,
}: { overHero?: boolean | NavZone; dark?: boolean; muted?: boolean | "zemin" } = {}) {
  const [scrolled, setScrolled] = useState(false);
  // Navbar'ın altındaki saydam bölge (yoksa null: açık tema, beyaz zemin)
  const [zone, setZone] = useState<NavZone | null>(overHero === true ? "dark" : overHero || null);
  // İşaretli bölge dışında navbar'ın arkasındaki bölümün tonu: koyu bölümlerde koyu tema (koyu yarı saydam zemin,
  // beyaz yazı), açık bölümlerde açık tema (referans videodaki gibi bölümün rengine uyar)
  const [tone, setTone] = useState<NavZone>("light");
  const [open, setOpen] = useState(false);
  // Masaüstünde açık olan açılır menü (linkin href'i)
  const [menu, setMenu] = useState<string | null>(null);
  // Mobil menüde açık olan alt liste
  const [mobileMenu, setMobileMenu] = useState<string | null>(null);
  const [reveal, setReveal] = useState<Reveal>("full");
  const headerRef = useRef<HTMLElement>(null);
  // Kaydırma dinleyicisi için güncel değer
  const revealRef = useRef<Reveal>("full");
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

  // Görünen yükseklik (--nav-offset): yapışkan öğeler (tablo başlıkları) navbar'ın hemen altında dursun.
  // Görünen piyasa şeridi (--ticker-offset): Qodi yan paneli şeridin altından başlar, navbar satırıyla aynı hizada
  // (kullanıcı isteği, 2026-12-09); şerit kaydırınca kalkınca panel de en üste çıkar
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty(
      "--nav-offset",
      reveal === "full" ? "var(--nav-height)" : "calc(var(--nav-height) - var(--ticker-height))"
    );
    root.style.setProperty("--ticker-offset", reveal === "full" ? "var(--ticker-height)" : "0px");
  }, [reveal]);

  // Kaydırınca piyasa şeridi yukarı çekilir (navbar satırı kalır), zemin yarı saydama geçer; navbar'ın ortasındaki çizgi
  // işaretli bir bölgenin içindeyse o bölgenin saydam modu
  useEffect(() => {
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      const full = headerRef.current?.offsetHeight ?? 64;

      const nextReveal: Reveal = y <= 8 ? "full" : "compact";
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
      if (!next) setTone(toneAt(line, headerRef.current));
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
      {/* Açılır menü arkada koyu katman olmadan doğrudan sayfanın üstünde açılır (kullanıcı isteği, 2026-12-09); dışarı
          tıklayınca kapanır */}
      <header
        ref={headerRef}
        // Koyu saydam bölgede koyu tema (beyaz yazı); diğer her durumda açık tema
        data-theme={
          // Açılır menü navbar'ın görünümünü değiştirmez: zemin ve tema sayfadaki gibi kalır (hero'da saydam, koyu sayfada
          // koyu; kullanıcı isteği, 2026-12-09); menü kartı kendi açık temasında
          (zone === "dark" || (!zone && (dark || tone === "dark"))) && !open ? undefined : "inverse"
        }
        onBlur={(e) => {
          // Klavyeyle menünün dışına çıkılınca kapat
          if (!e.currentTarget.contains(e.relatedTarget as Node)) closeMenu();
        }}
        // Qodi yan paneli açıkken (masaüstü) navbar satırı sayfa sütununa daralır, panel sağda (2026-12-09); piyasa şeridi
        // tam genişlikte kalır, panelin de üstünde
        className={cn(
          "fixed top-0 right-[var(--qodi-panel-w,0px)] left-0 z-100 flex h-(--nav-height) flex-col border-b border-transparent bg-background transition-[background-color,border-color,translate,right] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
          // Kompakt: piyasa şeridi kadar yukarı (telefonda şerit yok, 0); gizli: tamamen yukarıda
          reveal === "compact" && "-translate-y-(--ticker-height)",
          // Mobil menü açıkken altında ince çizgi
          open && "border-secondary-border",
          // Kaydırınca (saydam bölge dışında) yarı saydam zemin, arkası bulanık (referans video)
          scrolled && !zone && !open && "bg-background/80 backdrop-blur-xl",
          muted && !open && (scrolled ? "bg-background-secondary/80" : "bg-background-secondary"),
          // Hero / Matriks AI üzerinde tamamen saydam: zemin, çizgi ve bulanıklık yok
          zone && !open && "border-transparent bg-transparent"
        )}
      >
        {/* Figma "Navbar" (5214:2305): 64px; içerik 1232px'lik alanda (Figma 5509:53397). Solda logo (96 × 16, dikey merkezin 1px
          üstünde), ortada menü, sağda hap butonlar (aralarında 8px) */}
        {/* Piyasa verileri şeridi (navbar'ın üstünde, her zaman koyu; telefonda gizli) */}
        {/* Qodi yan paneli açıkken de tam genişlikte: navbar'ın daraldığı kadar sağa taşar (kullanıcı isteği, 2026-12-09) */}
        <MarketBar
          collapsed={reveal !== "full"}
          className="-me-(--qodi-panel-w,0px) transition-[margin] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
        />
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
                        muted === true && "hover:bg-background",
                        menu && menu !== link.href && "text-foreground-muted"
                      )}
                    >
                      {/* Figma'da aşağı ok yok; açılır menü hover'da açılır */}
                      {link.label}
                    </button>
                  ) : (
                    <a
                      href={link.href}
                      className={cn(
                        navItemClass,
                        muted === true && "hover:bg-background",
                        menu && "text-foreground-muted"
                      )}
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
                muted === true && !open && "bg-background"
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
                                      className="flex gap-2.5 py-2 text-sm leading-[22px] text-foreground transition-colors hover:text-strong"
                                    >
                                      {item.icon && (
                                        <span
                                          aria-hidden="true"
                                          className="mt-px flex size-5 shrink-0 items-center justify-center rounded-[5px] bg-background-muted text-foreground-secondary"
                                        >
                                          <item.icon strokeWidth={1.75} className="size-3.5" />
                                        </span>
                                      )}
                                      <span className="flex flex-col">
                                        {item.title}
                                        {item.description && (
                                          <span className="text-xs leading-4 text-foreground-muted">
                                            {item.description}
                                          </span>
                                        )}
                                      </span>
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                          {/* Öne çıkan alan / duyuru bandı mobilde kart yerine link olarak */}
                          {(link.menu.feature ?? link.menu.banner) && (
                            <a
                              href={(link.menu.feature ?? link.menu.banner)!.href}
                              onClick={() => setOpen(false)}
                              {...((link.menu.feature ?? link.menu.banner)!.external && {
                                target: "_blank",
                                rel: "noopener noreferrer",
                              })}
                              className="flex items-center justify-between border-t border-primary-border pt-4 text-sm leading-[22px] text-foreground transition-colors hover:text-strong"
                            >
                              {(link.menu.feature ?? link.menu.banner)!.title}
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
