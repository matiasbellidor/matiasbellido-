import { useEffect } from "react";

/* Bloquea el scroll de la página mientras hay una ventana abierta (vista de un proyecto, logros, CV…).
   Va en <html> y no en <body>: el <html> tiene overflow-x: clip (globals.css), y entonces el navegador no le pasa al
   documento el overflow del <body>. Con body { overflow: hidden }, al terminar de bajar dentro de una ventana la
   página de atrás seguía bajando.
   Cuenta las ventanas: si se abre una sobre otra (las opciones de propuesta sobre un proyecto), el scroll vuelve
   recién al cerrar la última. scrollbar-gutter: stable (globals.css) evita que el contenido se corra al ocultar la
   barra. Las ventanas con scroll propio llevan además overscroll-contain. */
let locks = 0;

export function lockScroll(): () => void {
  locks += 1;
  if (locks === 1) document.documentElement.style.overflow = "hidden";
  let released = false;
  return () => {
    if (released) return;
    released = true;
    locks -= 1;
    if (locks === 0) document.documentElement.style.overflow = "";
  };
}

/** Bloquea el scroll de la página mientras active sea true */
export function useScrollLock(active: boolean) {
  useEffect(() => (active ? lockScroll() : undefined), [active]);
}
