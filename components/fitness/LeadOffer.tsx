"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronLeft, Copy, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Emoji } from "./emoji";
import { useCart } from "./cart";
import {
  DISCOUNT_CODES,
  EASE,
  EMAIL_RE,
  LEAD_CODE,
  LEAD_OPEN_EVENT,
  LEAD_FORM,
  LEADS_READY,
  isLeadPreview,
  readLeadEmail,
  saveLeadEmail,
  submitLead,
  type LeadPanel,
} from "./shared";

/* ═════════════════════════════════════════════════════════════
   Oferta de 10 % OFF a cambio del email (pedido de Matías, 2026-11-13).

   - Tarjeta chica que aparece sola unos segundos después de entrar, abajo a
     la derecha (en el celular, abajo de borde a borde). A la izquierda tapaba
     el botón de WhatsApp del Hero; con el carrito a la vista va arriba de su botón. NO es una ventana
     que tape la página: en el celular eso es molesto y Google lo penaliza.
     No roba el foco; se cierra con la ✕ o Escape y no vuelve por 7 días.
   - Al dejar el email: se guarda en el Google Form de suscriptores
     (LEAD_FORM, shared.tsx), se muestra el código y se aplica solo en el
     carrito, salvo que ya haya uno con más descuento.
   - Consentimiento informado (Ley 25.326, art. 5 y 6): el texto debajo del
     botón dice qué se acepta, y "Cómo uso tu email" abre el detalle con la
     leyenda de la Disposición 10/2008 de la AAIP y el botón para borrar el
     email (regla de Matías: todo formulario lleva cómo borrar los datos).
   - Desde otras partes se abre con openLeadOffer() (Afiliados, pie).
   ═════════════════════════════════════════════════════════════ */

const SHOW_AFTER_MS = 4000;
const DISMISS_KEY = "bellido-fitness-lead-dismissed";
const DISMISS_DAYS = 7;

type Panel = "offer" | "done" | "privacy";

function dismissedRecently() {
  try {
    const at = Number(localStorage.getItem(DISMISS_KEY) || 0);
    return Date.now() - at < DISMISS_DAYS * 24 * 60 * 60 * 1000;
  } catch {
    return false;
  }
}

