"use client";

import { useState, useEffect, useRef, type RefObject } from "react";
import Image from "next/image";
import { m, AnimatePresence, useInView } from "framer-motion";
import Section from "./Section";
import { Briefcase, GraduationCap, Award, X, Languages, ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/copy/portfolio";
import { useModal } from "@/context/ModalContext";

/* Logo de cada experiencia según su campo logo (context/copy/portfolio.ts), no por posición: sacar o reordenar una tarjeta
   no corre los de las demás. Tutor Académico usa el ícono de Bellido Asesoramientos (B blanca sobre cuadrado
   negro): el anterior tenía el nombre en letra fina y no se leía a 56 px. */
const EXPERIENCE_LOGOS: Record<"bellido" | "arcos" | "someclub" | "fiat" | "apolo", string> = {
  bellido: "/logo-icon.png",
  /* Isotipo actual (M blanca con los trazos en círculo, fondo amarillo), el que pidió Matías, recortado al 76 % del
     cuadro original para que el logo se lea a 56 px. 256 px: next/image baja de ahí a 112 para pantallas 2x. */
  arcos: "/projects/Imagenes/arcosdorados-logo.png",
  someclub: "/projects/Imagenes/SOMECLUB.webp",
  fiat: "/projects/Imagenes/fiat.png",
  apolo: "/projects/Imagenes/fundacionapolo.png",
};

// Logos en el mismo orden que experience.education (context/copy/portfolio.ts)
const educationLogos = [
  "/projects/Imagenes/UBA.jpg",
  "/projects/Imagenes/STJ.png",
];

/* Educación y Formación complementaria en el celular (< md): una tarjeta por vez en una fila con scroll-snap y
   puntos debajo; desde md vuelven a la columna o grilla de siempre (el prefijo md: deshace cada clase). basis-full
   + shrink-0 hace que cada tarjeta ocupe todo el ancho.
   -mx-1 px-1, -mt-2 pt-2 y -mb-6 pb-6: el overflow del scroll no recorta la sombra ni la entrada (y: 20) de las
   tarjetas, sin mover el layout. */
const SNAP_ROW =
  "flex-row overflow-x-auto overflow-y-hidden snap-x snap-mandatory no-scrollbar -mx-1 px-1 -mt-2 pt-2 -mb-6 pb-6 md:overflow-visible md:snap-none md:mx-0 md:px-0 md:mt-0 md:pt-0 md:mb-0 md:pb-0";
const SNAP_SLIDE = "basis-full shrink-0 snap-center md:basis-auto md:shrink md:snap-align-none";
/* Las tarjetas que esperan fuera de la pantalla se ven enteras al llegar (la entrada con fade las dejaba en blanco
   a mitad del gesto); la primera sí entra. */
const SNAP_SLIDE_READY = "max-md:!opacity-100 max-md:![transform:none]";
const SNAP_SCROLL_STYLE = { touchAction: "pan-x pan-y", overscrollBehaviorX: "contain" } as const;

/** Menos de md (768 px): el carrusel de una tarjeta por vez está activo */
function useIsMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return mobile;
}

/** Tarjeta activa de una fila con snap, según el scroll (con cada tarjeta del ancho de la fila, la posición del
    scroll es proporcional al índice), y cómo ir a una. */
function useSnapIndex(ref: RefObject<HTMLDivElement>, count: number) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el || count < 2) return;
    let ticking = false;
    const measure = () => {
      ticking = false;
      const max = el.scrollWidth - el.clientWidth;
      setIndex(max <= 1 ? 0 : Math.round((el.scrollLeft / max) * (count - 1)));
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(measure);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(onScroll);
    ro.observe(el);
    measure();
    return () => {
      el.removeEventListener("scroll", onScroll);
      ro.disconnect();
    };
  }, [ref, count]);
  const goTo = (i: number) => {
    const el = ref.current;
    if (!el || count < 2) return;
    el.scrollTo({ left: ((el.scrollWidth - el.clientWidth) * i) / (count - 1), behavior: "smooth" });
  };
  return { index, goTo };
}

/** Puntos de paginación del carrusel del celular (los mismos del carrusel de Experiencia) y el cartel de deslizar.
    El cartel se oculta en la última tarjeta pero sigue ocupando su lugar: sin eso, el contenido de abajo subiría
    de golpe en pleno gesto. */
