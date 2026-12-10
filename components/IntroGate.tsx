"use client";

import { useEffect, useState, type ReactNode } from "react";

/* Quita la intro de la raíz del DOM: enseguida si no se muestra (ya vista en la sesión, navegación interna,
   "reducir movimiento") o cuando termina (el script del <head> avisa con "bi-end").
   Es lo único de la intro que corre en React: el dibujo lo arma BellidoIntro en el servidor. */
export default function IntroGate({ children }: { children: ReactNode }) {
  const [on, setOn] = useState(true);

  useEffect(() => {
    if (!document.documentElement.classList.contains("bi")) return setOn(false);
    const off = () => setOn(false);
    window.addEventListener("bi-end", off);
    return () => window.removeEventListener("bi-end", off);
  }, []);

  return on ? <>{children}</> : null;
}
