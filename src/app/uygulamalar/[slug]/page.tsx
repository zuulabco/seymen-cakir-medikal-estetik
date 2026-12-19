import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Media } from "@/components/Media";
import { ProcessSteps } from "@/components/ProcessSteps";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import type { MediaKey } from "@/content/media";
import { formatItems, treatmentBySlug, treatmentPath, treatments } from "@/content/treatments";
import { procedureSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { treatmentWaMessage } from "@/lib/whatsapp";

export const dynamicParams = false;

export function generateStaticParams() {
  return treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/uygulamalar/[slug]">) {
  const { slug } = await params;
  const t = treatmentBySlug(slug);
  if (!t) return {};
  return pageMetadata({
    title: t.seoTitle,
    absoluteTitle: true,
    description: t.seoDescription,
    path: treatmentPath(t.slug),
    keywords: t.keywords,
  });
}

export default async function TreatmentPage({ params }: PageProps<"/uygulamalar/[slug]">) {
  const { slug } = await params;
  const t = treatmentBySlug(slug);
  if (!t) notFound();

  const message = treatmentWaMessage(t.name.toLocaleLowerCase("tr-TR"));
  const related = t.related.map(treatmentBySlug).filter((r) => r !== undefined);

  return (
    <>
      <article>
        {/* Açılış */}
        <header className="wrap pt-10 md:pt-14">
          <Breadcrumbs
            items={[
              { name: "Uygulamalar", path: "/uygulamalar/" },
              { name: t.name, path: treatmentPath(t.slug) },
            ]}
          />
          <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-12 lg:gap-x-8">
            <div className="lg:col-span-7 lg:pr-8">
              <div>
                <h1 className="t-display rise">
                  <span>{t.name}</span>
                </h1>
                <p className="t-lead fade-in mt-8 max-w-[42ch]" style={{ ["--delay" as string]: "450ms" }}>
                  {t.summary}
                </p>
              </div>
              <div className="fade-in mt-14 lg:mt-20" style={{ ["--delay" as string]: "650ms" }}>
                <p className="t-caps text-muted">Kapsadığı uygulamalar</p>
                <p className="serif mt-3 text-[1.35rem] leading-snug">{formatItems(t.items)}</p>
                <WhatsAppButton message={message} label="Bu uygulama için yazın" className="mt-10" />
              </div>
            </div>
            <div className="lg:col-span-5">
              <Media slot={t.slug as MediaKey} priority unveil sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
          </div>

          <dl className="mt-16 grid gap-px border-t border-line bg-line sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
            {t.facts.map((f, i) => (
              <div
                key={f.label}
                className={`bg-porcelain py-7 sm:px-7 lg:py-9 ${i === 0 ? "sm:pl-0" : ""} ${i === 2 ? "sm:pl-0 lg:pl-7" : ""}`}
              >
                <dt className="t-caps text-muted">{f.label}</dt>
                <dd className="serif mt-3 text-[1.25rem] leading-snug">{f.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        {/* Nedir */}
        <section aria-labelledby="nedir" className="border-t border-line">
          <div className="wrap grid gap-12 py-24 md:py-36 lg:grid-cols-12 lg:gap-x-8">
            <h2 id="nedir" className="t-h2 lg:col-span-4">Nedir?</h2>
            <div className="space-y-6 lg:col-span-7 lg:col-start-6">
              {t.intro.map((p, i) => (
                <p key={p} className={i === 0 ? "serif text-[clamp(1.35rem,1.15rem+0.7vw,1.8rem)] leading-[1.4]" : "max-w-[60ch] text-muted"}>
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* Uygulama alanları */}
        <section aria-labelledby="alanlar" className="bg-paper">
          <div className="wrap py-24 md:py-36">
            <h2 id="alanlar" className="t-h2 mb-16">Uygulama alanları</h2>
            <div
              className={`grid gap-x-10 gap-y-14 ${t.details.length > 1 ? "md:grid-cols-2" : "max-w-3xl"} ${
                t.details.length === 4 ? "xl:grid-cols-4" : t.details.length === 3 ? "lg:grid-cols-3" : ""
              }`}
            >
              {t.details.map((d) => (
                <div key={d.name} className="border-t border-charcoal/80 pt-6">
                  <h3 className="t-h3">{d.name}</h3>
                  <p className="mt-4 text-muted">{d.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Uygunluk */}
        <section aria-labelledby="uygunluk" className="wrap py-24 md:py-36">
          <h2 id="uygunluk" className="sr-only">Kimler için uygun?</h2>
          <div className="grid gap-16 md:grid-cols-2 md:gap-x-16">
            <div>
              <h3 className="t-h3">Kimler için uygun olabilir?</h3>
              <ul className="mt-8">
                {t.suitableFor.map((s) => (
                  <li key={s} className="border-t border-line py-4">{s}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="t-h3">Uygulanmadığı veya ertelendiği durumlar</h3>
              <ul className="mt-8">
                {t.notSuitableFor.map((s) => (
                  <li key={s} className="border-t border-line py-4 text-muted">{s}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Nasıl yapılır */}
        <section aria-labelledby="nasil" className="border-t border-line">
          <div className="wrap py-24 md:py-36">
            <h2 id="nasil" className="t-h2 mb-16">Nasıl yapılır?</h2>
            <ProcessSteps items={t.steps} />
          </div>
        </section>

        {/* Sonrası */}
        <section aria-labelledby="sonrasi" className="bg-charcoal text-porcelain">
          <div className="wrap grid gap-12 py-24 md:py-32 lg:grid-cols-12 lg:gap-x-8">
            <h2 id="sonrasi" className="t-h2 max-w-[10ch] lg:col-span-4">Uygulama sonrası</h2>
            <ul className="lg:col-span-7 lg:col-start-6">
              {t.aftercare.map((a) => (
                <li key={a} className="border-t border-porcelain/15 py-5 text-porcelain/80">{a}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* SSS */}
        <section aria-labelledby="sss" className="wrap py-24 md:py-36">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-x-8">
            <h2 id="sss" className="t-h2 max-w-[12ch] lg:col-span-4">Sık sorulan sorular</h2>
            <div className="lg:col-span-7 lg:col-start-6">
              <Faq items={t.faq} />
              <p className="t-small mt-12 text-muted">
                Bu sayfadaki bilgiler genel bilgilendirme amaçlıdır. Uygulama öncesinde hekim muayenesi gerekir; uygun
                yöntem, süre ve sonuçlar kişiden kişiye değişir.
              </p>
            </div>
          </div>
        </section>

        {/* İlgili */}
        {related.length > 0 && (
          <nav aria-labelledby="ilgili" className="border-t border-line">
            <div className="wrap py-24 md:py-32">
              <h2 id="ilgili" className="t-h2 mb-14">Birlikte değerlendirilenler</h2>
              <ul className="grid gap-x-8 gap-y-14 md:grid-cols-3">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={treatmentPath(r.slug)} className="group block">
                      <div className="overflow-hidden">
                        <Media
                          slot={r.slug as MediaKey}
                          className="transition-transform duration-[1200ms] ease-[var(--ease-out-strong)] group-hover:scale-[1.03]"
                          sizes="(min-width: 768px) 30vw, 100vw"
                        />
                      </div>
                      <span className="serif mt-6 block text-[1.75rem] leading-tight">{r.name}</span>
                      <span className="mt-2 block text-muted">{formatItems(r.items)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        )}
      </article>

      <CtaBand title={`${t.name} hakkında sorunuz mu var?`} message={message} />
      <JsonLd data={procedureSchema(t)} />
    </>
  );
}
