import type { Metadata } from "next";
import { site } from "@/config/site";

export const ogImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: `${site.brand}, ${site.field}, ${site.address.neighborhood}`,
};

export const absoluteUrl = (path = "/") => `${site.url}${path.startsWith("/") ? path : `/${path}`}`;

type PageMeta = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  /** Başlığa marka eklenmesin (ana sayfada kendi başlığı tamdır). */
  absoluteTitle?: boolean;
};

export function pageMetadata({ title, description, path, keywords, absoluteTitle }: PageMeta): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = absoluteTitle ? title : `${title} | ${site.brand}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: site.locale,
      url,
      siteName: site.brand,
      title: fullTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
  };
}
