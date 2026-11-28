"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, ChevronDown, List, Pause, Play } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { EASE, FitnessSection, Reveal, SectionHeading, WhatsAppButton } from "@/components/fitness/shared";
import { Emoji, type EmojiName } from "./emoji";
import subjectStyles from "./subjects.module.css";
import { useMarquee } from "./useMarquee";
/* Logos de universidades a color (oficiales), recortados al contenido, 96 px de alto (receta en el vault) */
import uniUBA from "@/public/educativo/universidades/uba.png";
import uniUB from "@/public/educativo/universidades/ub.png";
import uniITBA from "@/public/educativo/universidades/itba.png";
import uniUCEMA from "@/public/educativo/universidades/ucema.png";
import uniUTN from "@/public/educativo/universidades/utn.png";
import uniUCA from "@/public/educativo/universidades/uca.png";
import uniUdeSA from "@/public/educativo/universidades/udesa.png";
import uniUTDT from "@/public/educativo/universidades/utdt.png";
import uniUP from "@/public/educativo/universidades/up.png";
import uniUSAL from "@/public/educativo/universidades/usal.png";

/* Secciones de contenido de /educativo, con las mismas piezas que /fitness
   (FitnessSection, SectionHeading, Reveal, .fit-surface). Propuesta corta:
   una idea por tarjeta, una línea por idea. Un emoji de Apple por ítem, en
   el mismo orden que t.educativo. */
const METHOD_EMOJIS: EmojiName[] = ["magnifier", "brick", "calendar"];
const PROBLEM_EMOJIS: EmojiName[] = ["hourglass", "abacus", "brick", "anxious"];

const itemIn = (i: number, step = 0.08) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -60px 0px" },
  transition: { duration: 0.5, ease: EASE, delay: i * step },
});

const H2 = "font-display text-[clamp(1.875rem,5.5vw,3rem)] font-bold leading-[1.1] tracking-tight text-fg";
const EYEBROW = "text-xs font-semibold uppercase tracking-[0.3em] text-cyan mb-4";

/* ── Método: tres tarjetas, justo después del hero ── */
export function EducativoMethod() {
  const { t } = useLanguage();
  const m = t.educativo.method;

  return (
    <FitnessSection id="metodo">
      <SectionHeading eyebrow={m.eyebrow} title={m.title} />
      <ol className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
        {m.steps.map((step, i) => (
          <motion.li key={step.title} {...itemIn(i, 0.1)} className="fit-surface rounded-3xl p-6 flex flex-col">
            <div className="flex items-center justify-between gap-3">
              <span className="w-12 h-12 rounded-2xl bg-cyan/10 flex items-center justify-center" aria-hidden="true">
                <Emoji name={METHOD_EMOJIS[i % METHOD_EMOJIS.length]} className="w-8 h-8" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-cyan">
                {m.stepLabel} {i + 1}
              </span>
            </div>
            <h3 className="mt-5 font-display text-xl font-semibold text-fg">{step.title}</h3>
            <p className="mt-1 text-sm md:text-base text-fg-soft leading-relaxed">{step.desc}</p>
          </motion.li>
        ))}
      </ol>
    </FitnessSection>
  );
}

/* ── Quién soy: dos líneas. Sin proyectos ni nada del portfolio (pedido
   de Matías); la vuelta al portfolio está solo en el pie. ── */
