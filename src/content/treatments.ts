/**
 * Uygulama içerikleri. Her kategori kendi sayfasını (/uygulamalar/[slug]) üretir.
 * Metinler, Sağlık Hizmetlerinde Tanıtım ve Bilgilendirme Faaliyetleri
 * Hakkında Yönetmelik gözetilerek bilgilendirici tonda yazılmıştır:
 * fiyat, garanti, öncesi/sonrası ve üstünlük iddiası içermez.
 */

export type FaqItem = { q: string; a: string };

export type Treatment = {
  slug: string;
  name: string;
  /** Kısa, menü ve kartlarda kullanılan ad. */
  short: string;
  /** Yüzün / bedenin hangi bölgesiyle ilgili; dizin sıralaması için. */
  area: string;
  /** Alt uygulamalar (tablodaki liste). */
  items: string[];
  /** Arama sonucunda görünen başlık ve açıklama. */
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  /** Sayfa girişindeki tek cümlelik özet. */
  summary: string;
  intro: string[];
  /** Kimler için uygun olabilir. */
  suitableFor: string[];
  /** Uygulanmadığı veya ertelenmesi gereken durumlar. */
  notSuitableFor: string[];
  /** Adım adım uygulama. */
  steps: { title: string; text: string }[];
  /** Pratik bilgiler. */
  facts: { label: string; value: string }[];
  /** Alt uygulamaların kısa açıklamaları. */
  details: { name: string; text: string }[];
  aftercare: string[];
  faq: FaqItem[];
  related: string[];
};

