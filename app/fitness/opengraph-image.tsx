import { brandOg, OG_SIZE } from "@/lib/og";

/* Imagen para compartir /fitness (la portada es vertical y no sirve para OG) */
export const alt = "Bellido Asesoramientos · Fitness coaching";
export const size = OG_SIZE;
export const contentType = "image/png";
/* Edge: en Node, next/og arma mal la ruta de su fuente en Windows (ERR_INVALID_URL) */
export const runtime = "edge";

export default function OpengraphImage() {
  return brandOg({
    kicker: "Bellido Asesoramientos · Fitness",
    title: "Entrenamiento con criterio real.",
    subtitle: "Entrenamiento y alimentación personalizados, con seguimiento por WhatsApp. Virtual o presencial.",
  });
}
