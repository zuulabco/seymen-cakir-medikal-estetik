/** Yapılandırılmış veriyi (schema.org) sayfaya gömer. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify çıktısındaki "<" karakteri kaçırılarak script enjeksiyonu önlenir.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
