import { cn } from "@/lib/utils";

// Bir bölümün sağ yan görseli (ServiceBlock `aside`): masaüstünde 300px genişlikte, 16px köşe; mobilde tam genişlik.
// HFT sayfasındaki modül çizimleri gibi kendi zemini olan görseller için
// `wide`: 440px (ayrıntılı grafikler için; ör. HFT "Neden Full FPGA?" gecikme grafiği ve platform modülleri; kullanıcı
// isteğiyle 360px'ten büyütüldü, 2026-12-07)
export function AsideImage({
  src,
  alt,
  width,
  height,
  wide,
  cropHeight,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  wide?: boolean;
  /** Verilirse görsel bu yükseklikte bir çerçeveye sol üstten kırpılarak yerleşir (ör. geniş ekran görüntüsü; HFT
   *  Entegrasyon, kullanıcı isteği 2026-12-07): görsel çerçeveyi yükseklikçe doldurur, sağ tarafı kesilir */
  cropHeight?: number;
}) {
  if (cropHeight)
    return (
      <div
        style={{ height: cropHeight }}
        className={cn(
          "w-full overflow-hidden rounded-[16px] border border-secondary-border bg-background-muted",
          wide ? "lg:w-[440px]" : "lg:w-[300px]"
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          className="h-full w-auto max-w-none object-cover object-left-top select-none"
        />
      </div>
    );
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      className={cn("h-auto w-full rounded-[16px] select-none", wide ? "lg:w-[440px]" : "lg:w-[300px]")}
    />
  );
}
