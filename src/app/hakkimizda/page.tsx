import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { Media } from "@/components/Media";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: `${site.doctor.fullName}: Hekim ve Yaklaşım`,
  description: `${site.doctor.fullName}, Suadiye'deki muayenehanesinde cerrahi olmayan medikal estetik uygulamaları yapıyor. Yüz analizine dayalı, ölçülü ve kişiye özel yaklaşım.`,
  path: "/hakkimizda/",
});

const principles = [
  {
    title: "Yüzün bütününe bakmak",
    text: "Tek bir çizgiye değil, o çizgiyi oluşturan nedene odaklanırız. Plan, yüz oranlarının değerlendirilmesiyle başlar.",
  },
  {
    title: "Ölçülü olmak",
    text: "Gereğinden fazla ürün ve uygulama önermeyiz. Gerekirse sonucu tek seferde değil, kademeli olarak elde ederiz.",
  },
  {
    title: "Açık konuşmak",
    text: "Bir uygulamanın ne yapabileceğini, ne yapamayacağını ve olası yan etkilerini uygulamadan önce anlatırız.",
  },
  {
    title: "Takipte kalmak",
    text: "Her uygulamadan sonra kontrol planlanır. Sorunuz olduğunda WhatsApp üzerinden bize ulaşabilirsiniz.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="wrap pt-10 pb-28 md:pt-14 md:pb-40">
        <Breadcrumbs items={[{ name: "Hakkımızda", path: "/hakkimizda/" }]} />
        <div className="mt-14 grid gap-14 md:mt-20 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-5">
            <Media slot="doctor" priority unveil sizes="(min-width: 1024px) 38vw, 100vw" />
          </div>
          <div className="flex flex-col justify-end lg:col-span-6 lg:col-start-7">
            <h1 className="t-display rise">
              <span>{site.doctor.fullName}</span>
            </h1>
            <p className="t-caps mt-6 text-muted">
              {site.doctor.specialty ? `${site.doctor.specialty}, ` : ""}
              {site.field}
            </p>
            <p className="serif mt-12 text-[clamp(1.35rem,1.15rem+0.7vw,1.8rem)] leading-[1.4]">
              Suadiye&apos;deki muayenehanesinde botulinum toksin, dolgu, biyostimülan, cilt yenileme ve saç sağlığı
              uygulamaları yapıyor.
            </p>
            <p className="mt-6 max-w-[56ch] text-muted">
              Muayenehanede her görüşme dinlemekle başlar. Beklentiniz, sağlık geçmişiniz ve yüzünüzün oranları
              değerlendirildikten sonra size uygun bir plan önerilir. Uygulamayı yapan ve kontrolde sonucu sizinle
              değerlendiren aynı hekimdir.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="yaklasim" className="bg-charcoal text-porcelain">
        <div className="wrap py-28 md:py-40">
          <h2 id="yaklasim" className="t-display mb-16 max-w-[14ch] md:mb-24">Bağlı kaldığımız ilkeler</h2>
          <dl className="grid gap-x-12 gap-y-14 md:grid-cols-2">
            {principles.map((p) => (
              <div key={p.title} className="border-t border-porcelain/20 pt-6">
                <dt className="t-h3">{p.title}</dt>
                <dd className="mt-4 max-w-[50ch] text-porcelain/75">{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="muayenehane" className="wrap py-28 md:py-40">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-7">
            <Media slot="clinic" sizes="(min-width: 1024px) 55vw, 100vw" />
          </div>
          <div className="flex flex-col justify-end lg:col-span-4 lg:col-start-9">
            <h2 id="muayenehane" className="t-h2">Muayenehane</h2>
            <p className="mt-8 text-muted">
              Muayenehane Suadiye&apos;de, Noter Sokak üzerindeki Lütfiye Hanım Apartmanı&apos;nın 3. katındadır.
              Kadıköy, Bostancı, Caddebostan, Erenköy ve Ataşehir&apos;den kolayca ulaşılabilir.
            </p>
            <Link href="/iletisim/" className="tlink mt-10 self-start">Adres ve yol tarifi</Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
