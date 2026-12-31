"use client";

import { useState, useEffect, useRef, type RefObject } from "react";
import Image from "next/image";
import { m, AnimatePresence, useInView } from "framer-motion";
import Section from "./Section";
import { Briefcase, GraduationCap, Award, X, Languages, ChevronLeft, ChevronRight } from "lucide-react";
import ReadMoreButton from "./ReadMoreButton";
import { useLanguage } from "@/context/copy/portfolio";
import { useModal } from "@/context/ModalContext";
import { useScrollLock } from "@/lib/scrollLock";
import { useModalFocus } from "@/lib/modalFocus";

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

/* Cursos de Formación complementaria: el mismo hover que la lista de Habilidades (Bio.tsx). El punto crece, el
   texto se aclara y un subrayado cian crece de izquierda a derecha debajo del texto; can-hover: no queda pegado en
   el celular. El <li> lleva group/item y pb-0.5: el subrayado va 2 px debajo del texto y tiene que quedar dentro
   del <li>. En la tarjeta de dos columnas, un subrayado que salía de la caja del último ítem de una columna se
   dibujaba arriba del primero de la otra. space-y-2.5 + pb-0.5 suma los mismos 12 px entre ítems, y el -mb-0.5 de
   la lista descuenta el del último. */
const COURSE_DOT =
  "w-1.5 h-1.5 rounded-full bg-cyan shrink-0 mt-2 transition-transform duration-300 ease-out motion-reduce:transition-none can-hover:group-hover/item:scale-125";
const COURSE_TEXT =
  "relative transition-colors duration-300 ease-out can-hover:group-hover/item:text-fg after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-cyan after:transition-transform after:duration-300 after:ease-out motion-reduce:after:transition-none can-hover:group-hover/item:after:scale-x-100";

/* Viñeta "Título: detalle" de los puestos (como en LinkedIn): el título en negrita. Solo si lo que va antes de los
   primeros dos puntos es corto y sin punto; si no, la viñeta va entera como texto. */
function BulletText({ text }: { text: string }) {
  const i = text.indexOf(": ");
  const label = i > 0 && i <= 45 ? text.slice(0, i) : "";
  if (!label || label.includes(".")) return <>{text}</>;
  return (
    <>
      <span className="font-semibold text-fg">{label}:</span> {text.slice(i + 2)}
    </>
  );
}

type Role = NonNullable<ReturnType<typeof useLanguage>["t"]["experience"]["items"][number]["roles"]>[number];
type YearMonth = { y: number; m: number };

/* Tiempo en la empresa, calculado del período ("Jun 2023 - Actualidad") para que sume solo cada mes. Solo lo muestra
   la experiencia con showDuration (Bellido Asesoramientos). Cuenta el primer y el último mes, como LinkedIn:
   jun 2023 → dic 2026 = 43 meses = 3 años 7 meses. */
const MONTHS: Record<string, number> = {
  ene: 0, jan: 0, feb: 1, mar: 2, abr: 3, apr: 3, may: 4, jun: 5, jul: 6, ago: 7, aug: 7, sep: 8, oct: 9, nov: 10, dic: 11, dec: 11,
};

function parseMonth(text: string): YearMonth | null {
  const match = /^([a-z]{3})[a-z]*\.?\s+(\d{4})$/i.exec(text.trim());
  const m = match ? MONTHS[match[1].toLowerCase()] : undefined;
  return match && m !== undefined ? { y: Number(match[2]), m } : null;
}

function durationOf(period: string, now: YearMonth, lang: string): string {
  const [from, to = ""] = period.split(/\s+-\s+/);
  const start = parseMonth(from);
  const end = /actualidad|present/i.test(to) ? now : parseMonth(to);
  if (!start || !end) return "";
  const total = (end.y - start.y) * 12 + (end.m - start.m) + 1;
  if (total < 1) return "";
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts =
    lang === "es"
      ? [years && `${years} ${years === 1 ? "año" : "años"}`, months && `${months} ${months === 1 ? "mes" : "meses"}`]
      : [years && `${years} ${years === 1 ? "yr" : "yrs"}`, months && `${months} ${months === 1 ? "mo" : "mos"}`];
  return parts.filter(Boolean).join(" ");
}

