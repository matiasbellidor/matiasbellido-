/* Datos de contacto que comparten el pie, el modal del CV y la tarjeta del Hero. */

export const LINKEDIN_URL = "https://www.linkedin.com/in/matiasbellido";

/* Un CV por idioma en /public: para actualizarlo se reemplaza el archivo con el mismo nombre */
export const CV_FILES = {
  es: "Matias_Bellido_Data_Analytics_CV.ES.pdf",
  en: "Matias_Bellido_Data_Analytics_CV.EN.pdf",
} as const;

/* Motivo del formulario de Contacto. Cada uno arma su propio asunto y su propio comienzo del mail. job: el camino
   "Soy reclutador" de la tarjeta del Hero; project: "Quiero ayuda en un proyecto"; event: invitación a un evento o
   charla. Sin motivo, el mail sale como consulta general. */
export type ContactReason = "job" | "project" | "event";

let pending: ContactReason | null = null;
const listeners = new Set<(reason: ContactReason) => void>();

/** Deja un motivo elegido en el formulario de Contacto (lo usa la barra que aparece después de la tarjeta). Si el
    formulario todavía no está montado, queda guardado hasta que se suscriba. */
export function preselectContactReason(reason: ContactReason) {
  if (listeners.size) listeners.forEach((listener) => listener(reason));
  else pending = reason;
}

/** El formulario se suscribe al montarse; si el motivo se eligió antes, lo recibe en el acto y se borra: así, si la
    persona lo desmarca, no vuelve a aparecer cuando el formulario se monta de nuevo */
export function subscribeContactReason(listener: (reason: ContactReason) => void) {
  if (pending) {
    listener(pending);
    pending = null;
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
