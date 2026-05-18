import hero from "@/assets/hero-workshop.jpg";
import { whatsappUrl } from "@/lib/whatsapp";
import { MessageCircle, Clock, ShieldCheck } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden">
      <img
        src={hero}
        alt="Oficina de marcenaria premium"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="relative container mx-auto px-6 pt-32 pb-20">
        <div className="max-w-3xl animate-fade-up">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-medium uppercase tracking-[0.2em] mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" /> Atendimento rápido
          </span>
          <h1 className="text-5xl md:text-7xl font-display font-semibold leading-[1.05] mb-6">
            Seu móvel merece <span className="text-gradient-gold italic">uma segunda chance.</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed">
            Especialistas em reformas, ajustes e finalização de serviços de marcenaria.
            Acabamento premium, prazos cumpridos e orçamento sem compromisso.
          </p>
          <div className="flex flex-wrap items-center gap-4 mb-12">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 bg-gradient-gold text-primary-foreground px-7 py-4 rounded-full font-semibold shadow-premium hover:shadow-glow hover:scale-[1.03] transition-all"
            >
              <MessageCircle className="h-5 w-5" />
              Solicitar orçamento no WhatsApp
            </a>
            <a href="#servicos" className="text-sm text-foreground/80 hover:text-accent transition-colors underline-offset-4 hover:underline">
              Ver serviços →
            </a>
          </div>
          <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2"><Clock className="h-4 w-4 text-accent" /> Resposta em minutos</div>
            <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-accent" /> Orçamento sem compromisso</div>
          </div>
        </div>
      </div>
    </section>
  );
}