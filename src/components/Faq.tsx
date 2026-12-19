import { JsonLd } from "@/components/JsonLd";
import type { FaqItem } from "@/content/treatments";
import { faqSchema } from "@/lib/schema";

export function Faq({ items, withSchema = true }: { items: FaqItem[]; withSchema?: boolean }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.q}>
          <summary>
            <span>{f.q}</span>
            <span className="faq-mark" aria-hidden="true" />
          </summary>
          <div>
            <p>{f.a}</p>
          </div>
        </details>
      ))}
      {withSchema && <JsonLd data={faqSchema(items)} />}
    </div>
  );
}
