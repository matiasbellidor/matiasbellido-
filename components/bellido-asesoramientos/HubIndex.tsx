"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { HUB_SECTIONS, pad, useActiveSection } from "./shared";

/* Índice numerado 01–05 que sigue al scroll (desde lg, al costado derecho):
   el número de la sección actual en dorado y una línea de progreso que se
   llena (scaleY). El nombre se ve solo en pantallas anchas, donde no tapa el
   contenido; igual es parte del nombre accesible de cada link. */
export default function HubIndex() {
  const { t } = useLanguage();
  const labels = t.hub.nav.indexLabels;
  const active = useActiveSection(HUB_SECTIONS);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, mass: 0.3 });

  return (
    <nav aria-label={t.hub.nav.index} className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 lg:block xl:right-8">
      <ol className="relative flex flex-col items-end gap-4 pr-4">
        <span aria-hidden="true" className="absolute bottom-1 right-0 top-1 w-px overflow-hidden bg-white/10">
          <motion.span style={{ scaleY: progress }} className="block h-full w-full origin-top bg-[#C9A961]" />
        </span>
        {HUB_SECTIONS.map((id, i) => {
          const isActive = i === active;
          return (
            <li key={id}>
              <a href={`#${id}`} aria-current={isActive ? "location" : undefined} className="fit-focus group flex items-center gap-3 rounded">
                <span
                  className={`hidden text-xs font-medium transition-opacity duration-200 min-[1440px]:inline ${
                    isActive ? "text-fg opacity-100" : "text-fg-soft opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                  }`}
                >
                  {labels[i]}
                </span>
                <span className="sr-only min-[1440px]:hidden">{labels[i]}</span>
                <span className={`font-hub text-xs tabular-nums transition-colors ${isActive ? "text-[#C9A961]" : "text-fg-muted group-hover:text-fg"}`}>
                  {pad(i + 1)}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
