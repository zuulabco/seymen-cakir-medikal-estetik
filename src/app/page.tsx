import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { FaceDiagram } from "@/components/FaceDiagram";
import { Faq } from "@/components/Faq";
import { Media } from "@/components/Media";
import { MessageComposer } from "@/components/MessageComposer";
import { ProcessSteps } from "@/components/ProcessSteps";
import { TreatmentIndex } from "@/components/TreatmentIndex";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { site } from "@/config/site";
import { generalFaq, limits } from "@/content/general";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: `${site.brand} | Medikal Estetik Suadiye, Kadıköy`,
  absoluteTitle: true,
  description:
    "Suadiye'de medikal estetik: botoks, dolgu, biyostimülan, mezoterapi, PRP, Full Face ve saç sağlığı. Yüz analizine dayalı kişiye özel plan.",
  path: "/",
  keywords: ["medikal estetik Suadiye", "estetik Kadıköy", "botoks Suadiye", "dolgu Kadıköy", "Bağdat Caddesi estetik", "Full Face"],
});

const regions = [
  {
    name: "Üst yüz",
    span: "Saç çizgisinden kaşlara",
    text: "Alın ve kaşlar arasındaki mimik çizgileri, kaşın konumu ve şakaktaki çukurlaşma.",
  },
  {
    name: "Orta yüz",
    span: "Kaşlardan burun ucuna",
    text: "Elmacık kemiği desteği, göz altı ve yanaklardaki hacim. Yorgun görünümün çoğu buradan başlar.",
  },
  {
    name: "Alt yüz",
    span: "Burun ucundan çeneye",
    text: "Dudaklar, çene ucu ve çene hattı. Diş sıkmaya bağlı kas büyümesi de bu bölgededir.",
  },
];

const facts = [
  { label: "Muayenehane", value: `${site.address.neighborhood}, ${site.address.district}` },
  { label: "Uygulama", value: "Muayene ve uygulamalar hekim tarafından" },
  { label: "Randevu", value: "WhatsApp üzerinden planlanır" },
];

