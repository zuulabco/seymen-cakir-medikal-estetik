import { site } from "@/config/site";
import { defaultWaMessage, telLink, waLink } from "@/lib/whatsapp";

/** Telefonda her zaman görünen iki ana eylem. */
export function MobileActionBar() {
  return (
    <div id="mobil-eylem" className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-porcelain/95 backdrop-blur-md md:hidden">
      <div className="grid grid-cols-[auto_1fr] pb-[env(safe-area-inset-bottom)]">
        <a href={telLink} className="btn min-h-[3.9rem] border-r border-line px-6" aria-label={`Ara: ${site.phone.display}`}>
          Ara
        </a>
        <a href={waLink(defaultWaMessage)} target="_blank" rel="noopener" className="btn btn-solid min-h-[3.9rem]" data-event="whatsapp">
          WhatsApp&apos;tan yazın
        </a>
      </div>
    </div>
  );
}