function SwipeDots({ count, index, onGo, label, hint }: { count: number; index: number; onGo: (i: number) => void; label: (i: number) => string; hint: string }) {
  if (count < 2) return null;
  const atEnd = index >= count - 1;
  return (
    <div className="md:hidden">
      <div className="flex items-center justify-center gap-2 mt-6">
        {Array.from({ length: count }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onGo(i)}
            aria-label={label(i)}
            aria-current={i === index ? "true" : undefined}
            // Zona táctil mínima de 24×24 px (WCAG 2.5.8)
            className="touch-manipulation p-1.5 inline-flex min-h-6 min-w-6 items-center justify-center"
          >
            <span className={`h-2 rounded-full transition-all duration-300 ${i === index ? "w-8 bg-cyan shadow-[0_0_10px_rgba(0,229,255,0.5)]" : "w-2 bg-cyan/20"}`} />
          </button>
        ))}
      </div>
      <p aria-hidden={atEnd || undefined} className={`text-center text-xs text-fg-muted mt-2 uppercase tracking-wider ${atEnd ? "invisible" : ""}`}>
        {hint}
      </p>
    </div>
  );
}

export default function Experience() {
  const { t, lang, setLang } = useLanguage();
  const { setModalOpen: setGlobalModalOpen } = useModal();
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);
  /** Tarjetas agrupadas con "Ver más" abierto en el celular (por empresa) */
  const [openCards, setOpenCards] = useState<Record<string, boolean>>({});
  const carouselRef = useRef<HTMLDivElement>(null);
  const eduRef = useRef<HTMLDivElement>(null);
  const coursesRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  const eduSnap = useSnapIndex(eduRef, t.experience.education.length);
  const coursesSnap = useSnapIndex(coursesRef, t.experience.courses.length);
  /** La fila del carrusel ya entró (o está por entrar): aparecen todas sus tarjetas */
  const rowShown = useInView(carouselRef, { once: true, margin: "0px 0px 15% 0px" });
  /* Tarjetas que se ven enteras y si el scroll está en un extremo. Se mide lo que está en pantalla y no
     scrollLeft: así el indicador llega al final aunque las últimas tarjetas nunca toquen el borde izquierdo. */
  const [view, setView] = useState({ first: 0, last: 0, atStart: true, atEnd: false });

  useEffect(() => {
    setGlobalModalOpen(expandedIdx !== null);
  }, [expandedIdx, setGlobalModalOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpandedIdx(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  useEffect(() => {
    if (expandedIdx !== null) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [expandedIdx]);

  // Indicador sincronizado con el scroll: como mucho un cálculo por cuadro, y otro al cambiar el ancho
  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    let ticking = false;

    const measure = () => {
      ticking = false;
      const cards = carousel.querySelectorAll<HTMLElement>("[data-card]");
      if (cards.length === 0) return;
      const box = carousel.getBoundingClientRect();
      let first = -1;
      let last = -1;
      /* Respaldo: con snap-proximity el carrusel puede quedar entre dos tarjetas y ninguna llega al 95 %; sin esto
         el contador volvía a "1 / N" y los puntos al primero. */
      let nearest = 0;
      let nearestShare = -1;
      cards.forEach((card, i) => {
        const r = card.getBoundingClientRect();
        const share = Math.max(0, Math.min(r.right, box.right) - Math.max(r.left, box.left)) / r.width;
        if (share >= 0.95) {
          if (first < 0) first = i;
          last = i;
        }
        if (share > nearestShare) {
          nearest = i;
          nearestShare = share;
        }
      });
      if (first < 0) first = last = nearest;
      const max = carousel.scrollWidth - carousel.clientWidth;
      const atStart = carousel.scrollLeft <= 2;
      const atEnd = carousel.scrollLeft >= max - 2;
      // Al tope del scroll, la última tarjeta siempre cuenta como vista
      if (atEnd) last = cards.length - 1;
      if (first > last) first = last;
      setView((v) =>
        v.first === first && v.last === last && v.atStart === atStart && v.atEnd === atEnd
          ? v
          : { first, last, atStart, atEnd }
      );
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(measure);
    };

    carousel.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(onScroll);
    ro.observe(carousel);
    measure();
    return () => {
      carousel.removeEventListener("scroll", onScroll);
      ro.disconnect();
    };
  }, []);

  /* Escritorio: la rueda vertical sobre el carrusel mueve la página. Sin el scroll-behavior: smooth del <html>
     durante el reenvío, que peleaba con cada evento y trababa el scroll. */
  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // horizontal → carrusel
      e.preventDefault();
      const html = document.documentElement;
      const prev = html.style.scrollBehavior;
      html.style.scrollBehavior = "auto"; // sin smooth: scroll 1:1 con la rueda
      window.scrollBy(0, e.deltaY);
      html.style.scrollBehavior = prev;
    };
    carousel.addEventListener("wheel", handleWheel, { passive: false });
    return () => carousel.removeEventListener("wheel", handleWheel);
  }, []);

  /* Distancia entre el inicio de una tarjeta y la siguiente (ancho + gap), medida del DOM para que valga en
     cualquier breakpoint */
  const cardStep = () => {
    const cards = carouselRef.current?.querySelectorAll<HTMLElement>("[data-card]");
    if (!cards || cards.length < 2) return 0;
    return cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
  };

  // El navegador recorta el destino al máximo scrolleable: pedir la última tarjeta lleva al final aunque no pueda
  // alinearse a la izquierda.
  const scrollToCard = (idx: number) => {
    carouselRef.current?.scrollTo({ left: cardStep() * idx, behavior: "smooth" });
  };

  const scrollPrev = () => carouselRef.current?.scrollBy({ left: -cardStep(), behavior: "smooth" });
  const scrollNext = () => carouselRef.current?.scrollBy({ left: cardStep(), behavior: "smooth" });

  /* Todas las tarjetas cerradas miden lo mismo (la más alta) y la que se abre crece sola (la fila es items-start).
     Se mide sin min-height y solo con todas cerradas; al cerrar se espera a las transiciones CSS (250 ms). Se
     repite al cambiar idioma, ancho de ventana y al cargar las fuentes. */
  const anyOpen = Object.values(openCards).some(Boolean);
  useEffect(() => {
    const row = carouselRef.current;
    if (!row) return;
    let cancelled = false;
    const equalize = () => {
      if (cancelled || anyOpen) return;
      const cards = Array.from(row.querySelectorAll<HTMLElement>("[data-card-box]"));
      cards.forEach((c) => { c.style.minHeight = ""; });
      const h = Math.max(0, ...cards.map((c) => c.offsetHeight));
      cards.forEach((c) => { c.style.minHeight = `${h}px`; });
    };
    /* Espera solo a las transiciones CSS (las de Framer Motion no son CSSTransition ni hay infinitas entre ellas),
       con un tope de 600 ms por si alguna no termina */
    const settle = () =>
      Promise.race([
        Promise.allSettled(
          row.getAnimations({ subtree: true }).filter((a) => "transitionProperty" in a).map((a) => a.finished)
        ),
        new Promise((resolve) => setTimeout(resolve, 600)),
      ]);
    const run = () => { settle().then(equalize); };
    let raf = 0;
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(run);
    };
    run();
    document.fonts?.ready.then(run);
    window.addEventListener("resize", onResize);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [anyOpen, lang]);

  const handleModalLangToggle = () => setLang(lang === "es" ? "en" : "es");

  const expandedEdu = expandedIdx !== null ? t.experience.education[expandedIdx] : null;
  const expandedLogo = expandedIdx !== null ? educationLogos[expandedIdx] : null;
  const totalCards = t.experience.items.length;
  const isAtEnd = view.last === totalCards - 1;
  const swipeHint = lang === "es" ? "← Deslizá para ver más →" : "← Swipe to see more →";

  return (
    <Section id="experience" eyebrow={t.experience.eyebrow} title={t.experience.title}>
      <div className="mb-16">
        <div className="flex items-center justify-between mb-6">
          {/* Ícono alineado a la primera línea del título (por si baja a dos) */}
          <div className="flex items-start gap-3">
            <Briefcase className="w-5 h-5 shrink-0 mt-0.5 sm:mt-1 text-cyan" />
            <h3 className="font-display text-base sm:text-lg font-semibold uppercase tracking-[0.15em] sm:tracking-[0.2em] text-fg">
              {t.experience.experienceTitle}
            </h3>
          </div>
          {/* Flechas - solo en desktop. Mobile usa swipe */}
          <div className="hidden md:flex items-center gap-2">
            <button onClick={scrollPrev} disabled={view.atStart} aria-label={lang === "es" ? "Anterior" : "Previous"}
              className="p-2 rounded-full glass hover:shadow-glow transition-all disabled:opacity-10 disabled:cursor-not-allowed disabled:hover:shadow-none touch-manipulation">
              <ChevronLeft className="w-5 h-5 text-cyan" />
            </button>
            <button onClick={scrollNext} disabled={view.atEnd || isAtEnd} aria-label={lang === "es" ? "Siguiente" : "Next"}
              className="p-2 rounded-full glass hover:shadow-glow transition-all disabled:opacity-10 disabled:cursor-not-allowed disabled:hover:shadow-none touch-manipulation">
              <ChevronRight className="w-5 h-5 text-cyan" />
            </button>
          </div>
        </div>

        {/* touch-action pan-x pan-y: el navegador decide por la dirección del gesto (con pan-x solo se trababa el
           vertical). overflow-y-hidden + pb-6 -mb-4: la fila no scrollea en vertical mientras las tarjetas entran
           con y: 20. scroll-pl-* = px-*: el snap alinea cada tarjeta con el margen de la sección. */}
        {/* Región con foco: se recorre con las flechas del teclado (axe: scrollable-region-focusable) */}
        <div ref={carouselRef}
          data-carousel
          tabIndex={0}
          role="region"
          aria-label={t.experience.experienceTitle}
          className="flex items-start gap-6 overflow-x-auto overflow-y-hidden snap-x snap-proximity no-scrollbar pb-6 -mb-4 -mx-5 px-5 scroll-pl-5 sm:-mx-6 sm:px-6 sm:scroll-pl-6 md:-mx-16 md:px-16 md:scroll-pl-16"
          style={{
            touchAction: "pan-x pan-y",
            overscrollBehaviorX: "contain",
          }}>
          {t.experience.items.map((item, i) => (
            <m.div
              key={item.role + item.company}
              data-card
              initial={{ opacity: 0, y: 20 }}
              /* Entran cuando entra la fila: con whileInView por tarjeta, las de la derecha (recortadas) recién se
                 animaban al deslizar. Demora tope de 0,15 s. */
              animate={rowShown ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.45, delay: Math.min(i, 3) * 0.05 }}
              className="snap-start shrink-0 w-[80vw] max-w-[400px] sm:w-[400px] md:w-[440px] md:max-w-none"
            >
              {/* data-card-box: el efecto de abajo le da a todas la misma altura mínima (la de la más alta
                 cerrada). transition-shadow y no transition-all: con min-height animándose, la medición leería un
                 valor a mitad de camino. */}
              <div
                data-card-box
                data-key={item.company}
                className="glass rounded-xl p-6 flex flex-col min-w-0 hover:shadow-glow transition-shadow"
              >
                {item.roles ? (
                  /* Tarjeta agrupada y colapsable (una empresa, varios puestos, como en LinkedIn). Cerrada: una
                     fila por puesto; abierta: la línea de tiempo completa, con el alto animado por
                     grid-template-rows 0fr → 1fr. */
                  <>
                    <div className="flex items-start gap-4 mb-4 min-w-0">
                      <div className="shrink-0 relative w-14 h-14 rounded-xl overflow-hidden">
                        <Image
                          src={EXPERIENCE_LOGOS[item.logo]}
                          alt={item.company}
                          fill
                          sizes="56px"
                          className="object-contain"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-display text-lg md:text-xl font-bold text-fg leading-tight break-words">{item.company}</h4>
                        <p className="text-xs text-fg-muted uppercase tracking-wider mt-1 break-words">{item.type}</p>
                      </div>
                    </div>
                    <ol id={`exp-roles-${i}`} className="flex flex-col border-l border-cyan/20 ml-1.5 min-w-0">
                      {item.roles.map((r) => (
                        <li key={r.title + r.period} className="relative pl-5 pb-4 last:pb-0 min-w-0">
                          <span
                            aria-hidden="true"
                            className={`absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full ${r.current ? "bg-cyan shadow-[0_0_10px_rgba(0,229,255,0.5)]" : "bg-cyan/40"}`}
                          />
                          <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1 mb-1 min-w-0">
                            <p className="text-xs uppercase tracking-[0.1em] sm:tracking-[0.2em] text-cyan dark:text-cyan/80 font-mono">{r.period}</p>
                            {r.current && (
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-gradient-to-r from-cyan/15 to-electric/10 border border-cyan/30 text-[10px] font-semibold uppercase tracking-wider text-cyan">
                                {t.experience.current}
                              </span>
                            )}
                          </div>
                          <h5 className="text-base md:text-lg font-bold text-fg leading-tight break-words">{r.title}</h5>
                          {/* Detalle del puesto. Cerrado: alto 0 y visibility hidden (sin leerse ni recibir foco),
                             con la visibilidad demorada hasta que termina de cerrar. */}
                          <div
                            className={`grid motion-reduce:[transition:none] ${
                              openCards[item.company]
                                ? "grid-rows-[1fr] visible [transition:grid-template-rows_250ms_ease,visibility_0s_linear_0s]"
                                : "grid-rows-[0fr] invisible [transition:grid-template-rows_250ms_ease,visibility_0s_linear_250ms]"
                            }`}
                          >
                            <div className="overflow-hidden min-h-0 min-w-0">
                              <div className="pt-2 min-w-0">
                                {r.meta && <p className="text-xs text-fg-muted break-words">{r.meta}</p>}
                                {r.desc && <p className="text-sm md:text-base text-fg-soft leading-relaxed mt-3 break-words">{r.desc}</p>}
                                {r.bullets && (
                                  <ul className="text-sm md:text-base text-fg-soft leading-relaxed list-disc pl-4 marker:text-cyan/60 space-y-1 mt-3 text-left break-words">
                                    {r.bullets.map((b) => (
                                      <li key={b}>{b}</li>
                                    ))}
                                  </ul>
                                )}
                                {r.tags && r.tags.length > 0 && (
                                  <div className="flex flex-wrap gap-2 mt-3">
                                    {r.tags.map((tag) => (
                                      <span key={tag} className="text-xs px-3 py-1 rounded-full bg-electric/10 text-cyan border border-cyan/20">{tag}</span>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ol>
                    {/* "Ver más sobre mí": botón de ancho completo al pie de la tarjeta (mt-auto: las cerradas, que
                       miden lo mismo, lo tienen en la misma línea). El chevron rebota (.chevron-bounce, apagado
                       con "reducir movimiento") y --dir da el sentido. Hover solo con mouse (can-hover). */}
                    <div className="mt-auto pt-4">
                      <button
                        type="button"
                        onClick={() => setOpenCards((s) => ({ ...s, [item.company]: !s[item.company] }))}
                        aria-expanded={!!openCards[item.company]}
                        aria-controls={`exp-roles-${i}`}
                        style={{ ["--dir" as string]: openCards[item.company] ? -1 : 1 }}
                        className="group w-full min-h-11 inline-flex items-center justify-between gap-3 rounded-xl border border-cyan/40 bg-cyan/10 px-4 py-2.5 text-sm font-semibold text-cyan touch-manipulation transition-[border-color,background-color,box-shadow] duration-200 motion-reduce:transition-none can-hover:hover:border-cyan/70 can-hover:hover:bg-cyan/[0.15] can-hover:hover:shadow-glow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
                      >
                        <span className="min-w-0 text-left">{openCards[item.company] ? t.experience.showLess : t.experience.showMore}</span>
                        <span aria-hidden="true" className="chevron-bounce inline-flex shrink-0">
                          <span className="inline-flex transition-transform duration-200 motion-reduce:transition-none can-hover:group-hover:[transform:translateY(calc(var(--dir,1)*2px))]">
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-[250ms] motion-reduce:transition-none ${openCards[item.company] ? "rotate-180" : ""}`}
                            />
                          </span>
                        </span>
                      </button>
                    </div>
                  </>
                ) : (
                <>
                <div className="flex items-start gap-4 mb-4">
                  <div className="shrink-0 relative w-14 h-14 rounded-xl overflow-hidden">
                    <Image
                      src={EXPERIENCE_LOGOS[item.logo]}
                      alt={item.company}
                      fill
                      sizes="56px"
                      className="object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    {/* tracking menor en mobile: "ABR 2024 - ACTUALIDAD" entra en una línea */}
                    <p className="text-xs uppercase tracking-[0.1em] sm:tracking-[0.2em] text-cyan dark:text-cyan/80 mb-1 font-mono">{item.period}</p>
                    <h4 className="font-display text-lg md:text-xl font-bold text-fg leading-tight">{item.role}</h4>
                    <p className="text-base text-cyan">{item.company}</p>
                  </div>
                </div>
                <p className="text-xs text-fg-muted uppercase tracking-wider mb-3">{item.type}</p>
                <p className="text-sm md:text-base text-fg-soft leading-relaxed mb-4 flex-1">{item.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span key={tag} className="text-xs px-3 py-1 rounded-full bg-electric/10 text-cyan border border-cyan/20">{tag}</span>
                  ))}
                </div>
                </>
                )}
              </div>
            </m.div>
          ))}
        </div>

        {/* PROGRESS BAR - se llena hasta la última tarjeta que ya se vio completa */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {t.experience.items.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollToCard(i)}
              aria-label={lang === "es" ? `Ir a la experiencia ${i + 1}` : `Go to experience ${i + 1}`}
              // Zona táctil mínima de 24×24 px (WCAG 2.5.8)
              className="touch-manipulation p-1.5 group inline-flex min-h-6 min-w-6 items-center justify-center"
            >
              {/* Un punto por tarjeta (sale de items.length). w-8 en mobile: llenas, entran en 335 px */}
              <div
                className={`h-2 rounded-full transition-all duration-300 ${
                  i <= view.last
                    ? "w-8 sm:w-10 bg-cyan shadow-[0_0_10px_rgba(0,229,255,0.5)]"
                    : "w-2 bg-cyan/20 group-hover:bg-cyan/50"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Counter: tarjetas visibles "X / N" (o "X–Y / N" si se ven varias) + fin */}
        <div className="text-center mt-3">
          <p data-counter className="text-xs text-cyan dark:text-cyan/60 uppercase tracking-wider font-mono">
            {view.first === view.last ? view.last + 1 : `${view.first + 1}–${view.last + 1}`} / {totalCards}
            {isAtEnd && (
              <span className="ml-3 text-cyan">
                {lang === "es" ? "— Fin —" : "— End —"}
              </span>
            )}
          </p>
        </div>

        {/* Hint de swipe solo en mobile (al llegar al final ya no hace falta) */}
        {!isAtEnd && (
          <p className="text-center text-xs text-fg-muted mt-2 md:hidden uppercase tracking-wider">{swipeHint}</p>
        )}
      </div>

      {/* Educación y Formación: las dos columnas terminan en la misma línea (lg:items-stretch, y la última tarjeta
         de cada una crece con flex-grow) */}
      {/* grid-cols-1 + min-w-0: sin plantilla por debajo de lg la columna se estiraba al ancho del contenido de los
         carruseles del celular (965 px en una pantalla de 375) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 lg:items-stretch">
        {/* Educación. data-step / data-step-row: paradas de la navegación con flechas (SectionStepper) */}
        <div data-step="" className="flex flex-col h-full min-w-0">
          <div className="flex items-start gap-3 mb-8">
            <GraduationCap className="w-5 h-5 shrink-0 mt-0.5 sm:mt-1 text-cyan" />
            <h3 className="font-display text-base sm:text-lg font-semibold uppercase tracking-[0.15em] sm:tracking-[0.2em] text-fg">{t.experience.educationTitle}</h3>
          </div>
          {/* Celular: una tarjeta por vez (SNAP_ROW); desde md, la columna de siempre */}
          <div
            ref={eduRef}
            data-carousel
            tabIndex={isMobile ? 0 : undefined}
            role={isMobile ? "region" : undefined}
            aria-label={isMobile ? t.experience.educationTitle : undefined}
            style={SNAP_SCROLL_STYLE}
            className={`flex flex-1 gap-4 md:flex-col md:gap-8 ${SNAP_ROW}`}
          >
            {t.experience.education.map((item, i) => (
              <m.div
                key={item.institution}
                data-step-row=""
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                // Entra sola al bajar, un poco antes de llegar y sin demora acumulada
                viewport={{ once: true, margin: "0px 0px 15% 0px" }}
                transition={{ duration: 0.45 }}
                onClick={() => setExpandedIdx(i)}
                className={`glass rounded-2xl p-5 sm:p-7 md:p-9 hover:shadow-glow transition-all cursor-pointer group touch-manipulation flex flex-col last:flex-grow ${SNAP_SLIDE} ${i > 0 ? SNAP_SLIDE_READY : ""}`}
              >
                <div className="flex items-start gap-4 sm:gap-5 md:gap-6">
                  <div className="shrink-0 relative w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-2xl overflow-hidden">
                    <Image src={educationLogos[i]} alt={item.institution} fill sizes="96px" className="object-contain" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs uppercase tracking-[0.2em] text-cyan dark:text-cyan/80 mb-2.5 font-mono">{item.period}</p>
                    <h4 className="font-display text-xl md:text-2xl font-bold text-fg mb-1.5">{item.institution}</h4>
                    <p className="text-base md:text-lg text-cyan">{item.degree}</p>
                  </div>
                </div>

                {/* Descripción a ancho completo, debajo del logo (sin columna angosta en mobile) */}
                <div className="w-full mt-5 md:mt-6">
                  <p className="text-sm md:text-base text-fg-soft leading-relaxed">{item.desc}</p>
                  {item.descBullets && (
                    <ul className="mt-4 space-y-2.5">
                      {item.descBullets.map((bullet) => (
                        <li key={bullet.text} className="text-sm md:text-base text-fg-soft leading-relaxed">
                          <div className="flex items-start gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-cyan shrink-0 mt-2" />
                            <span>{bullet.text}</span>
                          </div>
                          {/* Botón discreto a cada proyecto de la UBA; stopPropagation: si no, el click abriría la
                             tarjeta en vez de (o además de) el link en una pestaña nueva */}
                          {bullet.url && (
                            <a
                              href={bullet.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="py-1.5 -mb-1.5 ml-[18px] inline-block rounded text-xs uppercase tracking-wider text-cyan dark:text-cyan/80 dark:hover:text-cyan transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
                            >
                              {lang === "es" ? "Ver Proyecto →" : "View Project →"}
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                  {/* Botón real: el resto de la tarjeta se abre con el mouse, esto la abre con teclado y lector de
                     pantalla */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setExpandedIdx(i);
                    }}
                    className="mt-4 rounded text-xs uppercase tracking-wider text-cyan dark:text-cyan/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
                  >
                    {item.clickHint ?? (lang === "es" ? "Leer más →" : "Read more →")}
                  </button>
                </div>
              </m.div>
            ))}
          </div>
          <SwipeDots
            count={t.experience.education.length}
            index={eduSnap.index}
            onGo={eduSnap.goTo}
            label={(i) => (lang === "es" ? `Ir a la formación ${i + 1}` : `Go to education ${i + 1}`)}
            hint={swipeHint}
          />
        </div>

        {/* Formación Complementaria */}
        <div data-step="" className="flex flex-col h-full min-w-0">
          <div className="flex items-start gap-3 mb-8">
            <Award className="w-5 h-5 shrink-0 mt-0.5 sm:mt-1 text-cyan" />
            <h3 className="font-display text-base sm:text-lg font-semibold uppercase tracking-[0.15em] sm:tracking-[0.2em] text-fg">{t.experience.coursesTitle}</h3>
          </div>
          <div className="flex flex-1 flex-col gap-5">
            {/* Celular: todas las categorías en una fila, una por vez (SNAP_ROW). Desde md, md:contents hace que
               este contenedor no exista y quedan la grilla y la última tarjeta como siempre. */}
            <div
              ref={coursesRef}
              data-carousel
              tabIndex={isMobile ? 0 : undefined}
              role={isMobile ? "region" : undefined}
              aria-label={isMobile ? t.experience.coursesTitle : undefined}
              style={SNAP_SCROLL_STYLE}
              className={`flex gap-4 ${SNAP_ROW} md:contents`}
            >
            {/* Todas las tarjetas menos la última → grilla de 2 columnas (en el celular, contents: cada una es una
               diapositiva). */}
            <div className="contents md:grid md:grid-cols-2 md:gap-5">
              {t.experience.courses.slice(0, -1).map((group, gi) => (
                <m.div
                  key={group.category}
                  data-step-row=""
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: gi * 0.08 }}
                  className={`glass rounded-xl p-6 ${SNAP_SLIDE} ${gi > 0 ? SNAP_SLIDE_READY : ""}`}
                >
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-mono text-cyan dark:text-cyan/60">{String(gi + 1).padStart(2, "0")}</span>
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-cyan">{group.category}</h4>
                  </div>
                  <ul className="space-y-3">
                    {group.items.map((course) => (
                      <li key={course} className="flex items-start gap-3 text-sm md:text-base text-fg-soft break-inside-avoid">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan shrink-0 mt-2" />
                        <span>{course}</span>
                      </li>
                    ))}
                  </ul>
                </m.div>
              ))}
            </div>

            {/* ÚLTIMA tarjeta → ancho completo + flex-grow: cierra el hueco inferior y alinea la base con la
               columna de Educación. */}
            {t.experience.courses.length > 0 && (() => {
              const gi = t.experience.courses.length - 1;
              const group = t.experience.courses[gi];
              return (
                <m.div
                  key={group.category}
                  data-step-row=""
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: gi * 0.08 }}
                  className={`glass rounded-xl p-6 flex flex-col flex-grow ${SNAP_SLIDE} ${SNAP_SLIDE_READY}`}
                >
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-mono text-cyan dark:text-cyan/60">{String(gi + 1).padStart(2, "0")}</span>
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-cyan">{group.category}</h4>
                  </div>
                  <ul className="space-y-3 md:columns-2 md:gap-x-8">
                    {group.items.map((course) => (
                      <li key={course} className="flex items-start gap-3 text-sm md:text-base text-fg-soft break-inside-avoid">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan shrink-0 mt-2" />
                        <span>{course}</span>
                      </li>
                    ))}
                  </ul>
                </m.div>
              );
            })()}
            </div>
            <SwipeDots
              count={t.experience.courses.length}
              index={coursesSnap.index}
              onGo={coursesSnap.goTo}
              label={(i) => (lang === "es" ? `Ir a la categoría ${i + 1}` : `Go to category ${i + 1}`)}
              hint={swipeHint}
            />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {expandedEdu && expandedLogo && expandedIdx !== null && (
          <>
            <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} onClick={() => setExpandedIdx(null)} className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-md" />
            <div className="fixed inset-0 z-[70] flex items-center justify-center p-3 md:p-8 pointer-events-none">
              <m.div initial={{ opacity: 0, scale: 0.92, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.92, y: 20 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} className="glass rounded-3xl overflow-hidden w-full max-w-4xl max-h-[95vh] md:max-h-[90vh] flex flex-col pointer-events-auto shadow-glow-lg">
                <div className="absolute top-3 right-3 md:top-4 md:right-4 z-50 flex items-center gap-2">
                  <button onClick={handleModalLangToggle} className="flex items-center gap-1.5 px-3 py-2.5 rounded-full bg-black/60 backdrop-blur-sm hover:bg-cyan/20 border border-white/10 transition-all touch-manipulation">
                    <Languages className="w-4 h-4 text-cyan" />
                    <span className="text-xs uppercase text-white">{lang}</span>
                  </button>
                  <button onClick={() => setExpandedIdx(null)} aria-label={lang === "es" ? "Cerrar" : "Close"} className="p-2.5 rounded-full bg-black/60 backdrop-blur-sm hover:bg-cyan/20 border border-white/10 transition-all touch-manipulation">
                    <X className="w-5 h-5 text-white" />
                  </button>
                </div>
                <div className="overflow-y-auto p-6 md:p-12">
                  <AnimatePresence mode="wait">
                    <m.div key={`edu-${expandedIdx}-${lang}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
                      <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-6 mb-8 pr-24 md:pr-28">
                        <div className="shrink-0 relative w-20 h-20 md:w-28 md:h-28 rounded-2xl overflow-hidden">
                          <Image src={expandedLogo} alt={expandedEdu.institution} fill sizes="112px" className="object-contain" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs uppercase tracking-[0.2em] text-cyan dark:text-cyan/80 mb-2 font-mono">{expandedEdu.period}</p>
                          <h3 className="font-display text-2xl md:text-4xl font-bold text-fg mb-2 leading-tight">{expandedEdu.institution}</h3>
                          <p className="text-base md:text-lg text-cyan">{expandedEdu.degree}</p>
                        </div>
                      </div>
                      <div className="border-t border-white/10 pt-6">
                        {expandedEdu.longDesc.split("\n\n").map((paragraph, idx) => {
                          const lines = paragraph.split("\n");
                          const hasBullets = paragraph.includes("•");
                          const headerLine = hasBullets ? lines[0] : null;
                          const bulletLines = hasBullets ? lines.slice(1) : lines;
                          return (
                            <div key={idx} className="mb-5 last:mb-0">
                              {headerLine && <p className="text-base md:text-lg text-cyan font-semibold mb-3">{headerLine}</p>}
                              {bulletLines.map((line, lineIdx) => (
                                <p key={lineIdx} className={`text-sm md:text-base text-fg-soft leading-relaxed ${line.startsWith("•") ? "pl-4 mb-1" : "mb-2"}`}>{line}</p>
                              ))}
                            </div>
                          );
                        })}
                        {/* Proyectos destacados de la UBA, con el mismo botón "Ver Proyecto" de la tarjeta resumida
                           (antes solo estaba ahí; se había quedado afuera del modal) */}
                        {expandedEdu.projects?.map((proj, idx) => (
                          <div key={idx} className="mb-5 last:mb-0">
                            <p className="text-base md:text-lg text-cyan font-semibold mb-3">{proj.title}</p>
                            {proj.bullets.map((bullet, bulletIdx) => (
                              <p key={bulletIdx} className="text-sm md:text-base text-fg-soft leading-relaxed pl-4 mb-1">• {bullet}</p>
                            ))}
                            {proj.url && (
                              <a
                                href={proj.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="py-1.5 mt-0.5 -mb-1.5 ml-4 inline-block rounded text-xs uppercase tracking-wider text-cyan dark:text-cyan/80 dark:hover:text-cyan transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
                              >
                                {lang === "es" ? "Ver Proyecto →" : "View Project →"}
                              </a>
                            )}
                          </div>
                        ))}
                      </div>
                    </m.div>
                  </AnimatePresence>
                </div>
              </m.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </Section>
  );
}