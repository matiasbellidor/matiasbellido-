import { brandOg, OG_SIZE } from "@/lib/og";

/* Imagen para compartir el portfolio (se genera en el build con next/og) */
export const alt = "Matías Rodrigo Bellido · Data Analyst y estudiante de Actuario (FCE-UBA)";
export const size = OG_SIZE;
export const contentType = "image/png";
/* Edge: en Node, next/og arma mal la ruta de su fuente en Windows (ERR_INVALID_URL) */
export const runtime = "edge";

export default function OpengraphImage() {
  return brandOg({
    kicker: "Portfolio",
    title: "Matías Rodrigo Bellido",
    subtitle: "Data Analyst · Estudiante de Actuario (FCE-UBA) · IA aplicada",
  });
}
