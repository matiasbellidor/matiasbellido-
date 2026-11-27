import { brandOg, OG_SIZE } from "@/lib/og";

/* Imagen para compartir /educativo (textos del hero) */
export const alt = "Bellido Asesoramientos · Clases particulares virtuales 1 a 1";
export const size = OG_SIZE;
export const contentType = "image/png";
/* Edge: en Node, next/og arma mal la ruta de su fuente en Windows (ERR_INVALID_URL) */
export const runtime = "edge";

export default function OpengraphImage() {
  return brandOg({
    kicker: "Bellido Asesoramientos · Educativo",
    title: "¿Estudiás y la materia no te cierra?",
    subtitle: "Clases particulares virtuales 1 a 1, packs de clases y consultas por WhatsApp las 24 h.",
  });
}
