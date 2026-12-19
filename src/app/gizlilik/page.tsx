import { Breadcrumbs } from "@/components/Breadcrumbs";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Gizlilik Politikası",
  description: `${site.brand} internet sitesi gizlilik politikası.`,
  path: "/gizlilik/",
});

export default function PrivacyPage() {
  return (
    <section className="wrap pt-10 pb-28 md:pt-14 md:pb-40">
      <Breadcrumbs items={[{ name: "Gizlilik politikası", path: "/gizlilik/" }]} />
      <div className="mt-14 max-w-[68ch] md:mt-20">
        <h1 className="t-display">Gizlilik politikası</h1>
        <div className="mt-14 space-y-12 [&_h2]:text-[1.6rem] [&_h2]:mb-4 [&_p]:text-muted">
          <div>
            <h2>Topladığımız bilgiler</h2>
            <p>
              Bu internet sitesi form, üyelik veya ödeme sistemi içermez; çerez ile takip ya da reklam ve analiz aracı
              kullanmaz. Site üzerinden sizden herhangi bir kişisel bilgi toplanmaz.
            </p>
          </div>
          <div>
            <h2>WhatsApp mesaj hazırlayıcı</h2>
            <p>
              Ana sayfadaki mesaj hazırlayıcıda yaptığınız seçimler yalnızca tarayıcınızda işlenir ve hiçbir yere
              kaydedilmez. &quot;Mesajı WhatsApp&apos;ta açın&quot; dediğinizde metin WhatsApp&apos;a aktarılır; mesajı
              göndermek sizin kararınızdır.
            </p>
          </div>
          <div>
            <h2>Harici bağlantılar</h2>
            <p>
              WhatsApp ve Google Haritalar bağlantıları ilgili hizmetlerin sitelerini açar. Bu hizmetlerin kendi gizlilik
              politikaları geçerlidir.
            </p>
          </div>
          <div>
            <h2>İletişim</h2>
            <p>
              Sorularınız için {site.phone.display} numarasından bize ulaşabilirsiniz. Kişisel verilerin işlenmesine
              ilişkin ayrıntılar KVKK aydınlatma metnindedir.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
