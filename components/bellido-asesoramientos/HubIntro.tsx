"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { BrandName } from "@/components/fitness/shared";
import logo from "@/app/icon.png";

/* Intro de marca: el logo y un contador de 0 a 100 % que se va hacia arriba
   y deja ver el hero. Todo el movimiento es CSS (hub.css): empieza con el
   primer pintado y dura lo mismo (1,5 s) aunque el JS tarde.
   Solo se ve con <html data-hub-intro="play">, que pone el script del layout
   la primera vez en la sesión y sin "reducir movimiento".
   Acá solo: el botón y Esc para saltearla, el scroll trabado mientras dura y
   la marca "done" al final, para que no se repita al volver con el router. */
export default function HubIntro() {
  const { t } = useLanguage();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const root = rootRef.current;
    if (!root || html.getAttribute("data-hub-intro") !== "play") return;

    const finish = () => html.setAttribute("data-hub-intro", "done");
    /* El JS llegó cuando la intro ya se había ido */
    if (getComputedStyle(root).visibility === "hidden") {
      finish();
      return;
    }

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onEnd = (e: AnimationEvent) => {
      if (e.target === root && e.animationName === "hub-intro-out") finish();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish();
    };
    const observer = new MutationObserver(() => {
      if (html.getAttribute("data-hub-intro") !== "play") document.body.style.overflow = previous;
    });
    observer.observe(html, { attributes: true, attributeFilter: ["data-hub-intro"] });
    root.addEventListener("animationend", onEnd);
    window.addEventListener("keydown", onKey);
    return () => {
      observer.disconnect();
      root.removeEventListener("animationend", onEnd);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, []);

  const skip = () => document.documentElement.setAttribute("data-hub-intro", "done");

  return (
    <div ref={rootRef} className="hub-intro">
      <div className="flex items-center justify-between gap-4 px-5 pt-5 sm:px-8 sm:pt-8">
        <span aria-hidden="true" className="text-xs font-semibold uppercase tracking-[0.3em] text-fg-muted">
          {t.hub.about.card.tagline}
        </span>
        <button
          type="button"
          onClick={skip}
          className="fit-focus inline-flex h-10 items-center rounded-full border border-white/15 px-4 text-sm font-medium text-fg-soft transition-colors hover:text-fg"
        >
          {t.hub.intro.skip}
        </button>
      </div>

      <div aria-hidden="true" className="hub-intro__brand flex flex-col items-center gap-5 px-4">
        {/* 56 px: mismas URLs que el logo del header (una sola descarga) */}
        <Image src={logo} alt="" width={56} height={56} className="h-14 w-14" />
        <BrandName className="text-[clamp(3.25rem,17vw,9rem)]" sub={0.3} />
      </div>

      <div className="px-5 pb-6 sm:px-8 sm:pb-8">
        <p role="status" className="sr-only">
          {t.hub.intro.label}
        </p>
        <p aria-hidden="true" className="flex items-baseline justify-end gap-1 font-hub font-semibold leading-none tabular-nums text-fg">
          <span className="hub-intro__count text-[clamp(3rem,14vw,7rem)]" />
          <span className="text-[clamp(1.25rem,5vw,2.5rem)] text-[#C9A961]">%</span>
        </p>
        <div aria-hidden="true" className="mt-4 h-px w-full bg-white/10">
          <div className="hub-intro__bar h-full w-full bg-[#C9A961]" />
        </div>
      </div>
    </div>
  );
}
