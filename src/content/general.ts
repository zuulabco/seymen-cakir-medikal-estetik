import type { FaqItem } from "@/content/treatments";

export const generalFaq: FaqItem[] = [
  {
    q: "Randevuyu nasıl alırım?",
    a: "Online randevu sistemimiz yok. WhatsApp'tan yazmanız yeterli; ilgilendiğiniz uygulamayı ve size uygun günleri belirtirseniz görüşme saatini birlikte planlarız.",
  },
  {
    q: "İlk görüşmede ne olur?",
    a: "Beklentinizi dinler, yüzünüzü ve cildinizi değerlendiririz. Sağlık geçmişiniz ve kullandığınız ilaçlar konuşulur. Uygulama gerekiyorsa plan ve olası yan etkiler açıkça anlatılır; karar vermek için acele etmeniz beklenmez.",
  },
  {
    q: "Uygulama ilk görüşmede yapılabilir mi?",
    a: "Değerlendirme sonrası uygun bulunursa ve siz de hazırsanız aynı gün yapılabilir. Kapsamlı planlarda önce düşünmeniz için zaman tanınır.",
  },
  {
    q: "Uygulamaları kim yapıyor?",
    a: "Muayene, planlama ve uygulamalar hekim tarafından yapılır. Kontrol ziyaretlerinde de aynı hekimle görüşürsünüz.",
  },
  {
    q: "Fiyat bilgisi alabilir miyim?",
    a: "Ücret; uygulanacak bölgeye, kullanılacak ürüne ve miktara göre değişir. Değerlendirme sonrası size özel plan ile birlikte bilgi verilir.",
  },
  {
    q: "Gebelik veya emzirme döneminde uygulama yapılır mı?",
    a: "Bu dönemlerde enjeksiyon uygulamalarını önermiyoruz. Bu süreçte cilt bakımına dair güvenli önerilerde bulunabiliriz.",
  },
];

/** Uygulama yapılmayan veya başka bir yaklaşım gereken durumlar. */
export const limits = [
  {
    title: "Gebelik ve emzirme",
    text: "Bu dönemde enjeksiyon uygulamalarını ertelemeyi öneririz.",
  },
  {
    title: "Aktif enfeksiyon veya akne alevlenmesi",
    text: "Uygulama bölgesindeki cilt iyileşene kadar beklenir.",
  },
  {
    title: "Cerrahi gerektiren durumlar",
    text: "Belirgin deri fazlalığı veya ileri sarkma, enjeksiyonla değil cerrahiyle çözülür. Bu durumda sizi bir plastik cerraha yönlendiririz.",
  },
  {
    title: "Gerçekçi olmayan beklentiler",
    text: "Bir uygulamanın yapabileceklerini ve yapamayacaklarını ilk görüşmede açıkça konuşuruz.",
  },
];
