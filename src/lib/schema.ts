import { site } from "@/config/site";
import type { FaqItem, Treatment } from "@/content/treatments";
import { treatmentPath, treatments } from "@/content/treatments";
import { absoluteUrl } from "@/lib/seo";

/** schema.org yapılandırılmış veri üreticileri (JSON-LD). */

const clinicId = `${site.url}/#klinik`;
const physicianId = `${site.url}/#hekim`;
const websiteId = `${site.url}/#website`;

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: site.address.street,
  addressLocality: site.address.district,
  addressRegion: site.address.city,
  postalCode: site.address.postalCode,
  addressCountry: site.address.country,
};

const openingHours = site.hours.length
  ? {
      openingHoursSpecification: site.hours.map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.days.map((d) => `https://schema.org/${dayName(d)}`),
        opens: h.opens,
        closes: h.closes,
      })),
    }
  : {};

function dayName(code: string) {
  const map: Record<string, string> = {
    Mo: "Monday", Tu: "Tuesday", We: "Wednesday", Th: "Thursday", Fr: "Friday", Sa: "Saturday", Su: "Sunday",
  };
  return map[code] ?? code;
}

export function organizationGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: absoluteUrl("/"),
        name: site.brand,
        inLanguage: "tr-TR",
        publisher: { "@id": clinicId },
      },
      {
        "@type": ["MedicalClinic", "MedicalBusiness"],
        "@id": clinicId,
        name: `${site.brand} ${site.field}`,
        url: absoluteUrl("/"),
        telephone: site.phone.e164,
        address: postalAddress,
        hasMap: site.mapsUrl,
        areaServed: site.areaServed.map((name) => ({ "@type": "Place", name })),
        availableService: treatments.map((t) => ({
          "@type": "MedicalProcedure",
          name: t.name,
          url: absoluteUrl(treatmentPath(t.slug)),
        })),
        employee: { "@id": physicianId },
        ...(site.social.instagram ? { sameAs: [site.social.instagram] } : {}),
        ...openingHours,
      },
      {
        "@type": "Physician",
        "@id": physicianId,
        name: site.doctor.fullName,
        url: absoluteUrl("/hakkimizda/"),
        telephone: site.phone.e164,
        address: postalAddress,
        ...(site.doctor.specialty ? { description: site.doctor.specialty } : {}),
        worksFor: { "@id": clinicId },
      },
    ],
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(faq: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function procedureSchema(t: Treatment) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    url: absoluteUrl(treatmentPath(t.slug)),
    name: t.seoTitle,
    description: t.seoDescription,
    inLanguage: "tr-TR",
    isPartOf: { "@id": websiteId },
    about: {
      "@type": "MedicalProcedure",
      name: t.name,
      description: t.summary,
      procedureType: "https://schema.org/PercutaneousProcedure",
      bodyLocation: t.area,
      howPerformed: t.steps.map((s) => `${s.title}: ${s.text}`).join(" "),
      contraindication: t.notSuitableFor,
    },
    provider: { "@id": clinicId },
  };
}
