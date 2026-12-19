import { defaultWaMessage, waLink } from "@/lib/whatsapp";

type Props = {
  message?: string;
  label?: string;
  variant?: "solid" | "line" | "light" | "ghost-light";
  className?: string;
};

/** Tüm sitede tek eylem etiketi: "WhatsApp'tan yazın". */
export function WhatsAppButton({
  message = defaultWaMessage,
  label = "WhatsApp'tan yazın",
  variant = "solid",
  className = "",
}: Props) {
  return (
    <a href={waLink(message)} target="_blank" rel="noopener" className={`btn btn-${variant} ${className}`} data-event="whatsapp">
      {label}
    </a>
  );
}
