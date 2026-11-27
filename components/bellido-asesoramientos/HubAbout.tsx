"use client";

import { useRef, type PointerEvent as ReactPointerEvent } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { BrandName } from "@/components/fitness/shared";
import logo from "@/app/icon.png";
import { HubEmoji, type HubEmojiName } from "./emoji";
import { HubReveal, SectionLabel } from "./shared";

const WHY_EMOJIS: HubEmojiName[] = ["target", "speech", "handshake", "telephone"];
const clamp = (v: number) => Math.max(-1, Math.min(1, v));

/* 02 · Nosotros: la empresa, no la persona. Cuándo nació y qué problema
   resuelve, las cifras (desde 2023, +70 personas acompañadas), la tarjeta de
   marca que se inclina y por qué funciona el acompañamiento. */
export default function HubAbout() {
  const { t } = useLanguage();
  const a = t.hub.about;

  return (
    <section id="nosotros" className="relative px-4 py-24 sm:px-6 md:px-16 md:py-32">
      <div className="mx-auto max-w-6xl">
        <HubReveal>
          <SectionLabel n="02" label={a.eyebrow} />
        </HubReveal>
        <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="min-w-0">
            <HubReveal>
              <h2 className="font-hub text-[clamp(2.25rem,6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-fg">{a.title}</h2>
            </HubReveal>
            <HubReveal delay={0.08} className="mt-8 max-w-[62ch] space-y-5 text-base leading-relaxed text-fg-soft md:text-lg">
              {a.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </HubReveal>
            <HubReveal delay={0.12}>
              <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
                {a.facts.map((fact) => (
                  <div key={fact.label} className="flex min-w-0 flex-col-reverse gap-1">
                    <dt className="text-xs leading-snug text-fg-muted sm:text-sm">{fact.label}</dt>
                    <dd className="font-hub text-3xl font-semibold tabular-nums tracking-tight text-fg md:text-4xl">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </HubReveal>
          </div>
          <HubReveal delay={0.1}>
            <TiltCard tagline={a.card.tagline} since={a.card.since} place={a.card.place} />
          </HubReveal>
        </div>

        <div className="mt-20 md:mt-24">
          <HubReveal>
            <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan">{a.whyTitle}</h3>
          </HubReveal>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {a.why.map((item, i) => (
              <li key={i}>
                <HubReveal delay={i * 0.06} className="h-full">
                  <div className="fit-surface h-full rounded-3xl p-6">
                    <HubEmoji name={WHY_EMOJIS[i % WHY_EMOJIS.length]} className="h-8 w-8" />
                    <h4 className="mt-4 font-hub text-lg font-semibold text-fg">{item.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-fg-soft">{item.desc}</p>
                  </div>
                </HubReveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* Tarjeta de marca en 3D: con el mouse se inclina hacia el puntero; en el
   celular, arrastrando de costado (el scroll vertical sigue siendo de la
   página: touch-action pan-y). Vuelve a su lugar con un resorte. Capas a
   distinta profundidad (translateZ) y un brillo que sigue al puntero; todo
   es transform. Con "reducir movimiento" queda quieta. Decorativa: repite
   datos que ya están en el texto, así que va aria-hidden. */
function TiltCard({ tagline, since, place }: { tagline: string; since: string; place: string }) {
  const reduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glow = useMotionValue(0);
  const glowY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 150, damping: 16, mass: 0.6 });
  const springY = useSpring(rotateY, { stiffness: 150, damping: 16, mass: 0.6 });
  const glareX = useTransform(useSpring(glow, { stiffness: 150, damping: 20 }), (v) => `${v}%`);
  const glareY = useTransform(useSpring(glowY, { stiffness: 150, damping: 20 }), (v) => `${v}%`);

  /* px y py van de -1 a 1 (centro = 0) */
  const tiltTo = (px: number, py: number) => {
    rotateY.set(px * 14);
    rotateX.set(-py * 11);
    glow.set(px * 30);
    glowY.set(py * 30);
  };
  const reset = () => tiltTo(0, 0);

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (reduced || !card) return;
    const rect = card.getBoundingClientRect();
    if (e.pointerType !== "touch") {
      tiltTo(((e.clientX - rect.left) / rect.width) * 2 - 1, ((e.clientY - rect.top) / rect.height) * 2 - 1);
    } else if (drag.current?.id === e.pointerId) {
      tiltTo(clamp((e.clientX - drag.current.x) / (rect.width / 2)), clamp((e.clientY - drag.current.y) / (rect.height / 2)));
    }
  };
  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== "touch") return;
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerEnd = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (drag.current?.id === e.pointerId) drag.current = null;
    reset();
  };

  return (
    <figure aria-hidden="true" className="relative mx-auto w-full max-w-[440px] select-none [perspective:1100px]">
      <motion.div
        ref={cardRef}
        data-tilt-card=""
        onPointerMove={onPointerMove}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onPointerLeave={(e) => e.pointerType !== "touch" && reset()}
        style={{ rotateX: springX, rotateY: springY, transformStyle: "preserve-3d", touchAction: "pan-y" }}
        className="relative aspect-[1.586/1] rounded-[28px] border border-[#C9A961]/30 bg-[linear-gradient(135deg,#0F172A_0%,#0a0f1c_45%,#050505_100%)] shadow-[0_40px_90px_-35px_rgb(0_0_0/0.95),inset_0_1px_0_rgb(255_255_255/0.08)]"
      >
        <div className="absolute inset-0 overflow-hidden rounded-[inherit]">
          <div className="hub-grid absolute inset-0 opacity-70" />
          <motion.div
            style={{ x: glareX, y: glareY }}
            className="absolute -inset-1/2 bg-[radial-gradient(closest-side,rgb(255_255_255/0.13),transparent)]"
          />
        </div>
        <div className="absolute left-5 top-5 sm:left-6 sm:top-6" style={{ transform: "translateZ(50px)" }}>
          <Image src={logo} alt="" width={56} height={56} className="h-12 w-12 rounded-xl shadow-[0_8px_24px_-6px_rgb(0_0_0/0.8)] sm:h-14 sm:w-14" />
        </div>
        <p className="absolute right-5 top-6 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C9A961] sm:right-6 sm:top-7 sm:text-[11px]" style={{ transform: "translateZ(24px)" }}>
          {tagline}
        </p>
        <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6" style={{ transform: "translateZ(36px)" }}>
          <BrandName className="text-[clamp(1.6rem,7vw,2.4rem)]" sub={0.34} />
          <p className="mt-3 flex flex-wrap items-end justify-between gap-x-3 gap-y-1 text-[11px] text-fg-soft">
            <span>{since}</span>
            <span>{place}</span>
          </p>
        </div>
      </motion.div>
    </figure>
  );
}
