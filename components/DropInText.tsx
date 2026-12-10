"use client";

import { Fragment, useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";

/* Cada letra cae a su lugar al entrar en pantalla. Un solo
   requestAnimationFrame lanza cada letra cuando le toca (cada STAGGER_MS) con
   la Web Animations API: no dispara eventos en el DOM y se animan ~25 letras a
   la vez (con una animación CSS con delay por letra eran ~330 capas). */

const STAGGER_MS = 12;
const DURATION_MS = 300;
const EASING = "cubic-bezier(0.22, 1, 0.36, 1)";
const FROM: Keyframe = { opacity: 0, transform: "translateY(-12px)" };
const TO: Keyframe = { opacity: 1, transform: "none" };

export default function DropInText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const reduced = !!useReducedMotion();
  const ref = useRef<HTMLParagraphElement>(null);
  const shown = useInView(ref, { once: true, amount: 0.2 });

  useEffect(() => {
    const root = ref.current;
    if (!shown || !root) return;
    // Solo las que todavía no cayeron (al cambiar de idioma React reusa algunas)
    const chars = Array.from(root.querySelectorAll<HTMLElement>(".drop-char")).filter((el) => el.style.opacity !== "1");
    const settle = (el: HTMLElement) => {
      el.style.opacity = "1";
      el.style.transform = "none";
    };
    /* Con "reducir movimiento" las letras ya se ven quietas por CSS (.drop-char en globals.css):
       solo se fija el estado final, sin animar */
    if (reduced || typeof chars[0]?.animate !== "function") {
      chars.forEach(settle);
      return;
    }
    let next = 0;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      // Todas las letras a las que ya les tocó en este cuadro
      while (next < chars.length && next * STAGGER_MS <= now - start) {
        const el = chars[next++];
        settle(el);
        el.animate([FROM, TO], { duration: DURATION_MS, easing: EASING });
      }
      if (next < chars.length) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      // Si se desmonta o cambia el texto a mitad de camino, nada queda escondido
      for (let i = next; i < chars.length; i++) settle(chars[i]);
    };
  }, [shown, text, reduced]);

  if (typeof text !== "string" || !text) return null;
  /* Siempre la misma estructura (también con "reducir movimiento"): useReducedMotion da false en el
     servidor y true en el cliente, y un <p> distinto rompía la hidratación de Habilidades (#425) */

  return (
    <p ref={ref} className={className}>
      {/* El texto entero para lectores de pantalla (aria-label no vale en un <p>);
          las letras animadas quedan ocultas para ellos */}
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((w, wi, words) => (
          <Fragment key={`${w}-${wi}`}>
            {/* inline-block por palabra: nunca la corta a la mitad */}
            <span className="inline-block">
              {Array.from(w).map((c, ci) => (
                <span key={ci} className="drop-char">
                  {c}
                </span>
              ))}
            </span>
            {wi < words.length - 1 ? " " : ""}
          </Fragment>
        ))}
      </span>
    </p>
  );
}
