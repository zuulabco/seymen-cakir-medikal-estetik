import { WhatsAppButton } from "@/components/WhatsAppButton";
import { site } from "@/config/site";
import { defaultWaMessage, telLink } from "@/lib/whatsapp";

type Props = { title?: string; text?: string; message?: string };

export function CtaBand({
  title = "Bir mesaj uzağınızdayız.",
  text = "Uygulamalar, uygunluk ve görüşme saatleri hakkındaki sorularınızı WhatsApp üzerinden yanıtlıyoruz. Ön görüşmeyi de aynı yerden planlayabilirsiniz.",
  message = defaultWaMessage,
}: Props) {
  return (
    <section className="border-t border-line bg-paper" aria-labelledby="cta-title">
      <div className="wrap grid gap-12 py-24 md:py-32 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <h2 id="cta-title" className="t-display max-w-[14ch]">{title}</h2>
        <div>
          <p className="max-w-[46ch] text-muted">{text}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton message={message} />
            <a href={telLink} className="btn btn-line">{site.phone.display}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
