import { useEffect } from "react";

/* Alinea por fila las partes de tarjetas que van una al lado de la otra. Cada elemento con data-eq="nombre" toma el
   alto del más alto de su fila con el mismo nombre: así, aunque un título ocupe 1 renglón y el de al lado 2, la
   etiqueta, el texto y los tags arrancan a la misma altura en toda la fila. La fila es la celda ([data-step-row])
   que comparte el mismo borde de arriba.
   Solo desde `minWidth` (la grilla); más angosto (el carrusel del celular, una tarjeta por vez) no iguala nada.
   Después, cada texto con data-fill usa el aire que le quedó (ver `fill`).
   Se rehace, una vez por cuadro, cuando una celda cambia de tamaño (el ancho) o aparecen tarjetas (al abrir "Ver más
   proyectos"). El texto nuevo puede no cambiar el tamaño de la celda (el alto reservado lo sostiene), así que también
   se rehace al cambiar `contentKey` (el idioma) y al terminar de cargar la fuente. */
export function useAlignRows(containerId: string, contentKey?: string, minWidth = 768) {
  useEffect(() => {
    const root = document.getElementById(containerId);
    if (!root || typeof ResizeObserver === "undefined") return;
    const mq = window.matchMedia(`(min-width: ${minWidth}px)`);
    let frame = 0;

    const run = () => {
      frame = 0;
      const els = Array.from(root.querySelectorAll<HTMLElement>("[data-eq]"));
      const fills = Array.from(root.querySelectorAll<HTMLElement>("[data-fill]"));
      for (const el of els) el.style.minHeight = "";
      for (const el of fills) el.style.removeProperty("-webkit-line-clamp");
      if (mq.matches) equalize(els);
      fill(fills);
    };

    /* data-fill: un texto cortado con line-clamp muestra los renglones enteros que entran en el aire que le deja la
       fila (hasta el elemento de abajo, respetando su margen) en vez de dejar ese espacio vacío. La tarjeta no
       crece: solo usa el lugar que la más alta de la fila ya le dio. También en el carrusel del celular. */
    const fill = (fills: HTMLElement[]) => {
      const clamps: [HTMLElement, number][] = [];
      for (const el of fills) {
        const cs = getComputedStyle(el);
        const lines = parseInt(cs.webkitLineClamp, 10);
        const next = el.nextElementSibling;
        if (!lines || !next || !el.offsetParent) continue;
        const free = next.getBoundingClientRect().top - el.getBoundingClientRect().bottom - parseFloat(cs.marginBottom);
        const extra = Math.floor((free + 0.5) / parseFloat(cs.lineHeight));
        if (extra > 0) clamps.push([el, lines + extra]);
      }
      for (const [el, n] of clamps) el.style.setProperty("-webkit-line-clamp", String(n));
    };

    const equalize = (els: HTMLElement[]) => {
      const groups = new Map<string, { els: HTMLElement[]; max: number }>();
      for (const el of els) {
        const cell = el.closest<HTMLElement>("[data-step-row]");
        if (!cell || !cell.offsetParent) continue;
        const key = `${Math.round(cell.getBoundingClientRect().top + window.scrollY)}|${el.dataset.eq}`;
        const h = el.getBoundingClientRect().height;
        const g = groups.get(key);
        if (g) {
          g.els.push(el);
          g.max = Math.max(g.max, h);
        } else groups.set(key, { els: [el], max: h });
      }
      groups.forEach((g) => {
        if (g.els.length > 1) for (const el of g.els) el.style.minHeight = `${g.max}px`;
      });
    };
    let alive = true;
    const schedule = () => {
      if (alive && !frame) frame = requestAnimationFrame(run);
    };

    /* Observa cada celda y no el contenedor: al abrir "Ver más proyectos" el contenedor cambia de alto en cada cuadro
       de la animación, y las celdas no. Las celdas nuevas se suman al aparecer (MutationObserver). */
    const ro = new ResizeObserver(schedule);
    const watched = new WeakSet<Element>();
    const watch = () =>
      root.querySelectorAll("[data-step-row]").forEach((cell) => {
        if (!watched.has(cell)) {
          watched.add(cell);
          ro.observe(cell);
        }
      });
    const mo = new MutationObserver(() => {
      watch();
      schedule();
    });
    watch();
    mo.observe(root, { childList: true, subtree: true });
    mq.addEventListener("change", schedule);
    schedule();
    document.fonts?.ready.then(schedule);
    return () => {
      alive = false;
      ro.disconnect();
      mo.disconnect();
      mq.removeEventListener("change", schedule);
      cancelAnimationFrame(frame);
    };
  }, [containerId, contentKey, minWidth]);
}
