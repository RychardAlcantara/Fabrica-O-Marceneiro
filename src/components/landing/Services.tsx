import {
  Hammer, Shirt, Wrench, GripHorizontal, DoorOpen, Ruler, Settings, CheckCheck, Sparkles, ChefHat, LayoutPanelTop,
} from "lucide-react";

const services = [
  { icon: Hammer, title: "Reforma de armários planejados", desc: "Restauração completa com acabamento original ou modernizado." },
  { icon: Shirt, title: "Reforma de guarda-roupas", desc: "Estrutura, portas e ferragens revisadas e renovadas." },
  { icon: Wrench, title: "Troca de corrediças", desc: "Gavetas deslizando com suavidade e durabilidade." },
  { icon: GripHorizontal, title: "Troca de puxadores", desc: "Atualize o visual com peças modernas e premium." },
  { icon: DoorOpen, title: "Reforma de portas de móveis", desc: "Portas alinhadas, novas chapas e revestimentos." },
  { icon: Ruler, title: "Ajustes em móveis desalinhados", desc: "Nivelamento, prumo e fechamento perfeito." },
  { icon: Settings, title: "Conserto de dobradiças", desc: "Substituição e regulagem de qualquer modelo." },
  { icon: CheckCheck, title: "Finalização de obras inacabadas", desc: "Assumimos o serviço deixado por outro marceneiro." },
  { icon: Sparkles, title: "Manutenção de móveis planejados", desc: "Revisão preventiva que prolonga a vida do móvel." },
  { icon: ChefHat, title: "Reparos em cozinhas planejadas", desc: "Reforma de gabinetes, ilhas e bancadas." },
  { icon: LayoutPanelTop, title: "Instalação de painéis e nichos", desc: "Fixação segura e nivelada com acabamento limpo." },
];

export function Services() {
  return (
    <section id="servicos" className="py-24 md:py-32 bg-background relative">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mb-16">
          <span className="text-accent text-xs uppercase tracking-[0.25em] font-medium">Serviços</span>
          <h2 className="text-4xl md:text-5xl font-display mt-3 mb-4">
            Soluções completas em <span className="text-gradient-gold italic">marcenaria</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Do pequeno ajuste à reforma completa — cuidamos do seu móvel com a precisão de quem entende do ofício.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group relative bg-card border border-border rounded-2xl p-7 hover:border-accent/50 transition-all duration-500 hover:-translate-y-1 hover:shadow-premium overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-wood opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative">
                <div className="h-12 w-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                  <Icon className="h-5 w-5 text-accent" />
                </div>
                <h3 className="font-display text-lg mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}