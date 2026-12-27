"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ArrowDown, FileText, X } from "lucide-react";
import { useLanguage } from "@/context/copy/portfolio";
import { LINKEDIN_URL, preselectContactReason } from "@/lib/contact";
import CVModal from "@/components/CVModal";
// Importado: el link lleva una huella del contenido
import linkedinLogo from "@/public/logos/linkedin-round.png";
import { INTENT_TARGET, type Intent } from "./intents";

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

const button =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold whitespace-nowrap touch-manipulation transition-[box-shadow,background-color] duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan";
const primary = `${button} bg-electric text-white can-hover:hover:shadow-glow`;
const secondary = `${button} border border-cyan/40 bg-cyan/10 text-cyan can-hover:hover:bg-cyan/20`;

/* Barra fija abajo que aparece después de elegir un camino en la tarjeta del Hero: la acción final de cada uno.
   Se cierra con la ✕, con Escape, al usar un botón que lleva a otra sección o al llegar a Contacto (ahí ya está
   todo y aparece el aviso de LinkedIn). No guarda nada. */
export default function IntentBar({ intent, onClose }: { intent: Intent | null; onClose: () => void }) {
  const { t } = useLanguage();
  const b = t.hero.intents;
  const newTab = t.footer.form.newTab;
  const reduced = !!useReducedMotion();
  const barRef = useRef<HTMLElement>(null);

  /* «Ver CV» abre la misma ventana que el Curriculum Vitae del pie (vista previa, con la descarga adentro). Vive
     fuera de la barra: si la barra se cierra, la ventana sigue abierta. Al cerrarla, el foco vuelve al botón. */
  const [cvOpen, setCvOpen] = useState(false);
  const cvButtonRef = useRef<HTMLButtonElement>(null);
  const closeCv = useCallback(() => {
    setCvOpen(false);
    cvButtonRef.current?.focus({ preventScroll: true });
  }, []);

  /* El foco pasa a la barra al aparecer: el botón que la abrió quedó en la cara oculta de la tarjeta */
  useEffect(() => {
    if (intent) barRef.current?.focus({ preventScroll: true });
  }, [intent]);

  useEffect(() => {
    if (!intent) return;
    const contact = document.getElementById("contact");
    if (!contact) return;
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && onClose(), {
      rootMargin: "0px 0px -40% 0px",
    });
    io.observe(contact);
    return () => io.disconnect();
  }, [intent, onClose]);

  /* Con la ✕ o Escape el foco iría a parar al body: va a la sección en la que está la persona */
  const dismiss = useCallback(() => {
    if (!intent) return;
    const section = document.getElementById(INTENT_TARGET[intent]);
    if (section) {
      section.setAttribute("tabindex", "-1");
      section.classList.add("outline-none");
      section.focus({ preventScroll: true });
    }
    onClose();
  }, [intent, onClose]);

  const linkedin = (label: string) => (
    <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={`${secondary} px-1.5`}>
      <Image src={linkedinLogo} alt="" width={28} height={28} className="h-7 w-7 shrink-0 rounded-full" />
      <span className="flex-1 px-1 text-center">{label}</span>
      <span aria-hidden="true" className="w-7 shrink-0" />
      <span className="sr-only">{newTab}</span>
    </a>
  );

  const title = intent ? b[intent].title : "";

  return (
    <>
    <AnimatePresence mode="wait">
      {intent && (
        <div
          key={intent}
          className="pointer-events-none fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 flex justify-center sm:bottom-5"
        >
          <m.aside
            ref={barRef}
            tabIndex={-1}
            aria-label={title}
            /* Con la ventana del CV abierta, Escape cierra solo la ventana (el foco sigue en «Ver CV», dentro de
               la barra): sin este !cvOpen, un Escape cerraba las dos */
            onKeyDown={(e) => e.key === "Escape" && !cvOpen && dismiss()}
            initial={{ opacity: 0, y: reduced ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduced ? 0 : 16 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            className="pointer-events-auto relative w-full sm:w-auto max-w-xl rounded-2xl border border-cyan/30 bg-[var(--bg)] p-4 shadow-[0_14px_44px_rgb(0_0_0/0.45)] outline-none"
          >
            <p className="pr-10 text-[15px] font-semibold leading-tight text-fg">{title}</p>

            {intent === "recruiter" && (
              <div className="mt-3 grid grid-cols-2 gap-2 sm:flex">
                <button
                  ref={cvButtonRef}
                  type="button"
                  onClick={() => setCvOpen(true)}
                  aria-haspopup="dialog"
                  className={`${primary} col-span-2`}
                >
                  <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {b.recruiter.cv}
                </button>
                {linkedin(b.recruiter.linkedin)}
                <a href="#contact" onClick={onClose} className={secondary}>
                  {b.recruiter.write}
                  <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            )}

            {intent === "project" && (
              <div className="mt-3 grid sm:flex">
                <a
                  href="#contact"
                  onClick={() => {
                    preselectContactReason("project");
                    onClose();
                  }}
                  className={primary}
                >
                  {b.project.cta}
                  <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            )}

            {intent === "browsing" && (
              <div className="mt-3 grid gap-2 sm:flex">
                <a href="#projects" onClick={onClose} className={primary}>
                  {b.browsing.projects}
                  <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
                {linkedin(b.browsing.linkedin)}
              </div>
            )}

            {/* 40 px a la vista (como la ✕ del aviso de LinkedIn) */}
            <button
              type="button"
              onClick={dismiss}
              aria-label={b.close}
              className="absolute right-1.5 top-1.5 grid h-10 w-10 touch-manipulation place-items-center rounded-full text-fg-muted transition-colors hover:bg-cyan/10 hover:text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          </m.aside>
        </div>
      )}
    </AnimatePresence>
    <CVModal open={cvOpen} onClose={closeCv} />
    </>
  );
}
