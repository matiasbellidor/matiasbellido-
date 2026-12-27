"use client";

import { m, useReducedMotion } from "framer-motion";
import { Quote } from "lucide-react";
import Section from "./Section";
import DropInText from "@/components/DropInText";
import { useLanguage } from "@/context/copy/portfolio";

/* Curva de easing premium (la misma del Hero) */
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* Largo de un texto en caracteres visibles: NFC junta la tilde con su letra («á» cuenta 1) */
const labelLength = (label: string) => Array.from(label.normalize("NFC")).length;

/* Copia ordenada de la más larga a la más corta. sort es estable: a igual largo queda el orden del copy. */
const byLengthDesc = (list: readonly string[]) => [...list].sort((a, b) => labelLength(b) - labelLength(a));

/* En el celular, Data & Analytics va en dos columnas de unos 117 px de texto (~16 caracteres a 14 px). Una habilidad
   más larga ocupa la fila entera: en media columna «Análisis exploratorio (EDA)» se partía en tres renglones. */
const PHONE_COLUMN_CHARS = 16;

export default function Bio() {
  const { t, lang } = useLanguage();
  const reduced = !!useReducedMotion();

  /* Las listas salen del copy del idioma activo y se ordenan acá, al mostrarlas: de la más larga a la más corta,
     así el orden queda bien en español y en inglés (los textos miden distinto) y al sumar habilidades nuevas */
  /* Data & Analytics tiene el triple de habilidades que las demás: ocupa toda la fila y reparte su lista. Desde sm,
     en columnas de CSS (se llenan de arriba abajo: cada columna sigue de la más larga a la más corta). En el
     celular, en una grilla de dos: las largas ocupan la fila entera y las cortas van de a dos, de izquierda a
     derecha. Las otras tres tarjetas van en una fila abajo. Con las cuatro en una fila, las tarjetas 2 a 4 se
     estiraban al alto de la primera y quedaban con más de la mitad vacía. Professional ocupa las dos columnas en
     tablet, donde va sola en su fila. */
  const skillCategories = [
    {
      number: "01",
      title: t.bio.categories.data,
      skills: byLengthDesc(t.bio.skills.data),
      card: "sm:col-span-2 lg:col-span-3",
      list: "grid grid-cols-2 gap-x-6 sm:block sm:columns-2 sm:gap-x-8 lg:columns-3 xl:columns-4",
      phoneGrid: true,
    },
    { number: "02", title: t.bio.categories.ai, skills: byLengthDesc(t.bio.skills.ai), card: "", list: "", phoneGrid: false },
    { number: "03", title: t.bio.categories.dev, skills: byLengthDesc(t.bio.skills.dev), card: "", list: "", phoneGrid: false },
    {
      number: "04",
      title: t.bio.categories.prof,
      skills: byLengthDesc(t.bio.skills.prof),
      card: "sm:col-span-2 lg:col-span-1",
      list: "sm:columns-2 sm:gap-x-8 lg:columns-1",
      phoneGrid: false,
    },
  ];

  /* Stagger de entrada (mismo lenguaje de movimiento que el Hero): las 4 categorías aparecen en cascada al llegar
     con el scroll */
  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduced ? 0 : 0.12 },
    },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 28 }, // igual en servidor y cliente (hidratación); con "reducir movimiento" el corrimiento es instantáneo
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduced ? 0.3 : 0.7, ease: EASE, ...(reduced ? { y: { duration: 0 } } : null) },
    },
  };

  return (
    <Section id="bio" eyebrow={t.bio.eyebrow} title={t.bio.title}>
      <m.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5 sm:gap-y-8 mb-24"
      >
        {/* Cada categoría en una tarjeta con el vidrio del tema y el título en el acento (azul en claro, celeste en
           oscuro). Sueltas sobre el fondo se veían grises. */}
        {skillCategories.map((category) => (
          <m.div
            key={category.title}
            variants={fadeUp}
            data-step-row=""
            className={`rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-1)] p-5 sm:p-6 shadow-[var(--glass-shadow)] ${category.card}`}
          >
            <div className="mb-5">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-sm font-mono text-cyan dark:text-cyan/60">{category.number}</span>
                <div className="h-px flex-1 bg-gradient-to-r from-cyan/40 to-transparent" />
              </div>
              <h3 className="text-lg font-semibold text-cyan tracking-wide uppercase">
                {category.title}
              </h3>
            </div>

            {/* Lista con punto y no píldoras: una píldora con un texto largo ("Metodologías Ágiles (Kanban,
               Scrum)") pasaba a dos líneas y se veía como un bulto junto a píldoras de una palabra. En una lista
               cualquier largo se acomoda igual (mismo punto + texto que Experiencia y Servicios).
               mb-2.5 por ítem y no space-y: con columnas, el margen de arriba corría el primer ítem de cada columna
               (el de abajo se pierde en el corte). -mb-2.5 en la lista compensa el del último. */}
            <ul className={`-mb-2.5 ${category.list}`}>
              {category.skills.map((skill) => (
                <li
                  key={skill}
                  className={`group/item flex items-start gap-3 mb-2.5 break-inside-avoid text-sm md:text-base text-[var(--fg)] dark:text-[var(--fg-soft)] leading-relaxed ${category.phoneGrid && labelLength(skill) > PHONE_COLUMN_CHARS ? "col-span-2" : ""}`}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan shrink-0 mt-2 transition-transform duration-300 ease-out motion-reduce:transition-none can-hover:group-hover/item:scale-125" />
                  {/* Mismo subrayado que las viñetas de Servicios: crece de izquierda a derecha solo debajo del
                     texto (can-hover: no queda pegado en el celular) */}
                  <span className="relative transition-colors duration-300 ease-out can-hover:group-hover/item:text-fg after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-cyan after:transition-transform after:duration-300 after:ease-out motion-reduce:after:transition-none can-hover:group-hover/item:after:scale-x-100">
                    {skill}
                  </span>
                </li>
              ))}
            </ul>
          </m.div>
        ))}
      </m.div>

      {/* data-step: parada de la navegación con flechas (SectionStepper) */}
      <div data-step="" className="relative max-w-4xl mx-auto">
        {/* 1. El divisor con las comillas entra primero */}
        <m.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="flex items-center justify-center mb-12"
        >
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-cyan/50" />
          <Quote className="w-6 h-6 text-cyan mx-4" strokeWidth={1.5} />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-cyan/50" />
        </m.div>

        <blockquote className="text-center">
          {/* 2. El manifiesto cae palabra por palabra al entrar en viewport */}
          <DropInText
            key={lang}
            text={`\u201C${t.bio.manifesto}\u201D`}
            className="font-sans text-xl md:text-2xl lg:text-3xl text-fg leading-relaxed font-normal"
          />

          {/* 3. La firma aparece al final, cuando las palabras ya asentaron */}
          <m.footer
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: reduced ? 0 : 1, ease: EASE }}
            className="mt-10 flex items-center justify-center gap-3"
          >
            <div className="h-px w-12 bg-cyan/40" />
            <cite className="text-base uppercase tracking-[0.25em] text-cyan not-italic font-medium">
              Matias Bellido
            </cite>
            <div className="h-px w-12 bg-cyan/40" />
          </m.footer>
        </blockquote>
      </div>
    </Section>
  );
}