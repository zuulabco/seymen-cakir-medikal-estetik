import { Breadcrumbs } from "@/components/Breadcrumbs";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "KVKK Aydınlatma Metni",
  description: `${site.brand} kişisel verilerin işlenmesine ilişkin aydınlatma metni.`,
  path: "/kvkk/",
});

export default function KvkkPage() {
  return (
    <section className="wrap pt-10 pb-28 md:pt-14 md:pb-40">
      <Breadcrumbs items={[{ name: "KVKK aydınlatma metni", path: "/kvkk/" }]} />
      <div className="mt-14 max-w-[68ch] md:mt-20">
        <h1 className="t-display">KVKK aydınlatma metni</h1>
        <div className="mt-14 space-y-12 [&_h2]:text-[1.6rem] [&_h2]:mb-4 [&_p]:text-muted [&_li]:text-muted [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1">
          <div>
            <h2>Veri sorumlusu</h2>
            <p>
              6698 sayılı Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;) kapsamında veri sorumlusu{" "}
              {site.doctor.fullName}&apos;dır. Adres: {site.address.street}, {site.address.district} / {site.address.city}.
            </p>
          </div>
          <div>
            <h2>İşlenen kişisel veriler</h2>
            <ul>
              <li>Kimlik ve iletişim bilgileri (ad, soyad, telefon numarası)</li>
              <li>WhatsApp, telefon veya yüz yüze görüşmelerde paylaştığınız bilgiler</li>
              <li>Muayene ve uygulama sürecinde elde edilen sağlık verileri ve fotoğraflar</li>
            </ul>
          </div>
          <div>
            <h2>İşleme amaçları ve hukuki sebepler</h2>
            <p>
              Kişisel verileriniz; görüşme planlaması, muayene, tıbbi teşhis ve tedavi hizmetinin yürütülmesi, yasal
              yükümlülüklerin yerine getirilmesi ve sizinle iletişim kurulması amaçlarıyla, KVKK&apos;nın 5. ve 6.
              maddelerindeki hukuki sebeplere dayanılarak işlenir. Sağlık verileriniz, sır saklama yükümlülüğü altındaki
              hekim tarafından tıbbi teşhis ve tedavi amacıyla işlenir.
            </p>
          </div>
          <div>
            <h2>Aktarım</h2>
            <p>
              Kişisel verileriniz, yasal zorunluluklar dışında üçüncü kişilerle paylaşılmaz. Yetkili kamu kurumlarının
              talepleri halinde mevzuatın izin verdiği ölçüde aktarım yapılabilir.
            </p>
          </div>
          <div>
            <h2>Bu internet sitesi</h2>
            <p>
              Bu site form, üyelik, çerez tabanlı takip veya analiz aracı kullanmaz ve ziyaretçilerden kişisel veri
              toplamaz. WhatsApp bağlantıları sizi WhatsApp uygulamasına yönlendirir; orada paylaştığınız bilgiler
              WhatsApp&apos;ın kendi gizlilik koşullarına da tabidir.
            </p>
          </div>
          <div>
            <h2>Haklarınız</h2>
            <p>
              KVKK&apos;nın 11. maddesi uyarınca verilerinizin işlenip işlenmediğini öğrenme, düzeltilmesini veya
              silinmesini isteme ve diğer haklarınızı kullanmak için yukarıdaki adrese yazılı olarak başvurabilirsiniz.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
