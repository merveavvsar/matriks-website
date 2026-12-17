"use client";

import { ArrowRight, ChevronDown, AlignLeft } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { getLenis } from "@/lib/scroll-control";
import { cn } from "@/lib/utils";

/** `group`: ürün adı (kalın); `nested`: ürünün altındaki bölüm (girintili) */
export type DocTocItem = { id: string; label: string; group?: boolean; nested?: boolean };

// --nav-height bir calc() (navbar + piyasa şeridi); değeri ölçmek için geçici öğe
function navHeight() {
  const probe = document.createElement("div");
  probe.style.cssText = "position:absolute;visibility:hidden;height:var(--nav-height)";
  document.body.appendChild(probe);
  const h = probe.getBoundingClientRect().height;
  probe.remove();
  return h || 64;
}

// Bölüme kaydır: başlık navbar'ın altında, 24px boşlukla kalsın (Lenis varsa onunla, yoksa tarayıcının yumuşak kaydırması)
function scrollToId(id: string, immediate = false) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - navHeight() - 24;
  const lenis = getLenis();
  // Lenis kaydırma sınırını önbellekte tutar; sayfa sonradan uzadıysa (şemalar, SSS) önce güncellenmeli, yoksa kısa kalır
  lenis?.resize();
  // Hedef konum olarak sayı verilir: öğe verilirse Lenis bölümün scroll-margin'ini (scroll-mt-32) de ekler ve adresle
  // açılışta tarayıcının kendi atlamasından önceki eski konuma (0) göre hesaplar
  if (lenis) lenis.scrollTo(top, { immediate, force: true });
  else window.scrollTo({ top, behavior: immediate ? "instant" : "smooth" });
  window.history.replaceState(null, "", `#${id}`);
}

// Sayfa "#bolum" adresiyle açılınca o bölüme git: sayfa (görseller, şemalar) ve yazı tipleri yüklenip yerleşim oturduktan
// sonra (önce kaydırınca bölüm aşağı kayıyordu); tarayıcının kendi atlaması navbar payını bırakmıyor
function useInitialHash() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    let cancelled = false;
    let t = 0;
    let t2 = 0;
    // İlk kaydırmadan sonra sayfa hâlâ yerleşiyor olabilir (geç yüklenen görseller, navbar): kısa süre sonra bir kez
    // daha konumlanır
    const go = () => {
      if (cancelled) return;
      t = window.setTimeout(() => {
        scrollToId(id, true);
        t2 = window.setTimeout(() => scrollToId(id, true), 500);
      }, 100);
    };
    const loaded =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((resolve) => window.addEventListener("load", () => resolve(), { once: true }));
    Promise.all([loaded, document.fonts.ready]).then(go);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
      window.clearTimeout(t2);
    };
  }, []);
}

// Okunan bölüm: üst kenarı ekranın üst %30'luk çizgisini geçmiş son bölüm (sayfanın en altında son bölüm)
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.3;
      let next = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) next = id;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const doc = document.getElementById(ids[ids.length - 1]);
      // Son bölüm kısa olduğunda üst çizgiye hiç ulaşamaz: sayfanın sonuna gelince son bölüm seçili
      if (atBottom && doc && doc.getBoundingClientRect().top < window.innerHeight) next = ids[ids.length - 1];
      setActive(next);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ids]);
  return active;
}

// Sağdaki "Bu sayfada" menüsü (Polar dokümanlarındaki "On this page" gibi; kullanıcı isteği, 2026-12-08): masaüstünde
// içeriğin sağında sabit kalır, okunan bölüm çizgi ve ana renkle vurgulanır; altında SSS ve iletişim bağlantıları
export function DocToc({ items, links }: { items: DocTocItem[]; links: { label: string; href: string }[] }) {
  // ids her çizimde yeni dizi olmasın (scroll dinleyicisi gereksiz yere yeniden kurulmasın)
  const key = items.map((i) => i.id).join("|");
  const ids = useMemo(() => key.split("|"), [key]);
  const active = useActiveSection(ids);
  useInitialHash();
  const onClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollToId(id);
  }, []);

  return (
    <nav aria-label="Bu sayfada" className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <p className="flex items-center gap-2 text-[13px] leading-5 font-semibold text-foreground">
          <AlignLeft aria-hidden="true" className="size-3.5" />
          Bu sayfada
        </p>
        <ul className="flex flex-col border-l border-secondary-border">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => onClick(e, item.id)}
                aria-current={active === item.id ? "location" : undefined}
                className={cn(
                  "-ml-px block border-l py-1.5 text-[13px] leading-[18px] transition-colors",
                  item.nested ? "pl-6" : "pl-3",
                  item.group && "mt-2 font-semibold",
                  active === item.id
                    ? "border-foreground font-medium text-foreground"
                    : item.group
                      ? "border-transparent text-foreground-secondary hover:text-foreground"
                      : "border-transparent text-foreground-muted hover:text-foreground"
                )}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      {links.length > 0 && (
        <ul className="flex flex-col gap-2 border-t border-secondary-border pt-5">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group inline-flex items-center gap-1.5 text-[13px] leading-[18px] font-medium text-foreground-secondary transition-colors hover:text-foreground"
              >
                {link.label}
                <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}

// Telefon / tablette aynı menü başlığın altında açılır kapanır liste
export function DocTocMobile({ items }: { items: DocTocItem[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl border border-secondary-border lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-sm leading-5 font-semibold text-foreground"
      >
        <span className="flex items-center gap-2">
          <AlignLeft aria-hidden="true" className="size-4" />
          Bu sayfada
        </span>
        <ChevronDown aria-hidden="true" className={cn("size-4 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <ul className="flex flex-col border-t border-secondary-border px-4 py-2">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  setOpen(false);
                  scrollToId(item.id);
                }}
                className={cn(
                  "block py-2 text-sm leading-5 hover:text-foreground",
                  item.group ? "font-semibold text-foreground" : "text-foreground-secondary",
                  item.nested && "pl-4"
                )}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
