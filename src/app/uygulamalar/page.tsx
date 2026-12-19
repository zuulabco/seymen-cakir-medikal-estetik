import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { TreatmentIndex } from "@/components/TreatmentIndex";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Uygulamalar: Botoks, Dolgu, Mezoterapi, PRP, Full Face",
  description:
    "Suadiye'de cerrahi olmayan medikal estetik uygulamaları: botulinum toksin, dolgu, biyostimülan, cilt yenileme, yüz şekillendirme, saç sağlığı ve sağlıklı yaş alma.",
  path: "/uygulamalar/",
  keywords: ["medikal estetik uygulamalar", "botoks", "dolgu", "mezoterapi", "PRP", "biyostimülan", "Kadıköy"],
});

export default function TreatmentsPage() {
  return (
    <>
      <section className="wrap pt-10 pb-28 md:pt-14 md:pb-40">
        <Breadcrumbs items={[{ name: "Uygulamalar", path: "/uygulamalar/" }]} />
        <div className="mt-14 mb-16 grid gap-8 md:mt-20 md:mb-24 lg:grid-cols-12 lg:items-end lg:gap-x-8">
          <h1 className="t-hero rise lg:col-span-7">
            <span>Uygulamalar</span>
          </h1>
          <p className="t-lead fade-in max-w-[40ch] lg:col-span-4 lg:col-start-9" style={{ ["--delay" as string]: "450ms" }}>
            Tümü cerrahi olmayan, muayene sonrası kişiye özel planlanan uygulamalar. Ayrıntılar için bir başlık seçin.
          </p>
        </div>
        <TreatmentIndex headingLevel="h2" />
      </section>
      <CtaBand
        title="Hangisinin size uygun olduğundan emin değil misiniz?"
        text="Şikâyetinizi kısaca yazın; ön görüşmede birlikte değerlendirelim."
      />
    </>
  );
}
