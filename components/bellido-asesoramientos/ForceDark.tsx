"use client";

import { useEffect } from "react";

/* El hub (y su guía) va siempre en oscuro. El script del layout lo aplica
   antes del primer pintado; esto cubre la navegación con <Link> desde otra
   ruta. Vive en el layout, así no parpadea al pasar del hub a la guía, y al
   salir de /bellido-asesoramientos se restaura el tema guardado. */
export default function ForceDark() {
  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("dark", "hub-js");
    return () => {
      html.classList.remove("hub-js");
      let saved: string | null = null;
      try {
        saved = localStorage.getItem("theme");
      } catch {
        /* storage bloqueado: oscuro, el valor por defecto */
      }
      html.classList.toggle("dark", saved !== "light");
    };
  }, []);
  return null;
}
