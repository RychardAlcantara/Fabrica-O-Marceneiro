import { whatsappUrl } from "@/lib/whatsapp";
import { MessageCircle } from "lucide-react";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full grid place-items-center text-white shadow-premium hover:scale-110 transition-transform"
      style={{ background: "var(--whatsapp)" }}
    >
      <MessageCircle className="h-6 w-6" />
      <span className="absolute inset-0 rounded-full animate-ping" style={{ background: "var(--whatsapp)", opacity: 0.3 }} />
    </a>
  );
}