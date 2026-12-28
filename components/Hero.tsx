"use client";

import dynamic from "next/dynamic";
import { useCallback, useState, type CSSProperties } from "react";
import { Sparkles, ArrowDown, MapPin } from "lucide-react";
import { useLanguage } from "@/context/copy/portfolio";

/* Google Maps de Buenos Aires: el mismo link que tenía la tarjeta de ubicación del pie */
const MAPS_URL =
  "https://www.google.com/maps/place/Buenos+Aires/@-34.615796,-58.5156997,12z/data=!3m1!4b1!4m6!3m5!1s0x95bcca3b4ef90cbd:0xa0b3812e88e88e87!8m2!3d-34.6036739!4d-58.3821215!16zL20vMDFseTVt";
import Magnetic from "@/components/Magnetic";
import HeroCard from "@/components/hero/HeroCard";
import type { Intent } from "@/components/hero/intents";
import { preselectContactReason, type ContactReason } from "@/lib/contact";

/* Motivo de Contacto que deja elegido cada camino de la tarjeta. "Solo curioseando" no toca el formulario. */
const INTENT_REASON: Record<Intent, ContactReason | null> = { recruiter: "job", project: "project", browsing: null };

/* La barra recién hace falta después de elegir en la tarjeta: baja en su propio archivo y no pesa en la carga */
const IntentBar = dynamic(() => import("@/components/hero/IntentBar"), { ssr: false });

/* Lo que va entre **dobles asteriscos** en el copy se resalta con el color de acento (los índices impares
   son lo capturado). */
function withHighlights(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-cyan">
        {part}
      </strong>
    ) : (
      part
    )
  );
}

/* Entrada escalonada: label → título → párrafo → botones (0.13 s entre cada uno). La animación es CSS
   (.hero-photo-in / .hero-reveal en globals.css): arranca apenas se pinta el HTML, sin esperar al JS, así el
   contenido principal aparece antes. */
const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export default function Hero() {
  const { t } = useLanguage();
  /* Camino elegido en el reverso de la tarjeta: decide qué muestra la barra de abajo */
  const [intent, setIntent] = useState<Intent | null>(null);
  /* La barra se monta con el primer camino elegido y queda montada, así su salida también anima */
  const [barLoaded, setBarLoaded] = useState(false);
  const choose = useCallback((next: Intent) => {
    setBarLoaded(true);
    setIntent(next);
    /* El camino deja elegido el motivo que le corresponde en Contacto; ahí se puede desmarcar */
    const reason = INTENT_REASON[next];
    if (reason) preselectContactReason(reason);
  }, []);
  const closeIntent = useCallback(() => setIntent(null), []);

  return (
    <section id="home" className="relative min-h-screen flex items-center px-5 sm:px-6 md:px-10 lg:px-16 pt-20 pb-16 sm:py-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center w-full min-w-0">
        {/* Columna izquierda: la tarjeta de la foto, que se da vuelta (components/hero/) */}
        <div className="hero-photo-in relative flex flex-col items-center">
          <HeroCard onChoose={choose} />
        </div>

        {/* Columna derecha: textos con entrada escalonada. */}
        <div className="space-y-6 min-w-0">
          {/* Siempre en una sola línea. Hasta xl la columna de texto es angosta (mobile, y tablet a dos columnas):
             versión compacta con la ubicación corta; desde xl, completa y con separador. */}
          <div
            style={delay(0.25)}
            className="hero-reveal inline-flex flex-wrap max-w-full items-center gap-x-2.5 gap-y-1 xl:gap-x-2 px-3 xl:px-4 py-1.5 xl:py-2 rounded-full glass text-[11px] leading-4 xl:text-sm font-medium xl:font-normal uppercase tracking-wide xl:tracking-widest text-cyan"
          >
            <span className="inline-flex items-center gap-1.5 xl:gap-2 whitespace-nowrap">
              <Sparkles className="w-3.5 h-3.5 xl:w-4 xl:h-4 shrink-0" />
              {t.hero.badge}
            </span>
            <span className="hidden xl:inline text-cyan/40" aria-hidden="true">|</span>
            {/* Link a Google Maps (el que tenía la tarjeta de ubicación del pie). Mismo aspecto que antes: sin
               subrayado ni cambio de color; solo el aro de foco para teclado. */}
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex items-center gap-1.5 xl:gap-2 whitespace-nowrap rounded-full after:absolute after:-inset-x-2 after:-inset-y-3 after:content-[''] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
            >
              <MapPin className="w-3.5 h-3.5 xl:w-4 xl:h-4 shrink-0" />
              <span className="xl:hidden">{t.hero.locationShort}</span>
              <span className="hidden xl:inline">{t.hero.location}</span>
              <span className="sr-only"> {t.footer.form.newTab}</span>
            </a>
          </div>

          {/* md+: el tamaño sigue al ancho de la columna (7vw − 12px, tope 72px) para que "Matías Bellido" no se
             corte en tablets */}
          <h1
            style={delay(0.38)}
            className="hero-reveal font-display text-[clamp(2.1rem,10vw,3.75rem)] md:text-[clamp(2.5rem,calc(7vw_-_12px),4.5rem)] font-bold leading-[1.1] lg:leading-none"
          >
            <span className="text-fg">{t.hero.titleLine1}</span>
            <br />
            <span className="whitespace-nowrap gradient-text-animated">
              {t.hero.titleLine2}
            </span>
          </h1>

          <p
            style={delay(0.51)}
            className="hero-reveal text-lg sm:text-xl md:text-2xl text-fg-soft max-w-xl leading-relaxed"
          >
            {withHighlights(t.hero.desc)}
          </p>

          {/* Mobile: dos columnas iguales (mismo ancho y alto, sin hueco a la derecha); sm+: fila con el ancho
             natural de cada botón. El borde transparente iguala la altura con el de .glass. */}
          <div style={delay(0.64)} className="hero-reveal grid grid-cols-2 gap-3 pt-4 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
            <Magnetic strength={0.3} className="w-full sm:w-auto">
              <a
                href="#projects"
                className="group relative w-full inline-flex items-center justify-center whitespace-nowrap px-3 sm:px-7 py-3.5 sm:py-4 rounded-full border border-transparent bg-electric text-white font-medium text-base overflow-hidden transition-all hover:shadow-glow"
              >
                <span className="relative z-10">{t.hero.ctaProjects}</span>
              </a>
            </Magnetic>
            <a
              href="#bio"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 whitespace-nowrap px-3 sm:px-7 py-3.5 sm:py-4 rounded-full glass text-fg-soft hover:text-fg transition-colors text-base"
            >
              {t.hero.ctaAbout} <ArrowDown className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {barLoaded && <IntentBar intent={intent} onClose={closeIntent} />}
    </section>
  );
}
