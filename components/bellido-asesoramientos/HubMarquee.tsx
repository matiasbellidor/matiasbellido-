"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

/* Ticker con las palabras clave de las dos áreas (sacadas de /fitness y
   /educativo). Se mueve solo, así que tiene botón de pausa (WCAG 2.2.2), se
   frena fuera de pantalla y, con el mouse encima, va más lento sin saltar
   (updatePlaybackRate). Con "reducir movimiento" es una lista quieta.
   Solo la primera copia es accesible; la segunda va aria-hidden. */
export default function HubMarquee() {
  const { t } = useLanguage();
  const m = t.hub.marquee;
  const wrapRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const setRate = (rate: number) => {
    wrapRef.current?.querySelector(".hub-marquee__track")?.getAnimations().forEach((animation) => animation.updatePlaybackRate(rate));
  };

  const row = (dup: boolean) => (
    <ul className={`flex shrink-0 items-center ${dup ? "hub-marquee__dup" : ""}`} aria-hidden={dup || undefined}>
      {m.items.map((item, i) => (
        <li key={item} className="flex items-center">
          <span
            className={`whitespace-nowrap px-5 font-hub text-[clamp(1.5rem,4.6vw,3.25rem)] font-semibold tracking-tight sm:px-8 ${
              i % 2 ? "text-fg-muted" : "text-fg"
            }`}
          >
            {item}
          </span>
          <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-[#C9A961]" />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label={m.label} className="relative z-10 border-y border-white/10 bg-[#050505]/60 py-6 md:py-8">
      <div
        ref={wrapRef}
        className="hub-marquee"
        data-playing={paused || !visible ? "false" : "true"}
        onPointerEnter={(e) => e.pointerType === "mouse" && setRate(0.35)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setRate(1)}
      >
        <div className="hub-marquee__track">
          {row(false)}
          {row(true)}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? m.play : m.pause}
        className="fit-focus absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-[#050505]/80 text-fg-soft transition-colors hover:text-fg motion-reduce:hidden sm:right-6"
      >
        {paused ? <Play aria-hidden="true" className="h-4 w-4" /> : <Pause aria-hidden="true" className="h-4 w-4" />}
      </button>
    </section>
  );
}
