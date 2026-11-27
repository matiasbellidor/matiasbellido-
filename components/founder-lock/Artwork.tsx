"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Download } from "lucide-react";
import type { GuideArtwork } from "@/lib/founder/types";
import { ARTWORK_SIZE, downloadCanvas, loadArtworkEnv, renderArtwork } from "./artwork-canvas";

type Ui = { download: string; preparing: string; caption: string; copy: string; copied: string };

/* Canvas que dibuja una pieza al tamaño real y se muestra escalado */
export function ArtworkCanvas({ art, className = "", onReady }: { art: GuideArtwork; className?: string; onReady?: (canvas: HTMLCanvasElement) => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [w, h] = ARTWORK_SIZE[art.kind];

  useEffect(() => {
    let cancelled = false;
    void loadArtworkEnv().then((env) => {
      const canvas = ref.current;
      if (cancelled || !canvas) return;
      renderArtwork(canvas, art, env);
      onReady?.(canvas);
    });
    return () => {
      cancelled = true;
    };
  }, [art, onReady]);

  return (
    <canvas
      ref={ref}
      width={w}
      height={h}
      role="img"
      aria-label={[art.label, art.title].filter(Boolean).join(": ")}
      className={`block h-auto w-full ${className}`}
      style={{ aspectRatio: `${w} / ${h}` }}
    />
  );
}

/* Tarjeta de una pieza: vista previa, medida, botón de descarga, nota y, en
   los posts, el texto para publicar con su botón de copiar. El logo es chico:
   desde sm va en fila (vista previa a la izquierda, datos a la derecha). */
export function ArtworkCard({ art, ui }: { art: GuideArtwork; ui: Ui }) {
  const [canvas, setCanvas] = useState<HTMLCanvasElement | null>(null);
  const [w, h] = ARTWORK_SIZE[art.kind];
  const row = art.kind === "logo";

  return (
    <div
      data-artwork={art.id}
      className={`flex h-full flex-col rounded-3xl border border-[color:var(--tone-edge,rgba(255,255,255,0.1))] bg-black/25 p-3 sm:p-4 ${row ? "gap-4 sm:flex-row sm:items-center sm:gap-6" : ""}`}
    >
      <div className={`overflow-hidden rounded-2xl border border-white/10 ${row ? "mx-auto w-40 shrink-0 sm:mx-0" : ""}`}>
        <ArtworkCanvas art={art} onReady={setCanvas} />
      </div>
      <div className={row ? "min-w-0 flex-1" : "mt-4"}>
        <div className="flex flex-wrap items-center justify-between gap-3 px-1">
          <span className="min-w-0">
            <span className="block text-sm font-semibold text-fg">{art.label}</span>
            <span className="block text-xs tabular-nums text-fg-muted">
              {w} × {h} px · PNG
            </span>
          </span>
          <button
            type="button"
            onClick={() => canvas && downloadCanvas(canvas, art.file)}
            aria-disabled={!canvas || undefined}
            className="fit-focus inline-flex h-10 items-center gap-2 rounded-full bg-electric px-4 text-sm font-semibold text-white transition-[filter] hover:brightness-110 aria-disabled:opacity-60"
          >
            <Download aria-hidden="true" className="h-4 w-4" />
            {canvas ? ui.download : ui.preparing}
            <span className="sr-only">: {art.label}</span>
          </button>
        </div>
        {art.note && <p className="mt-3 px-1 text-xs leading-relaxed text-fg-muted">{art.note}</p>}
        {art.caption && <Caption text={art.caption} ui={ui} />}
      </div>
    </div>
  );
}

function Caption({ text, ui }: { text: string; ui: Ui }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      /* Sin permiso de portapapeles: el texto se puede seleccionar a mano */
    }
  };
  return (
    <div className="mt-4 rounded-2xl border border-[color:var(--tone-edge,rgba(201,169,97,0.25))] bg-black/30 p-4">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--tone-ink,#C9A961)]">{ui.caption}</span>
        <button
          type="button"
          onClick={() => void copy()}
          className="fit-focus inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 px-3 text-xs font-semibold text-fg-soft transition-colors hover:text-fg"
        >
          {copied ? <Check aria-hidden="true" className="h-3.5 w-3.5 text-cyan" /> : <Copy aria-hidden="true" className="h-3.5 w-3.5" />}
          <span aria-live="polite">{copied ? ui.copied : ui.copy}</span>
        </button>
      </div>
      <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-fg">{text}</p>
    </div>
  );
}
