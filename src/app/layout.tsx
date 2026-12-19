import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { MobileActionBar } from "@/components/MobileActionBar";
import { site } from "@/config/site";
import { organizationGraph } from "@/lib/schema";
import { ogImage } from "@/lib/seo";
import "./globals.css";

// Başlıklar: Cormorant Garamond. Büyük boyda 500, küçük boyda 600 ağırlık.
const serif = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-serif-display",
});

const jost = Jost({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-jost",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.brand} | ${site.field}, Suadiye – Kadıköy`,
    template: `%s | ${site.brand}`,
  },
  description:
    "Suadiye'de medikal estetik: botoks, dolgu, biyostimülan, cilt yenileme, Full Face ve saç sağlığı uygulamaları. Yüz analizi ve kişiye özel plan. WhatsApp'tan bilgi alın.",
  applicationName: site.brand,
  authors: [{ name: site.doctor.fullName }],
  creator: site.doctor.fullName,
  formatDetection: { telephone: true, address: true, email: false },
  robots: site.indexable
    ? { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 }
    : { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.brand,
    images: [ogImage],
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  other: {
    "geo.region": "TR-34",
    "geo.placename": `${site.address.neighborhood}, ${site.address.district}, ${site.address.city}`,
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f4f1",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={`${serif.variable} ${jost.variable}`} data-scroll-behavior="smooth">
      <body>
        <a
          href="#icerik"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-charcoal focus:px-5 focus:py-3 focus:text-porcelain"
        >
          İçeriğe geç
        </a>
        <Header />
        <main id="icerik">{children}</main>
        <Footer />
        <MobileActionBar />
        <JsonLd data={organizationGraph()} />
      </body>
    </html>
  );
}
