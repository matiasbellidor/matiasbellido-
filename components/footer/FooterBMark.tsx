"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Pause, Play, Rotate3d } from "lucide-react";
/* El mismo ícono del Header y del favicon: su PNG es la textura de la cara frontal */
import logo from "@/app/icon.png";
import { useLanguage } from "@/context/LanguageContext";
import { B_OUTLINE } from "./bLogoShape";
import type { BScene } from "./bScene";

/* "B" de Bellido Asesoramientos en 3D, para el pie.
   Tres estados, todos sin salto de diseño (la caja tiene alto fijo):
   - cargando: la B plana (SVG con el mismo contorno), al instante;
   - listo: canvas WebGL (bScene.ts, con three traído recién cuando el pie
     está por entrar en pantalla), la B plana se desvanece;
   - sin WebGL (o contexto perdido): queda la B plana con un balanceo suave.
   El scroll de la página nunca se traba: ver el comentario de bScene.ts. */

/* Contorno en px del ícono, con Y hacia arriba: el SVG lo necesita hacia abajo */
const B_PATH = `M${B_OUTLINE.map(([x, y]) => `${x} ${-y}`).join("L")}Z`;

/* El balanceo es una animación CSS (.b-flat-sway en globals.css): corre en el compositor. Antes lo
   hacía Framer Motion con rotateY, que se calcula en JS en cada cuadro: sin WebGL, con la página
   quieta en el pie, el hilo principal quedaba al 100 % en un celular (CPU 4×). */
function FlatB({ sway }: { sway: boolean }) {
  const gid = useId();
  return (
    <div aria-hidden="true" className="absolute inset-0 grid place-items-center [perspective:700px]">
      <div className={`grid h-full w-full place-items-center ${sway ? "b-flat-sway" : ""}`}>
      <svg viewBox="-128 -128 256 256" className="h-[78%] w-auto drop-shadow-[0_0_24px_rgb(0_229_255/0.25)]">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0.35" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#c9ced4" />
          </linearGradient>
        </defs>
        <path d={B_PATH} fill={`url(#${gid})`} />
      </svg>
      </div>
    </div>
  );
}

export default function FooterBMark() {
  const { t } = useLanguage();
  const m = t.footer.bMark;
  const reduced = !!useReducedMotion();
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<BScene | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "fallback">("loading");
  const [spinning, setSpinning] = useState(true);
  const spinningRef = useRef(true);

  /* "Reducir movimiento": arranca quieta (se puede girar a mano o reanudar con el botón) */
  useEffect(() => {
    if (reduced) setSpinning(false);
  }, [reduced]);

  useEffect(() => {
    spinningRef.current = spinning;
    sceneRef.current?.setAutoRotate(spinning);
  }, [spinning, status]);

  /* Carga la escena cuando el pie está a ~400 px de entrar en pantalla */
  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    let cancelled = false;
    let scene: BScene | null = null;

    const start = async () => {
      try {
        const { createBScene } = await import("./bScene");
        if (cancelled) return;
        /* la inicialización de WebGL es pesada en el celular: que espere a un hueco del hilo principal */
        await new Promise<void>((r) => ((window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => void }).requestIdleCallback ? (window as Window & { requestIdleCallback: (cb: () => void, o?: { timeout: number }) => void }).requestIdleCallback(() => r(), { timeout: 1200 }) : setTimeout(r, 200)));
        if (cancelled) return;
        scene = await createBScene({
          host,
          canvas,
          textureUrl: logo.src,
          autoRotate: spinningRef.current,
          onLost: () => {
            scene?.dispose();
            scene = null;
            sceneRef.current = null;
            if (!cancelled) setStatus("fallback");
          },
        });
        if (cancelled) {
          scene.dispose();
          scene = null;
          return;
        }
        sceneRef.current = scene;
        setStatus("ready");
      } catch {
        /* Sin WebGL, o three no cargó: queda la B plana */
        if (!cancelled) setStatus("fallback");
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          void start();
        }
      },
      { rootMargin: "900px" },
    );
    io.observe(host);

    return () => {
      cancelled = true;
      io.disconnect();
      scene?.dispose();
      sceneRef.current = null;
    };
  }, []);

  const ready = status === "ready";

  return (
    /* Sin fondo ni marco: solo la B. Alto fijo (sin saltos de diseño). La pista
       de uso y la pausa van debajo, en una fila baja. */
    <div className="w-full max-w-[300px]">
      <div
        ref={hostRef}
        role="img"
        tabIndex={0}
        aria-label={m.label}
        /* data-no-step: al soltar un arrastre el navegador manda un clic a este
           elemento; SectionStepper no debe tomarlo por un clic en el fondo
           (saltaría a la sección de abajo). */
        data-no-step=""
        className="relative h-[230px] cursor-grab touch-pan-y select-none rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-cyan data-[dragging=true]:cursor-grabbing"
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`b-mark absolute inset-0 h-full w-full transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}
        />
        <div className={`transition-opacity duration-500 ${ready ? "opacity-0" : "opacity-100"}`}>
          <FlatB sway={status === "fallback" && !reduced} />
        </div>
      </div>

      <div className="flex h-9 items-center justify-between gap-3">
        <p className="flex items-center gap-1.5 text-[11px] text-fg-muted">
          <Rotate3d aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-cyan" />
          {m.hint}
        </p>
        {/* WCAG 2.2.2: el balanceo arranca solo y dura más de 5 s, así que se puede pausar */}
        {ready && (
          <button
            type="button"
            onClick={() => setSpinning((s) => !s)}
            aria-label={spinning ? m.pause : m.play}
            className="grid h-9 w-9 shrink-0 touch-manipulation place-items-center rounded-full text-fg-soft transition-colors hover:bg-cyan/10 hover:text-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan"
          >
            {spinning ? <Pause aria-hidden="true" className="h-3.5 w-3.5" /> : <Play aria-hidden="true" className="h-3.5 w-3.5" />}
          </button>
        )}
      </div>
    </div>
  );
}
