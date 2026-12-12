import { links } from "@/data/content";

/** wa.me link that opens WhatsApp with a ready-to-send message. */
export function whatsappUrl(message: string = links.whatsappMessage): string {
  return `https://wa.me/${links.whatsapp}?text=${encodeURIComponent(message)}`;
}