export default function LeadOffer() {
  const { t } = useLanguage();
  const l = t.fitness.lead;
  const cart = useCart();
  const [open, setOpen] = useState(false);
  const [panel, setPanel] = useState<Panel>("offer");
  /* A dónde vuelve "Volver" desde la privacidad (null = no hay botón: se abrió desde el pie) */
  const [backTo, setBackTo] = useState<Panel | null>(null);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [kept, setKept] = useState(false);
  const [copied, setCopied] = useState(false);
  const [delEmail, setDelEmail] = useState("");
  const [delError, setDelError] = useState("");
  const [deleted, setDeleted] = useState(false);
  /* Se abrió por una acción de la persona: ahí sí se lleva el foco a la tarjeta */
  const focusOnOpen = useRef(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const ids = useId();

  /* Aparece sola una vez: sin email guardado y sin haberla cerrado hace poco.
     En la compu, a los 4 s. En el celular ocupa media pantalla y taparía los
     botones del Hero: espera a que la persona baje del Hero (y nunca antes de 4 s). */
  useEffect(() => {
    if (!(LEADS_READY || isLeadPreview()) || readLeadEmail() || dismissedRecently()) return;
    const start = Date.now();
    let timer = 0;
    const show = () => {
      setPanel("offer");
      setOpen(true);
    };
    const mobile = window.matchMedia("(max-width: 639px)").matches;
    if (!mobile) {
      timer = window.setTimeout(show, SHOW_AFTER_MS);
      return () => window.clearTimeout(timer);
    }
    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 0.8) return;
      window.removeEventListener("scroll", onScroll);
      timer = window.setTimeout(show, Math.max(800, SHOW_AFTER_MS - (Date.now() - start)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, []);

  // Abrir desde otras partes de la página (Afiliados, pie)
  useEffect(() => {
    const onOpen = (e: Event) => {
      // Sin formulario conectado no se ofrece nada que no se guarde (ni el borrado)
      if (!(LEADS_READY || isLeadPreview())) return;
      const want = (e as CustomEvent<LeadPanel>).detail ?? "offer";
      const saved = readLeadEmail();
      if (want === "privacy") {
        setBackTo(null);
        setDelEmail(saved ?? "");
        setDeleted(false);
        setPanel("privacy");
      } else {
        setPanel(saved ? "done" : "offer");
      }
      focusOnOpen.current = true;
      setOpen(true);
    };
    window.addEventListener(LEAD_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(LEAD_OPEN_EVENT, onOpen);
  }, []);

  // Foco: al abrir a pedido y al cambiar de panel, al primer campo (o al título)
  useEffect(() => {
    if (!open || !focusOnOpen.current) return;
    const root = rootRef.current;
    const target = root?.querySelector<HTMLElement>("input, [data-autofocus]");
    target?.focus({ preventScroll: true });
  }, [open, panel]);

  const close = () => {
    setOpen(false);
    focusOnOpen.current = false;
    if (panel === "offer" && !readLeadEmail()) {
      try {
        localStorage.setItem(DISMISS_KEY, String(Date.now()));
      } catch {
        /* storage bloqueado: puede volver a aparecer en la próxima visita */
      }
    }
  };

  // El código va al carrito, salvo que ya haya uno con más descuento
  const applyCode = () => {
    const current = cart.code ? DISCOUNT_CODES[cart.code] ?? 0 : 0;
    if (current >= DISCOUNT_CODES[LEAD_CODE]) setKept(true);
    else {
      cart.setCode(LEAD_CODE);
      setKept(false);
    }
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!EMAIL_RE.test(value)) {
      setError(l.invalid);
      inputRef.current?.focus();
      return;
    }
    setError("");
    setSending(true);
    try {
      await submitLead(value, "alta");
      saveLeadEmail(value);
      applyCode();
      focusOnOpen.current = true;
      setPanel("done");
    } catch {
      setError(l.networkError);
    } finally {
      setSending(false);
    }
  };

  const onDelete = async (e: FormEvent) => {
    e.preventDefault();
    const value = delEmail.trim();
    if (!EMAIL_RE.test(value)) {
      setDelError(l.invalid);
      return;
    }
    setDelError("");
    try {
      await submitLead(value, "baja");
      saveLeadEmail(null);
      setDeleted(true);
    } catch {
      setDelError(l.networkError);
    }
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(LEAD_CODE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* sin portapapeles: el código igual está a la vista para copiarlo a mano */
    }
  };

  const showPrivacy = () => {
    setBackTo(panel === "privacy" ? null : panel);
    setDelEmail(readLeadEmail() ?? email.trim());
    setDeleted(false);
    focusOnOpen.current = true;
    setPanel("privacy");
  };

  const seePlans = () => {
    setOpen(false);
    document.getElementById("planes")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const titleId = `${ids}-title`;
  const errorId = `${ids}-error`;
  const delErrorId = `${ids}-del-error`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={rootRef}
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
          onKeyDown={(e) => e.key === "Escape" && close()}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: EASE }}
          className={`liquid-glass fixed z-[55] inset-x-3 sm:inset-x-auto sm:right-4 sm:w-[384px] max-h-[85dvh] overflow-y-auto rounded-3xl p-5 sm:p-6 text-fg ${cart.count > 0 ? "bottom-20 sm:bottom-24" : "bottom-3 sm:bottom-4"}`}
        >
          <button
            type="button"
            onClick={close}
            aria-label={l.close}
            className="fit-focus absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full text-fg-soft transition-colors hover:text-fg hover:bg-white/10"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          {panel === "offer" && (
            <form onSubmit={onSubmit} noValidate>
              <h2 id={titleId} className="flex items-center gap-3 pr-10 font-display text-xl font-bold leading-tight">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cyan/10" aria-hidden="true">
                  <Emoji name="label" className="h-6 w-6" />
                </span>
                {l.title}
              </h2>
              <p className="mt-3 text-sm text-fg-soft leading-relaxed">{l.desc}</p>
              <label htmlFor={`${ids}-email`} className="mt-4 block text-sm font-semibold">
                {l.emailLabel}
              </label>
              <input
                ref={inputRef}
                id={`${ids}-email`}
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError("");
                }}
                placeholder={l.placeholder}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? errorId : undefined}
                className={`mt-2 h-12 w-full rounded-full border bg-transparent px-5 text-base text-fg placeholder:text-fg-muted transition-colors focus:outline-none ${
                  error ? "border-red-400" : "border-cyan/25 focus:border-cyan"
                }`}
              />
              {/* Error al lado del campo (regla de Matías), leído por el lector de pantalla */}
              {error && (
                <p id={errorId} role="alert" className="mt-2 text-sm font-medium text-red-400">
                  {error}
                </p>
              )}
              <button type="submit" disabled={sending} className="liquid-cta fit-focus mt-4 h-12 w-full rounded-full font-semibold disabled:opacity-60">
                {sending ? l.sending : l.submit}
              </button>
              <p className="mt-3 text-xs text-fg-muted leading-relaxed">
                {l.consent}{" "}
                <button type="button" onClick={showPrivacy} className="fit-focus rounded font-semibold text-cyan underline underline-offset-2">
                  {l.howLink}
                </button>
              </p>
              <p className="mt-2 text-xs text-fg-muted leading-relaxed">{l.terms}</p>
              {/* Vista previa (?oferta) o desarrollo, con el formulario sin conectar: que nadie crea que se guardó */}
              {!LEAD_FORM && <p className="mt-3 rounded-xl border border-amber-400/40 bg-amber-400/10 px-3 py-2 text-xs font-medium text-amber-200">{l.preview}</p>}
            </form>
          )}

          {panel === "done" && (
            <div>
              <h2 id={titleId} tabIndex={-1} data-autofocus className="pr-10 font-display text-xl font-bold leading-tight focus:outline-none">
                {l.doneTitle}
              </h2>
              <div className="mt-4 flex items-center gap-2 rounded-2xl border border-cyan/30 bg-cyan/10 p-2 pl-4">
                <span className="flex-1 font-mono text-lg font-bold tracking-wider">{LEAD_CODE}</span>
                <button
                  type="button"
                  onClick={copyCode}
                  className="fit-focus inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold text-fg transition-colors hover:bg-white/10"
                >
                  {copied ? <Check className="h-4 w-4 text-cyan" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                  <span aria-live="polite">{copied ? l.copied : l.copy}</span>
                </button>
              </div>
              <p className="mt-3 text-sm text-fg-soft leading-relaxed">{kept ? l.doneKept : l.doneApplied}</p>
              <button type="button" onClick={seePlans} className="liquid-cta fit-focus mt-4 h-12 w-full rounded-full font-semibold">
                {l.seePlans}
              </button>
              <p className="mt-3 text-xs text-fg-muted leading-relaxed">{l.terms}</p>
              <button type="button" onClick={showPrivacy} className="fit-focus mt-2 rounded text-xs font-semibold text-cyan underline underline-offset-2">
                {l.howLink}
              </button>
            </div>
          )}

          {panel === "privacy" && (
            <div>
              {backTo && (
                <button
                  type="button"
                  onClick={() => setPanel(backTo)}
                  className="fit-focus -ml-1 mb-2 inline-flex h-9 items-center gap-1 rounded-full pr-3 text-sm font-medium text-fg-soft hover:text-fg"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  {l.privacy.back}
                </button>
              )}
              <h2 id={titleId} tabIndex={-1} data-autofocus className="pr-10 font-display text-xl font-bold leading-tight focus:outline-none">
                {l.privacy.title}
              </h2>
              <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                {l.privacy.items.map((item) => (
                  <div key={item.label}>
                    <dt className="font-semibold text-fg">{item.label}</dt>
                    <dd className="text-fg-soft">{item.text}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-[11px] text-fg-muted leading-relaxed">{l.privacy.legal}</p>

              <form onSubmit={onDelete} noValidate className="mt-5 border-t border-white/10 pt-5">
                <h3 className="font-display text-base font-bold">{l.privacy.deleteTitle}</h3>
                {deleted ? (
                  <p role="status" className="mt-2 text-sm text-fg-soft leading-relaxed">
                    {l.privacy.deleted}
                  </p>
                ) : (
                  <>
                    <p className="mt-1 text-sm text-fg-soft">{l.privacy.deleteDesc}</p>
                    <label htmlFor={`${ids}-del`} className="sr-only">
                      {l.emailLabel}
                    </label>
                    <input
                      id={`${ids}-del`}
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={delEmail}
                      onChange={(e) => {
                        setDelEmail(e.target.value);
                        if (delError) setDelError("");
                      }}
                      placeholder={l.placeholder}
                      aria-invalid={delError ? true : undefined}
                      aria-describedby={delError ? delErrorId : undefined}
                      className={`mt-3 h-11 w-full rounded-full border bg-transparent px-5 text-base text-fg placeholder:text-fg-muted transition-colors focus:outline-none ${
                        delError ? "border-red-400" : "border-white/20 focus:border-red-400"
                      }`}
                    />
                    {delError && (
                      <p id={delErrorId} role="alert" className="mt-2 text-sm font-medium text-red-400">
                        {delError}
                      </p>
                    )}
                    {/* Rojo: borra (regla de Matías, color según la función) */}
                    <button type="submit" className="fit-focus mt-3 h-11 w-full rounded-full bg-red-600 text-sm font-semibold text-white transition-colors hover:bg-red-500">
                      {l.privacy.deleteButton}
                    </button>
                  </>
                )}
              </form>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