/* Mes de hoy para los períodos "Actualidad". El primer render usa un mes fijo, el mismo en el servidor y en el
   navegador (con la fecha real, un HTML generado el mes anterior no coincidiría y React no podría hidratar); al
   montar pasa al mes real. */
const FIRST_RENDER_MONTH: YearMonth = { y: 2026, m: 11 };
function useCurrentMonth() {
  const [now, setNow] = useState(FIRST_RENDER_MONTH);
  useEffect(() => {
    const d = new Date();
    setNow((prev) => (prev.y === d.getFullYear() && prev.m === d.getMonth() ? prev : { y: d.getFullYear(), m: d.getMonth() }));
  }, []);
  return now;
}

/** Período del encabezado de una tarjeta ("Jun 2023 - Actualidad"); con duration, el tiempo en la empresa al lado,
    con otro estilo para separarlos sin "·" (baja solo si no entra) */
function PeriodLine({ period, duration }: { period: string; duration?: string }) {
  return (
    <p className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 min-w-0">
      <span data-period className="text-xs uppercase tracking-[0.1em] sm:tracking-[0.2em] text-cyan dark:text-cyan/80 font-mono">{period}</span>
      {duration && <span data-duration className="text-xs text-fg-muted whitespace-nowrap">{duration}</span>}
    </p>
  );
}

/** Encabezado de un puesto en la línea de tiempo (punto, fecha y título): el mismo en la tarjeta y en la vista
    ampliada. En un puesto vigente, la píldora "Actualidad" es el final del rango ("JUN 2023 - [ACTUALIDAD]"): entra en
    un renglón hasta en 320 px y la palabra no se lee dos veces. El <li> que lo contiene lleva relative, pl-5 y
    group/role. Con onOpen (tarjeta), el título es un botón que abre la vista ampliada en ese puesto, y su ::after
    cubre todo el <li>: se toca en cualquier parte de la fila. */
function RoleHead({ role, currentLabel, onOpen, openLabel }: { role: Role; currentLabel: string; onOpen?: () => void; openLabel?: string }) {
  const [from, to = ""] = role.period.split(/\s+-\s+/);
  const ongoing = role.current && /actualidad|present/i.test(to);
  return (
    <>
      <span
        aria-hidden="true"
        className={`absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full ${role.current ? "bg-cyan shadow-[0_0_10px_rgba(0,229,255,0.5)]" : "bg-cyan/40"}`}
      />
      <div className="flex items-center gap-2 min-w-0">
        <p data-period className="min-w-0 text-xs uppercase tracking-[0.1em] sm:tracking-[0.2em] text-cyan dark:text-cyan/80 font-mono">
          {/* el lector de pantalla lee el período completo; la píldora, que lo repite, queda oculta para él */}
          {ongoing ? <>{from} -<span className="sr-only"> {to}</span></> : role.period}
        </p>
        {role.current && (
          <span data-current aria-hidden={ongoing || undefined} className="shrink-0 whitespace-nowrap inline-flex items-center px-2.5 py-0.5 rounded-full bg-gradient-to-r from-cyan/15 to-electric/10 border border-cyan/30 text-[10px] font-semibold uppercase tracking-wider text-cyan">
            {currentLabel}
          </span>
        )}
      </div>
      <h5 className="mt-1 text-base md:text-lg font-bold text-fg leading-tight break-words">
        {onOpen ? (
          /* active:transform-none: la regla global button:active (scale 0,96) volvía al botón el contenedor de su
             ::after al apretar; la capa se achicaba al título, el dedo se soltaba afuera y el clic no llegaba. La
             respuesta al toque es el color. !min-h-0: el mínimo de 36 px de los botones en el celular bajaba los
             títulos de un renglón; acá el área de toque es toda la fila. */
          <button
            type="button"
            onClick={onOpen}
            aria-haspopup="dialog"
            className="!min-h-0 rounded text-left transition-colors duration-200 after:absolute after:inset-0 after:content-[''] active:transform-none active:text-cyan can-hover:group-hover/role:text-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan touch-manipulation"
          >
            {role.title}
            {openLabel && <span className="sr-only"> ({openLabel})</span>}
          </button>
        ) : (
          role.title
        )}
      </h5>
    </>
  );
}

