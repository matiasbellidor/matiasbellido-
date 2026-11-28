"use client";

import { useEffect, useRef, type RefObject } from "react";

/* Regla de Matías para TODOS los carruseles (2026-11-28): se mueven siempre; con el mouse
   encima van más lentos, sin frenarse; y se pueden deslizar para llevarlos más rápido o
   adonde uno quiera. Este hook la cumple en los de /educativo (materias y universidades):

   - cada fila (`[data-marquee-row]`, o el propio contenedor si lo lleva) es un visor con
     overflow oculto cuyo primer hijo es la pista (dos copias seguidas de la lista); la
     pista se mueve con transform y el desplazamiento da la vuelta cada una copia;
   - velocidad en px/s por fila; las filas impares van al revés;
   - mouse encima: HOVER_RATE de la velocidad, sin frenar;
   - deslizar con el dedo o el mouse (arrastrando), con la rueda o el trackpad en horizontal
     o con las flechas del teclado; al soltar sigue con el envión y vuelve solo a su ritmo;
   - quieto fuera de pantalla, con el foco del teclado (si `pauseOnFocus`) y mientras `paused`
     (el botón de pausa del carrusel de materias);
   - con "reducir movimiento" no se mueve (el CSS muestra la lista quieta, en varias líneas). */
const HOVER_RATE = 0.35;
const FRICTION = 3.5;

type Row = {
  viewport: HTMLElement;
  track: HTMLElement;
  dir: 1 | -1;
  speed: number;
  /** desplazamiento actual en px, dentro de [0, len) */
  x: number;
  /** ancho de una copia de la lista (con su margen derecho) */
  len: number;
  inertia: number;
  rate: number;
  drag: { id: number; lastX: number; lastT: number; moved: number; vx: number } | null;
  /** el próximo clic es el que cierra un arrastre: no es un clic de verdad */
  swallowClick: boolean;
};

