import Link from "next/link";
import { site } from "@/config/site";
import { treatmentPath, treatments } from "@/content/treatments";
import { telLink, waLink } from "@/lib/whatsapp";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-charcoal text-porcelain">
      <div className="wrap pt-20 md:pt-28">
        <div className="grid gap-14 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <p className="t-caps mb-6 text-porcelain/65">Muayenehane</p>
            <address className="serif text-[1.45rem] leading-[1.35] not-italic">
              {site.address.streetShort}
              <br />
              {site.address.neighborhood}, {site.address.district}
            </address>
            <div className="mt-8 flex flex-col gap-2">
              <a href={telLink} className="ulink w-fit text-porcelain/85">{site.phone.display}</a>
              <a href={waLink()} target="_blank" rel="noopener" className="ulink w-fit text-porcelain/85" data-event="whatsapp">WhatsApp</a>
              <a href={site.mapsUrl} target="_blank" rel="noopener" className="ulink w-fit text-porcelain/85">Yol tarifi</a>
              {site.social.instagram && (
                <a href={site.social.instagram} target="_blank" rel="noopener" className="ulink w-fit text-porcelain/85">Instagram</a>
              )}
            </div>
          </div>

          <nav aria-label="Uygulamalar">
            <p className="t-caps mb-6 text-porcelain/65">Uygulamalar</p>
            <ul className="space-y-2.5">
              {treatments.map((t) => (
                <li key={t.slug}>
                  <Link href={treatmentPath(t.slug)} className="text-porcelain/85 transition-colors hover:text-porcelain">{t.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Kurumsal">
            <p className="t-caps mb-6 text-porcelain/65">Bilgi</p>
            <ul className="space-y-2.5">
              <li><Link href="/hakkimizda/" className="text-porcelain/85 hover:text-porcelain">Hakkımızda</Link></li>
              <li><Link href="/iletisim/" className="text-porcelain/85 hover:text-porcelain">İletişim ve yol tarifi</Link></li>
              <li><Link href="/kvkk/" className="text-porcelain/85 hover:text-porcelain">KVKK aydınlatma metni</Link></li>
              <li><Link href="/gizlilik/" className="text-porcelain/85 hover:text-porcelain">Gizlilik politikası</Link></li>
            </ul>
          </nav>
        </div>

        <div className="mt-24 flex flex-col gap-3 border-t border-porcelain/15 py-8 text-[0.8rem] text-porcelain/65 md:mt-32 md:flex-row md:justify-between">
          <p>© {year} {site.brand}</p>
          <p className="max-w-[72ch] md:text-right">
            Bu sitedeki bilgiler genel bilgilendirme amaçlıdır; muayene ve hekim değerlendirmesinin yerini tutmaz.
            Sonuçlar kişiden kişiye değişir.
          </p>
        </div>
      </div>
    </footer>
  );
}
