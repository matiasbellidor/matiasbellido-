import IntroGate from "./IntroGate";
import { PARTICLES } from "./bellidoIntroParticles";

/* Intro de la raíz: el logo del diseño v5 en capas, solo CSS (.bintro en globals.css, 2,2 s). Componente de
   servidor: el dibujo viene en el HTML inicial y no viaja en el JS.
   El fondo (el color y la grilla del sitio) lo pinta el overlay por CSS. Encima, centrado en la pantalla, va el
   conjunto (.bintro__lockup), que tiene dos partes:
   - .bintro__mark: el logo. Una caja de 784 × 472 del diseño original de 1200 × 560 (x 28–812, y 34–506): el ancho
     de la órbita y el giro del destello. El centro del aro (420, 270) queda en el centro de la caja. Cada capa es
     un SVG con ese recorte como viewBox.
   - .bintro__wordbox: el nombre en Montserrat. En escritorio va a la derecha del logo, en su lugar del diseño; en
     el celular, debajo y centrado.
   Las dos partes llevan .bintro__fg: ya dibujadas en opacity 0, para que el primer cuadro animado no pinte nada.
   El logo apila los aros y la mitad trasera de la órbita, la B (public/bellido-b.webp), la mitad delantera y el
   destello (media luna, partículas y satélite). El destello rota el SVG entero, para no recalcular el blur.
   Sin script en medio del dibujo (frenaba el parser hasta que llegaba el CSS): la precarga y el arranque los
   maneja el script del <head> en app/layout.tsx. */
export default function BellidoIntro() {
  return (
    <IntroGate>
      <div className="bintro grid-bg">
        <div className="bintro__stage">
          <div className="bintro__lockup">
            <div className="bintro__mark">
              <div className="bintro__fg bintro__art">
                {/* 1: aros y mitad de atrás de la órbita */}
                <svg className="bintro__layer" viewBox="28 34 784 472" aria-hidden="true">
                  <defs>
                    <linearGradient id="bi-fade-a" x1="0" x2="1">
                      <stop offset="0" stopColor="#fff" />
                      <stop offset=".66" stopColor="#fff" />
                      <stop offset=".84" stopColor="#000" />
                    </linearGradient>
                    <mask id="bi-mask-a">
                      <rect width="1200" height="560" fill="url(#bi-fade-a)" />
                    </mask>
                    <linearGradient id="bi-ring" gradientUnits="userSpaceOnUse" x1="270" y1="120" x2="580" y2="420">
                      <stop offset="0" stopColor="#67e8f9" stopOpacity=".75" />
                      <stop offset=".45" stopColor="#22d3ee" stopOpacity=".22" />
                      <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <circle cx="420" cy="270" r="188" fill="none" stroke="url(#bi-ring)" strokeWidth="1.4" />
                  <circle cx="420" cy="270" r="202" fill="none" stroke="url(#bi-ring)" strokeWidth=".6" opacity=".45" />
                  <g mask="url(#bi-mask-a)" transform="rotate(-12 420 270)">
                    <path className="bintro__ob" d="M20 270 A400 84 0 0 1 820 270" fill="none" stroke="#22d3ee" strokeWidth="1.8" strokeDasharray="1.5 8" strokeLinecap="round" opacity=".45" />
                  </g>
                </svg>

                {/* 2: la B */}
                <div className="bintro__b" aria-hidden="true" />

                {/* 3: mitad de adelante de la órbita */}
                <svg className="bintro__layer" viewBox="28 34 784 472" aria-hidden="true">
                  <defs>
                    <linearGradient id="bi-fade-b" x1="0" x2="1">
                      <stop offset="0" stopColor="#fff" />
                      <stop offset=".66" stopColor="#fff" />
                      <stop offset=".84" stopColor="#000" />
                    </linearGradient>
                    <mask id="bi-mask-b">
                      <rect width="1200" height="560" fill="url(#bi-fade-b)" />
                    </mask>
                  </defs>
                  <g mask="url(#bi-mask-b)" transform="rotate(-12 420 270)">
                    <path className="bintro__of" d="M20 270 A400 84 0 0 0 820 270" fill="none" stroke="#67e8f9" strokeWidth="2.4" strokeDasharray="1.5 7" strokeLinecap="round" opacity=".95" />
                    <path className="bintro__of2" d="M40 270 A380 76 0 0 0 800 270" fill="none" stroke="#22d3ee" strokeWidth="1.2" strokeDasharray="1 11" strokeLinecap="round" opacity=".4" />
                  </g>
                </svg>

                {/* 4: destello (media luna, partículas y satélite) */}
                <svg className="bintro__layer bintro__glow" viewBox="28 34 784 472" aria-hidden="true">
                  <defs>
                    <linearGradient id="bi-cres" gradientUnits="userSpaceOnUse" x1="243" y1="206" x2="508" y2="104">
                      <stop offset="0" stopColor="#22d3ee" stopOpacity="0" />
                      <stop offset=".45" stopColor="#67e8f9" />
                      <stop offset="1" stopColor="#ffffff" />
                    </linearGradient>
                    <filter id="bi-blur6" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="6" />
                    </filter>
                    <filter id="bi-blur2">
                      <feGaussianBlur stdDeviation="2" />
                    </filter>
                  </defs>
                  <path d="M243.3 205.7 A188 188 0 0 1 508.3 104.0 A207 207 0 0 0 243.3 205.7 Z" fill="url(#bi-cres)" filter="url(#bi-blur6)" opacity=".75" />
                  <path d="M243.3 205.7 A188 188 0 0 1 508.3 104.0 A207 207 0 0 0 243.3 205.7 Z" fill="url(#bi-cres)" />
                  <g dangerouslySetInnerHTML={{ __html: PARTICLES }} />
                  <circle cx="508.3" cy="104" r="9" fill="#67e8f9" opacity=".5" filter="url(#bi-blur2)" />
                  <circle cx="508.3" cy="104" r="3" fill="#ffffff" />
                </svg>
              </div>
            </div>

            {/* 5: el nombre, texto real */}
            <div className="bintro__fg bintro__wordbox">
              <div className="bintro__word">
                <span className="bintro__name">BELLIDO</span>
                <span className="bintro__rule" aria-hidden="true">
                  <span />
                  <span />
                </span>
                <span className="bintro__sub">MATÍAS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </IntroGate>
  );
}
