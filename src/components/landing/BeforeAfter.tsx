import { useState, useRef, useEffect } from "react";
import before from "@/assets/before-after-2.jpg";
import after from "@/assets/before-after-3.jpg";
import kitchen from "@/assets/before-after-1.jpg";

export function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  useEffect(() => {
    const onMove = (e: MouseEvent | TouchEvent) => {
      if (!dragging.current || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const x = "touches" in e ? e.touches[0].clientX : e.clientX;
      const p = ((x - rect.left) / rect.width) * 100;
      setPos(Math.max(0, Math.min(100, p)));
    };
    const stop = () => (dragging.current = false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", onMove);
    window.addEventListener("mouseup", stop);
    window.addEventListener("touchend", stop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("mouseup", stop);
      window.removeEventListener("touchend", stop);
    };
  }, []);

  return (
    <section id="antes-depois" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <span className="text-accent text-xs uppercase tracking-[0.25em] font-medium">Antes & Depois</span>
          <h2 className="text-4xl md:text-5xl font-display mt-3 mb-4">
            A transformação fala por si.
          </h2>
          <p className="text-muted-foreground text-lg">
            Arraste para comparar — móveis renovados com acabamento premium.
          </p>
        </div>

        <div
          ref={ref}
          className="relative aspect-[16/10] max-w-5xl mx-auto rounded-3xl overflow-hidden border border-border shadow-premium select-none cursor-ew-resize"
          onMouseDown={() => (dragging.current = true)}
          onTouchStart={() => (dragging.current = true)}
        >
          <img src={after} alt="Depois da reforma" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
            <img
              src={before}
              alt="Antes da reforma"
              className="absolute inset-0 h-full object-cover"
              style={{ width: `${(100 / pos) * 100}%`, maxWidth: "none" }}
              loading="lazy"
            />
          </div>
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-background/80 backdrop-blur text-xs font-semibold uppercase tracking-wider">Antes</div>
          <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-semibold uppercase tracking-wider">Depois</div>
          <div className="absolute top-0 bottom-0 w-1 bg-accent shadow-glow" style={{ left: `${pos}%` }}>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-accent text-accent-foreground grid place-items-center font-bold shadow-premium">
              ⇆
            </div>
          </div>
        </div>

        <div className="mt-10 grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <div className="rounded-2xl overflow-hidden border border-border group">
            <img src={kitchen} alt="Cozinha planejada reformada" className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
            <div className="p-5 bg-card">
              <div className="text-xs text-accent uppercase tracking-wider mb-1">Cozinha planejada</div>
              <div className="font-display text-lg">Reforma completa de gabinetes</div>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden border border-border group">
            <img src={after} alt="Guarda-roupa renovado" className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
            <div className="p-5 bg-card">
              <div className="text-xs text-accent uppercase tracking-wider mb-1">Guarda-roupa</div>
              <div className="font-display text-lg">Portas novas e ferragens premium</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}