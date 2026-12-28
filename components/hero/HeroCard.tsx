"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent } from "react";
import { m, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { Rotate3d } from "lucide-react";
import { useLanguage } from "@/context/copy/portfolio";
import { useHasFinePointer } from "@/components/Magnetic";
// Importada: el link lleva una huella del contenido (next/image no sirve una versión vieja)
import profilePhoto from "@/public/projects/Imagenes/profile.webp";
import HeroCardBack from "./HeroCardBack";
import { INTENT_TARGET, type Intent } from "./intents";
import { inertWhen } from "./inert";
import styles from "./heroCard.module.css";

/* Inclinación máxima en grados */
const TILT_MAX = 6;
/* Mismo resorte que tenía la foto */
const TILT_SPRING = { stiffness: 140, damping: 16, mass: 0.4 };

/* Un clic afuera sobre algo de esto cierra la tarjeta y además hace lo suyo */
const CONTROLS = "a,button,input,textarea,select,label,summary,[role=button],[role=link],[tabindex]";

/* Tarjeta de la foto del Hero. Capas: perspectiva > inclinación (Framer, sigue al mouse) > giro (CSS, eje Y) > dos
   caras apiladas en la misma celda. La inclinación y el giro van en elementos distintos, así no se pisan. */
export default function HeroCard({ onChoose }: { onChoose: (intent: Intent) => void }) {
  const { t } = useLanguage();
  const c = t.hero.card;
  const fine = useHasFinePointer();
  const reduced = !!useReducedMotion();

  const rootRef = useRef<HTMLDivElement>(null);
  const frontRef = useRef<HTMLButtonElement>(null);
  const backRef = useRef<HTMLDivElement>(null);

  const [flipped, setFlipped] = useState(false);
  const flippedRef = useRef(false);
  flippedRef.current = flipped;
  const focusAfterFlip = useRef(false);

  /* Inclinación y brillo: valores de Motion, sin render de React en cada movimiento del mouse */
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, TILT_SPRING);
  const springRotateY = useSpring(rotateY, TILT_SPRING);

  const glareX = useMotionValue(50);
  const glareY = useMotionValue(35);
  const glareOpacity = useMotionValue(0);
  const springGlareOpacity = useSpring(glareOpacity, { stiffness: 150, damping: 22 });
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.30) 0%, rgba(255,255,255,0.07) 32%, transparent 58%)`;

  /* Se mide sobre el contenedor, que no se inclina: medido sobre la capa inclinada, cerca del borde la tarjeta se
     corría fuera del cursor, saltaba pointerleave y volvía al centro (temblaba) */
  const onTiltMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !fine || reduced || !rootRef.current) return;
    const rect = rootRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width; // 0 → 1
    const py = (e.clientY - rect.top) / rect.height; // 0 → 1
    rotateY.set((px - 0.5) * TILT_MAX * 2);
    rotateX.set((0.5 - py) * TILT_MAX * 2);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacity.set(1);
  };

  const onTiltLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    glareOpacity.set(0);
  };

  /* moveFocus: con el teclado, el ícono o Escape el foco pasa a la cara que queda a la vista; con un clic afuera
     se queda donde la persona hizo clic */
  const flipTo = useCallback((next: boolean, moveFocus: boolean) => {
    focusAfterFlip.current = moveFocus;
    setFlipped(next);
  }, []);

  useEffect(() => {
    if (!focusAfterFlip.current) return;
    focusAfterFlip.current = false;
    (flipped ? backRef.current : frontRef.current)?.focus({ preventScroll: true });
  }, [flipped]);

  /* Volver: clic o toque afuera, o Escape. pointerdown y no click: iOS no manda click al tocar algo que no es un
     control. Escucha siempre y mira flippedRef, así el click que sigue al pointerdown todavía encuentra el filtro. */
  useEffect(() => {
    let swallowClick = false;

    const onPointerDown = (e: PointerEvent) => {
      swallowClick = false;
      const target = e.target as Element | null;
      if (!flippedRef.current || !target || rootRef.current?.contains(target)) return;
      flipTo(false, false);
      // Con mouse, un clic en el fondo vacío solo cierra: SectionStepper lo tomaría como "ir a la sección siguiente"
      swallowClick = e.pointerType === "mouse" && !target.closest(CONTROLS);
    };
    const onClick = (e: MouseEvent) => {
      if (!swallowClick) return;
      swallowClick = false;
      e.stopPropagation();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && flippedRef.current) flipTo(false, true);
    };

    window.addEventListener("pointerdown", onPointerDown, true);
    window.addEventListener("click", onClick, true);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown, true);
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [flipTo]);

  /* Un clic o toque en cualquier parte de la tarjeta la da vuelta o la vuelve al frente (salvo en los botones del
     reverso, que hacen lo suyo). Lo escucha el contenedor, que no se inclina y mide lo mismo que la tarjeta: con la
     inclinación, cerca del borde la foto se corre del cursor y el clic caía en el fondo (SectionStepper bajaba a la
     sección siguiente), y en el celular Chrome a veces le da el clic del borde a la capa del giro y no a la cara.
     Enter y Espacio sobre el frente también llegan acá, como clic del botón. */
  const onCardClick = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (flippedRef.current && (e.target as Element).closest("button")) return;
    flipTo(!flippedRef.current, true);
  };

  /* Elegir un camino: la tarjeta vuelve al frente y la página baja a la sección; la barra con la acción final la
     muestra el Hero */
  const choose = (intent: Intent) => {
    flipTo(false, false);
    document.getElementById(INTENT_TARGET[intent])?.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "start" });
    onChoose(intent);
  };

  return (
    /* Celular: 320 px de ancho y 400 de alto (4:5, como en la compu). Con 260 px el reverso no entraba en el 4:5 y
       estiraba la foto a 260 × 409 ("se ve muy estrecha"). sm+: 384 px. Es el contenedor hero-card: el reverso
       elige su letra según este ancho (card-lg y card-narrow, en tailwind.config.ts). data-no-step: SectionStepper
       no toma este clic como "ir a la sección siguiente". */
    <div
      ref={rootRef}
      onPointerMove={onTiltMove}
      onPointerLeave={onTiltLeave}
      onClick={onCardClick}
      data-no-step
      className="relative w-full max-w-[320px] sm:max-w-sm cursor-pointer [container-type:inline-size] [container-name:hero-card]"
      style={{ perspective: 1100 }}
    >
      {/* Aurora animada detrás de la tarjeta */}
      <div className="aurora-wrap" aria-hidden="true">
        <span className="aurora-blob aurora-blob-1" />
        <span className="aurora-blob aurora-blob-2" />
        <span className="aurora-blob aurora-blob-3" />
      </div>

      <m.div
        style={{ rotateX: springRotateX, rotateY: springRotateY, transformStyle: "preserve-3d" }}
        className="pointer-events-none relative will-change-transform"
      >
        <div data-flipped={flipped} className={styles.flip}>
          {/* Frente: la foto de siempre. Toda la foto es un botón: un toque en cualquier parte, Enter o Espacio la dan
             vuelta. self-start: la foto queda siempre en 4:5 y nunca se estira. El reverso entra en ese alto en
             todos los anchos medidos; si en una pantalla más angosta pidiera más, la celda crece y queda aire debajo
             de la foto, sin deformarla. */}
          <button
            ref={frontRef}
            type="button"
            aria-label={c.flipLabel}
            {...inertWhen(flipped)}
            className={`${styles.face} ${styles.front} relative block aspect-[4/5] w-full self-start cursor-pointer rounded-2xl overflow-hidden glass shadow-glow-lg touch-manipulation focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan`}
          >
            <Image
              src={profilePhoto}
              alt=""
              fill
              priority
              quality={80}
              /* En el celular la foto se ve de 288 px (320 con scale-90): las pantallas 2x bajan la de 640w y las 3x
                 la de 1024w. Con 256 px declarados bajaban 512w y 768w (17 y 36 KB menos) y se veía más blanda.
                 sm+: 384 px reales. */
              sizes="(max-width: 640px) 288px, 384px"
              className="object-cover object-top scale-90"
            />

            {/* Brillo de vidrio que sigue al cursor */}
            <m.span
              aria-hidden="true"
              style={{ background: glareBackground, opacity: springGlareOpacity }}
              className="absolute inset-0 z-10 pointer-events-none"
            />

            {/* Pista de que la foto gira: un ícono chico en la esquina, sin texto ni forma de botón (la foto entera
               es el botón, no este punto). Da una sola vuelta cuando termina de aparecer el Hero y queda quieto. */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[7%] right-[7%] z-20 grid h-7 w-7 sm:h-8 sm:w-8 place-items-center rounded-full bg-black/40 text-white ring-1 ring-white/25"
            >
              <Rotate3d className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${styles.hintIcon}`} />
            </span>
          </button>

          <HeroCardBack
            faceRef={backRef}
            className={`${styles.face} ${styles.back}`}
            hidden={!flipped}
            onBack={() => flipTo(false, true)}
            onChoose={choose}
          />
        </div>
      </m.div>
    </div>
  );
}
