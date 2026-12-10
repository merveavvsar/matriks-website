import { ViewTransition } from "react";

// Sekme geçişinde sayfa içeriğinin animasyonu (app/kurumsal/(sekmeler)/kurumsal.css): eski içerik hızla soluklaşıp hafif yukarı
// çekilir, yenisi kısa bir gecikmeyle aşağıdan yükselerek belirir; hero ve dağ yerinde kalır. Yalnızca gezinmede çalışır
// (ilk açılışta değil). Tarayıcı desteklemiyorsa ya da hareket azaltılmışsa içerik animasyonsuz değişir
export function KurumsalContent({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="kurumsal-enter" exit="kurumsal-exit" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
