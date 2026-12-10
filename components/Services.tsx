"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BarChart3, Code2, Compass, Mic, type LucideIcon } from "lucide-react";
import Section from "./Section";
import { useLanguage } from "@/context/LanguageContext";

/* Curva de easing del resto de la página (Hero, Habilidades) */
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* Un ícono por tarjeta, en el orden de t.services.items */
const ICONS: LucideIcon[] = [Compass, BarChart3, Code2, Mic];

/* Servicios: encabezado centrado y 4 tarjetas de igual alto (1 columna en el
   celular, 2x2 en tablet, 4 en fila desde 1280 px). Ícono, título y bajada
   centrados; las viñetas, alineadas a la izquierda. Sin botón al final: el
   contacto está al final de la página.
   Movimiento: entrada en cascada (80 ms) una sola vez; con el mouse, la
   tarjeta sube 4 px, el borde y la sombra de .glass se encienden suave y el
   ícono crece a 1,05; cada viñeta subraya solo su texto de izquierda a
   derecha y lo retrae al salir. Todo se apaga con "reducir movimiento" y el
   hover existe solo con puntero fino (can-hover), así no queda pegado en el
   celular. */
export default function Services() {
  const { t } = useLanguage();
  const s = t.services;
  const reduced = !!useReducedMotion();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduced ? 0 : 0.08 } },
  };
  /* El estado inicial es el mismo en el servidor y en el cliente (y: 24): useReducedMotion da
     false en el servidor y true en el cliente con "reducir movimiento", y si el `hidden` dependía
     de eso React no podía hidratar la sección y la volvía a dibujar entera. Con "reducir
     movimiento" solo cambia la transición: el corrimiento es instantáneo y queda el fundido. */
  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: reduced ? 0.3 : 0.6, ease: EASE, ...(reduced ? { y: { duration: 0 } } : null) } },
  };

  return (
    <Section id="servicios" eyebrow={s.eyebrow} title={s.title} subtitle={s.subtitle} centered>
      <motion.ul
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-6 max-w-md md:max-w-none mx-auto"
      >
        {s.items.map((item, i) => {
          const Icon = ICONS[i] ?? Compass;
          return (
            /* Subgrid: ícono, título, descripción y viñetas ocupan las mismas 4 filas
               en todas las tarjetas de una fila, así las listas arrancan a la misma
               altura aunque un título o una descripción sean más largos. El espacio
               entre tarjetas apiladas lo da el margen (la grilla no tiene gap vertical). */
            /* key = posición, no el título: el título cambia con el idioma. Con
               key={item.title}, las tarjetas cuyo nombre es distinto en ES y EN
               (Producto & Marketing / Product & Marketing, Speaker…) se
               desmontaban al cambiar de idioma, nacían con el estado "hidden"
               del padre y, como la entrada es de una sola vez (once), nunca
               pasaban a "show": quedaban invisibles. Con la key fija solo
               cambia el texto. */
            <motion.li key={i} variants={fadeUp} data-step-row="" className="row-span-4 grid grid-rows-subgrid mb-6 xl:mb-0">
              <motion.article
                whileHover={reduced ? undefined : { y: -4 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="group/card glass rounded-2xl p-6 sm:p-7 row-span-4 grid grid-rows-subgrid justify-items-center content-start text-center"
              >
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-cyan/[0.08] border border-cyan/30 transition-transform duration-[250ms] ease-out motion-reduce:transition-none can-hover:group-hover/card:scale-105">
                  <Icon className="h-6 w-6 text-cyan" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold text-cyan mb-3 self-start">{item.title}</h3>
                <p className="text-sm text-fg-soft leading-relaxed self-start">{item.desc}</p>
                {/* Viñetas alineadas al principio, no centradas: es un punteo
                    (pedido de Matías, 2026-11-28, regla para todos los punteos) */}
                <ul className="mt-5 pt-5 w-full self-start border-t border-white/5 flex flex-col items-start gap-2.5 text-left">
                  {item.bullets.map((bullet, j) => (
                    <li key={j} className="group/item inline-flex items-center gap-2.5 text-sm text-fg-soft">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan/70 transition-transform duration-300 ease-out motion-reduce:transition-none can-hover:group-hover/item:scale-125"
                      />
                      <span className="relative transition-colors duration-300 ease-out can-hover:group-hover/item:text-fg after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-cyan after:transition-transform after:duration-300 after:ease-out motion-reduce:after:transition-none can-hover:group-hover/item:after:scale-x-100">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            </motion.li>
          );
        })}
      </motion.ul>
    </Section>
  );
}
