"use client";

import { useEffect, useRef, useState } from "react";

/* ═════════════════════════════════════════════════════════════
   INTRO "GALAXY B": 1 s en total, una vez por sesión

   Secuencia (cada fase es una animación CSS de .intro-loader en globals.css;
   la duración total es --intro-ms y los tiempos de abajo son sobre 1000 ms):
     0 – 280 ms     Spawn   las partículas cian y blancas convergen y forman la B;
                            un destello central que se asienta
     280 – 440      Orbit   aparece el anillo de partículas que orbita la B
     440 – 720      Shift   la B (con su órbita) se desliza a la izquierda y a la
                            derecha entra "BELLIDO / MATÍAS"
     720 – 880      Settle  el conjunto queda quieto con su resplandor cian, para
                            poder apreciarlo (pedido de Matías: con 0,5 s se veía
                            apurado)
     880 – 1000     Exit    fade-out de toda la intro; al segundo ya es
                            visibility: hidden y pointer-events: none

   - Todo es CSS/SVG y solo anima transform y opacity (GPU): sin canvas, sin
     librerías y sin imágenes. Como no depende del JS, corre desde el primer
     paint aunque la hidratación tarde (antes, en un celular lento, la intro
     podía tapar el contenido hasta 3 s).
   - Un script inline en <head> (app/layout.tsx) agrega `intro-seen` al <html>
     ANTES del primer paint si la intro ya se vio en esta sesión → el overlay
     queda oculto por CSS y no hay flash en los refresh ni al navegar.
     Para volver a verla: abrir la URL con ?intro.
   - Este componente solo marca la sesión (sessionStorage) y desmonta el
     overlay al terminar. Con "reducir movimiento" no se muestra.
   - La entrada del Hero espera 0,85 s cuando no hay `intro-seen`
     (.hero-reveal en globals.css). Si cambiás estos tiempos, ajustá los dos
     lugares.
   ═════════════════════════════════════════════════════════════ */

const INTRO_KEY = "intro-seen";

/* Puntos de la B (86), en las unidades de su viewBox de 108 × 158: los del
   contorno y algunos de adentro. Salen de la máscara del ícono del sitio. */
const B_POINTS: [number, number][] = [[0,0],[0,14],[0,29],[0,44],[0,59],[0,74],[0,89],[0,104],[0,119],[0,134],[0,149],[7,157],[21,156],[36,157],[51,157],[66,156],[81,154],[96,145],[105,130],[107,115],[106,100],[99,85],[84,74],[70,71],[77,67],[92,57],[98,42],[98,27],[91,12],[76,3],[61,0],[46,0],[31,0],[16,0],[30,51],[55,14],[59,65],[8,133],[29,110],[41,33],[68,32],[56,79],[41,91],[20,23],[14,98],[57,118],[95,116],[83,44],[33,95],[38,130],[55,55],[76,20],[7,141],[32,82],[52,127],[100,123],[84,145],[28,135],[34,64],[20,13],[38,119],[22,105],[83,90],[74,103],[42,147],[67,89],[20,124],[51,135],[56,97],[16,144],[85,114],[45,20],[27,41],[82,56],[84,132],[60,139],[10,75],[19,70],[12,13],[23,56],[65,112],[11,115],[51,33],[46,80],[76,79],[72,44]];

/* Generador con semilla: las mismas posiciones de salida en el servidor y en el
   cliente (si no, React avisa de un desajuste de hidratación) */
function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* Cada partícula: su lugar en la B, desde dónde sale (dx, dy en las mismas
   unidades), cuánto espera para salir (0–38 ms) y de qué color es */
const DUST = (() => {
  const rnd = seeded(20261128);
  return B_POINTS.map(([x, y], i) => {
    const ang = rnd() * Math.PI * 2;
    const dist = 90 + rnd() * 150;
    return { left: `${((x / 108) * 100).toFixed(1)}%`, top: `${((y / 158) * 100).toFixed(1)}%`, dx: Math.round(Math.cos(ang) * dist), dy: Math.round(Math.sin(ang) * dist * 0.8), d: Math.round(rnd() * 38), white: i % 3 === 0, big: i % 7 === 0 };
  });
})();

