import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Media } from "@/components/Media";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { telLink } from "@/lib/whatsapp";

export const metadata = pageMetadata({
  title: "İletişim ve Yol Tarifi: Suadiye, Kadıköy",
  description: `Suadiye'deki medikal estetik muayenehanesinin adresi, telefonu (${site.phone.display}) ve yol tarifi. Randevu için WhatsApp'tan yazın.`,
  path: "/iletisim/",
  keywords: ["Suadiye estetik iletişim", "Noter Sokak Suadiye", "medikal estetik Kadıköy adres"],
});

export default function ContactPage() {
  return (
    <>
      <section className="wrap pt-10 pb-24 md:pt-14 md:pb-32">
        <Breadcrumbs items={[{ name: "İletişim", path: "/iletisim/" }]} />
        <div className="mt-14 grid gap-14 md:mt-20 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-7">
            <h1 className="t-hero rise">
              <span>İletişim</span>
            </h1>
            <p className="t-lead fade-in mt-10 max-w-[42ch]" style={{ ["--delay" as string]: "450ms" }}>
              Online randevu sistemimiz yok. WhatsApp&apos;tan yazdığınızda görüşme saatini birlikte planlıyoruz.
            </p>
            <div className="fade-in mt-10 flex flex-col gap-3 sm:flex-row" style={{ ["--delay" as string]: "600ms" }}>
              <WhatsAppButton />
              <a href={telLink} className="btn btn-line">{site.phone.display}</a>
            </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <Media slot="clinic" priority sizes="(min-width: 1024px) 30vw, 100vw" />
          </div>
        </div>
      </section>

      <section aria-label="İletişim bilgileri" className="wrap pb-28 md:pb-40">
        <dl className="grid gap-px border-y border-line bg-line md:grid-cols-3">
          <div className="bg-porcelain py-10 md:pr-10">
            <dt className="t-caps text-muted">Adres</dt>
            <dd className="serif mt-4 text-[1.35rem] leading-[1.45]">
              <address className="not-italic">
                {site.address.street}
                <br />
                {site.address.postalCode} {site.address.district} / {site.address.city}
              </address>
              <a href={site.mapsUrl} target="_blank" rel="noopener" className="tlink mt-6 font-sans">Haritada açın</a>
            </dd>
          </div>
          <div className="bg-porcelain py-10 md:px-10">
            <dt className="t-caps text-muted">Telefon ve WhatsApp</dt>
            <dd className="serif mt-4 text-[1.35rem] leading-[1.45]">
              <a href={telLink} className="ulink">{site.phone.display}</a>
              <p className="t-small mt-4 font-sans text-muted">
                {site.hours.length
                  ? site.hours.map((h) => h.label).join(", ")
                  : "Uygulama sırasında açamadığımız aramalara geri dönüyoruz."}
              </p>
            </dd>
          </div>
          <div className="bg-porcelain py-10 md:pl-10">
            <dt className="t-caps text-muted">Ulaşım</dt>
            <dd className="mt-4 text-muted">
              Muayenehane Suadiye Mahallesi&apos;nde, Noter Sokak&apos;taki Lütfiye Hanım Apartmanı&apos;nın 3. katında,
              9 numaralı dairededir. Güncel yol tarifi için haritayı açmanızı öneririz.
            </dd>
          </div>
        </dl>
      </section>
    </>
  );
}
