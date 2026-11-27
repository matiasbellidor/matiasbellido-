"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { HubEmoji, type HubEmojiName } from "./emoji";

const DOOR_EMOJIS: HubEmojiName[] = ["weightlifter", "book"];

/* La palabra acento del titular va en itálica dorada */
function withAccent(line: string, accent: string): ReactNode {
  const at = line.indexOf(accent);
  if (at < 0) return line;
  return (
    <>
      {line.slice(0, at)}
      <em className="font-medium italic text-[#C9A961]">{accent}</em>
      {line.slice(at + accent.length)}
    </>
  );
}

/* 01 · Hero: titular partido en líneas que suben desde una máscara (CSS,
   hub.css), bajada y las dos puertas: /fitness y /educativo, con el mismo
   peso porque son dos públicos distintos. El fondo son capas de degradé que
   se pintan una vez y con el scroll solo se desplazan (parallax). */
export default function HubHero() {
  const { t } = useLanguage();
  const h = t.hub.hero;
  const ref = useRef<HTMLElement>(null);
  /* Con "reducir movimiento" las capas quedan quietas. Se lee desde una ref
     para que el estilo sea el mismo en el servidor y en el cliente. */
  const still = useRef(false);
  still.current = !!useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const shift = (amount: number) => (v: number) => `${still.current ? 0 : v * amount}%`;
  const glowA = useTransform(scrollYProgress, shift(35));
  const glowB = useTransform(scrollYProgress, shift(-25));
  const grid = useTransform(scrollYProgress, shift(14));
  const content = useTransform(scrollYProgress, shift(16));

  return (
    <section id="inicio" ref={ref} className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-4 pb-12 pt-28 sm:justify-end sm:px-6 md:px-16 md:pb-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <motion.div style={{ y: grid }} className="hub-grid absolute inset-0" />
        <motion.div style={{ y: glowA }} className="hub-glow hub-glow--cyan -right-[30vmax] -top-[25vmax] h-[80vmax] w-[80vmax]" />
        <motion.div style={{ y: glowB }} className="hub-glow hub-glow--gold -bottom-[35vmax] -left-[30vmax] h-[75vmax] w-[75vmax]" />
      </div>

      <motion.div style={{ y: content }} className="relative mx-auto w-full max-w-6xl">
        <p className="hub-shift flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] sm:tracking-[0.3em]">
          <span className="font-hub text-sm tabular-nums tracking-[0.12em] text-[#C9A961]">01</span>
          <span aria-hidden="true" className="h-px w-10 bg-white/20" />
          <span className="text-fg-soft">{h.kicker}</span>
        </p>

        <h1 className="mt-6 font-hub text-[clamp(1.875rem,8.4vw,7rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-fg">
          {h.lines.map((line, i) => (
            <span key={line} className="hub-line">
              <span style={{ "--i": i } as CSSProperties}>{withAccent(line, h.accent)}</span>
            </span>
          ))}
        </h1>

        <p className="hub-shift mt-6 max-w-xl text-base leading-relaxed text-fg-soft md:text-xl" style={{ "--i": 1 } as CSSProperties}>
          {h.lead}
        </p>

        <div className="hub-shift mt-10 grid gap-3 sm:grid-cols-2" style={{ "--i": 2 } as CSSProperties}>
          {h.doors.map((door, i) => (
            <Link
              key={door.href}
              href={door.href}
              className="fit-focus group relative flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 transition-colors can-hover:hover:border-cyan/40 can-hover:hover:bg-white/[0.05] sm:px-5 sm:py-5"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/[0.05]">
                <HubEmoji name={DOOR_EMOJIS[i % DOOR_EMOJIS.length]} className="h-7 w-7" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-hub text-2xl font-semibold tracking-tight text-fg sm:text-3xl">{door.label}</span>
                <span className="mt-0.5 block text-sm text-fg-soft">{door.hint}</span>
              </span>
              <span
                aria-hidden="true"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-electric text-white transition-transform duration-200 can-hover:group-hover:translate-x-1"
              >
                <ArrowRight className="h-5 w-5" />
              </span>
            </Link>
          ))}
        </div>
        {/* Prueba junto a las puertas: cifras reales y la primera charla gratis */}
        <ul className="hub-shift mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-fg-soft" style={{ "--i": 3 } as CSSProperties}>
          {h.proof.map((line) => (
            <li key={line} className="flex items-center gap-2">
              <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-cyan" />
              {line}
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