const word = (text: string) => text.split("").map((ch, i) => <span key={i}>{ch}</span>);

export default function IntroLoader() {
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const seen = document.documentElement.classList.contains(INTRO_KEY);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!root || seen || reduced) {
      // Ya vista en esta sesión, o con "reducir movimiento" (no se muestra)
      setDone(true);
      return;
    }
    /* Se mostró en esta carga: se marca la sesión SIEMPRE, también si el JS llegó cuando la
       animación CSS ya había terminado (pasa en un celular lento); si no, la intro se repetiría
       en cada recarga y en cada ruta. */
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* Modo privado / storage bloqueado: la intro igual funciona */
    }
    if (getComputedStyle(root).visibility === "hidden") {
      document.documentElement.classList.add(INTRO_KEY);
      setDone(true);
      return;
    }

    const finish = () => {
      root.removeEventListener("animationend", onEnd);
      clearTimeout(fallback);
      /* Marca la sesión también en el <html> ya cargado: si se navega con
         <Link> a otra ruta que monta la intro (/fitness), no se repite. */
      document.documentElement.classList.add(INTRO_KEY);
      setDone(true);
    };
    const onEnd = (e: AnimationEvent) => {
      if (e.target === root && e.animationName === "intro-life") finish();
    };
    root.addEventListener("animationend", onEnd);
    const fallback = setTimeout(finish, 1200); // por si animationend no llega (pestaña en segundo plano)
    return () => {
      root.removeEventListener("animationend", onEnd);
      clearTimeout(fallback);
    };
  }, []);

  if (done) return null;

  return (
    <div ref={rootRef} className="intro-loader" role="status" aria-label="Cargando">
      <div className="intro-lockup" aria-hidden="true">
        {/* Emblema + órbita + partículas: se desliza a la izquierda en la fase 3 */}
        <div className="intro-b">
          <div className="intro-glow" />
          <div className="intro-orbit">
            <svg viewBox="-100 -100 200 200">
              <circle className="intro-orbit__dots" r="96" />
              <circle className="intro-orbit__dots intro-orbit__dots--inner" r="90" />
            </svg>
          </div>
          <div className="intro-ring">
            <svg viewBox="-100 -100 200 200">
              <circle className="intro-ring__base" r="98" />
              <circle className="intro-ring__arc" r="98" />
            </svg>
          </div>
          <svg className="intro-mark" viewBox="0 0 108 158">
            <defs>
              <linearGradient id="intro-g-bowl" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset="1" stopColor="#c4e6f1" />
              </linearGradient>
              <linearGradient id="intro-g-stem" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#d9fbff" />
                <stop offset="1" stopColor="#00e5ff" />
              </linearGradient>
            </defs>
            {/* Tallo con la franja cian y las dos curvas de la B del ícono */}
            <path d="M0 0H23V158H0Z" fill="url(#intro-g-stem)" />
            <path d="M24 0H64C86 0 100 15 100 35C100 55 88 69 70 69H24Z" fill="url(#intro-g-bowl)" />
            <path d="M24 71H70C95 71 107 88 107 113C107 138 93 158 68 158H24Z" fill="url(#intro-g-bowl)" />
          </svg>
          <div className="intro-dust">
            {DUST.map((p, i) => (
              <i
                key={i}
                className={p.white ? "intro-dust__white" : undefined}
                style={{ left: p.left, top: p.top, ["--dx" as string]: p.dx, ["--dy" as string]: p.dy, ["--d" as string]: p.d, ...(p.big ? { ["--k" as string]: 1.5 } : null) }}
              />
            ))}
          </div>
        </div>
        <div className="intro-name">
          <p className="intro-name__top">{word("BELLIDO")}</p>
          <p className="intro-name__sub">{word("MATÍAS")}</p>
        </div>
      </div>
    </div>
  );
}
