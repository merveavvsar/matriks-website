import { navLinks } from "@/lib/navigation";

// Sitedeki gerçek sayfalar (menüden; yalnızca "/" ile başlayan adresler, geçici "#..." linkleri hariç). Qodi'nin
// "... sayfasını aç" isteklerinde ve "Sayfalarda ara" alternatifinde kullanılır
export type SitePage = { title: string; href: string; group?: string };

export const SITE_PAGES: SitePage[] = (() => {
  const pages: SitePage[] = [{ title: "Ana sayfa", href: "/" }];
  for (const link of navLinks) {
    if (link.href.startsWith("/")) pages.push({ title: link.label, href: link.href });
    for (const group of link.menu?.columns ?? []) {
      for (const item of group.items) {
        if (item.href.startsWith("/"))
          pages.push({ title: item.title, href: item.href, group: group.label ?? link.label });
      }
    }
  }
  pages.push({ title: "Qodi", href: "/qodi" });
  return pages.filter((p, i) => pages.findIndex((o) => o.href === p.href) === i);
})();

const norm = (s: string) =>
  ` ${s
    .toLocaleLowerCase("tr")
    .replace(/[’'.,!?]/g, " ")
    .replace(/\s+/g, " ")
    .trim()} `;

/** Sorudaki kelimelerle eşleşen sayfalar (en çok eşleşen önce) */
export function searchPages(query: string, limit = 5): SitePage[] {
  const words = norm(query)
    .split(" ")
    .filter((w) => w.length > 2);
  return SITE_PAGES.map((p) => {
    const hay = norm(`${p.title} ${p.group ?? ""}`);
    return { p, score: words.filter((w) => hay.includes(w.slice(0, Math.max(3, w.length - 2)))).length };
  })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.p);
}

/** Sorunun adını geçirdiği sayfa (en uzun başlık önce: "Matriks Analist API" "Matriks"ten önce) */
export function findPage(query: string): SitePage | null {
  const q = norm(query);
  const sorted = [...SITE_PAGES].sort((a, b) => b.title.length - a.title.length);
  return sorted.find((p) => p.href !== "/" && q.includes(norm(p.title))) ?? null;
}
