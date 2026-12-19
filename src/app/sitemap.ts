import type { MetadataRoute } from "next";
import { treatmentPath, treatments } from "@/content/treatments";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages: { path: string; priority: number; changeFrequency: "monthly" | "yearly" }[] = [
    { path: "/", priority: 1, changeFrequency: "monthly" },
    { path: "/uygulamalar/", priority: 0.9, changeFrequency: "monthly" },
    ...treatments.map((t) => ({ path: treatmentPath(t.slug), priority: 0.8, changeFrequency: "monthly" as const })),
    { path: "/hakkimizda/", priority: 0.7, changeFrequency: "yearly" },
    { path: "/iletisim/", priority: 0.7, changeFrequency: "yearly" },
    { path: "/kvkk/", priority: 0.2, changeFrequency: "yearly" },
    { path: "/gizlilik/", priority: 0.2, changeFrequency: "yearly" },
  ];
  return pages.map((p) => ({ url: absoluteUrl(p.path), lastModified, changeFrequency: p.changeFrequency, priority: p.priority }));
}