export function EducativoAbout() {
  const { t } = useLanguage();
  const a = t.educativo.about;

  return (
    <FitnessSection id="sobre-mi">
      {/* Sin cajas (pedido de Matías, 2026-11-28): cada bloque va directo sobre el fondo y
          alineado a la izquierda, con aire entre uno y otro. Escritorio: arriba, el texto y el
          carrusel de universidades lado a lado; debajo, las materias a todo el ancho; al
          final, el link al portfolio. Celular y tablet: una columna (texto, materias,
          universidades, link). */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-14 lg:items-center">
        <Reveal className="min-w-0 lg:col-start-1 lg:row-start-1">
          <p className={EYEBROW}>{a.eyebrow}</p>
          <h2 className={H2}>{a.title}</h2>
          <p className="mt-6 text-base md:text-lg text-fg-soft leading-relaxed">{a.text}</p>
        </Reveal>
        <Reveal delay={0.1} className="min-w-0 lg:col-span-2 lg:row-start-2">
          <SubjectsBlock />
        </Reveal>
        <Reveal delay={0.1} className="min-w-0 lg:col-start-2 lg:row-start-1">
          <UniversitiesBlock />
        </Reveal>
        {/* Para quien quiere saber más de Matías: al portfolio profesional, discreto */}
        <Reveal className="min-w-0 lg:col-span-2 lg:row-start-3 flex flex-wrap items-center gap-x-4 gap-y-3 text-sm text-fg-soft">
          <span>{a.portfolioIntro}</span>
          <Link
            href="/"
            className="fit-surface fit-focus inline-flex h-11 items-center gap-2 rounded-full px-5 font-semibold text-fg transition-colors hover:border-cyan/50 hover:text-cyan touch-manipulation"
          >
            {a.portfolioCta}
            <ArrowRight className="w-4 h-4 text-cyan" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </FitnessSection>
  );
}

/* ── Materias: título, carrusel de materias, botones y niveles; sin caja. ── */
function SubjectsBlock() {
  const { t } = useLanguage();
  const a = t.educativo.about;
  const titleId = useId();

  return (
    <section aria-labelledby={titleId}>
      <h3 id={titleId} className="text-xs font-semibold uppercase tracking-[0.2em] text-fg-muted">
        {a.subjectsTitle}
      </h3>
      <SubjectsCarousel />
      <p className="mt-4 text-sm text-fg-soft">{a.levels}</p>
    </section>
  );
}

/* ── Universidades de los alumnos (pedido de Matías, 2026-11-28): carrusel de 3 filas
   que se mueven en sentidos alternos, con fichas claras iguales (248 × 92 px) y cada
   logo a color con el nombre de la universidad:
   - "solo": el logo ya trae el nombre legible (Belgrano, San Andrés);
   - "side": logo cuadrado o casi, con el nombre a su derecha (sello de la UCA,
     águila de UCEMA, ITBA, USAL, di tella, UP);
   - "stack": logo ancho (.UBA, UTN), con el nombre debajo.
   Nunca el sello solo. Fuentes: Wikimedia Commons (dominio público; UdeSA y UCA,
   CC BY-SA 4.0) y los sitios de UTDT y UCEMA. La aclaración (sin convenio ni
   relación) va debajo, chica y apagada. ── */
type UniLayout = "solo" | "side" | "stack";
const UNIS_ROWS: { logo: StaticImageData; name: string; layout: UniLayout }[][] = [
  [
    { logo: uniUBA, name: "Universidad de Buenos Aires", layout: "stack" },
    { logo: uniUB, name: "Universidad de Belgrano", layout: "solo" },
    { logo: uniITBA, name: "Instituto Tecnológico de Buenos Aires", layout: "side" },
    { logo: uniUCEMA, name: "Universidad del CEMA", layout: "side" },
  ],
  [
    { logo: uniUCA, name: "Universidad Católica Argentina", layout: "side" },
    { logo: uniUTN, name: "Universidad Tecnológica Nacional", layout: "stack" },
    { logo: uniUdeSA, name: "Universidad de San Andrés", layout: "solo" },
  ],
  [
    { logo: uniUP, name: "Universidad de Palermo", layout: "side" },
    { logo: uniUTDT, name: "Universidad Torcuato Di Tella", layout: "side" },
    { logo: uniUSAL, name: "Universidad del Salvador", layout: "side" },
  ],
];
/* Caja máxima del logo según el diseño: el logo entra sin deformarse (object-contain) */
const UNI_BOX: Record<UniLayout, { w: number; h: number }> = {
  solo: { w: 216, h: 54 },
  side: { w: 80, h: 56 },
  stack: { w: 140, h: 36 },
};
const uniSize = (logo: StaticImageData, layout: UniLayout) => {
  const box = UNI_BOX[layout];
  const aspect = logo.width / logo.height;
  const h = Math.min(box.h, box.w / aspect);
  return { w: Math.round(h * aspect), h: Math.round(h) };
};

/* Velocidad de cada fila en px/s (las filas pares van al revés). El resto del comportamiento
   (más lento con el mouse encima, deslizar, pausa con el foco del teclado) lo da useMarquee. */
const UNI_SPEED = [22, 26, 24];

function UniversitiesCarousel({ labelId, hint }: { labelId: string; hint: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const hintId = useId();
  useMarquee(wrapRef, { speeds: UNI_SPEED, pauseOnFocus: true });

  const list = (items: (typeof UNIS_ROWS)[number], dup: boolean) => (
    <ul className={`${subjectStyles.uniList} ${dup ? subjectStyles.dup : ""}`} aria-hidden={dup || undefined}>
      {items.map(({ logo, name, layout }) => {
        const { w, h } = uniSize(logo, layout);
        return (
          <li key={name} className={subjectStyles.uniTile} data-layout={layout}>
            <Image
              src={logo}
              /* Con el nombre escrito al lado, la imagen es decorativa */
              alt={layout === "solo" ? name : ""}
              width={w}
              height={h}
              sizes={`${w}px`}
              draggable={false}
              /* Sin lazy: las fichas que esperan fuera de la franja (overflow
                 hidden) no cuentan como visibles y entrarían en blanco */
              loading="eager"
              className="shrink-0 object-contain"
              style={{ width: w, height: h }}
            />
            {layout !== "solo" && (
              <span
                className={`min-w-0 font-semibold leading-tight text-slate-700 ${layout === "stack" ? "text-center text-xs" : "text-left text-[13px]"}`}
              >
                {name}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );

  return (
    <div ref={wrapRef} data-carousel role="group" aria-labelledby={labelId} aria-describedby={hintId} tabIndex={0} className={subjectStyles.unis}>
      <span id={hintId} className="sr-only">
        {hint}
      </span>
      {UNIS_ROWS.map((items, r) => (
        <div key={r} data-marquee-row className={subjectStyles.uniRow}>
          <div className={subjectStyles.uniTrack}>
            {list(items, false)}
            {list(items, true)}
          </div>
        </div>
      ))}
    </div>
  );
}

function UniversitiesBlock() {
  const { t } = useLanguage();
  const a = t.educativo.about;
  const titleId = useId();

  return (
    <section aria-labelledby={titleId} className="min-w-0">
      <h3 id={titleId} className="text-xs font-semibold uppercase tracking-[0.2em] text-fg-muted">
        {a.unisTitle}
      </h3>
      <UniversitiesCarousel labelId={titleId} hint={a.unisHint} />
      {/* La aclaración, debajo del carrusel: arriba cortaba la lectura */}
      <p className="mt-4 text-xs leading-snug text-fg-muted">{a.unisNote}</p>
    </section>
  );
}

/* ── Materias: carrusel que pasa solo (pedido de Matías, como la cinta del
   hub anterior), más lento con el mouse encima, quieto fuera de pantalla y
   con botón de pausa (WCAG 2.2.2). Abajo, "Ver lista completa" despliega
   todas y "Consultar por otras materias" abre WhatsApp. La última materia
   ("Y más: consultame la tuya") no va en el carrusel: la reemplaza ese botón.
   Solo la primera copia del carrusel es accesible; la segunda va aria-hidden. ── */
/* px/s de la cinta de materias */
const SUBJECTS_SPEED = [50];

function SubjectsCarousel() {
  const { t } = useLanguage();
  const a = t.educativo.about;
  const list = a.subjects.slice(0, -1);
  const [open, setOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  /* Se mueve siempre, más lento con el mouse encima y se desliza a mano (useMarquee);
     el botón de al lado lo pausa si alguien lo prefiere */
  useMarquee(wrapRef, { speeds: SUBJECTS_SPEED, paused });

  const chip = "whitespace-nowrap rounded-full border border-cyan/25 bg-cyan/5 px-4 py-2 text-sm font-medium text-fg";
  const row = (dup: boolean) => (
    <ul className={`${subjectStyles.row} ${dup ? subjectStyles.dup : ""}`} aria-hidden={dup || undefined}>
      {list.map((subject) => (
        <li key={subject} className={`mx-1.5 ${chip}`}>
          {subject}
        </li>
      ))}
    </ul>
  );

  return (
    <div className="mt-5">
      {/* El botón de pausa va al costado (no encima): así no tapa ninguna materia */}
      <div className="flex items-center gap-2">
        <div ref={wrapRef} data-carousel data-marquee-row className={`${subjectStyles.marquee} min-w-0 flex-1`}>
          <div className={subjectStyles.track}>
            {row(false)}
            {row(true)}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? a.subjectsPlay : a.subjectsPause}
          className="fit-focus grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.03] text-fg-soft transition-colors hover:text-fg motion-reduce:hidden"
        >
          {paused ? <Play aria-hidden="true" className="h-4 w-4" /> : <Pause aria-hidden="true" className="h-4 w-4" />}
        </button>
      </div>

      {/* Los dos botones, uno al lado del otro desde sm y alineados a la izquierda; en el
          celular, uno debajo del otro y a todo el ancho */}
      <div className="mt-4 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen((o) => !o)}
          className="fit-surface fit-focus inline-flex h-10 w-full sm:w-auto items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-semibold text-fg transition-colors hover:border-cyan/40 touch-manipulation"
        >
          <List aria-hidden="true" className="h-4 w-4 text-cyan" />
          {open ? a.subjectsHide : a.subjectsAll}
          <ChevronDown
            aria-hidden="true"
            className={`h-4 w-4 text-cyan transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
          />
        </button>
        <WhatsAppButton message={a.subjectsAskMessage} label={a.subjectsAsk} size="sm" variant="quiet" className="w-full sm:w-auto" />
      </div>

      {/* Lista completa: se despliega con grid-template-rows (sin medir en JS) */}
      <div
        id={listId}
        aria-hidden={!open}
        className="grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <ul className="flex flex-wrap gap-2 pt-4">
            {list.map((subject) => (
              <li key={subject} className={chip}>
                {subject}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ── ¿Te pasa? + Beneficios incluidos: el problema a la izquierda y lo que
   trae el pack de 20 clases a la derecha (los cinco, textuales). ── */
export function EducativoProblem() {
  const { t } = useLanguage();
  const p = t.educativo.problem;

  return (
    <FitnessSection id="problema">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        <div className="min-w-0">
          <Reveal>
            <p className={EYEBROW}>{p.eyebrow}</p>
            <h2 className={H2}>{p.title}</h2>
          </Reveal>
          <ul className="mt-8 space-y-3">
            {p.items.map((item, i) => (
              <motion.li key={item} {...itemIn(i, 0.06)} className="flex items-center gap-4">
                <span className="shrink-0 w-10 h-10 rounded-xl bg-cyan/10 flex items-center justify-center" aria-hidden="true">
                  <Emoji name={PROBLEM_EMOJIS[i % PROBLEM_EMOJIS.length]} />
                </span>
                <p className="text-base md:text-lg text-fg leading-snug">{item}</p>
              </motion.li>
            ))}
          </ul>
          <Reveal className="mt-8">
            <p className="border-l-2 border-cyan pl-6 text-lg md:text-xl font-semibold text-fg">{p.closing}</p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="min-w-0">
          <div className="fit-surface rounded-3xl p-6 md:p-8">
            <h3 className="font-display text-2xl font-bold text-fg">{p.benefitsTitle}</h3>
            <ul className="mt-6 space-y-3">
              {p.benefits.map((item) => (
                <li key={item} className="flex items-center gap-3 text-base md:text-lg font-medium text-fg">
                  <span className="grid place-items-center w-7 h-7 shrink-0 rounded-full bg-cyan/15" aria-hidden="true">
                    <Check className="w-4 h-4 text-cyan" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-fg-muted">{p.benefitsNote}</p>
          </div>
        </Reveal>
      </div>
    </FitnessSection>
  );
}

/* ── Cómo arrancar: el stepper de /fitness (FitnessSteps), con 3 pasos ──
   Mobile: riel vertical. Desktop: nodos en fila unidos por una línea que se
   dibuja al entrar. Los cuadros miden lo mismo (auto-rows-fr). */
export function EducativoSteps() {
  const { t } = useLanguage();
  const e = t.educativo;
  const s = e.start;

  return (
    <FitnessSection id="empezar">
      <SectionHeading eyebrow={s.eyebrow} title={s.title} />

      <ol className="relative grid grid-cols-1 lg:grid-cols-3 auto-rows-fr gap-y-6 lg:gap-6">
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.2 }}
          className="hidden lg:block absolute top-6 left-6 right-[calc(33.333%-1.5rem)] h-0.5 origin-left rounded-full bg-gradient-to-r from-cyan via-cyan/60 to-cyan/30"
        />
        {s.steps.map((step, i) => (
          <motion.li
            key={step.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -60px 0px" }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.1 + i * 0.12 }}
            className="relative grid grid-cols-[48px_1fr] gap-4 lg:flex lg:flex-col"
          >
            {i < s.steps.length - 1 && (
              <span aria-hidden="true" className="lg:hidden absolute left-6 top-12 -bottom-6 w-0.5 -translate-x-1/2 bg-cyan/30" />
            )}
            <span className="relative z-10 grid place-items-center w-12 h-12 rounded-full bg-electric text-white font-display text-lg font-bold shadow-[0_0_0_6px_rgb(var(--accent-electric)/0.15)]">
              {i + 1}
            </span>
            <div className="fit-surface flex flex-col rounded-2xl p-5 lg:mt-6 lg:flex-1">
              <h3 className="font-display text-lg font-semibold text-fg">
                <span className="sr-only">
                  {s.stepLabel} {i + 1}:{" "}
                </span>
                {step.title}
              </h3>
              <p className="mt-1 flex-1 text-sm md:text-base text-fg-soft leading-relaxed">{step.desc}</p>
              <p className="mt-3 inline-flex items-center gap-2 self-start rounded-full bg-cyan/10 px-3 py-1 text-xs font-semibold text-fg">
                <Emoji name="stopwatch" className="w-4 h-4" />
                {step.when}
              </p>
            </div>
          </motion.li>
        ))}
      </ol>

      <div className="mt-12 flex justify-center">
        <WhatsAppButton message={e.whatsappMessage} label={s.cta} size="lg" />
      </div>
    </FitnessSection>
  );
}
