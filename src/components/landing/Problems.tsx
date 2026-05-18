import { whatsappUrl } from "@/lib/whatsapp";
import { AlertTriangle, ArrowRight } from "lucide-react";

const problems = [
  "Marceneiro abandonou a obra?",
  "Porta do armário não fecha?",
  "Gavetas travando?",
  "Móveis antigos precisando de reforma?",
  "Guarda-roupa desalinhado?",
  "Puxadores quebrados?",
];

export function Problems() {
  return (
    <section id="problemas" className="py-24 md:py-32 bg-gradient-wood relative">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-accent text-xs uppercase tracking-[0.25em] font-medium">Problemas que resolvemos</span>
            <h2 className="text-4xl md:text-5xl font-display mt-3 mb-6">
              Identificou algum desses <span className="text-gradient-gold italic">problemas?</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Não comprometa o investimento que você fez. Resolvemos em poucos dias, com um profissional que assume o serviço do início ao fim.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-accent font-semibold hover:gap-3 transition-all"
            >
              Quero resolver agora <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {problems.map((p) => (
              <div
                key={p}
                className="bg-card/60 backdrop-blur border border-border rounded-xl p-5 flex items-start gap-3 hover:border-accent/50 transition-colors"
              >
                <AlertTriangle className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <span className="text-sm font-medium leading-snug">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}