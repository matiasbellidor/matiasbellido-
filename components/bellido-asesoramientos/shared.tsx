"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/* Piezas compartidas del hub /bellido-asesoramientos. Copy en t.hub
   (LanguageContext); el material visual sale de fitness.css y hub.css. */

/* Secciones numeradas 01–05, en el orden de la página */
export const HUB_SECTIONS = ["inicio", "nosotros", "metodo", "servicios", "contacto"] as const;

export const pad = (n: number) => String(n).padStart(2, "0");

export const HUB_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* Índice de la sección actual: la última cuyo borde de arriba ya pasó el 35 %
   de la pantalla (la misma regla que el menú de /educativo). Los bordes se
   miden una vez y de nuevo solo cuando algo cambia de tamaño. */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState(0);
  const key = ids.join(",");

  useEffect(() => {
    const list = key.split(",");
    let tops: number[] = [];
    let ticking = false;
    const measure = () => {
      const y = window.scrollY;
      tops = list.map((id) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + y : Number.POSITIVE_INFINITY;
      });
    };
    const update = () => {
      ticking = false;
      const probe = window.scrollY + window.innerHeight * 0.35;
      let current = 0;
      tops.forEach((top, i) => {
        if (top <= probe) current = i;
      });
      setActive(current);
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    const resize = new ResizeObserver(() => {
      measure();
      onScroll();
    });
    resize.observe(document.body);
    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      resize.disconnect();
    };
  }, [key]);

  return active;
}

/* Entradas al hacer scroll sin una instancia de Framer Motion por bloque: un
   solo IntersectionObserver para toda la página marca data-in y el CSS
   (.hub-reveal en hub.css) hace el fundido. Así la hidratación es más liviana.
   Solo se ocultan con <html class="hub-js"> (lo pone el layout): sin JS, todo
   se ve. Con "reducir movimiento" queda solo el fundido. */
let revealObserver: IntersectionObserver | null = null;

function observeReveal(el: Element) {
  revealObserver ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-in", "");
        revealObserver?.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -80px 0px" },
  );
  revealObserver.observe(el);
  return () => revealObserver?.unobserve(el);
}

export function useReveal<T extends Element>() {
  const ref = useRef<T>(null);
  useEffect(() => (ref.current ? observeReveal(ref.current) : undefined), []);
  return ref;
}

export function HubReveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`hub-reveal ${className}`} style={delay ? ({ "--d": `${delay}s` } as CSSProperties) : undefined}>
      {children}
    </div>
  );
}

/* Etiqueta numerada de cada sección: "02 ── Origen" */
export function SectionLabel({ n, label }: { n: string; label: string }) {
  return (
    <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] sm:tracking-[0.3em]">
      <span className="font-hub text-sm tabular-nums tracking-[0.12em] text-[#C9A961]">{n}</span>
      <span aria-hidden="true" className="h-px w-10 bg-white/20" />
      <span className="text-fg-soft">{label}</span>
    </p>
  );
}