/** Detalle de un puesto en la vista ampliada: modalidad, descripción, viñetas y aptitudes */
function RoleDetails({ role }: { role: Role }) {
  return (
    <>
      {role.meta && <p className="text-xs text-fg-muted mt-1.5 break-words">{role.meta}</p>}
      {/* whitespace-pre-line: un salto doble en el texto separa párrafos (Founder: "Mi rol, en concreto:") */}
      {role.desc && <p className="text-sm md:text-base text-fg-soft leading-relaxed mt-3 break-words whitespace-pre-line">{role.desc}</p>}
      {role.bullets && (
        <ul className="text-sm md:text-base text-fg-soft leading-relaxed list-disc pl-4 marker:text-cyan/60 text-left break-words space-y-1.5 mt-3">
          {role.bullets.map((b) => (
            <li key={b}>
              <BulletText text={b} />
            </li>
          ))}
        </ul>
      )}
      {role.tags && role.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-4">
          {role.tags.map((tag) => (
            <span key={tag} className="text-xs px-3 py-1 rounded-full bg-electric/10 text-cyan border border-cyan/20">{tag}</span>
          ))}
        </div>
      )}
    </>
  );
}

/** En el celular las tarjetas miden lo mismo (la más alta) y las que tienen menos texto lo llenan con letra más
    grande: cada texto marcado con .exp-fit (globals.css) suma --exp-fit px, de a 0,5 hasta 2, lo más que entre sin
    que la tarjeta pase el alto de la fila. Lo que sobra lo reparten los puestos y las viñetas (max-md:justify-*).
    Se rehace al cambiar el ancho, el idioma o cuando termina de cargar la fuente. */
