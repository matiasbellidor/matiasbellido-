"use client";

import type { RefObject } from "react";
import { RotateCcw } from "lucide-react";
import { useLanguage } from "@/context/copy/portfolio";
import type { Intent } from "./intents";
import { inertWhen } from "./inert";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan";
/* Una sola línea: en una tarjeta angosta "Quiero ayuda en un proyecto" se partía en dos. Al apretar se achica
   apenas (0,97, 160 ms): confirma el toque. card-lg (tarjeta de 384 px) y card-narrow (menos de 320 px) miran el
   ancho de la tarjeta y no el de la pantalla: en tablet la tarjeta mide unos 323 px y con la letra grande el reverso
   estiraba la foto. Con estos tamaños entra en el 4:5 de la foto. */
const choice = `inline-flex h-11 card-lg:h-12 w-full items-center justify-center whitespace-nowrap rounded-full px-3 text-sm card-lg:text-[15px] touch-manipulation transition-[transform,box-shadow,background-color,color] duration-[160ms] ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:active:scale-100 ${focusRing}`;

/* Reverso de la tarjeta del Hero: quién soy arriba y qué necesitás abajo, separados por una línea. Un toque en
   cualquier parte del reverso la vuelve al frente, salvo en los tres botones, que eligen un camino: ese toque lo
   atiende HeroCard. */
export default function HeroCardBack({
  faceRef,
  className,
  hidden,
  onBack,
  onChoose,
}: {
  faceRef: RefObject<HTMLDivElement>;
  className: string;
  hidden: boolean;
  onBack: () => void;
  onChoose: (intent: Intent) => void;
}) {
  const { t } = useLanguage();
  const c = t.hero.card;

  return (
    <div
      ref={faceRef}
      role="group"
      aria-labelledby="hero-card-name"
      tabIndex={-1}
      {...inertWhen(hidden)}
      className={`${className} relative flex cursor-pointer flex-col rounded-2xl glass shadow-glow-lg p-4 card-lg:p-6 text-left outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan`}
    >
      {/* Para el teclado (con el mouse o el dedo alcanza con tocar el reverso): invisible hasta que Tab llega acá. Va sobre el borde de abajo: arriba tapaba el nombre en el celular. */}
      <button
        type="button"
        onClick={onBack}
        className={`sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:right-4 focus-visible:-bottom-5 focus-visible:min-h-0 focus-visible:z-10 focus-visible:inline-flex focus-visible:items-center focus-visible:gap-1.5 focus-visible:rounded-full focus-visible:bg-[var(--bg)] focus-visible:px-3 focus-visible:py-1.5 focus-visible:text-xs focus-visible:font-semibold focus-visible:text-fg ${focusRing}`}
      >
        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        {c.backLabel}
      </button>

      {/* En el celular el nombre queda en 20 px y entra en un renglón aun en la tarjeta angosta. En las de menos de
         320 px (card-narrow) se achican los espacios y se oculta la pista de abajo: tocar el reverso ya lo vuelve. */}
      <p id="hero-card-name" className="font-display text-xl card-lg:text-[28px] font-bold leading-tight tracking-tight text-fg">
        {c.name}
      </p>
      <p className="mt-1.5 card-narrow:mt-1 text-xs card-lg:text-[13px] font-semibold uppercase tracking-wider text-cyan">{c.role}</p>

      <p className="mt-3 card-narrow:mt-2 text-[15px] card-lg:text-[17px] leading-snug card-lg:leading-relaxed text-fg-soft">{c.pitch}</p>

      {/* mt-auto: en la tarjeta grande (desde sm) la pregunta y los botones quedan abajo */}
      <div className="mt-auto pt-4 card-narrow:pt-3 card-lg:pt-6">
        <p className="border-t border-cyan/15 pt-3 card-narrow:pt-2 card-lg:pt-4 text-[15px] card-lg:text-base font-semibold text-fg">{c.question}</p>
        <div className="mt-2.5 card-narrow:mt-2 card-lg:mt-3 grid gap-2 card-lg:gap-2.5">
          <button type="button" onClick={() => onChoose("recruiter")} className={`${choice} bg-electric font-semibold text-white can-hover:hover:shadow-glow`}>
            {c.recruiter}
          </button>
          <button type="button" onClick={() => onChoose("project")} className={`${choice} border border-cyan/40 bg-cyan/10 font-semibold text-cyan can-hover:hover:bg-cyan/20`}>
            {c.project}
          </button>
          <button type="button" onClick={() => onChoose("browsing")} className={`${choice} border border-cyan/25 font-medium text-fg-soft can-hover:hover:bg-cyan/10 can-hover:hover:text-fg`}>
            {c.browsing}
          </button>
        </div>
        <p className="mt-2 card-narrow:hidden card-lg:mt-3 text-center text-xs text-fg-muted">{c.outsideHint}</p>
      </div>
    </div>
  );
}
