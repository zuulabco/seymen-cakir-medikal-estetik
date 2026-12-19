import Link from "next/link";
import { formatItems, treatmentPath, treatments } from "@/content/treatments";

/**
 * Uygulama dizini: editoryal satırlar. Her satır kendi sayfasına giden tek bağlantı.
 */
export function TreatmentIndex({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <ul className="border-b border-line">
      {treatments.map((t) => (
        <li key={t.slug} className="border-t border-line">
          <Link
            href={treatmentPath(t.slug)}
            className="group relative isolate grid gap-x-12 gap-y-3 py-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_7rem] md:items-center md:py-10"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-paper transition-transform duration-700 ease-[var(--ease-silk)] group-hover:scale-y-100"
            />
            <H className="text-[clamp(2.2rem,1.6rem+1.8vw,3.6rem)] leading-[1] tracking-[-0.01em] transition-transform duration-700 ease-[var(--ease-silk)] md:group-hover:translate-x-4">
              {t.name}
            </H>
            <span className="text-muted">{formatItems(t.items)}</span>
            <span aria-hidden="true" className="hidden justify-self-end md:block">
              <span className="block h-px w-10 bg-charcoal transition-[width] duration-700 ease-[var(--ease-silk)] group-hover:w-20" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
