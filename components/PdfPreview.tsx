"use client";

import { useState } from "react";
import { PDF_PAGES } from "@/lib/pdfPages";

/* Cuerpo de la vista previa de un PDF (propuestas, presentaciones y CV). En la compu, el visor de PDF del navegador:
   zoom, búsqueda y texto seleccionable. En pantallas táctiles (celular y tablet) ese visor no sirve adentro de una
   página: Safari muestra solo la primera hoja, agrandada y sin poder alejarla, y Chrome de Android no muestra nada.
   Ahí van las páginas como imágenes (las genera scripts/pdf-pages.py, con lib/pdfPages.ts), una debajo de la otra
   y al ancho de la ventana, y el zoom es el de la página: pellizcar para acercar y para volver. Cada imagen lleva su
   ancho y alto, así el lugar queda reservado y nada salta mientras cargan; desde la tercera cargan al acercarse.
   Se monta solo con la ventana abierta (después de un toque), nunca en el servidor: puede mirar matchMedia al
   arrancar. */
const TOUCH = "(hover: none) and (pointer: coarse)";

export default function PdfPreview({ src, title, es }: { src: string; title: string; es: boolean }) {
  const [touch] = useState(() => typeof window !== "undefined" && window.matchMedia(TOUCH).matches);
  const pages = PDF_PAGES[src];

  if (touch && pages) {
    const total = pages.sizes.length;
    return (
      <>
        {/* Enfocable: con un teclado conectado se baja con las flechas */}
        <div
          tabIndex={0}
          aria-label={title}
          className="flex-1 overflow-y-auto overscroll-contain bg-black/25 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cyan"
        >
          <div className="flex flex-col gap-3 p-3">
            {pages.sizes.map(([width, height], i) => (
              // eslint-disable-next-line @next/next/no-img-element -- ya son WebP del tamaño justo (scripts/pdf-pages.py)
              <img
                key={i}
                src={`${pages.dir}/${String(i + 1).padStart(2, "0")}.webp`}
                width={width}
                height={height}
                loading={i < 2 ? "eager" : "lazy"}
                decoding="async"
                alt={es ? `${title}, página ${i + 1} de ${total}` : `${title}, page ${i + 1} of ${total}`}
                className="block h-auto w-full rounded-md bg-white shadow-[0_2px_12px_rgb(0_0_0/0.35)]"
              />
            ))}
          </div>
        </div>
        <p className="text-center text-xs text-fg-muted px-4 py-2.5 border-t border-cyan/10">
          {es ? "Pellizcá la pantalla para acercar o alejar." : "Pinch the screen to zoom in or out."}
        </p>
      </>
    );
  }

  return (
    <>
      <iframe src={`${src}#view=FitH`} title={title} className="block w-full flex-1 bg-white" />
      <p className="text-center text-xs text-fg-muted px-4 py-2.5 border-t border-cyan/10">
        {es ? "¿No ves la vista previa? Usá el botón de descarga." : "Can't see the preview? Use the download button."}
      </p>
    </>
  );
}
