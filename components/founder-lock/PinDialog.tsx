"use client";

import { useEffect, useId, useRef, useState, type ClipboardEvent, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { motion, useAnimationControls, useReducedMotion } from "framer-motion";
import { Delete, Lock, X } from "lucide-react";
import { founderLockText, useLanguage } from "@/context/LanguageContext";

/* Modal del PIN: 4 casillas (una por número, regla de UX de Matías) y un
   teclado numérico en pantalla. Escribir avanza solo, Backspace vuelve, las
   flechas mueven, pegar "1234" reparte los números y al completar se envía.
   El código se valida SOLO en el servidor (/api/founder/unlock): acá no hay
   ningún PIN. Error al lado de las casillas, con sacudida de 0,3 s (sin
   "reducir movimiento"); "Verificando…" si la respuesta tarda más de 0,6 s.
   Va en un portal al <body>: el pie tiene su propio z-index y el header
   fijo quedaría encima del fondo oscuro. */

const GUIDE_PATH = "/bellido-asesoramientos/founder";
const LENGTH = 4;
const EMPTY: string[] = Array.from({ length: LENGTH }, () => "");
const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"];
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type Status = "idle" | "checking" | "error" | "done";

export default function PinDialog({ onClose }: { onClose: () => void }) {
  const { lang } = useLanguage();
  const ui = founderLockText[lang];
  const router = useRouter();
  const reduced = useReducedMotion();
  const shake = useAnimationControls();
  const [digits, setDigits] = useState<string[]>(EMPTY);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [slow, setSlow] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const finePointer = useRef(false);
  const titleId = useId();
  const hintId = useId();
  const errorId = useId();
  const busy = status === "checking" || status === "done";

  useEffect(() => {
    finePointer.current = window.matchMedia("(pointer: fine)").matches;
    /* Con mouse, el foco va a la primera casilla. En el celular va al panel:
       así no se abre el teclado del sistema encima del teclado en pantalla. */
    (finePointer.current ? inputs.current[0] : panelRef.current)?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  /* Esc cierra aunque el foco se haya ido del modal */
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  /* Después de un error, de vuelta a la primera casilla (con mouse). Va en un
     efecto: hay que esperar a que se vuelvan a habilitar las casillas. */
  useEffect(() => {
    if (status === "error" && finePointer.current) inputs.current[0]?.focus();
  }, [status]);

  const typingInBoxes = () => inputs.current.some((input) => input !== null && input === document.activeElement);

  const fail = (text: string) => {
    setStatus("error");
    setMessage(text);
    setDigits(EMPTY);
    if (!reduced) void shake.start({ x: [0, -10, 10, -6, 6, 0], transition: { duration: 0.3 } });
  };

  const submit = async (code: string) => {
    setStatus("checking");
    setMessage("");
    const timer = window.setTimeout(() => setSlow(true), 600);
    try {
      const res = await fetch("/api/founder/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: code }),
        cache: "no-store",
      });
      if (res.ok) {
        setStatus("done");
        router.push(GUIDE_PATH);
        return;
      }
      const data: { retryAfter?: number } = await res.json().catch(() => ({}));
      if (res.status === 429) fail(ui.limited.replace("{min}", String(Math.max(1, Math.ceil((data.retryAfter ?? 900) / 60)))));
      else if (res.status === 401) fail(ui.wrong);
      else fail(ui.error);
    } catch {
      fail(ui.error);
    } finally {
      window.clearTimeout(timer);
      setSlow(false);
    }
  };

  const apply = (next: string[]) => {
    setDigits(next);
    if (status === "error") {
      setStatus("idle");
      setMessage("");
    }
    if (next.every(Boolean)) void submit(next.join(""));
  };

  const onChange = (i: number, value: string) => {
    if (busy) return;
    const chars = value.replace(/\D/g, "");
    if (!chars) {
      const next = [...digits];
      next[i] = "";
      apply(next);
      return;
    }
    /* El cuadro ya tenía un número y se escribió otro: vale el nuevo.
       Más de dos (pegado o autocompletado): se reparten desde acá. */
    const typed = chars.length === 2 && digits[i] ? chars.replace(digits[i], "") || digits[i] : chars;
    const next = [...digits];
    let at = i;
    for (const c of typed) {
      if (at >= LENGTH) break;
      next[at] = c;
      at += 1;
    }
    apply(next);
    if (typingInBoxes()) inputs.current[Math.min(at, LENGTH - 1)]?.focus();
  };

  const onBoxKey = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[i] && i > 0) {
      e.preventDefault();
      const next = [...digits];
      next[i - 1] = "";
      apply(next);
      inputs.current[i - 1]?.focus();
    } else if (e.key === "ArrowLeft" && i > 0) {
      e.preventDefault();
      inputs.current[i - 1]?.focus();
    } else if (e.key === "ArrowRight" && i < LENGTH - 1) {
      e.preventDefault();
      inputs.current[i + 1]?.focus();
    }
  };

  const onPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const chars = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, LENGTH);
    if (!chars || busy) return;
    e.preventDefault();
    const next = EMPTY.map((_, j) => chars[j] ?? "");
    apply(next);
    inputs.current[Math.min(chars.length, LENGTH - 1)]?.focus();
  };

  const press = (key: string) => {
    if (busy) return;
    const next = [...digits];
    if (key === "del") {
      const last = next.map(Boolean).lastIndexOf(true);
      if (last < 0) return;
      next[last] = "";
    } else {
      const first = next.indexOf("");
      if (first < 0) return;
      next[first] = key;
    }
    apply(next);
  };

  /* Tab queda adentro del modal; con el foco fuera de las casillas (en el
     panel o en el teclado en pantalla), los números del teclado físico
     también escriben */
  const onPanelKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!(e.target instanceof HTMLInputElement) && !e.altKey && !e.ctrlKey && !e.metaKey) {
      if (/^\d$/.test(e.key)) {
        e.preventDefault();
        press(e.key);
        return;
      }
      if (e.key === "Backspace") {
        e.preventDefault();
        press("del");
        return;
      }
    }
    if (e.key !== "Tab" || !panelRef.current) return;
    const focusables = Array.from(panelRef.current.querySelectorAll<HTMLElement>("button:not([disabled]), input:not([disabled])"));
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === panelRef.current)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const invalid = status === "error";
  const label = status === "done" || (status === "checking" && slow) ? ui.checking : ui.submit;

  return createPortal(
    <div className="fixed inset-0 z-[200] grid place-items-center overflow-y-auto p-4">
      <motion.div
        aria-hidden="true"
        className="fixed inset-0 bg-black/80"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={hintId}
        tabIndex={-1}
        onKeyDown={onPanelKey}
        initial={{ opacity: 0, y: 16, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.25, ease: EASE }}
        className="relative w-full max-w-[340px] rounded-3xl border border-white/10 bg-[#0b0f17] p-6 text-center shadow-[0_30px_80px_-20px_rgb(0_0_0/0.9)] outline-none"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={ui.close}
          className="fit-focus absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full text-fg-muted transition-colors hover:bg-white/5 hover:text-fg"
        >
          <X aria-hidden="true" className="h-5 w-5" />
        </button>

        <span aria-hidden="true" className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-[#C9A961]/40 bg-[#C9A961]/10 text-[#C9A961]">
          <Lock className="h-5 w-5" strokeWidth={1.75} />
        </span>
        <h2 id={titleId} className="mt-4 font-hub text-xl font-semibold tracking-tight text-fg">
          {ui.title}
        </h2>
        <p id={hintId} className="mt-1 text-sm text-fg-soft">
          {ui.hint}
        </p>

        <motion.div
          animate={shake}
          role="group"
          aria-label={ui.group}
          aria-describedby={message ? errorId : undefined}
          className="mt-6 flex justify-center gap-3"
        >
          {digits.map((digit, i) => (
            <input
              key={i}
              ref={(el) => {
                inputs.current[i] = el;
              }}
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              autoComplete="off"
              aria-label={ui.digit.replace("{n}", String(i + 1))}
              aria-invalid={invalid || undefined}
              aria-errormessage={invalid ? errorId : undefined}
              readOnly={busy}
              value={digit}
              onChange={(e) => onChange(i, e.target.value)}
              onKeyDown={(e) => onBoxKey(i, e)}
              onFocus={(e) => e.target.select()}
              onPaste={onPaste}
              // Se muestra un punto en vez del número (sin type="password": no lo agarra el gestor de contraseñas)
              className={`h-14 w-12 rounded-2xl border bg-white/[0.04] text-center text-2xl font-semibold text-fg caret-cyan outline-none transition-colors [-webkit-text-security:disc] read-only:opacity-60 focus:border-cyan focus:ring-2 focus:ring-cyan/40 ${
                invalid ? "border-red-400" : "border-white/15"
              }`}
            />
          ))}
        </motion.div>
        <p id={errorId} role="alert" className="mt-3 min-h-[1.25rem] text-sm font-medium text-red-300">
          {message}
        </p>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {KEYS.map((key, i) =>
            key === "" ? (
              <span key={i} aria-hidden="true" />
            ) : (
              <motion.button
                key={i}
                type="button"
                whileTap={{ scale: 0.92 }}
                aria-disabled={busy || undefined}
                onClick={() => press(key)}
                aria-label={key === "del" ? ui.del : undefined}
                className="fit-focus grid h-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.03] text-xl font-semibold text-fg transition-colors hover:border-cyan/30 hover:bg-white/[0.06] aria-disabled:opacity-50"
              >
                {key === "del" ? <Delete aria-hidden="true" className="h-5 w-5" /> : key}
              </motion.button>
            ),
          )}
        </div>

        <button
          type="button"
          aria-disabled={busy || !digits.every(Boolean) || undefined}
          onClick={() => {
            if (!busy && digits.every(Boolean)) void submit(digits.join(""));
          }}
          className="liquid-cta mt-4 inline-flex h-12 w-full items-center justify-center rounded-full font-semibold"
        >
          {label}
        </button>
      </motion.div>
    </div>,
    document.body,
  );
}