export function useMarquee(
  wrapRef: RefObject<HTMLElement>,
  { speeds, paused = false, pauseOnFocus = false }: { speeds: number[]; paused?: boolean; pauseOnFocus?: boolean },
) {
  const pausedRef = useRef(paused);
  pausedRef.current = paused;
  const speedsRef = useRef(speeds);
  speedsRef.current = speeds;

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const viewports = wrap.matches("[data-marquee-row]") ? [wrap] : Array.from(wrap.querySelectorAll<HTMLElement>("[data-marquee-row]"));
    const rows: Row[] = viewports.map((viewport, i) => ({
      viewport,
      track: viewport.firstElementChild as HTMLElement,
      dir: i % 2 ? -1 : 1,
      speed: speedsRef.current[i] ?? 22,
      x: 0,
      len: 0,
      inertia: 0,
      rate: 1,
      drag: null,
      swallowClick: false,
    }));
    const state = { hover: false, focus: false, visible: true };
    const ac = new AbortController();
    const opts = { signal: ac.signal };
    let raf = 0;
    let last = 0;
    let running = false;

    const measure = () => {
      for (const r of rows) r.len = (r.track.firstElementChild as HTMLElement).getBoundingClientRect().width;
    };
    const draw = (r: Row) => {
      if (r.len > 0) r.x = ((r.x % r.len) + r.len) % r.len;
      r.track.style.transform = `translate3d(${-r.x}px,0,0)`;
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      const target = pausedRef.current || state.focus ? 0 : state.hover ? HOVER_RATE : 1;
      for (const r of rows) {
        r.rate += (target - r.rate) * Math.min(1, dt * 6);
        if (!r.drag) {
          r.x += (r.dir * r.speed * r.rate + r.inertia) * dt;
          r.inertia *= Math.exp(-dt * FRICTION);
          if (Math.abs(r.inertia) < 1) r.inertia = 0;
        }
        draw(r);
      }
    };
    const start = () => {
      if (running || reduce.matches || !state.visible) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    for (const r of rows) {
      const el = r.viewport;
      el.addEventListener(
        "pointerdown",
        (e) => {
          if (reduce.matches || (e.pointerType === "mouse" && e.button !== 0)) return;
          r.drag = { id: e.pointerId, lastX: e.clientX, lastT: e.timeStamp, moved: 0, vx: 0 };
          r.inertia = 0;
          if (e.pointerType === "mouse") {
            el.setPointerCapture(e.pointerId);
            el.dataset.dragging = "true";
          }
        },
        opts,
      );
      el.addEventListener(
        "pointermove",
        (e) => {
          const d = r.drag;
          if (!d || e.pointerId !== d.id) return;
          const dx = d.lastX - e.clientX;
          const dt = (e.timeStamp - d.lastT) / 1000;
          r.x += dx;
          d.moved += Math.abs(dx);
          if (dt > 0) d.vx = d.vx * 0.6 + (dx / dt) * 0.4;
          d.lastX = e.clientX;
          d.lastT = e.timeStamp;
          draw(r);
        },
        opts,
      );
      const release = (e: PointerEvent) => {
        const d = r.drag;
        if (!d || e.pointerId !== d.id) return;
        r.drag = null;
        delete el.dataset.dragging;
        if (d.moved >= 6) {
          // Al soltar un arrastre el navegador dispara un clic sobre el visor: se traga para que
          // ningún otro (como el de "ir a la sección de abajo") lo tome por un clic de verdad
          r.swallowClick = true;
          setTimeout(() => { r.swallowClick = false; }, 0);
          // El envión solo si el dedo o el mouse seguía moviéndose al soltar
          if (e.timeStamp - d.lastT < 80) r.inertia = Math.max(-1600, Math.min(1600, d.vx));
        }
      };
      el.addEventListener(
        "click",
        (e) => {
          if (!r.swallowClick) return;
          r.swallowClick = false;
          e.stopPropagation();
          e.preventDefault();
        },
        { signal: ac.signal, capture: true },
      );
      el.addEventListener("pointerup", release, opts);
      el.addEventListener("pointercancel", release, opts);
      // Rueda o trackpad en horizontal: desliza la fila en vez de mover la página
      el.addEventListener(
        "wheel",
        (e) => {
          if (reduce.matches || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
          e.preventDefault();
          r.x += e.deltaX;
          draw(r);
        },
        { signal: ac.signal, passive: false },
      );
    }

    wrap.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") state.hover = true; }, opts);
    wrap.addEventListener("pointerleave", () => { state.hover = false; }, opts);
    if (pauseOnFocus) {
      wrap.addEventListener("focus", () => { state.focus = wrap.matches(":focus-visible"); }, opts);
      wrap.addEventListener("blur", () => { state.focus = false; }, opts);
      wrap.addEventListener(
        "keydown",
        (e) => {
          if (reduce.matches || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
          e.preventDefault();
          for (const r of rows) r.inertia += (e.key === "ArrowRight" ? 1 : -1) * 700;
        },
        opts,
      );
    }

    const observer = new IntersectionObserver(([entry]) => {
      state.visible = entry.isIntersecting;
      if (state.visible) start();
      else stop();
    });
    observer.observe(wrap);
    // Si cambia el ancho de la lista (otro idioma, otra pantalla), se vuelve a medir
    const resize = new ResizeObserver(measure);
    resize.observe(wrap);
    for (const r of rows) resize.observe(r.track.firstElementChild as HTMLElement);
    reduce.addEventListener(
      "change",
      () => {
        if (reduce.matches) {
          stop();
          for (const r of rows) {
            r.x = 0;
            r.track.style.transform = "";
          }
        } else {
          measure();
          start();
        }
      },
      opts,
    );

    measure();
    start();
    return () => {
      stop();
      ac.abort();
      observer.disconnect();
      resize.disconnect();
    };
  }, [wrapRef, pauseOnFocus]);
}
