import { redirect } from "next/navigation";

// Mevcut sitede Kariyer ile Matriks'te Hayat aynı içerikti; tek sayfa var, /kariyer oraya yönlenir
export default function KariyerPage() {
  redirect("/kariyer/matrikste-hayat");
}
