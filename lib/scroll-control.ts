import type Lenis from "lenis";
import type { VirtualScrollData } from "lenis";

// Sayfa geneli Lenis örneği ve kaydırma olayını yakalayabilen dinleyiciler (components/layout/smooth-scroll.tsx kaydeder).
// Bir dinleyici false dönerse Lenis o tekerlek / dokunma hareketini işlemez (ör. hero → Ne yapıyoruz geçişinin tek
// kaydırmayla oynaması)
type Interceptor = (data: VirtualScrollData) => boolean | void;

let instance: Lenis | null = null;
const interceptors = new Set<Interceptor>();

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function getLenis() {
  return instance;
}

export function addScrollInterceptor(fn: Interceptor) {
  interceptors.add(fn);
  return () => {
    interceptors.delete(fn);
  };
}

export function runScrollInterceptors(data: VirtualScrollData) {
  for (const fn of interceptors) {
    if (fn(data) === false) return false;
  }
  return true;
}
