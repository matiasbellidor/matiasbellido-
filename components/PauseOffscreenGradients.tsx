"use client";

import { useEffect } from "react";

/* ═════════════════════════════════════════════════════════════
   Pausa las animaciones en bucle mientras no se ven.

   - Títulos con degradé (.gradient-text y .gradient-text-animated en
     globals.css; solo fluyen con mouse): animan background-position, que
     el navegador repinta en cada cuadro.
   - Bucles de transform (.aurora-blob del Hero, .chevron-bounce de
     Experiencia, .animate-bounce): no repintan, pero mantienen al
     compositor dibujando cuadros aunque estén fuera de pantalla.

   Se pausa por la Web Animations API (no con una clase): así no se toca
   ningún atributo que maneje React y no hay diferencias de hidratación en
   las secciones que cargan aparte.
   ═════════════════════════════════════════════════════════════ */
const GRADIENTS = ".gradient-text, .gradient-text-animated";
const LOOPS = ".aurora-blob, .chevron-bounce, .animate-bounce";

export default function PauseOffscreenGradients() {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        for (const animation of entry.target.getAnimations()) {
          if (entry.isIntersecting) animation.play();
          else animation.pause();
        }
      }
    });
    document.querySelectorAll(`${GRADIENTS}, ${LOOPS}`).forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
