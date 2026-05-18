import { Star } from "lucide-react";

const reviews = [
  {
    name: "Mariana S.",
    role: "São Paulo, SP",
    text: "O marceneiro anterior abandonou minha cozinha pela metade. A Fábrica O Marceneiro finalizou tudo em uma semana, com acabamento impecável!",
  },
  {
    name: "Ricardo A.",
    role: "Alphaville, SP",
    text: "Reformaram meu guarda-roupa antigo e ficou com cara de novo. Trocaram corrediças, puxadores e alinharam todas as portas.",
  },
  {
    name: "Camila P.",
    role: "Moema, SP",
    text: "Profissionais pontuais, educados e caprichosos. Deixaram a casa limpa ao final do serviço. Recomendo de olhos fechados.",
  },
];

export function Testimonials() {
  return (
    <section id="depoimentos" className="py-24 md:py-32 bg-gradient-wood">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="text-accent text-xs uppercase tracking-[0.25em] font-medium">Depoimentos</span>
          <h2 className="text-4xl md:text-5xl font-display mt-3 mb-4">
            Clientes que voltaram a <span className="text-gradient-gold italic">amar seus móveis</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <article key={r.name} className="bg-card border border-border rounded-2xl p-7 hover:border-accent/40 transition-colors">
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-foreground/90 leading-relaxed mb-6">"{r.text}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="h-10 w-10 rounded-full bg-gradient-gold grid place-items-center font-bold text-primary-foreground">
                  {r.name[0]}
                </div>
                <div>
                  <div className="font-semibold text-sm">{r.name}</div>
                  <div className="text-xs text-muted-foreground">{r.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}