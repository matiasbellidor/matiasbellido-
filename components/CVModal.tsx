"use client";

import { useEffect, useRef, useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { Download, X } from "lucide-react";
import { useLanguage } from "@/context/copy/portfolio";
import { useModal } from "@/context/ModalContext";
import { CV_FILES } from "@/lib/contact";
import { useScrollLock } from "@/lib/scrollLock";
import { useFreezeBehind } from "@/lib/freezeBehind";

/* Vista previa y descarga del CV. Son dos PDF en /public (uno por idioma), listados en lib/contact.ts: para
   actualizarlos se reemplaza el archivo con el mismo nombre. Abre en el idioma de la página y el que lo mira puede
   pasar al otro (Español / English) sin cambiar el de la página: la vista previa y la descarga siguen al elegido.
   Lo usan "Ver CV" de Para reclutadores (IntentBar) y el botón del footer. */

const CV_LANGS = [
  { code: "es", label: "Español" },
  { code: "en", label: "English" },
] as const;
type CvLang = (typeof CV_LANGS)[number]["code"];

export default function CVModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, lang } = useLanguage();
  const { setModalOpen: setGlobalModalOpen } = useModal();
  const pageLang: CvLang = lang === "en" ? "en" : "es";
  const [cvLang, setCvLang] = useState<CvLang>(pageLang);
  useEffect(() => {
    if (open) setCvLang(pageLang);
  }, [open, pageLang]);
  const CV_FILENAME = CV_FILES[cvLang];
  const CV_PATH = `/${CV_FILENAME}`;
  const dialogRef = useRef<HTMLDivElement>(null);
  useFreezeBehind(open, dialogRef);

  /* Oculta el header, bloquea el scroll de fondo y cierra con Esc (mismo comportamiento que los modales de
     Proyectos) */
  useScrollLock(open);
  useEffect(() => {
    if (!open) return;
    setGlobalModalOpen(true);
    const onEsc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onEsc);
    return () => {
      setGlobalModalOpen(false);
      window.removeEventListener("keydown", onEsc);
    };
  }, [open, onClose, setGlobalModalOpen]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] modal-overlay"
          />
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-3 md:p-8 pointer-events-none">
            <m.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label="Curriculum Vitae"
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative modal-surface rounded-3xl overflow-hidden w-full max-w-4xl h-[92vh] md:h-[90vh] flex flex-col pointer-events-auto text-left"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 sm:p-6 border-b border-cyan/20">
                <div className="flex items-start justify-between gap-3 flex-1 min-w-0">
                  <div className="min-w-0">
                    <h3 className="font-display text-2xl md:text-3xl font-bold gradient-text leading-tight">
                      Curriculum Vitae
                    </h3>
                    <p className="text-sm text-fg-soft">Matías Bellido · {t.footer.role}</p>
                    {/* Idioma del CV: mismas pastillas que los motivos del formulario de contacto (36 px de alto y el
                       ::after suma 4 px arriba y abajo para el dedo) */}
                    <div role="group" aria-label={lang === "es" ? "Idioma del CV" : "Resume language"} className="mt-3 flex gap-2">
                      {CV_LANGS.map(({ code, label }) => {
                        const on = cvLang === code;
                        return (
                          <button
                            key={code}
                            type="button"
                            lang={code}
                            aria-pressed={on}
                            onClick={() => setCvLang(code)}
                            className={`relative inline-flex min-h-9 items-center justify-center whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm font-medium leading-snug touch-manipulation transition-[background-color,border-color,color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/70 after:absolute after:inset-x-0 after:-inset-y-1 after:content-[''] ${on ? "border-cyan/50 bg-cyan/15 text-cyan" : "border-cyan/20 text-fg-soft can-hover:hover:border-cyan/45 can-hover:hover:text-fg"}`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <button
                    onClick={onClose}
                    aria-label={lang === "es" ? "Cerrar" : "Close"}
                    className="sm:hidden shrink-0 p-2.5 rounded-full glass hover:bg-cyan/20 transition-all touch-manipulation"
                  >
                    <X className="w-5 h-5 text-fg" />
                  </button>
                </div>

                {/* CTA principal: descarga con nombre optimizado */}
                <a
                  href={CV_PATH}
                  download={CV_FILENAME}
                  className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-full bg-electric text-white font-semibold text-sm shadow-glow hover:shadow-glow-lg transition-all text-center"
                >
                  <Download className="w-5 h-5 shrink-0" />
                  <span>
                    {lang === "es" ? "Descargar Curriculum Vitae - Bellido, Matías" : "Download Resume - Bellido, Matías"}
                  </span>
                </a>

                <button
                  onClick={onClose}
                  aria-label={lang === "es" ? "Cerrar" : "Close"}
                  className="hidden sm:inline-flex shrink-0 p-2.5 rounded-full glass hover:bg-cyan/20 transition-all touch-manipulation"
                >
                  <X className="w-5 h-5 text-fg" />
                </button>
              </div>

              {/* Vista previa. Algunos navegadores mobile no muestran PDFs embebidos: para esos queda el botón de
                 descarga. */}
              <iframe
                src={`${CV_PATH}#view=FitH`}
                title={
                  lang === "es"
                    ? `Vista previa del CV de Matías Bellido en ${cvLang === "es" ? "español" : "inglés"}`
                    : `Matías Bellido's resume preview in ${cvLang === "es" ? "Spanish" : "English"}`
                }
                className="block w-full flex-1 bg-white"
              />
              <p className="text-center text-xs text-fg-muted px-4 py-2.5 border-t border-cyan/10">
                {lang === "es"
                  ? "¿No ves la vista previa? Usá el botón de descarga."
                  : "Can't see the preview? Use the download button."}
              </p>
            </m.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
