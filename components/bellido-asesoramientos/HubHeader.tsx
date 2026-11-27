"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Languages, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { BrandName } from "@/components/fitness/shared";
import logo from "@/app/icon.png";
import { HUB_SECTIONS, useActiveSection } from "./shared";

/* Header mínimo del hub: la "B" y el logotipo a la izquierda (regla de marca
   de Matías), anclas numeradas al centro (escritorio) e idioma a la derecha.
   Menos de lg: menú desplegable. Barra de lectura en el borde (scaleX).
   La entrada es CSS (.hub-header-in): con intro, aparece cuando se va. */
export default function HubHeader() {
  const { t, lang, setLang } = useLanguage();
  const nav = t.hub.nav;
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const activeId = HUB_SECTIONS[useActiveSection(HUB_SECTIONS)];
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, mass: 0.3 });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const toggleLang = () => setLang(lang === "es" ? "en" : "es");

  return (
    <header className="hub-header-in fixed left-0 right-0 top-3 z-50 px-3 sm:top-4 sm:px-4 md:px-8">
      <div ref={rootRef} className="mx-auto max-w-6xl">
        <div className="liquid-glass relative grid h-14 grid-cols-[1fr_auto] items-center gap-2 overflow-hidden rounded-full pl-3 pr-2 lg:grid-cols-[1fr_auto_1fr]">
          {/* Sin aria-label: el nombre sale del logotipo ("Bellido Asesoramientos").
              Un aria-label distinto del texto visible falla WCAG 2.5.3. */}
          <a href="#inicio" className="fit-focus flex min-w-0 items-center gap-2 justify-self-start rounded-full">
            <Image src={logo} alt="" width={32} height={32} priority className="h-8 w-8 shrink-0 object-contain" />
            <BrandName className="text-[1.4rem]" sub={0.42} />
          </a>

          <nav aria-label={nav.sections} className="hidden items-center gap-0.5 lg:flex">
            {nav.links.map((link) => {
              const isActive = link.id === activeId;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`fit-focus relative flex h-10 items-center gap-2 rounded-full px-3 text-sm font-medium transition-colors ${
                    isActive ? "text-fg" : "text-fg-muted hover:text-fg"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="hub-nav-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      className="absolute inset-0 rounded-full border border-cyan/30 bg-cyan/15"
                    />
                  )}
                  <span className={`relative font-hub text-[11px] tabular-nums ${isActive ? "text-[#C9A961]" : ""}`}>{link.n}</span>
                  <span className="relative whitespace-nowrap">{link.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1 justify-self-end">
            <button
              type="button"
              onClick={toggleLang}
              aria-label={`${lang.toUpperCase()}, ${nav.lang}`}
              className="fit-focus flex h-10 min-w-10 items-center justify-center gap-1.5 rounded-full px-3 transition-colors hover:bg-cyan/10"
            >
              <Languages className="h-4 w-4 text-cyan" aria-hidden="true" />
              <span className="font-mono text-xs uppercase text-fg-soft">{lang}</span>
            </button>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="hub-menu"
              aria-label={open ? nav.close : nav.menu}
              className="fit-focus grid h-10 w-10 place-items-center rounded-full text-fg transition-colors hover:bg-cyan/10 lg:hidden"
            >
              {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>

          <motion.span
            aria-hidden="true"
            style={{ scaleX: progress }}
            className="pointer-events-none absolute bottom-0 left-4 right-4 h-0.5 origin-left rounded-full bg-gradient-to-r from-cyan to-[#C9A961]"
          />
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              id="hub-menu"
              aria-label={nav.sections}
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="liquid-glass mt-2 origin-top rounded-3xl p-2 lg:hidden"
            >
              <ul className="flex flex-col">
                {nav.links.map((link) => {
                  const isActive = link.id === activeId;
                  return (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        onClick={() => setOpen(false)}
                        aria-current={isActive ? "location" : undefined}
                        className={`fit-focus flex h-12 items-center gap-3 rounded-full px-4 text-base font-medium transition-colors ${
                          isActive ? "bg-cyan/15 text-fg" : "text-fg-muted hover:text-fg"
                        }`}
                      >
                        <span className={`font-hub text-xs tabular-nums ${isActive ? "text-[#C9A961]" : ""}`}>{link.n}</span>
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
