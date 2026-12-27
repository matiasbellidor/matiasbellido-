/* Los tres caminos del reverso de la tarjeta y la sección a la que lleva cada uno. "bio" es Habilidades: la misma
   sección que abre el botón "Sobre mí" del Hero. */
export type Intent = "recruiter" | "project" | "browsing";

export const INTENT_TARGET: Record<Intent, string> = {
  recruiter: "projects",
  project: "servicios",
  browsing: "bio",
};
