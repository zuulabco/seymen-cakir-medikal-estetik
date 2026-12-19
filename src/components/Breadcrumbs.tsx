import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

type Crumb = { name: string; path: string };

export function Breadcrumbs({ items, light = false }: { items: Crumb[]; light?: boolean }) {
  const all = [{ name: "Ana sayfa", path: "/" }, ...items];
  return (
    <>
      <nav aria-label="Sayfa yolu" className={`t-caps text-[0.68rem] ${light ? "text-porcelain/75" : "text-muted"}`}>
        <ol className="flex flex-wrap gap-x-3 gap-y-1">
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.path} className="flex items-center gap-3">
                {last ? (
                  <span aria-current="page" className={light ? "text-porcelain" : "text-charcoal"}>{c.name}</span>
                ) : (
                  <>
                    <Link href={c.path} className="transition-opacity hover:opacity-60">{c.name}</Link>
                    <span aria-hidden="true">/</span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(all)} />
    </>
  );
}
