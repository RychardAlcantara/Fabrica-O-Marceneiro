import { Zap, Award, Sparkles, Brush, FileCheck, Building2 } from "lucide-react";

const items = [
  { icon: Zap, title: "Atendimento rápido", desc: "Resposta imediata e visita agendada em poucos dias." },
  { icon: Award, title: "Profissionais especializados", desc: "Equipe com anos de experiência em móveis planejados." },
  { icon: Sparkles, title: "Acabamento de qualidade", desc: "Padrão premium em cada detalhe entregue." },
  { icon: Brush, title: "Serviço limpo e organizado", desc: "Respeitamos sua casa: proteção e limpeza ao final." },
  { icon: FileCheck, title: "Orçamento sem compromisso", desc: "Diagnóstico transparente, sem taxas escondidas." },
  { icon: Building2, title: "Residencial e comercial", desc: "Atendemos apartamentos, casas e escritórios." },
];

export function Differentials() {
  return (
    <section id="diferenciais" className="py-24 md:py-32 bg-background relative">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="text-accent text-xs uppercase tracking-[0.25em] font-medium">Diferenciais</span>
          <h2 className="text-4xl md:text-5xl font-display mt-3 mb-4">
            Por que escolher a <span className="text-gradient-gold italic">Fábrica O Marceneiro</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-3xl overflow-hidden border border-border">
          {items.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-card p-8 hover:bg-secondary transition-colors group">
              <Icon className="h-7 w-7 text-accent mb-5 group-hover:scale-110 transition-transform" />
              <h3 className="font-display text-xl mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}