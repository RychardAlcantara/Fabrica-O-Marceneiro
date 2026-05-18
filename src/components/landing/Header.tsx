import { useState, useEffect } from "react";
import logo from "@/assets/logo.jpg";
import { whatsappUrl } from "@/lib/whatsapp";

const links = [
  { href: "#servicos", label: "Serviços" },
  { href: "#problemas", label: "Problemas" },
  { href: "#antes-depois", label: "Antes & Depois" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#depoimentos", label: "Depoimentos" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled ? "bg-background/85 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3">
          <img src={logo} alt="Fábrica O Marceneiro" className="h-12 w-12 rounded-md object-cover" />
          <div className="hidden sm:block leading-tight">
            <div className="font-display text-base tracking-wide">Fábrica O Marceneiro</div>
            <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Móveis planejados</div>
          </div>
        </a>
        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-muted-foreground hover:text-accent transition-colors">
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-2 bg-gradient-gold text-primary-foreground px-5 py-2.5 rounded-full text-sm font-semibold shadow-glow hover:scale-[1.03] transition-transform"
        >
          Orçamento no WhatsApp
        </a>
      </div>
    </header>
  );
}