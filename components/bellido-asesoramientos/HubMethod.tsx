"use client";

import { useEffect, useRef, useState } from "react";
import { m } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { HubEmoji, type HubEmojiName } from "./emoji";
import { HUB_EASE, HubReveal, pad, SectionLabel } from "./shared";

const STEP_EMOJIS: HubEmojiName[] = ["magnifier", "calendar", "speech", "chartUp"];

/* 03 · Método: cómo acompaña el equipo, en 4 pasos que valen para las dos áreas. En escritorio el título y el
   contador quedan fijos (sticky) y el número cambia con el paso que está en el centro de la pantalla; cada tarjeta
   lleva su "01 / 04". */
export default function HubMethod() {
  const { t } = useLanguage();
  const method = t.hub.method;
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const total = pad(method.steps.length);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.processStep ?? 0));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.current.forEach((item) => item && observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="metodo" className="relative px-4 py-24 sm:px-6 md:px-16 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <HubReveal>
            <SectionLabel n="03" label={method.eyebrow} />
            <h2 className="mt-8 font-hub text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-fg">{method.title}</h2>
          </HubReveal>
          {/* Contador tipo odómetro: una tira con los números que se desplaza (un solo transform), así un salto de
             varios pasos no encima nada */}
          <p aria-hidden="true" className="mt-10 hidden items-baseline gap-3 font-hub tabular-nums lg:flex">
            <span className="relative inline-block h-[1em] overflow-hidden text-[6rem] font-semibold leading-none text-[#C9A961]">
              <m.span
                data-active={active}
                className="flex flex-col"
                initial={false}
                animate={{ y: `${-active}em` }}
                transition={{ duration: 0.45, ease: HUB_EASE }}
              >
                {method.steps.map((_, i) => (
                  <span key={i} className="block h-[1em]">
                    {pad(i + 1)}
                  </span>
                ))}
              </m.span>
            </span>
            <span className="text-2xl text-fg-muted">/ {total}</span>
          </p>
        </div>
        {/* key por posición: con key por título, al cambiar de idioma las tarjetas se volvían a montar y el
           observer seguía mirando las viejas */}
        <ol className="space-y-4">
          {method.steps.map((step, i) => (
            <li
              key={i}
              ref={(el) => {
                items.current[i] = el;
              }}
              data-process-step={i}
            >
              <HubReveal delay={0.04}>
                <div className={`fit-surface rounded-3xl p-6 transition-colors duration-300 md:p-8 ${i === active ? "!border-[#C9A961]/45" : ""}`}>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-hub text-sm font-semibold tabular-nums text-[#C9A961]">
                      {pad(i + 1)} / {total}
                    </span>
                    <HubEmoji name={STEP_EMOJIS[i % STEP_EMOJIS.length]} className="h-8 w-8" />
                  </div>
                  <h3 className="mt-5 font-hub text-2xl font-semibold text-fg">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-fg-soft">{step.desc}</p>
                </div>
              </HubReveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