const FIT_STEP = 0.5;
const FIT_MAX = 2;
function useFitCards(carouselRef: RefObject<HTMLElement>, active: boolean, contentKey: string) {
  useEffect(() => {
    const root = carouselRef.current;
    if (!root) return;
    const boxes = () => Array.from(root.querySelectorAll<HTMLElement>("[data-card-box]"));
    let frame = 0;
    const run = () => {
      frame = 0;
      for (const box of boxes()) box.style.removeProperty("--exp-fit");
      if (!active) return;
      const all = boxes();
      const height = Math.max(...all.map((box) => box.offsetHeight));
      for (const box of all) {
        if (!box.querySelector(".exp-fit, .exp-fit-sm")) continue;
        let best = 0;
        for (let fit = FIT_STEP; fit <= FIT_MAX; fit += FIT_STEP) {
          box.style.setProperty("--exp-fit", `${fit}px`);
          if (box.offsetHeight > height + 0.5) break;
          best = fit;
        }
        box.style.setProperty("--exp-fit", `${best}px`);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(run);
    };
    schedule();
    const ro = new ResizeObserver(schedule);
    ro.observe(root);
    document.fonts?.ready.then(schedule);
    return () => {
      ro.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [carouselRef, active, contentKey]);
}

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
  /** Tarjeta agrupada (Bellido Asesoramientos, SomeClub) con su vista ampliada abierta: índice en experience.items */
  const [rolesIdx, setRolesIdx] = useState<number | null>(null);
  /** Puesto desde el que se abrió (tocar "Founder", "Data Analyst"…): la vista baja hasta él */
  const [rolesStart, setRolesStart] = useState(0);
  const rolesCloseRef = useRef<HTMLButtonElement>(null);
  const eduCloseRef = useRef<HTMLButtonElement>(null);
  const rolesScrollRef = useRef<HTMLDivElement>(null);
  const now = useCurrentMonth();
  const openRoles = (item: number, role = 0) => {
    setRolesStart(role);
    setRolesIdx(item);
  };
  const carouselRef = useRef<HTMLDivElement>(null);
  const eduRef = useRef<HTMLDivElement>(null);
  const coursesRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  useFitCards(carouselRef, isMobile, lang);
  const eduSnap = useSnapIndex(eduRef, t.experience.education.length);
  const coursesSnap = useSnapIndex(coursesRef, t.experience.courses.length);
  /** La fila del carrusel ya entró (o está por entrar): aparecen todas sus tarjetas */
  const rowShown = useInView(carouselRef, { once: true, margin: "0px 0px 15% 0px" });
  /* Tarjetas que se ven enteras y si el scroll está en un extremo. Se mide lo que está en pantalla y no
     scrollLeft: así el indicador llega al final aunque las últimas tarjetas nunca toquen el borde izquierdo. */
  const [view, setView] = useState({ first: 0, last: 0, atStart: true, atEnd: false });

  const anyModal = expandedIdx !== null || rolesIdx !== null;

  useEffect(() => {
    setGlobalModalOpen(anyModal);
  }, [anyModal, setGlobalModalOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setExpandedIdx(null);
        setRolesIdx(null);
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  useScrollLock(anyModal);

  /* Vistas ampliadas (logros y educación): el foco va a "Cerrar" al abrir y vuelve al botón que la abrió al cerrar,
     sin mover la página */
  useModalFocus(rolesIdx !== null, rolesCloseRef);
  useModalFocus(expandedIdx !== null, eduCloseRef);

  /* Abierta desde un puesto, la vista arranca en ese puesto. Se suman los offsetTop hasta el contenedor con scroll
     (relative): no cambian con la escala de la entrada, como sí getBoundingClientRect. */
  useEffect(() => {
    if (rolesIdx === null) return;
    const frame = requestAnimationFrame(() => {
      const sc = rolesScrollRef.current;
      const li = sc?.querySelector<HTMLElement>(`[data-role-idx="${rolesStart}"]`);
      if (!sc) return;
      let top = 0;
      let el: HTMLElement | null = li ?? null;
      while (el && el !== sc) {
        top += el.offsetTop;
        el = el.offsetParent as HTMLElement | null;
      }
      sc.scrollTop = rolesStart > 0 && el === sc ? Math.max(0, top - 24) : 0;
    });
    return () => cancelAnimationFrame(frame);
  }, [rolesIdx, rolesStart]);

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

  const handleModalLangToggle = () => setLang(lang === "es" ? "en" : "es");

  const expandedEdu = expandedIdx !== null ? t.experience.education[expandedIdx] : null;
  const expandedLogo = expandedIdx !== null ? educationLogos[expandedIdx] : null;
  const rolesItem = rolesIdx !== null ? t.experience.items[rolesIdx] : null;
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
           con y: 20. scroll-pl-* = px-*: el snap alinea cada tarjeta con el margen de la sección.
           Todas las tarjetas miden lo mismo, la más alta: la fila las estira (align-items: stretch, sin JS). En el
           celular (una tarjeta por vez) las más cortas llenan ese alto sin hueco: la letra un poco más grande, los
           puestos o las viñetas repartidos en todo el alto (max-md:flex-1 + justify) y, en Bellido Asesoramientos,
           la modalidad de cada puesto debajo de su título (solo celular). */}
        {/* Región con foco: se recorre con las flechas del teclado (axe: scrollable-region-focusable) */}
        <div ref={carouselRef}
          data-carousel
          tabIndex={0}
          role="region"
          aria-label={t.experience.experienceTitle}
          className="flex gap-6 overflow-x-auto overflow-y-hidden snap-x snap-proximity no-scrollbar pb-6 -mb-4 -mx-5 px-5 scroll-pl-5 sm:-mx-6 sm:px-6 sm:scroll-pl-6 md:-mx-16 md:px-16 md:scroll-pl-16"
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
              className="snap-start shrink-0 flex w-[80vw] max-w-[400px] sm:w-[400px] md:w-[440px] md:max-w-none"
            >
              {/* data-card-box: la caja de cada tarjeta (la usan las pruebas). flex-1: ocupa todo el alto que le da la
                 fila. */}
              <div
                data-card-box
                data-key={item.company}
                className="glass rounded-xl p-6 flex flex-1 flex-col min-w-0 hover:shadow-glow transition-shadow"
              >
                {/* Encabezado igual en todas (pedido de Matías): fecha y duración, puesto y empresa; debajo, el tipo.
                   En las agrupadas, la fecha va del primer puesto a hoy, el puesto es el principal y el tipo es
                   país · modalidad. */}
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
                    {/* tracking menor en mobile: "ABR 2024 - ACTUALIDAD" entra en una línea; la duración (solo
                       Bellido) baja si no entra */}
                    <div className="mb-1">
                      <PeriodLine period={item.period} duration={item.showDuration ? durationOf(item.period, now, lang) : undefined} />
                    </div>
                    <h4 className="font-display text-lg md:text-xl font-bold text-fg leading-tight break-words">{item.role}</h4>
                    <p className="text-base text-cyan break-words">{item.company}</p>
                  </div>
                </div>
                <p className="text-xs text-fg-muted uppercase tracking-wider mb-3">{item.type}</p>
                {item.roles ? (
                  /* Tarjeta agrupada (una empresa, varios puestos, como en LinkedIn): una fila por puesto, y el detalle
                     en la vista ampliada (el botón del pie o tocando un puesto, que abre la vista en ese puesto).
                     Bellido Asesoramientos: solo los títulos y "Ver logros". SomeClub (preview): un resumen de cada
                     puesto, así se leen los dos, y "Ver más". La lista va en el flujo: si un resumen no entra, la fila
                     crece (todas las tarjetas miden lo mismo) en vez de cortarlo. */
                  <>
                    <ol className="flex flex-col border-l border-cyan/20 ml-1.5 min-w-0 max-md:flex-1 max-md:justify-between">
                      {item.roles.map((r, ri) => (
                        <li key={r.title + r.period} className={`group/role relative pl-5 last:pb-0 min-w-0 ${item.preview ? "pb-5" : "pb-4"}`}>
                          <RoleHead role={r} currentLabel={t.experience.current} onOpen={() => openRoles(i, ri)} openLabel={item.preview ? t.experience.seeMore : t.experience.showMore} />
                          {r.meta && <p className="exp-fit-sm md:hidden mt-1.5 text-fg-muted leading-snug break-words">{r.meta}</p>}
                          {item.preview && r.summary && <p className="exp-fit md:text-base text-fg-soft leading-relaxed mt-2 break-words">{r.summary}</p>}
                        </li>
                      ))}
                    </ol>
                    {/* Al pie de la tarjeta; abre la vista ampliada desde el primer puesto */}
                    <div className="mt-auto pt-4">
                      <ReadMoreButton label={item.preview ? t.experience.seeMore : t.experience.showMore} onClick={() => openRoles(i)} />
                    </div>
                  </>
                ) : (
                <>
                {/* Viñetas alineadas a la izquierda, con el mismo estilo que los puestos de las tarjetas agrupadas. Sin
                   aptitudes (etiquetas) en las tarjetas, pedido de Matías. Todo junto arriba: si la tarjeta es más
                   corta que la de al lado queda aire abajo, no entre las viñetas (separadas se veía mal). */}
                {item.bullets ? (
                  <div className="min-w-0">
                    {/* Frase de apertura opcional, arriba de las viñetas (Arcos Dorados) */}
                    {item.desc && <p className="exp-fit md:text-base text-fg-soft leading-relaxed mb-3 break-words">{item.desc}</p>}
                    <ul className="exp-fit md:text-base text-fg-soft leading-relaxed list-disc pl-4 marker:text-cyan/60 space-y-1 text-left break-words">
                      {item.bullets.map((b) => (
                        <li key={b}>
                          <BulletText text={b} />
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p className="exp-fit md:text-base text-fg-soft leading-relaxed flex-1">{item.desc}</p>
                )}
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
                     pantalla. El mismo "Leer más" de Proyectos. */}
                  <ReadMoreButton
                    className="mt-5"
                    label={item.clickHint ?? (lang === "es" ? "Leer más" : "Read more")}
                    onClick={(e) => {
                      e.stopPropagation();
                      setExpandedIdx(i);
                    }}
                  />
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
                  <ul className="-mb-0.5 space-y-2.5">
                    {group.items.map((course) => (
                      <li key={course} className="group/item flex items-start gap-3 pb-0.5 text-sm md:text-base text-fg-soft break-inside-avoid">
                        <div className={COURSE_DOT} />
                        <span className={COURSE_TEXT}>{course}</span>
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
                  <ul className="-mb-0.5 space-y-2.5 md:columns-2 md:gap-x-8">
                    {group.items.map((course) => (
                      <li key={course} className="group/item flex items-start gap-3 pb-0.5 text-sm md:text-base text-fg-soft break-inside-avoid">
                        <div className={COURSE_DOT} />
                        <span className={COURSE_TEXT}>{course}</span>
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
                  <button ref={eduCloseRef} onClick={() => setExpandedIdx(null)} aria-label={lang === "es" ? "Cerrar" : "Close"} className="p-2.5 rounded-full bg-black/60 backdrop-blur-sm hover:bg-cyan/20 border border-white/10 transition-all touch-manipulation">
                    <X className="w-5 h-5 text-white" />
                  </button>
                </div>
                <div className="overflow-y-auto overscroll-contain p-6 md:p-12">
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

      {/* Vista ampliada de una experiencia agrupada (Bellido Asesoramientos, SomeClub): todos los puestos con su
         detalle completo. Entra como la de Proyectos (se agranda desde 0,92) sobre una superficie opaca
         (modal-surface), que se lee igual en los dos temas. En el celular el logo va arriba y el nombre debajo, a
         todo el ancho: al lado de los botones de idioma y cerrar quedaba cortado. */}
      <AnimatePresence>
        {rolesItem?.roles && (
          <>
            <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setRolesIdx(null)} className="fixed inset-0 z-[60] modal-overlay" />
            <div className="fixed inset-0 z-[70] flex items-center justify-center p-3 md:p-8 pointer-events-none">
              <m.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="exp-roles-title"
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 20 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="relative modal-surface rounded-3xl overflow-hidden w-full max-w-3xl max-h-[calc(100dvh-1.5rem)] md:max-h-[90vh] flex flex-col pointer-events-auto"
              >
                <div className="absolute top-3 right-3 md:top-4 md:right-4 z-50 flex items-center gap-2">
                  <button onClick={handleModalLangToggle} aria-label={lang === "es" ? "Cambiar a inglés" : "Switch to Spanish"} className="flex items-center gap-1.5 px-3 py-2.5 rounded-full glass hover:bg-cyan/20 transition-all touch-manipulation">
                    <Languages className="w-4 h-4 text-cyan" aria-hidden="true" />
                    <span className="text-xs uppercase text-fg">{lang}</span>
                  </button>
                  <button ref={rolesCloseRef} onClick={() => setRolesIdx(null)} aria-label={lang === "es" ? "Cerrar" : "Close"} className="p-2.5 rounded-full glass hover:bg-cyan/20 transition-all touch-manipulation">
                    <X className="w-5 h-5 text-fg" aria-hidden="true" />
                  </button>
                </div>
                {/* Enfocable: sin links adentro, es la única forma de bajar con el teclado */}
                {/* relative: los puestos miden su offsetTop desde acá (abrir la vista en el puesto que se tocó) */}
                <div ref={rolesScrollRef} tabIndex={0} aria-label={rolesItem.company} className="relative overflow-y-auto overscroll-contain p-6 md:p-10 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cyan">
                  <AnimatePresence mode="wait">
                    <m.div key={`roles-${rolesIdx}-${lang}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
                      {/* El mismo orden que el encabezado de la tarjeta: fecha y duración, puesto, empresa y tipo */}
                      <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-5 mb-8">
                        <div className="shrink-0 relative w-16 h-16 md:w-20 md:h-20 rounded-2xl overflow-hidden">
                          <Image src={EXPERIENCE_LOGOS[rolesItem.logo]} alt="" fill sizes="80px" className="object-contain" />
                        </div>
                        <div className="flex-1 min-w-0 md:pr-28">
                          <div className="mb-1.5">
                            <PeriodLine period={rolesItem.period} duration={rolesItem.showDuration ? durationOf(rolesItem.period, now, lang) : undefined} />
                          </div>
                          <h3 id="exp-roles-title" className="font-display text-2xl md:text-4xl font-bold text-fg leading-tight break-words">{rolesItem.role}</h3>
                          <p className="text-base md:text-lg text-cyan mt-1 break-words">{rolesItem.company}</p>
                          <p className="text-xs text-fg-muted uppercase tracking-wider mt-2 break-words">{rolesItem.type}</p>
                        </div>
                      </div>
                      <div className="border-t border-cyan/15 pt-8">
                        <ol className="flex flex-col border-l border-cyan/20 ml-1.5 min-w-0">
                          {rolesItem.roles.map((r, ri) => (
                            <li key={r.title + r.period} data-role-idx={ri} className="relative pl-5 md:pl-7 pb-10 last:pb-0 min-w-0">
                              <RoleHead role={r} currentLabel={t.experience.current} />
                              <RoleDetails role={r} />
                            </li>
                          ))}
                        </ol>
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