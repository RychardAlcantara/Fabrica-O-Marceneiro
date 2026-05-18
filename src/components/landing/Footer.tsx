import logo from "@/assets/logo.jpg";
import { whatsappUrl, WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { Instagram, Facebook, MessageCircle, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Fábrica O Marceneiro" className="h-12 w-12 rounded-md object-cover" />
              <div>
                <div className="font-display text-lg">Fábrica O Marceneiro</div>
                <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Móveis planejados</div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              Reformas, ajustes e finalização de serviços de marcenaria com acabamento premium.
            </p>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-accent mb-4">Contato</div>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent mb-3">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" /> Atendimento em toda região metropolitana
            </div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-accent mb-4">Redes sociais</div>
            <div className="flex gap-3">
              <a href="#" aria-label="Instagram" className="h-10 w-10 rounded-full border border-border grid place-items-center hover:border-accent hover:text-accent transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" aria-label="Facebook" className="h-10 w-10 rounded-full border border-border grid place-items-center hover:border-accent hover:text-accent transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="h-10 w-10 rounded-full border border-border grid place-items-center hover:border-accent hover:text-accent transition-colors">
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-border flex flex-col md:flex-row gap-3 justify-between text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} Fábrica O Marceneiro. Todos os direitos reservados.</div>
          <div>WhatsApp: +{WHATSAPP_NUMBER}</div>
        </div>
      </div>
    </footer>
  );
}