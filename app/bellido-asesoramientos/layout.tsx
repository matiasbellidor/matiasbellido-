import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { preload } from "react-dom";
import ForceDark from "@/components/bellido-asesoramientos/ForceDark";
import { SITE_URL } from "@/lib/site";
/* Mismo material que /fitness y /educativo (vidrio, CTA, foco, marca en Cinzel) */
import "../fitness/fitness.css";
import "./hub.css";
import MotionFull from "@/components/MotionFull";

/* Títulos del hub en Plus Jakarta Sans; el texto sigue en Inter y "BELLIDO" en Cinzel. Solo se carga en esta ruta.
   La itálica va aparte y sin precarga: la usa una sola palabra del titular. */
const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  style: "normal",
  variable: "--font-hub-display",
  display: "swap",
});
const displayItalic = Plus_Jakarta_Sans({
  subsets: ["latin"],
  style: "italic",
  variable: "--font-hub-italic",
  display: "swap",
  preload: false,
});

const BRAND_FONT = "/fitness/fonts/cinzel-bellido.woff2";

const TITLE = "Bellido Asesoramientos · Fitness y Educativo";
const DESCRIPTION =
  "Coaching fitness y clases particulares con un mismo método: diagnóstico, plan a medida y seguimiento. Fundada por Matías Rodrigo Bellido, estudiante de Actuario en la FCE-UBA.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/bellido-asesoramientos" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/bellido-asesoramientos",
    siteName: "Bellido Asesoramientos",
    locale: "es_AR",
    alternateLocale: ["en_US"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

/* Antes del primer pintado: fuerza oscuro, marca "hub-js" (con JS, las entradas del scroll arrancan ocultas) y, la
   primera vez en la sesión y sin "reducir movimiento", pide la intro (?intro la repite). */
const BOOT = `try{var d=document.documentElement;d.classList.add("dark","hub-js");var s=sessionStorage,p=location.pathname.replace(/\\/$/,"")==="/bellido-asesoramientos",f=location.search.indexOf("intro")>-1;if(p&&(f||!s.getItem("hub-intro-seen"))&&!matchMedia("(prefers-reduced-motion: reduce)").matches){d.setAttribute("data-hub-intro","play");s.setItem("hub-intro-seen","1")}}catch(e){}`;

export default function BellidoAsesoramientosLayout({ children }: { children: React.ReactNode }) {
  preload(BRAND_FONT, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return (
    <div className={`${display.variable} ${displayItalic.variable} hub`}>
      <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      <ForceDark />
      <MotionFull>{children}</MotionFull>
    </div>
  );
}
