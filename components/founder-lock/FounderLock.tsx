"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Lock } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { founderLockText } from "@/context/copy/founderLock";

/* Candado del pie de /bellido-asesoramientos, función temporal: para quitarla, ver
   context/copy/founderLock.ts. Casi invisible a propósito: ícono de 15 px al 20 % de opacidad, sin fondo, borde,
   texto ni tooltip, con zona táctil de 32 × 32 px y visible con el foco del teclado. NEXT_PUBLIC_FOUNDER_ENABLED
   distinto de "true" lo saca. El modal se baja recién al abrirlo (o antes, al pasar el mouse o el foco). */

const ENABLED = process.env.NEXT_PUBLIC_FOUNDER_ENABLED === "true";
const loadDialog = () => import("./PinDialog");
const PinDialog = dynamic(loadDialog, { ssr: false });

export default function FounderLock({ className = "" }: { className?: string }) {
  const { lang } = useLang();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  if (!ENABLED) return null;

  const close = () => {
    setOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-label={founderLockText[lang].button}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        onPointerEnter={() => void loadDialog()}
        onFocus={() => void loadDialog()}
        // !min-h-0: en el celular globals.css les da 36 px de alto a todos los botones
        className={`grid h-8 w-8 !min-h-0 place-items-center rounded-md bg-transparent text-fg opacity-20 transition-opacity duration-200 hover:opacity-60 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan ${className}`}
      >
        <Lock aria-hidden="true" className="h-[15px] w-[15px]" strokeWidth={1.75} />
      </button>
      {open && <PinDialog onClose={close} />}
    </>
  );
}
