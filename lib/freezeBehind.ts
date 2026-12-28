import { useEffect, type RefObject } from "react";

/* Mientras un visor de documentos (CV, propuestas, presentaciones) está abierto, congela las animaciones en bucle
   que quedan detrás: títulos con degradé, la flecha de «Ver más proyectos», la aurora. Detrás hay un fondo
   difuminado de pantalla completa (.modal-overlay) y, si algo se mueve abajo, el navegador vuelve a difuminar toda
   la pantalla en cada cuadro: la placa de video queda ocupada justo cuando el visor de PDF la necesita para
   redibujar al hacer zoom. Tapadas por el desenfoque no se notan; al cerrar siguen desde donde estaban. Lo que está
   adentro del visor (keepRef) no se toca. Los bucles de Framer Motion de las tarjetas se frenan aparte, con
   isModalOpen (Projects). */
export function useFreezeBehind(active: boolean, keepRef: RefObject<HTMLElement>) {
  useEffect(() => {
    if (!active || typeof document.getAnimations !== "function") return;
    const paused: Animation[] = [];
    /* Un cuadro después de abrir: el visor ya está montado y keepRef apunta a él */
    const frame = requestAnimationFrame(() => {
      for (const animation of document.getAnimations()) {
        const effect = animation.effect as KeyframeEffect | null;
        const target = effect?.target;
        if (animation.playState !== "running" || !target || keepRef.current?.contains(target)) continue;
        if (effect.getTiming().iterations !== Infinity) continue;
        animation.pause();
        paused.push(animation);
      }
    });
    return () => {
      cancelAnimationFrame(frame);
      for (const animation of paused) if (animation.playState === "paused") animation.play();
    };
  }, [active, keepRef]);
}