export const treatments: Treatment[] = [
  {
    slug: "botulinum-toksin",
    name: "Botulinum toksin",
    short: "Botulinum toksin",
    area: "Alın, göz çevresi, çene kası, ter bezleri",
    items: ["Mimik çizgileri", "Masseter", "Terleme"],
    seoTitle: "Botoks Suadiye | Mimik Çizgileri, Masseter, Terleme",
    seoDescription:
      "Suadiye'de botulinum toksin (botoks) uygulamaları: alın ve kaz ayağı mimik çizgileri, masseter (diş sıkma) ve aşırı terleme. Hekim muayenesi ve kişiye özel doz planı.",
    keywords: ["botoks Suadiye", "botoks Kadıköy", "masseter botoks", "terleme botoksu", "kaz ayağı botoks", "alın çizgileri"],
    summary:
      "Kasları kısa süreliğine gevşeterek mimik çizgilerini yumuşatan, çene kasını inceltebilen ve aşırı terlemeyi azaltan uygulama.",
    intro: [
      "Botulinum toksin, sinirden kasa giden uyarıyı geçici olarak azaltan bir proteindir. Doğru noktalara ve doğru dozda uygulandığında kas tamamen durmaz; yalnızca çizgiyi derinleştiren aşırı kasılma hafifler.",
      "Amaç ifadesiz bir yüz değil, dinlenmiş bir görünümdür. Bu yüzden doz ve enjeksiyon noktaları, yüzünüzü hareket halindeyken inceledikten sonra belirlenir.",
    ],
    suitableFor: [
      "Alın, kaşlar arası ve göz kenarında belirgin mimik çizgileri olanlar",
      "Diş sıkma veya gıcırdatmaya bağlı çene kası (masseter) büyümesi olanlar",
      "Koltuk altı, avuç içi veya ayak tabanında günlük yaşamı etkileyen terleme yaşayanlar",
    ],
    notSuitableFor: [
      "Gebelik ve emzirme dönemi",
      "Myastenia gravis gibi bazı kas ve sinir hastalıkları",
      "Uygulama bölgesinde aktif enfeksiyon",
    ],
    steps: [
      { title: "Değerlendirme", text: "Yüzünüzü dinlenirken ve hareket halindeyken inceleriz. Beklentiniz, geçmiş uygulamalarınız ve kullandığınız ilaçlar konuşulur." },
      { title: "Planlama", text: "Hangi kasa ne kadar uygulama yapılacağı ve doğal ifadenizin nasıl korunacağı birlikte netleşir." },
      { title: "Uygulama", text: "Çok ince iğnelerle birkaç dakika süren enjeksiyonlar yapılır. Genellikle uyuşturucu krem gerekmez." },
      { title: "Kontrol", text: "Etki iki hafta içinde oturur. Bu dönemde yapılan kontrolde gerekirse küçük bir düzeltme planlanır." },
    ],
    facts: [
      { label: "İşlem süresi", value: "15–20 dakika" },
      { label: "Etkinin başlaması", value: "3–7 gün; tam etki yaklaşık 2 hafta" },
      { label: "Etki süresi", value: "Genellikle 3–6 ay; terlemede daha uzun olabilir" },
      { label: "Günlük yaşama dönüş", value: "Aynı gün" },
    ],
    details: [
      { name: "Mimik çizgileri", text: "Alın çizgileri, kaşlar arasındaki dikey çizgiler ve göz kenarındaki kaz ayakları en sık uygulanan bölgelerdir. Kaşın konumu ve göz çevresinin hareketi korunarak planlanır." },
      { name: "Masseter", text: "Diş sıkmaya bağlı olarak büyüyen çene kası gevşetildiğinde çene hattı zamanla incelebilir ve sıkmaya bağlı gerginlik azalabilir." },
      { name: "Terleme", text: "Aşırı terlemede (hiperhidroz) ter bezlerinin uyarısı azaltılır. Koltuk altı, avuç içi ve ayak tabanına uygulanabilir." },
    ],
    aftercare: [
      "İlk 4 saat uzanmayın, uygulama bölgesine masaj yapmayın.",
      "İlk 24 saat yoğun spor, sauna ve hamamdan kaçının.",
      "Etki iki haftada oturduğu için bu süre dolmadan ek uygulama yapılmaz.",
    ],
    faq: [
      { q: "Botoks yüzümü donuk gösterir mi?", a: "Doz ve noktalar doğru seçildiğinde hayır. Amaç kası durdurmak değil, çizgiyi oluşturan aşırı kasılmayı azaltmaktır. Planlama yüzünüz hareket halindeyken yapılır." },
      { q: "Botoks ne kadar sürer?", a: "Mimik çizgilerinde etki genellikle 3–6 ay sürer. Süre; yaş, kas gücü, metabolizma ve uygulama sıklığına göre kişiden kişiye değişir." },
      { q: "Uygulama acıtır mı?", a: "İğneler çok incedir; çoğu kişi kısa süreli bir batma hissi tarif eder. İşlem birkaç dakika sürer." },
      { q: "Masseter botoksu diş sıkmaya iyi gelir mi?", a: "Çene kası gevşediği için sıkmaya bağlı gerginlik azalabilir. Diş sıkmanın nedenine yönelik diş hekimi değerlendirmesi de önerilir." },
      { q: "Uygulamadan sonra işe dönebilir miyim?", a: "Evet. Hafif kızarıklık ve iğne noktaları genellikle kısa sürede kaybolur; aynı gün günlük yaşamınıza dönebilirsiniz." },
    ],
    related: ["yuz-sekillendirme", "cilt-yenileme", "saglikli-yas-alma"],
  },
  {
    slug: "dolgu-uygulamalari",
    name: "Dolgu uygulamaları",
    short: "Dolgu",
    area: "Dudak, çene, elmacık kemiği, şakak",
    items: ["Dudak", "Çene", "Elmacık kemiği", "Şakak"],
    seoTitle: "Dolgu Kadıköy | Dudak, Çene, Elmacık ve Şakak Dolgusu",
    seoDescription:
      "Suadiye'de hyaluronik asit dolgu uygulamaları: dudak, çene, elmacık kemiği ve şakak. Yüz oranlarına göre planlama, ölçülü hacim ve hekim takibi.",
    keywords: ["dudak dolgusu Kadıköy", "dolgu Suadiye", "çene dolgusu", "elmacık dolgusu", "şakak dolgusu", "hyaluronik asit dolgu"],
    summary:
      "Yaşla kaybolan hacmi geri kazandırmak ve yüz oranlarını dengelemek için hyaluronik asit ile yapılan, ölçülü uygulamalar.",
    intro: [
      "Hyaluronik asit, cildin kendi yapısında da bulunan ve su tutan bir moleküldür. Dolgu olarak kullanıldığında kaybolan hacmi tamamlar, destek verir ve cilde nem kazandırır.",
      "İyi bir dolgu fark edilmez; yalnızca yüzün daha dengeli ve dinç görünmesini sağlar. Bu yüzden önce yüzün bütünü değerlendirilir, sonra hangi bölgeye ne kadar ürün gerektiğine karar verilir.",
    ],
    suitableFor: [
      "Dudak hacmini, sınırlarını veya simetrisini dengelemek isteyenler",
      "Çene ucu ve çene hattı belirginliği az olanlar",
      "Elmacık kemiği bölgesinde hacim kaybı veya düzleşme yaşayanlar",
      "Şakak çukurluğu nedeniyle yüzü yorgun görünenler",
    ],
    notSuitableFor: [
      "Gebelik ve emzirme dönemi",
      "Uygulama bölgesinde aktif enfeksiyon veya uçuk",
      "Kontrolsüz otoimmün hastalıklar",
      "Bölgede içeriği bilinmeyen kalıcı dolgu öyküsü",
    ],
    steps: [
      { title: "Yüz analizi", text: "Yüzün üç bölümü ve profil oranları değerlendirilir; hacim kaybının nerede başladığı belirlenir." },
      { title: "Ürün seçimi", text: "Her bölge farklı yoğunlukta ürün ister. Dudakta yumuşak, çenede ve elmacıkta daha destekleyici ürünler tercih edilir." },
      { title: "Uygulama", text: "Uyuşturucu krem sonrası iğne veya kanül ile uygulanır. Çoğu ürün lokal anestezik içerir." },
      { title: "Kontrol", text: "Ödem birkaç günde iner. İki hafta sonraki kontrolde son görünüm birlikte değerlendirilir." },
    ],
    facts: [
      { label: "İşlem süresi", value: "20–45 dakika" },
      { label: "Etkinin görülmesi", value: "Hemen; ödem çekildikten sonra netleşir" },
      { label: "Kalıcılık", value: "Bölgeye ve ürüne göre 6–18 ay" },
      { label: "Günlük yaşama dönüş", value: "Aynı gün; hafif şişlik birkaç gün sürebilir" },
    ],
    details: [
      { name: "Dudak", text: "Hacim, dudak sınırı, nem ve simetri ayrı ayrı ele alınır. Hedef, yüzünüzle orantılı ve doğal hareket eden dudaklardır." },
      { name: "Çene", text: "Çene ucuna verilen destek profili dengeler, alt yüzü toparlar ve burun ile dudak arasındaki oranı iyileştirebilir." },
      { name: "Elmacık kemiği", text: "Orta yüzdeki destek yeniden kazanıldığında göz altı ve yanaklar daha dinç görünebilir." },
      { name: "Şakak", text: "Şakaktaki çukurlaşma yüzü daha yaşlı ve yorgun gösterebilir. Bu bölgedeki hacim kaşın dış kısmına da destek verir." },
    ],
    aftercare: [
      "İlk 24 saat makyaj yapmayın ve bölgeye bastırmayın.",
      "İlk 48 saat yoğun spor, sauna, hamam ve aşırı sıcaktan kaçının.",
      "Morluk olursa birkaç gün içinde geçer; soğuk uygulama yardımcı olur.",
      "Beklenmeyen ağrı, renk değişikliği veya beyazlama fark ederseniz hemen bize ulaşın.",
    ],
    faq: [
      { q: "Dolgu doğal görünür mü?", a: "Ürün yüz oranlarına göre ve ölçülü miktarda uygulandığında doğal görünür. Gerekirse hacim tek seansta değil, birkaç ziyarette kademeli olarak verilir." },
      { q: "Dudak dolgusu ne kadar kalıcıdır?", a: "Dudak hareketli bir bölge olduğu için dudak dolgusu genellikle 6–12 ay kalır. Süre ürüne ve kişiye göre değişir." },
      { q: "Dolgu eritilebilir mi?", a: "Hyaluronik asit dolgular, gerekli durumlarda hyaluronidaz adı verilen bir enzimle eritilebilir." },
      { q: "Uygulama sonrası morarma olur mu?", a: "İnce damarların yoğun olduğu bölgelerde hafif morluk olabilir. Genellikle birkaç gün içinde kendiliğinden geçer." },
      { q: "Dolgu ile botoks arasındaki fark nedir?", a: "Botoks kas hareketine bağlı çizgileri yumuşatır. Dolgu ise kaybolan hacmi tamamlar ve destek verir. Çoğu planda ikisi birbirini tamamlar." },
    ],
    related: ["yuz-sekillendirme", "biyostimulanlar", "botulinum-toksin"],
  },
  {
    slug: "biyostimulanlar",
    name: "Biyostimülanlar",
    short: "Biyostimülanlar",
    area: "Yüz, boyun, dekolte",
    items: ["Kollajen uyarıcı uygulamalar"],
    seoTitle: "Biyostimülan ve Kollajen Uyarıcı Uygulamalar | Suadiye",
    seoDescription:
      "Cildin kendi kollajen üretimini destekleyen biyostimülan uygulamalar. Sıkılık ve cilt kalitesi için kademeli, doğal sonuç. Suadiye, Kadıköy.",
    keywords: ["biyostimülan", "kollajen uyarıcı", "kollajen aşısı", "cilt sıkılaştırma Kadıköy", "yüz sarkması tedavisi"],
    summary:
      "Cildin kendi kollajenini üretmesini destekleyerek sıkılığı ve dokunun kalitesini zaman içinde artıran uygulamalar.",
    intro: [
      "Yaşla birlikte cildin kollajen üretimi yavaşlar; doku incelir, esnekliğini kaybeder ve sarkmaya başlar. Biyostimülanlar hacim eklemek yerine cildi kendi kollajenini üretmeye yönlendirir.",
      "Sonuç bir gecede değil, haftalar içinde ortaya çıkar. Bu yüzden değişim doğaldır ve çoğu zaman çevreniz bunu bir uygulamaya değil, iyi dinlenmenize bağlar.",
    ],
    suitableFor: [
      "Ciltte incelme, gevşeme ve esneklik kaybı fark edenler",
      "Yüz, boyun veya dekoltede genel bir toparlanma isteyenler",
      "Hacim eklemeden cilt kalitesini artırmak isteyenler",
    ],
    notSuitableFor: [
      "Gebelik ve emzirme dönemi",
      "Uygulama bölgesinde aktif enfeksiyon",
      "Keloid veya aşırı iz yapma eğilimi",
      "Kontrolsüz otoimmün hastalıklar",
    ],
    steps: [
      { title: "Cilt değerlendirmesi", text: "Cilt kalınlığı, sıkılığı ve gevşemenin hangi bölgelerde yoğunlaştığı incelenir." },
      { title: "Ürün ve plan", text: "İhtiyaca uygun kollajen uyarıcı ürün ile seans sayısı ve aralığı belirlenir." },
      { title: "Uygulama", text: "Genellikle kanül ile, belirlenen bölgelere dağıtılarak uygulanır." },
      { title: "Takip", text: "Kollajen yapımı haftalar sürdüğü için sonuç kontrol ziyaretlerinde birlikte izlenir." },
    ],
    facts: [
      { label: "İşlem süresi", value: "30–45 dakika" },
      { label: "Etkinin görülmesi", value: "Kademeli; 4–12 hafta" },
      { label: "Seans", value: "Genellikle 1–3 seans, 4–6 hafta arayla" },
      { label: "Kalıcılık", value: "Ürüne ve kişiye göre 12–24 ay" },
    ],
    details: [
      { name: "Kollajen uyarıcı uygulamalar", text: "Kalsiyum hidroksilapatit veya poli-L-laktik asit gibi maddeler dokuda kollajen yapımını uyarır. Cilt zamanla kalınlaşır, sıkılaşır ve daha canlı görünür." },
    ],
    aftercare: [
      "İlk 24 saat makyaj yapmayın.",
      "Bazı ürünlerde ilk günlerde düzenli masaj önerilir; size uygun olan anlatılacaktır.",
      "İlk 48 saat yoğun spor, sauna ve hamamdan kaçının.",
    ],
    faq: [
      { q: "Biyostimülan ile dolgu arasındaki fark nedir?", a: "Dolgu hacmi doğrudan ve hemen tamamlar. Biyostimülan ise cildin kendi kollajenini üretmesini destekler; etkisi kademeli gelir." },
      { q: "Sonuçlar ne zaman görülür?", a: "Kollajen yapımı zaman aldığı için değişim genellikle 4–12 hafta içinde belirginleşir." },
      { q: "Kaç seans gerekir?", a: "Cildin durumuna göre çoğunlukla 1–3 seans planlanır. Seans aralığı genellikle 4–6 haftadır." },
      { q: "Hangi yaşta yapılabilir?", a: "Belirli bir yaş sınırı yoktur. Cilt kalitesindeki değişim fark edildiğinde değerlendirme yapılabilir." },
    ],
    related: ["cilt-yenileme", "saglikli-yas-alma", "yuz-sekillendirme"],
  },
  {
    slug: "cilt-yenileme",
    name: "Cilt yenileme",
    short: "Cilt yenileme",
    area: "Yüz, boyun, dekolte, el üstü",
    items: ["Mezoterapi", "PRP", "Polinükleotid"],
    seoTitle: "Cilt Yenileme Suadiye | Mezoterapi, PRP, Polinükleotid",
    seoDescription:
      "Mezoterapi, PRP ve polinükleotid ile cilt yenileme: nem, parlaklık, ince çizgiler ve göz altı. Suadiye'de hekim tarafından kişiye özel planlanır.",
    keywords: ["mezoterapi Suadiye", "PRP yüz", "polinükleotid", "somon DNA", "cilt yenileme Kadıköy", "göz altı mezoterapi"],
    summary:
      "Cildin nemini, parlaklığını ve dokusunu iyileştirmek için ciltten alınan veya cilde verilen besleyici maddelerle yapılan uygulamalar.",
    intro: [
      "Cilt yenileme uygulamaları yüzün şeklini değiştirmez; cildin kendisini iyileştirmeye odaklanır. Nem, ton eşitliği, ince çizgiler ve gözenek görünümü bu uygulamaların hedefidir.",
      "Hangi yöntemin seçileceği cildinizin ihtiyacına göre belirlenir. Çoğu zaman birkaç seanslık bir kür ve ardından koruyucu uygulamalar planlanır.",
    ],
    suitableFor: [
      "Cildi mat, susuz ve yorgun görünenler",
      "İnce çizgileri ve doku düzensizliği olanlar",
      "Göz altında incelme ve koyu görünüm yaşayanlar",
      "Önemli bir etkinlik öncesi cildini hazırlamak isteyenler",
    ],
    notSuitableFor: [
      "Gebelik ve emzirme dönemi",
      "Uygulama bölgesinde aktif enfeksiyon, akne alevlenmesi veya uçuk",
      "PRP için: bazı kan hastalıkları ve kan sulandırıcı kullanımı",
    ],
    steps: [
      { title: "Cilt analizi", text: "Cilt tipi, nem durumu, leke ve çizgiler değerlendirilir; hangi yöntemin uygun olduğu belirlenir." },
      { title: "Hazırlık", text: "Cilt temizlenir, gerekiyorsa uyuşturucu krem uygulanır. PRP'de bu sırada kanınız alınıp hazırlanır." },
      { title: "Uygulama", text: "Ürün çok ince iğnelerle veya özel bir cihazla cildin yüzeyel katmanına verilir." },
      { title: "Kür takibi", text: "Seanslar düzenli aralıklarla tekrarlanır ve cildin yanıtına göre plan güncellenir." },
    ],
    facts: [
      { label: "İşlem süresi", value: "20–45 dakika" },
      { label: "Seans", value: "Genellikle 3–4 seans, 2–4 hafta arayla" },
      { label: "Etkinin görülmesi", value: "İlk seanslardan itibaren kademeli" },
      { label: "Günlük yaşama dönüş", value: "Aynı gün; küçük kabarıklıklar 1–2 günde geçer" },
    ],
    details: [
      { name: "Mezoterapi", text: "Hyaluronik asit, vitamin, mineral ve amino asit içeren karışımlar cildin yüzeyel katmanına verilir. Nem ve parlaklık için sık tercih edilir." },
      { name: "PRP", text: "Kendi kanınızdan elde edilen, büyüme faktörlerinden zengin plazma cilde uygulanır. Doku onarımını ve cilt kalitesini destekler." },
      { name: "Polinükleotid", text: "DNA parçalarından elde edilen bu uygulama, dokunun onarım sürecini destekler. Özellikle ince ve hassas göz altı cildinde tercih edilir." },
    ],
    aftercare: [
      "İlk 12 saat makyaj yapmayın, yüzünüzü ılık suyla yıkayın.",
      "İlk 48 saat sauna, hamam ve güneşten kaçının; güneş koruyucu kullanın.",
      "Kür boyunca cildinize uygun bir bakım rutini sürdürün.",
    ],
    faq: [
      { q: "Mezoterapi ile PRP arasındaki fark nedir?", a: "Mezoterapide cilde dışarıdan hazırlanmış besleyici bir karışım verilir. PRP'de ise kendi kanınızdan elde edilen plazma kullanılır." },
      { q: "Polinükleotid nedir?", a: "Polinükleotidler, dokunun onarım sürecini destekleyen DNA parçalarıdır. Özellikle göz altı gibi ince ciltlerde kalite ve sıkılık için kullanılır." },
      { q: "Kaç seans gerekir?", a: "Genellikle 3–4 seanslık bir kür planlanır. Sonrasında cildin durumuna göre birkaç ayda bir koruyucu seans yapılabilir." },
      { q: "Uygulamadan sonra iz kalır mı?", a: "İğne noktalarında küçük kabarıklıklar ve hafif kızarıklık olabilir; genellikle 1–2 gün içinde geçer." },
    ],
    related: ["biyostimulanlar", "saglikli-yas-alma", "sac-sagligi"],
  },
  {
    slug: "yuz-sekillendirme",
    name: "Yüz şekillendirme",
    short: "Yüz şekillendirme",
    area: "Yüzün bütünü",
    items: ["Full Face", "Yüz oranlarının değerlendirilmesi"],
    seoTitle: "Full Face ve Yüz Şekillendirme | Yüz Oranı Analizi, Kadıköy",
    seoDescription:
      "Full Face yaklaşımı ile yüz oranlarının analizi ve bütüncül planlama. Tek bölgeye değil yüzün dengesine odaklanan medikal estetik uygulamalar, Suadiye.",
    keywords: ["full face", "yüz şekillendirme", "yüz oranları", "yüz analizi", "full face dolgu Kadıköy", "medikal estetik Suadiye"],
    summary:
      "Tek bir bölgeye değil yüzün bütününe bakan, oranları değerlendirip uygulamaları birlikte planlayan yaklaşım.",
    intro: [
      "Yüz, birbirini etkileyen bölgelerden oluşur. Orta yüzdeki hacim kaybı burun-dudak çizgisini derinleştirir; zayıf bir çene burnu daha belirgin gösterir. Bu yüzden yalnızca şikâyet edilen bölgeye odaklanmak çoğu zaman yetmez.",
      "Full Face yaklaşımında önce yüzünüzün oranları ölçülür. Ardından hangi bölgeye, hangi sırayla ve hangi yöntemle müdahale edileceği tek bir plan halinde belirlenir.",
    ],
    suitableFor: [
      "Yüzünde bir şeylerin değiştiğini hisseden ama nedenini bilemeyenler",
      "Daha önce tek bölgeye uygulama yaptırıp bütünlük arayanlar",
      "Uygulamaları zamana yayılmış bir plan içinde yaptırmak isteyenler",
    ],
    notSuitableFor: [
      "Gebelik ve emzirme dönemi",
      "Yüzde aktif enfeksiyon",
      "Gerçekçi olmayan beklentiler; planlama görüşmesinde bunu açıkça konuşuruz",
    ],
    steps: [
      { title: "Fotoğraf ve ölçüm", text: "Ön ve yan profilden standart fotoğraflar alınır. Yüzün üçte birleri, beşte birleri ve profil açıları değerlendirilir." },
      { title: "Öncelikleri belirleme", text: "Görünümü en çok etkileyen bölgeler sıralanır; sizin önceliklerinizle hekim değerlendirmesi birleştirilir." },
      { title: "Aşamalı plan", text: "Botoks, dolgu, biyostimülan ve cilt uygulamaları tek seansa sıkıştırılmadan, yüzün uyum sağlayacağı bir takvime yayılır." },
      { title: "Değerlendirme", text: "Her aşamadan sonra sonuç birlikte değerlendirilir ve plan buna göre güncellenir." },
    ],
    facts: [
      { label: "İlk görüşme", value: "Analiz ve planlama için yaklaşık 45 dakika" },
      { label: "Uygulama", value: "Plana göre bir veya birden çok ziyaret" },
      { label: "Etkinin görülmesi", value: "Uygulanan yönteme göre hemen veya kademeli" },
      { label: "Takip", value: "Her aşamadan sonra kontrol" },
    ],
    details: [
      { name: "Full Face", text: "Yüzün farklı bölgelerine yapılan uygulamaların birbirini tamamlayacak şekilde, tek bir bütün olarak planlanmasıdır. Az ürünle daha dengeli bir sonuç hedeflenir." },
      { name: "Yüz oranlarının değerlendirilmesi", text: "Alın, orta yüz ve alt yüzün birbirine oranı; göz, burun ve dudak arasındaki ilişki ve profil açıları ölçülür. Plan bu ölçümlere göre yapılır." },
    ],
    aftercare: [
      "Her yöntem için ayrı bakım önerileri verilir.",
      "Aşamalar arasında bekleme süresi, sonucun oturması için önemlidir.",
    ],
    faq: [
      { q: "Full Face tek seansta mı yapılır?", a: "Hayır, şart değildir. Çoğu zaman uygulamalar yüzün uyum sağlayabileceği bir takvime yayılır. Plan, ihtiyacınıza ve takviminize göre belirlenir." },
      { q: "Yüz analizi neden önemli?", a: "Şikâyet edilen bölge, sorunun kaynağı olmayabilir. Analiz, en az müdahaleyle en dengeli sonucu verecek bölgeyi bulmaya yardımcı olur." },
      { q: "Full Face daha fazla ürün demek mi?", a: "Gerekli değildir. Doğru bölgeye verilen destek, birçok bölgeye ayrı ayrı uygulama yapma ihtiyacını azaltabilir." },
      { q: "Görünümüm çok değişir mi?", a: "Amaç sizi değiştirmek değil, yüzünüzün dengesini geri kazandırmaktır. Plan, doğal ifadenizi koruyacak şekilde yapılır." },
    ],
    related: ["dolgu-uygulamalari", "botulinum-toksin", "biyostimulanlar"],
  },
  {
    slug: "sac-sagligi",
    name: "Saç sağlığı",
    short: "Saç sağlığı",
    area: "Saçlı deri",
    items: ["Saç mezoterapisi", "PRP"],
    seoTitle: "Saç Mezoterapisi ve Saç PRP | Suadiye, Kadıköy",
    seoDescription:
      "Saç dökülmesi ve saç telinde incelme için saç mezoterapisi ve PRP uygulamaları. Dökülmenin nedenine yönelik değerlendirme ve kür planı, Suadiye.",
    keywords: ["saç mezoterapisi Kadıköy", "saç PRP Suadiye", "saç dökülmesi tedavisi", "saç güçlendirme", "kadınlarda saç dökülmesi"],
    summary:
      "Saç köklerini besleyerek dökülmeyi azaltmayı ve saç telini güçlendirmeyi amaçlayan saçlı deri uygulamaları.",
    intro: [
      "Saç dökülmesinin stres, hormonlar, beslenme, mevsim ve genetik gibi birçok nedeni olabilir. Bu yüzden uygulamadan önce dökülmenin nedeni anlaşılmaya çalışılır; gerekirse kan tahlilleri istenir.",
      "Saç mezoterapisi ve PRP, saç köklerinin beslenmesini destekler. En iyi sonuç, dökülmenin nedenine yönelik yaklaşımla birlikte uygulandığında alınır.",
    ],
    suitableFor: [
      "Mevsimsel veya stres kaynaklı yoğun dökülme yaşayanlar",
      "Saç telinde incelme ve sıklık kaybı fark edenler",
      "Erken dönem kalıtsal (androgenetik) saç kaybı olanlar",
    ],
    notSuitableFor: [
      "Gebelik ve emzirme dönemi",
      "Saçlı deride aktif enfeksiyon",
      "PRP için: bazı kan hastalıkları ve kan sulandırıcı kullanımı",
      "Nedeni araştırılmamış ani ve yamalı saç kaybı (önce tanı gerekir)",
    ],
    steps: [
      { title: "Değerlendirme", text: "Dökülmenin süresi, şekli ve olası nedenleri konuşulur; saçlı deri incelenir, gerekirse tahlil istenir." },
      { title: "Yöntem seçimi", text: "Saç mezoterapisi, PRP veya ikisinin birlikte kullanıldığı bir kür planlanır." },
      { title: "Uygulama", text: "Saçlı deriye çok ince iğnelerle küçük miktarlarda uygulanır. PRP'de önce kanınız alınıp hazırlanır." },
      { title: "Kür takibi", text: "Seanslar düzenli aralıklarla tekrarlanır; ilerleme fotoğraflarla izlenir." },
    ],
    facts: [
      { label: "İşlem süresi", value: "20–45 dakika" },
      { label: "Seans", value: "Genellikle 4–6 seans, 2–4 hafta arayla" },
      { label: "Etkinin görülmesi", value: "Dökülmede azalma birkaç ay içinde" },
      { label: "Günlük yaşama dönüş", value: "Aynı gün" },
    ],
    details: [
      { name: "Saç mezoterapisi", text: "Vitamin, mineral, amino asit ve peptit içeren karışımlar saçlı deriye verilir. Saç köklerinin beslenmesini ve dolaşımı destekler." },
      { name: "PRP", text: "Kendi kanınızdan elde edilen, büyüme faktörlerinden zengin plazma saçlı deriye uygulanır. Saç köklerinin canlılığını destekler." },
    ],
    aftercare: [
      "Uygulama günü saçınızı yıkamayın.",
      "İlk 24 saat saç boyası, jöle gibi kimyasal ürünler kullanmayın.",
      "İlk 48 saat sauna ve hamamdan kaçının.",
    ],
    faq: [
      { q: "Saç mezoterapisi dökülmeyi durdurur mu?", a: "Mevsimsel ve stres kaynaklı dökülmede genellikle olumlu yanıt alınır. Kalıcı sonuç için dökülmenin nedenine yönelik yaklaşım da gerekir." },
      { q: "Saç PRP kaç seans yapılır?", a: "Genellikle 4–6 seanslık bir kür planlanır. Sonrasında birkaç ayda bir koruyucu seans önerilebilir." },
      { q: "Sonuç ne zaman görülür?", a: "Saç büyümesi yavaş bir süreç olduğu için dökülmedeki azalma genellikle birkaç ay içinde fark edilir." },
      { q: "Kadınlarda da uygulanır mı?", a: "Evet. Kadınlarda saç dökülmesinin hormonal ve beslenmeye bağlı nedenleri de değerlendirilerek planlama yapılır." },
    ],
    related: ["cilt-yenileme", "saglikli-yas-alma", "biyostimulanlar"],
  },
  {
    slug: "saglikli-yas-alma",
    name: "Sağlıklı yaş alma",
    short: "Sağlıklı yaş alma",
    area: "Cilt ve yaşam boyu plan",
    items: ["Cilt kalitesi", "Yaş alma yönetimi"],
    seoTitle: "Sağlıklı Yaş Alma ve Cilt Kalitesi Programı | Suadiye",
    seoDescription:
      "Cilt kalitesini korumaya ve yaş almayı yönetmeye yönelik uzun vadeli medikal estetik planı. Önleyici uygulamalar, bakım ve düzenli takip, Suadiye.",
    keywords: ["sağlıklı yaş alma", "anti aging Kadıköy", "cilt kalitesi", "önleyici estetik", "yaşlanma karşıtı uygulamalar Suadiye"],
    summary:
      "Tek seferlik uygulamalar yerine, cildinizin ve yüzünüzün yıllar içindeki değişimini birlikte yöneten uzun vadeli bir plan.",
    intro: [
      "Yaş almak durdurulacak bir şey değil, iyi yönetilecek bir süreçtir. Güneş, uyku, beslenme, stres ve sigara cildin yaşlanma hızını en az genetik kadar etkiler.",
      "Bu programda cildinizin bugünkü durumu değerlendirilir; günlük bakım rutini, önleyici uygulamalar ve takip ziyaretleri yıllık bir takvime bağlanır.",
    ],
    suitableFor: [
      "Yaşlanma belirtilerini erken dönemde yönetmek isteyenler",
      "Uygulamaları rastgele değil, bir plan içinde yaptırmak isteyenler",
      "Cilt bakımında neyin gerçekten işe yaradığını öğrenmek isteyenler",
    ],
    notSuitableFor: [
      "Uygulanacak yönteme göre ayrıca değerlendirilir",
    ],
    steps: [
      { title: "Başlangıç değerlendirmesi", text: "Cilt kalitesi, güneş hasarı, yaşam alışkanlıkları ve aile öyküsü konuşulur." },
      { title: "Bakım rutini", text: "Evde uygulayacağınız sade ve sürdürülebilir bir bakım rutini oluşturulur." },
      { title: "Yıllık plan", text: "Cilt yenileme, biyostimülan ve gerekirse diğer uygulamalar yıl içine dengeli şekilde yayılır." },
      { title: "Düzenli takip", text: "Belirli aralıklarla yapılan kontrollerde plan cildinizin yanıtına göre güncellenir." },
    ],
    facts: [
      { label: "İlk görüşme", value: "Yaklaşık 45 dakika" },
      { label: "Takip", value: "Genellikle 3–6 ayda bir" },
      { label: "Yaklaşım", value: "Önleyici ve kademeli" },
      { label: "Süre", value: "Uzun vadeli; yıllık planlanır" },
    ],
    details: [
      { name: "Cilt kalitesi", text: "Nem, esneklik, ton eşitliği ve doku; cilt yenileme ve kollajen uyarıcı uygulamalarla birlikte ele alınır." },
      { name: "Yaş alma yönetimi", text: "Yüzün yıllar içindeki değişimini öngören, gerektiğinde küçük ve zamanında müdahalelerle dengeyi koruyan bir yol haritasıdır." },
    ],
    aftercare: [
      "Her gün, kapalı havalarda da güneş koruyucu kullanın.",
      "Bakım rutininizi sade tutun ve düzenli uygulayın.",
      "Takip ziyaretlerinizi aksatmayın.",
    ],
    faq: [
      { q: "Hangi yaşta başlamalıyım?", a: "Belirli bir yaş yoktur. Önleyici yaklaşım, belirtiler belirginleşmeden başladığında daha az müdahaleyle sonuç verir." },
      { q: "Bu program bir paket mi?", a: "Hayır. Plan cildinizin ihtiyacına göre kişiye özel hazırlanır ve takiplerde güncellenir." },
      { q: "Evde bakım gerçekten fark yaratır mı?", a: "Evet. Güneşten korunma ve düzenli, sade bir bakım rutini, uygulamaların etkisini destekler ve süresini uzatır." },
    ],
    related: ["cilt-yenileme", "biyostimulanlar", "botulinum-toksin"],
  },
];

export const treatmentBySlug = (slug: string) => treatments.find((t) => t.slug === slug);

export const treatmentPath = (slug: string) => `/uygulamalar/${slug}/`;

/**
 * Alt uygulamaları Türkçe yazım kuralına uygun tek satırda birleştirir:
 * ilki büyük harfle başlar, diğerleri küçük; kısaltmalar (PRP) ve özel adlar (Full Face) korunur.
 */
export function formatItems(items: string[]): string {
  const keep = (w: string) => /^[A-ZÇĞİÖŞÜ]{2,}$/.test(w.split(" ")[0]) || w.startsWith("Full Face");
  return items
    .map((w, i) => (i === 0 || keep(w) ? w : w.charAt(0).toLocaleLowerCase("tr-TR") + w.slice(1)))
    .join(", ");
}
