import Link from "next/link";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export const metadata = { title: "Sayfa bulunamadı", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="wrap py-28 md:py-44">
      <h1 className="t-hero max-w-[12ch]">Bu sayfa bulunamadı.</h1>
      <p className="t-lead mt-10 max-w-[44ch] text-muted">
        Adres değişmiş ya da yanlış yazılmış olabilir. Uygulamalara göz atabilir veya sorunuzu doğrudan bize
        yazabilirsiniz.
      </p>
      <div className="mt-12 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-10">
        <WhatsAppButton />
        <Link href="/uygulamalar/" className="tlink self-start sm:self-auto">Uygulamaları inceleyin</Link>
      </div>
    </section>
  );
}
