"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { m, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Download, X } from "lucide-react";
import githubLogo from "@/public/logos/github.png";
import { useModalFocus } from "@/lib/modalFocus";
import { useFreezeBehind } from "@/lib/freezeBehind";

/* Vista previa de los materiales de un proyecto sin salir del portfolio, como el CV: un PDF (propuesta,
   presentación) con su botón de descarga, o el README de un repo de GitHub (app/api/readme) con «Ver repo completo».
   Va encima de la vista ampliada y del modal de opciones (z 90/100). Escape lo cierra desde Projects, que sabe qué
   ventana está arriba; el scroll de fondo ya lo bloquea Projects. */

export type ViewerDoc =
  | { kind: "pdf"; title: string; subtitle: string; src: string; fileName: string }
  | { kind: "readme"; title: string; subtitle: string; repo: string; repoUrl: string };

type Status = "loading" | "ready" | "missing";

/* Los README ya leídos quedan en memoria: abrir otra vez el mismo es inmediato */
const readmeCache = new Map<string, string>();

export default function DocViewer({ doc, onClose, lang }: { doc: ViewerDoc | null; onClose: () => void; lang: string }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useModalFocus(Boolean(doc), closeRef);
  const dialogRef = useRef<HTMLDivElement>(null);
  useFreezeBehind(Boolean(doc), dialogRef);
  const es = lang === "es";
  const pdfStatus = usePdfStatus(doc?.kind === "pdf" ? doc.src : null);

  return (
    <AnimatePresence>
      {doc && (
        <>
          <m.div
            key="doc-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-[90] modal-overlay"
          />
          <div key="doc-dialog" className="fixed inset-0 z-[100] flex items-center justify-center p-3 md:p-8 pointer-events-none">
            <m.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="doc-viewer-title"
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
              className="relative modal-surface rounded-3xl overflow-hidden w-full max-w-4xl h-[92dvh] md:h-[90vh] flex flex-col pointer-events-auto text-left"
            >
              <div className="flex items-start gap-3 p-4 sm:items-center sm:p-6 border-b border-cyan/20">
                <div className="min-w-0 flex-1">
                  <h3 id="doc-viewer-title" className="font-display text-xl md:text-2xl font-bold gradient-text leading-tight">
                    {doc.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-fg-soft">{doc.subtitle}</p>
                </div>
                <div className="hidden sm:flex items-center gap-2">
                  <Actions doc={doc} es={es} pdfMissing={pdfStatus === "missing"} />
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label={es ? "Cerrar" : "Close"}
                  className="shrink-0 p-2.5 rounded-full glass can-hover:hover:bg-cyan/20 transition-colors touch-manipulation focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
                >
                  <X className="w-5 h-5 text-fg" aria-hidden="true" />
                </button>
              </div>
              {!(doc.kind === "pdf" && pdfStatus === "missing") && (
                <div className="flex flex-wrap gap-2 px-4 py-3 border-b border-cyan/10 sm:hidden">
                  <Actions doc={doc} es={es} pdfMissing={false} />
                </div>
              )}

              {doc.kind === "pdf" ? <PdfBody doc={doc} es={es} status={pdfStatus} /> : <ReadmeBody doc={doc} es={es} />}
            </m.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

/* Botón de arriba: descargar el PDF, o ir al repo (sale del portfolio: lleva la flecha y avisa que se abre en otra
   pestaña) */
function Actions({ doc, es, pdfMissing }: { doc: ViewerDoc; es: boolean; pdfMissing: boolean }) {
  const primary =
    "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-electric px-5 text-sm font-semibold text-white shadow-glow transition-[box-shadow,transform] duration-200 can-hover:hover:shadow-glow-lg active:scale-[0.97] touch-manipulation focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan";
  if (doc.kind === "pdf") {
    if (pdfMissing) return null;
    return (
      <a href={doc.src} download={doc.fileName} className={primary}>
        <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
        {es ? "Descargar PDF" : "Download PDF"}
      </a>
    );
  }
  return (
    <a href={doc.repoUrl} target="_blank" rel="noopener noreferrer" className={primary}>
      <Image src={githubLogo} alt="" width={40} height={40} className="h-5 w-5 shrink-0 invert" />
      {es ? "Ver repo completo" : "View full repo"}
      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="sr-only">{es ? "(se abre en otra pestaña)" : "(opens in a new tab)"}</span>
    </a>
  );
}

/* Antes de mostrar un PDF confirma que el archivo existe: si falta, un mensaje claro (y sin botón de descarga) en vez
   de la página 404 adentro del recuadro. Sin red para confirmar, lo muestra igual. */
function usePdfStatus(src: string | null): Status {
  const [state, setState] = useState<{ src: string | null; status: Status }>({ src: null, status: "loading" });
  useEffect(() => {
    if (!src) return;
    let alive = true;
    setState({ src, status: "loading" });
    fetch(src, { method: "HEAD" })
      .then((res) => alive && setState({ src, status: res.ok ? "ready" : "missing" }))
      .catch(() => alive && setState({ src, status: "ready" }));
    return () => {
      alive = false;
    };
  }, [src]);
  return state.src === src ? state.status : "loading";
}

/* PDF embebido, como el CV */
function PdfBody({ doc, es, status }: { doc: Extract<ViewerDoc, { kind: "pdf" }>; es: boolean; status: Status }) {
  if (status === "missing") {
    return (
      <Notice
        title="Error 404"
        text={es ? "Hubo un error al cargar el archivo." : "There was an error loading the file."}
      />
    );
  }
  return (
    <>
      {status === "ready" ? (
        <iframe
          src={`${doc.src}#view=FitH`}
          title={es ? `Vista previa: ${doc.title}` : `Preview: ${doc.title}`}
          className="block w-full flex-1 bg-white"
        />
      ) : (
        <Loading es={es} />
      )}
      <p className="text-center text-xs text-fg-muted px-4 py-2.5 border-t border-cyan/10">
        {es ? "¿No ves la vista previa? Usá el botón de descarga." : "Can't see the preview? Use the download button."}
      </p>
    </>
  );
}

/* README con el mismo contenido que en GitHub. Si GitHub no responde, queda «Ver repo completo» arriba. */
function ReadmeBody({ doc, es }: { doc: Extract<ViewerDoc, { kind: "readme" }>; es: boolean }) {
  const [html, setHtml] = useState<string | null>(() => readmeCache.get(doc.repo) ?? null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const cached = readmeCache.get(doc.repo);
    if (cached) {
      setHtml(cached);
      return;
    }
    let alive = true;
    setHtml(null);
    setFailed(false);
    fetch(`/api/readme/${doc.repo}`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((data: { html: string }) => {
        readmeCache.set(doc.repo, data.html);
        if (alive) setHtml(data.html);
      })
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, [doc.repo]);

  if (failed) {
    return (
      <Notice
        title={es ? "No se pudo cargar el README." : "The README couldn't be loaded."}
        text={es ? "Podés leerlo en GitHub con «Ver repo completo»." : "You can read it on GitHub with «View full repo»."}
      />
    );
  }
  if (html === null) return <Loading es={es} />;
  return (
    /* Enfocable: con el teclado se baja con las flechas sin tener que pasar por cada link */
    <div
      tabIndex={0}
      aria-label={es ? `README de ${doc.title}` : `${doc.title} README`}
      className="flex-1 overflow-y-auto overscroll-contain focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cyan"
    >
      <article onClick={jumpInside} className="readme mx-auto max-w-3xl px-5 py-6 sm:px-10 sm:py-8" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}

/* Links del índice del README (#seccion): GitHub les pone el prefijo user-content- a los ids. El salto se hace
   adentro del visor, sin cambiar la URL de la página (el hash lo usa la navegación del portfolio). */
function jumpInside(e: React.MouseEvent<HTMLElement>) {
  const link = (e.target as HTMLElement).closest("a");
  const hash = link?.getAttribute("href");
  if (!link || !hash?.startsWith("#") || hash.length < 2) return;
  e.preventDefault();
  const id = decodeURIComponent(hash.slice(1));
  const target = e.currentTarget.querySelector<HTMLElement>(`[id="user-content-${CSS.escape(id)}"], [id="${CSS.escape(id)}"]`);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  (target?.closest<HTMLElement>(".markdown-heading") ?? target)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

function Loading({ es }: { es: boolean }) {
  return (
    <div role="status" className="flex flex-1 items-center justify-center gap-3 text-sm text-fg-muted">
      <span aria-hidden="true" className="h-4 w-4 rounded-full border-2 border-cyan/30 border-t-cyan motion-safe:animate-spin" />
      {es ? "Cargando…" : "Loading…"}
    </div>
  );
}

function Notice({ title, text }: { title: string; text: string }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-2 px-6 text-center">
      <p className="font-display text-lg font-semibold text-fg">{title}</p>
      <p className="max-w-sm text-sm text-fg-soft">{text}</p>
    </div>
  );
}
