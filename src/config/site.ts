/**
 * Sitenin tek ayar dosyası. İsim, unvan, telefon, adres ve alan adı
 * buradan değiştirildiğinde tüm sayfalara, meta etiketlerine ve
 * yapılandırılmış veriye (schema.org) otomatik yansır.
 */

export const site = {
  /** Canlı alan adı. Yayına alırken NEXT_PUBLIC_SITE_URL ile verin. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.drseymencakir.com").replace(/\/$/, ""),

  doctor: {
    name: "Seymen Çakır",
    title: "Uzm. Dr.",
    fullName: "Uzm. Dr. Seymen Çakır",
    /**
     * Uzmanlık branşı. Doldurulduğunda hakkımızda sayfasında ve schema'da görünür.
     * Örnek: "Dermatoloji Uzmanı"
     */
    specialty: "" as string,
  },

  /**
   * Geçici *.vercel.app adresinde site arama motorlarına kapalıdır; gerçek alan adı
   * NEXT_PUBLIC_SITE_URL ile verildiğinde indeksleme kendiliğinden açılır.
   */
  get indexable() {
    return !this.url.includes("vercel.app");
  },

  brand: "Uzm. Dr. Seymen Çakır",
  shortBrand: "Seymen Çakır",
  field: "Medikal Estetik",
  locale: "tr_TR",

  phone: {
    display: "0532 421 40 34",
    e164: "+905324214034",
    wa: "905324214034",
  },

  address: {
    street: "Suadiye Mah. Noter Sk. Lütfiye Hanım Apt. No:\u00a021 D:\u00a09 Kat:\u00a03",
    streetShort: "Noter Sk. No:\u00a021, Lütfiye Hanım Apt. Kat\u00a03, D:\u00a09",
    neighborhood: "Suadiye",
    district: "Kadıköy",
    city: "İstanbul",
    postalCode: "34740",
    country: "TR",
  },

  /** Google Haritalar'da adresi açar. GBP linki gelince bununla değiştirin. */
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Noter Sokak 21, Suadiye, Kadıköy, İstanbul"),

  /** Hizmet verilen çevre semtler (yerel SEO ve schema areaServed). */
  areaServed: ["Suadiye", "Kadıköy", "Bostancı", "Caddebostan", "Erenköy", "Göztepe", "Ataşehir", "Maltepe"],

  /**
   * Çalışma saatleri. Kesinleştiğinde doldurun; boş kaldıkça sitede
   * "Görüşme saatleri WhatsApp üzerinden planlanır" yazar ve schema'ya eklenmez.
   * Örnek: [{ days: ["Mo","Tu","We","Th","Fr"], opens: "10:00", closes: "19:00", label: "Hafta içi 10.00 – 19.00" }]
   */
  hours: [] as { days: string[]; opens: string; closes: string; label: string }[],

  social: {
    instagram: "" as string,
  },
} as const;

export type Site = typeof site;
