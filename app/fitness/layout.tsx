import type { Metadata } from "next";
import { preload } from "react-dom";
import "./fitness.css";
import MotionFull from "@/components/MotionFull";

/* Cinzel solo para "BELLIDO" (header, hero y pie), como el logo; "ASESORAMIENTOS" va en Inter.
   Se declara en fitness.css y acá solo se precarga el archivo con las letras de "BELLIDO", para que el nombre salga
   con su fuente desde el primer pintado. */
const BRAND_FONT = "/fitness/fonts/cinzel-bellido.woff2";

/* Metadata propia de /fitness (reemplaza la del portfolio en esta ruta).
   El layout raíz sigue aplicando: fuente base, tema, idioma y favicon. */
const TITLE = "Bellido Asesoramientos · Fitness Coaching";
const DESCRIPTION =
  "Entrenamiento y alimentación personalizados: mesociclos ajustados a tu progreso, sin prohibir alimentos y con seguimiento por WhatsApp. Packs y planes, virtuales o presenciales.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/fitness" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/fitness",
    siteName: "Bellido Asesoramientos",
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function FitnessLayout({ children }: { children: React.ReactNode }) {
  preload(BRAND_FONT, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return <MotionFull>{children}</MotionFull>;
}
