import { useEffect, type RefObject } from "react";

/* Foco de una ventana (vista de un proyecto, logros, opciones…): al abrir va al botón de cerrar y al cerrar vuelve al
   botón que la abrió (teclado y lectores de pantalla). Siempre con preventScroll, para que mover el foco nunca mueva
   la página. Se mueve en el mismo commit que abre la ventana, sin esperar un cuadro. */
export function useModalFocus(open: boolean, closeRef: RefObject<HTMLElement>) {
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      opener?.focus({ preventScroll: true });
    };
  }, [open, closeRef]);
}
