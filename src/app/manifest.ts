import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.brand} ${site.field}`,
    short_name: site.shortBrand,
    description: "Suadiye'de medikal estetik uygulamaları",
    lang: "tr",
    start_url: "/",
    display: "browser",
    background_color: "#eceeea",
    theme_color: "#1e4b4d",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
