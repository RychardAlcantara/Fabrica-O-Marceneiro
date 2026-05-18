import { whatsappUrl } from "@/lib/whatsapp";
import { MessageCircle } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-gold opacity-[0.08]" />
      <div className="container mx-auto px-6 relative">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block text-accent text-xs uppercase tracking-[0.3em] font-medium mb-5">Pronto para começar?</span>
          <h2 className="text-4xl md:text-6xl font-display leading-[1.05] mb-6">
            Transforme seus móveis sem precisar <span className="text-gradient-gold italic">comprar tudo novo.</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
            Envie uma mensagem agora e receba seu orçamento em poucas horas. Sem compromisso.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-gradient-gold text-primary-foreground px-9 py-5 rounded-full font-semibold text-lg shadow-premium hover:shadow-glow hover:scale-[1.03] transition-all"
          >
            <MessageCircle className="h-5 w-5" />
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}