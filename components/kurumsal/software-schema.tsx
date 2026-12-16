// Kurumsal ürün sayfalarının yapısal verisi (schema.org SoftwareApplication). İçerik dokümanlarındaki "Schema önerisi"
// alanı için (kullanıcının paylaştığı ürün içerik dokümanları, 2026-12-08); ad ve açıklama sayfanın meta bilgileriyle aynı
export function SoftwareSchema({ name, description, path }: { name: string; description: string; path: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description,
    applicationCategory: "FinanceApplication",
    url: `https://www.matriksdata.com${path}`,
    publisher: { "@type": "Organization", name: "Matriks" },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
