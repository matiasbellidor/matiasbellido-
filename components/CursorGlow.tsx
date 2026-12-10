"use client";

import { useEffect, useRef } from "react";

/* Resplandor que sigue al cursor en todo el sitio (va en app/layout.tsx), solo en computadora y sin tapar nada. El
   aspecto y cuándo se ve están en globals.css (.cursor-glow); acá solo se mueve.
   Misma condición que el CSS (mouse con hover y puntero fino, 1024 px o más, sin "reducir movimiento"): si no se
   cumple no escucha el mouse, y se prende o apaga solo si cambia. Solo eventos de mouse. Sin re-render: el evento
   guarda la posición y un requestAnimationFrame escribe transform; el círculo se acerca por cuadro y el bucle se
   corta al llegar, así quieto no gasta nada. */
const QUERY = "(hover: hover) and (pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)";
/* Qué parte de la distancia al cursor recorre en cada cuadro (más alto = más pegado) */
const FOLLOW = 0.2;

export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia(QUERY);
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let frame = 0;
    let placed = false;
    let listening = false;

    const render = () => {
      x += (targetX - x) * FOLLOW;
      y += (targetY - y) * FOLLOW;
      if (Math.abs(targetX - x) < 0.5 && Math.abs(targetY - y) < 0.5) {
        x = targetX;
        y = targetY;
        frame = 0;
      } else {
        frame = requestAnimationFrame(render);
      }
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetX = e.clientX;
      targetY = e.clientY;
      // Al entrar aparece donde está el mouse, sin viajar desde donde se fue
      if (!placed) {
        x = targetX;
        y = targetY;
        placed = true;
      }
      el.dataset.active = "";
      if (!frame) frame = requestAnimationFrame(render);
    };
    const hide = () => {
      delete el.dataset.active;
      placed = false;
    };
    // El mouse salió de la ventana (relatedTarget null = no entró a otro elemento)
    const onOut = (e: MouseEvent) => {
      if (!e.relatedTarget) hide();
    };

    const start = () => {
      if (listening) return;
      listening = true;
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("mouseout", onOut);
      window.addEventListener("blur", hide);
    };
    const stop = () => {
      if (!listening) return;
      listening = false;
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseout", onOut);
      window.removeEventListener("blur", hide);
      cancelAnimationFrame(frame);
      frame = 0;
      hide();
    };
    const sync = () => (mq.matches ? start() : stop());

    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return <div ref={ref} className="cursor-glow" aria-hidden="true" />;
}