export default function HomePage() {
  return (
    <>
      {/* Açılış */}
      <section aria-labelledby="hero-title" className="wrap pt-10 md:pt-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-8">
          <div className="flex flex-col justify-between lg:col-span-7 lg:pr-6">
            <h1 id="hero-title">
              <span className="t-hero rise block">
                <span style={{ ["--i" as string]: 0 }}>Yüzünüzün</span>
                <span style={{ ["--i" as string]: 1 }}>doğal</span>
                <span style={{ ["--i" as string]: 2 }}>dengesi.</span>
              </span>
              <span
                className="fade-in mt-8 block font-sans text-[clamp(1rem,0.92rem+0.3vw,1.15rem)] font-[400] tracking-[0.01em] text-muted"
                style={{ ["--delay" as string]: "650ms" }}
              >
                Suadiye&apos;de medikal estetik, {site.doctor.fullName}
              </span>
            </h1>

            <div className="fade-in mt-12 lg:mt-0 lg:pt-16" style={{ ["--delay" as string]: "850ms" }}>
              <p className="t-lead max-w-[40ch]">
                Botoks, dolgu, cilt yenileme ve saç sağlığı uygulamalarında önce yüzünüzü değerlendiriyor, sonra size
                özel, ölçülü bir plan hazırlıyoruz.
              </p>
              <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-10">
                <WhatsAppButton />
                <Link href="/uygulamalar/" className="tlink self-start sm:self-auto">
                  Uygulamaları inceleyin
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Media slot="hero" priority unveil sizes="(min-width: 1024px) 40vw, 100vw" />
          </div>
        </div>

        <dl className="mt-16 grid gap-px border-t border-line bg-line sm:grid-cols-3 md:mt-24">
          {facts.map((f) => (
            <div key={f.label} className="bg-porcelain py-7 sm:px-7 sm:py-9 sm:first:pl-0">
              <dt className="t-caps text-muted">{f.label}</dt>
              <dd className="serif mt-3 text-[1.3rem] leading-snug">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Manifesto */}
      <section aria-label="Yaklaşımımız" className="border-t border-line">
        <div className="wrap py-28 text-center md:py-44">
          <p className="t-statement mx-auto max-w-[26ch]">
            Amacımız sizi değiştirmek değil; dinlenmiş, dengeli ve size ait görünen bir yüz.
          </p>
          <p className="t-caps mt-12 text-muted">{site.doctor.fullName}</p>
        </div>
      </section>

      {/* Uygulamalar */}
      <section aria-labelledby="uygulamalar-baslik" id="uygulamalar" className="wrap pb-28 md:pb-40">
        <div className="mb-16 grid gap-8 md:mb-20 md:grid-cols-2 md:items-end">
          <h2 id="uygulamalar-baslik" className="t-display">Uygulamalar</h2>
          <p className="max-w-[44ch] text-muted md:justify-self-end">
            Yedi başlık altında toplanan, cerrahi olmayan uygulamalar. Her birinin nasıl yapıldığını, kimlere uygun
            olduğunu ve sonrasında nelere dikkat edileceğini kendi sayfasında anlattık.
          </p>
        </div>
        <TreatmentIndex />
      </section>

      {/* Yaklaşım: yüz analizi */}
      <section aria-labelledby="yaklasim-baslik" id="yaklasim" className="bg-charcoal text-porcelain">
        <div className="wrap grid gap-16 py-28 md:py-40 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-6 lg:pr-10">
            <FaceDiagram dark className="mx-auto max-w-[34rem]" />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 id="yaklasim-baslik" className="t-h2 max-w-[13ch]">Önce ölçeriz, sonra karar veririz.</h2>
            <p className="mt-8 max-w-[50ch] text-porcelain/75">
              Dengeli bir yüzde alın, orta yüz ve alt yüz birbirine yakın uzunluktadır. Şikâyet ettiğiniz bölge her zaman
              sorunun kaynağı olmadığı için her plan, ön ve yan profilden yapılan bir değerlendirmeyle başlar.
            </p>
            <dl className="mt-12">
              {regions.map((r) => (
                <div key={r.name} className="grid gap-2 border-t border-porcelain/15 py-6 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
                  <dt>
                    <span className="serif block text-[1.4rem] leading-tight">{r.name}</span>
                    <span className="t-small text-porcelain/65">{r.span}</span>
                  </dt>
                  <dd className="text-porcelain/75">{r.text}</dd>
                </div>
              ))}
            </dl>
            <Link href="/uygulamalar/yuz-sekillendirme/" className="tlink mt-8 text-porcelain">
              Full Face ve yüz analizi
            </Link>
          </div>
        </div>
      </section>

      {/* Süreç */}
      <section aria-labelledby="surec-baslik" id="surec" className="wrap py-28 md:py-40">
        <h2 id="surec-baslik" className="t-display mb-16 max-w-[12ch] md:mb-24">İlk mesajdan kontrole</h2>
        <ProcessSteps />
      </section>

      {/* Hekim */}
      <section aria-labelledby="hekim-baslik" className="border-t border-line">
        <div className="wrap grid gap-14 py-28 md:py-40 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-5">
            <Media slot="doctor" sizes="(min-width: 1024px) 38vw, 100vw" />
          </div>
          <div className="flex flex-col justify-center lg:col-span-6 lg:col-start-7">
            <h2 id="hekim-baslik" className="t-display">{site.doctor.fullName}</h2>
            {site.doctor.specialty && <p className="t-caps mt-5 text-muted">{site.doctor.specialty}</p>}
            <blockquote className="mt-10">
              <p className="serif text-[clamp(1.35rem,1.15rem+0.8vw,1.9rem)] leading-[1.35] italic">
                Gerekmeyen bir uygulamayı önermemek, iyi bir uygulama kadar önemlidir.
              </p>
            </blockquote>
            <div className="mt-10 max-w-[56ch] space-y-5 text-muted">
              <p>
                Suadiye&apos;deki muayenehanesinde cerrahi olmayan medikal estetik uygulamaları yapıyor. Her görüşmede
                yüzü bir bütün olarak ele alıyor.
              </p>
              <p>Sizi ilk görüşmede dinleyen, uygulamayı yapan ve kontrolde sonucu sizinle değerlendiren aynı hekimdir.</p>
            </div>
            <Link href="/hakkimizda/" className="tlink mt-10 self-start">
              Hekim ve yaklaşım
            </Link>
          </div>
        </div>
      </section>

      {/* Sınırlar */}
      <section aria-labelledby="sinir-baslik" className="border-t border-line">
        <div className="wrap grid gap-14 py-28 md:py-36 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-5">
            <h2 id="sinir-baslik" className="t-h2 max-w-[12ch]">Uygulama yapmadığımız durumlar</h2>
            <p className="mt-8 max-w-[40ch] text-muted">
              Her şikâyetin çözümü bir enjeksiyon değildir. Aşağıdaki durumlarda uygulamayı erteler ya da sizi doğru
              uzmana yönlendiririz.
            </p>
          </div>
          <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {limits.map((l) => (
              <div key={l.title} className="border-t border-line pt-6">
                <dt className="serif text-[1.35rem] leading-snug">{l.title}</dt>
                <dd className="mt-3 text-muted">{l.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Mesaj hazırlayıcı */}
      <section aria-labelledby="mesaj-baslik" id="mesaj" className="bg-paper">
        <div className="wrap py-28 md:py-40">
          <div className="mb-16 grid gap-8 md:mb-20 md:grid-cols-2 md:items-end">
            <h2 id="mesaj-baslik" className="t-display max-w-[11ch]">Mesajınızı hazırlayalım</h2>
            <p className="max-w-[44ch] text-muted md:justify-self-end">
              Birkaç seçim yapın; size hızlı ve doğru yanıt verebilmemiz için gereken bilgiler mesaja eklensin.
            </p>
          </div>
          <MessageComposer />
        </div>
      </section>

      {/* SSS */}
      <section aria-labelledby="sss-baslik" className="wrap py-28 md:py-40">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-x-8">
          <h2 id="sss-baslik" className="t-h2 max-w-[10ch] lg:col-span-4">Sık sorulan sorular</h2>
          <div className="lg:col-span-7 lg:col-start-6">
            <Faq items={generalFaq} />
          </div>
        </div>
      </section>

      {/* Muayenehane */}
      <section aria-labelledby="konum-baslik" className="border-t border-line">
        <div className="wrap grid gap-14 py-28 md:py-40 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-7">
            <Media slot="clinic" sizes="(min-width: 1024px) 55vw, 100vw" />
          </div>
          <div className="flex flex-col justify-end lg:col-span-4 lg:col-start-9">
            <h2 id="konum-baslik" className="t-h2">Suadiye&apos;deki muayenehane</h2>
            <address className="serif mt-8 text-[1.35rem] leading-[1.45] not-italic">
              {site.address.street}
              <br />
              {site.address.district} / {site.address.city}
            </address>
            <p className="mt-6 text-muted">
              {site.hours.length
                ? site.hours.map((h) => h.label).join(", ")
                : "Görüşme saatleri WhatsApp üzerinden, size uygun zamana göre planlanır."}
            </p>
            <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
              <a href={site.mapsUrl} target="_blank" rel="noopener" className="tlink">Yol tarifi alın</a>
              <Link href="/iletisim/" className="tlink">İletişim</Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
