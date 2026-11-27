import { brandOg, OG_SIZE } from "@/lib/og";

/* Imagen para compartir el hub de Bellido Asesoramientos (textos del hero) */
export const alt = "Bellido Asesoramientos · Entrená y estudiá acompañado";
export const size = OG_SIZE;
export const contentType = "image/png";
/* Edge: en Node, next/og arma mal la ruta de su fuente en Windows (ERR_INVALID_URL) */
export const runtime = "edge";

export default function OpengraphImage() {
  return brandOg({
    kicker: "Bellido Asesoramientos · Desde 2023",
    title: "Entrená y estudiá acompañado.",
    subtitle: "Coaching fitness y clases particulares con un mismo método. +70 personas acompañadas.",
  });
}
