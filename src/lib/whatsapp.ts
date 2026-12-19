import { site } from "@/config/site";

/** wa.me bağlantısı üretir; mesaj verilirse sohbet hazır metinle açılır. */
export function waLink(message?: string): string {
  const base = `https://wa.me/${site.phone.wa}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const defaultWaMessage =
  "Merhaba, uygulamalarınız hakkında bilgi almak ve ön görüşme planlamak istiyorum.";

export function treatmentWaMessage(treatmentName: string): string {
  return `Merhaba, ${treatmentName} hakkında bilgi almak istiyorum.`;
}

export const telLink = `tel:${site.phone.e164}`;
