"use client";

import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

/* ═════════════════════════════════════════════════════════════
   Piezas compartidas de la landing /fitness.
   El copy vive en LanguageContext (t.fitness); acá solo hay
   estructura, estilos y el link de WhatsApp. Materiales
   (.liquid-glass, .liquid-cta, .fit-surface) en app/fitness/fitness.css.
   ═════════════════════════════════════════════════════════════ */

/* Número de Bellido Asesoramientos (el mismo del PDF de la propuesta).
   wa.me necesita el número en formato internacional, sin "+" ni espacios. */
export const WHATSAPP_NUMBER = "5491168300606";

export const whatsappUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

/* Email → directo a Gmail, sin el diálogo de "¿con qué app abrir?" que da
   un mailto: en la compu (pedido de Matías, 2026-11-06):
   - Compu: Gmail web listo para escribir, en una pestaña nueva; /fitness
     queda abierta.
   - Android: la app de Gmail (intent de Chrome al paquete
     com.google.android.gm, acción SENDTO). Si no la tiene, Chrome abre Gmail
     web (browser_fallback_url).
   - iPhone/iPad: la app de Gmail (esquema googlegmail://). Si a los 2 s la
     página sigue visible y con foco (no tiene la app), abre su app de mail
     con mailto:.
   El HTML del servidor trae el link de la compu; en el celular se cambia al
   montar la página. Los de celular no se pueden probar sin un teléfono real:
   si cambian, probarlos en uno. */
export const gmailWebUrl = (to: string) => `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}`;

type MailPlatform = "desktop" | "android" | "ios";

function mailPlatform(): MailPlatform {
  const ua = navigator.userAgent;
  if (/Android/i.test(ua)) return "android";
  // iPadOS se presenta como Mac: se lo reconoce por la pantalla táctil
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return "ios";
  return "desktop";
}

export function useGmailLink(to: string) {
  const [platform, setPlatform] = useState<MailPlatform>("desktop");
  useEffect(() => setPlatform(mailPlatform()), []);
  const web = gmailWebUrl(to);

  if (platform === "android") {
    return {
      href: `intent:${to}#Intent;scheme=mailto;package=com.google.android.gm;action=android.intent.action.SENDTO;S.browser_fallback_url=${encodeURIComponent(web)};end`,
    };
  }
  if (platform === "ios") {
    const app = `googlegmail:///co?to=${encodeURIComponent(to)}`;
    return {
      href: app,
      onClick: (e: MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const fallback = setTimeout(() => {
          if (document.visibilityState === "visible" && document.hasFocus()) window.location.href = `mailto:${to}`;
        }, 2000);
        const cancel = () => clearTimeout(fallback);
        document.addEventListener("visibilitychange", cancel, { once: true });
        window.addEventListener("pagehide", cancel, { once: true });
        window.location.href = app;
      },
    };
  }
  return { href: web, target: "_blank", rel: "noopener noreferrer" };
}

/* Logo de WhatsApp en PNG con fondo transparente (glifo de Simple Icons,
   CC0, el mismo de Vibear, en el verde de WhatsApp sobre un círculo blanco).
   Uso nominativo: indica a dónde lleva el botón. */
const WHATSAPP_LOGO = "/fitness/whatsapp-logo.png";

/* Cobro por Mercado Pago (datos de Matías, 2026-11-06). El QR
   (public/fitness/mercadopago-qr.svg) codifica `link` y se verificó
   leyéndolo con zxing: si cambia el link, regenerar el QR y volver a leerlo. */
export const MERCADO_PAGO = {
  alias: "matibellido",
  cvu: "0000003100067468547403",
  name: "Matias Rodrigo Bellido",
  link: "https://mpago.la/1hKUPFy",
  qr: "/fitness/mercadopago-qr.svg",
  logo: "/fitness/mercadopago-logo.png",
};

/* Formulario que se completa después de pagar ("Formulario - Asesoramientos
   Bellido", Google Forms de Matías, 2026-11-06). Es el link público de
   respuesta (/viewform), no el de edición (/edit): ese pide permisos.
   Vacío = el último paso pide solo el comprobante por WhatsApp. */
export const PURCHASE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLScNHvgImZI2YxHBVhbx5Tng0rtq_2B7Yd_5ZKPGPEu4I9Xe9A/viewform";
/* Pregunta "Email personal" de ese formulario: si la persona ya dejó su email
   (oferta de 10 % OFF), el link lo trae completado */
const PURCHASE_FORM_EMAIL_ENTRY = "entry.1602019918";
export const purchaseFormUrl = (email?: string | null) =>
  email ? `${PURCHASE_FORM_URL}?usp=pp_url&${PURCHASE_FORM_EMAIL_ENTRY}=${encodeURIComponent(email)}` : PURCHASE_FORM_URL;

/* ── Suscriptores: email a cambio de 10 % OFF el primer mes ──
   Los emails van a un Google Form propio de Matías, separado del formulario de
   inicio (ese tiene datos de salud y 13 preguntas obligatorias). Las respuestas
   se ven en Google Forms → Respuestas, o en la planilla vinculada.
   El formulario tiene dos preguntas de respuesta corta: "Email" y "Acción". La
   página manda "Alta 10% OFF" al suscribirse y "Baja: borrar mis datos" cuando
   la persona pide que la borren (Matías la borra en hasta 5 días hábiles).
   Para conectarlo: el link /formResponse y el entry.N de cada pregunta (se
   leen en el HTML público del formulario). null = todavía no está conectado: en
   desarrollo la oferta se ve igual (el envío se simula); en producción no se
   muestra, para no prometer algo que no se guarda. */
export const LEAD_FORM: { action: string; email: string; kind: string } | null = null;
export const LEAD_CODE = "BELLIDO10OFF";
/* INTERRUPTOR de la oferta de 10 % OFF por email (pedido de Matías, 2026-11-19:
   "todavía no, molesta"). En false se apagan juntos la tarjeta flotante, el atajo
   de Afiliados, el link de privacidad del pie y la vista previa ?oferta. Todo el
   código sigue en el repo: para activarla, poné true (y conectá LEAD_FORM antes
   de publicar). */
export const LEADS_ENABLED = false;
export const LEADS_READY = LEADS_ENABLED && (LEAD_FORM !== null || process.env.NODE_ENV === "development");
/* Vista previa en el sitio publicado con el formulario sin conectar: /fitness?oferta
   muestra la oferta (con un aviso de que el email no se guarda) para que Matías la
   vea en la web. Los visitantes comunes no la ven hasta que LEAD_FORM esté cargado. */
export const isLeadPreview = () => LEADS_ENABLED && LEAD_FORM === null && typeof window !== "undefined" && new URLSearchParams(window.location.search).has("oferta");
/* ¿Se muestra la oferta? Se decide después de montar (la URL no existe en el servidor) */
export function useLeadsReady() {
  const [ready, setReady] = useState(LEADS_READY);
  useEffect(() => {
    if (!LEADS_READY && isLeadPreview()) setReady(true);
  }, []);
  return ready;
}
const LEAD_KEY = "bellido-fitness-lead-v1";
/* Evento para abrir la oferta (o el panel de privacidad) desde otras partes de la página */
export const LEAD_OPEN_EVENT = "bellido:lead-open";
export type LeadPanel = "offer" | "privacy";
export const openLeadOffer = (panel: LeadPanel = "offer") => window.dispatchEvent(new CustomEvent<LeadPanel>(LEAD_OPEN_EVENT, { detail: panel }));

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function readLeadEmail(): string | null {
  try {
    const v = JSON.parse(localStorage.getItem(LEAD_KEY) || "null");
    return typeof v?.email === "string" && EMAIL_RE.test(v.email) ? v.email : null;
  } catch {
    return null;
  }
}
export function saveLeadEmail(email: string | null) {
  try {
    if (email) localStorage.setItem(LEAD_KEY, JSON.stringify({ email, at: new Date().toISOString() }));
    else localStorage.removeItem(LEAD_KEY);
  } catch {
    /* storage bloqueado: la oferta igual funciona en esta visita */
  }
}

/* Manda el email al Google Form. Con mode "no-cors" la respuesta es opaca: si la
   red no falla se da por guardado (la página responde enseguida, regla de Matías:
   primero la interfaz, después la sincronización). Si falla la red, rechaza. */
export async function submitLead(email: string, kind: "alta" | "baja") {
  const value = kind === "alta" ? "Alta 10% OFF" : "Baja: borrar mis datos";
  if (!LEAD_FORM) {
    if (process.env.NODE_ENV === "development") console.info("[lead] sin formulario conectado; se simula el envío:", { email, value });
    return;
  }
  const body = new URLSearchParams({ [LEAD_FORM.email]: email, [LEAD_FORM.kind]: value });
  await fetch(LEAD_FORM.action, { method: "POST", mode: "no-cors", body });
}

/* Códigos de descuento: se restan solos en el carrito, de todo lo que hay
   (planes y packs en el primer mes, clases presenciales e infoproductos;
   pedido de Matías, 2026-11-10). Cada línea muestra su precio tachado y el final.
   El porcentaje NO se muestra en ningún texto de la página (pedido de Matías).
   Valor = fracción: 0.25 = 25 %. Ojo: está en el código del sitio, así que
   quien mire el código fuente (el repo es público) lo puede leer. */
export const DISCOUNT_CODES: Record<string, number> = {
  BELLIDO25OFF: 0.25,
  BELLIDO15OFF: 0.15,
  BELLIDO10OFF: 0.1,
  BELLIDO5OFF: 0.05,
};

export const isValidCode = (code: string) => Object.prototype.hasOwnProperty.call(DISCOUNT_CODES, code);

/* Códigos que valen SOLO para el primer mes de una suscripción (planes y
   packs, `monthly` en el catálogo del carrito): no se descuentan de clases
   presenciales ni de infoproductos. El 10 % por dejar el email es así
   (Matías, 2026-11-14: "es por el primer mes de suscripción nada más"). */
const SUBSCRIPTION_ONLY_CODES = new Set(["BELLIDO10OFF"]);
export const isSubscriptionOnly = (code: string) => SUBSCRIPTION_ONLY_CODES.has(code);
export const codeAppliesTo = (code: string, product: { monthly: boolean }) => !isSubscriptionOnly(code) || product.monthly;

/* Precios en pesos argentinos, sin decimales: 297000 → "$ 297.000" */
const ars = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });
export const formatARS = (n: number) => ars.format(n);

/* Curva de easing del resto del sitio (Hero y Footer del portfolio) */
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* Fotos que encontró app/fitness/page.tsx en public/fitness/.
   null = todavía no está → se muestra el placeholder. */
export type FitnessAssets = {
  hero: string | null;
  about: string | null;
  /** n = número del cliente en el nombre del archivo (clientes 1 …) */
  clients: { n: number; before: string | null; after: string | null }[];
  /** public/fitness/Certificados: name = nombre del archivo sin extensión */
  certificates: { name: string; url: string; pdf: boolean }[];
};

const SUBLINE = "Asesoramientos";

/* Logotipo "Bellido Asesoramientos", como el logo del portfolio:
   "BELLIDO" en Cinzel (tipografía de marca, ÚNICO uso de esa fuente) y
   debajo "ASESORAMIENTOS" en Inter, con las letras repartidas para ocupar
   exactamente el mismo ancho (flex justify-between), en cualquier tamaño.
   El tamaño se da con font-size en className; `sub` es la escala de la
   segunda línea (más grande en el header para que se lea). */
export function BrandName({ className = "", sub = 0.34 }: { className?: string; sub?: number }) {
  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span className="font-brand font-bold uppercase tracking-[0.04em] text-fg">Bellido</span>
      <span aria-hidden="true" className="mt-[0.12em] flex justify-between font-sans font-semibold uppercase text-cyan" style={{ fontSize: `${sub}em` }}>
        {[...SUBLINE].map((letter, i) => (
          <span key={i}>{letter}</span>
        ))}
      </span>
      {/* La línea de arriba son letras sueltas: el lector de pantalla lee esta */}
      <span className="sr-only"> {SUBLINE}</span>
    </span>
  );
}

/* Entrada al hacer scroll: sube y aparece una sola vez.
   Con "reducir movimiento" (MotionConfig en FitnessLanding) queda solo el fade. */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.6, ease: EASE, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* Contenedor de sección. Escala de 4/8 px: gutter 16/24/64, 64 px entre
   secciones en mobile y 96 px en desktop (más aire entre que dentro). */
export function FitnessSection({
  id,
  children,
  className = "",
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`px-4 sm:px-6 md:px-16 py-16 md:py-24 ${className}`}>
      <div className="max-w-6xl mx-auto">{children}</div>
    </section>
  );
}

/* Eyebrow + título + bajada: los tres niveles de cada sección. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  center = false,
  className = "",
}: {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  center?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={`mb-12 max-w-3xl ${center ? "text-center mx-auto" : ""} ${className}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan mb-4">{eyebrow}</p>
      <h2 className="font-display text-[clamp(1.875rem,5.5vw,3rem)] font-bold leading-[1.1] tracking-tight text-fg">
        {title}
      </h2>
      {intro && (
        <p className={`mt-6 text-base md:text-lg text-fg-soft leading-relaxed max-w-2xl ${center ? "mx-auto" : ""}`}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}

/* Botón de WhatsApp: el único color de acción de la página, en vidrio
   teñido (.liquid-cta), con el logo en PNG. Mismo componente en el header,
   el hero, los planes y el contacto. `labelFrom` esconde el texto debajo
   de ese ancho y deja solo el logo (el aria-label mantiene el nombre).
   variant="quiet": misma forma, plano y más chico, para cuando al lado hay
   otra acción principal (ej. "Agregar al carrito") y no tiene que competir. */
export function WhatsAppButton({
  message,
  label,
  size = "md",
  labelFrom,
  variant = "primary",
  className = "",
}: {
  message: string;
  label: string;
  size?: "sm" | "md" | "lg";
  labelFrom?: "sm" | "min400";
  variant?: "primary" | "quiet";
  className?: string;
}) {
  if (variant === "quiet") {
    return (
      <a
        href={whatsappUrl(message)}
        target="_blank"
        rel="noopener noreferrer"
        className={`fit-surface fit-focus inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-full pl-1 pr-4 text-sm font-medium text-fg-soft transition-colors hover:text-fg hover:border-cyan/40 touch-manipulation ${className}`}
      >
        <Image src={WHATSAPP_LOGO} alt="" width={32} height={32} className="shrink-0 rounded-full" style={{ width: 32, height: 32 }} />
        <span>{label}</span>
      </a>
    );
  }
  const sizes = {
    sm: { box: "h-10 pl-1 pr-4 text-sm gap-2", logo: 32 },
    md: { box: "h-12 pl-1 pr-6 text-base gap-3", logo: 40 },
    // < sm: menos aire para que "Message me on WhatsApp" entre a 320 px
    lg: { box: "h-14 pl-2 pr-5 sm:pr-8 text-base md:text-lg gap-2 sm:gap-3", logo: 40 },
  }[size];
  const hideLabel = labelFrom === "sm" ? "hidden sm:inline" : labelFrom === "min400" ? "hidden min-[400px]:inline" : "";
  const iconOnly = labelFrom === "sm" ? "max-sm:pr-1" : labelFrom === "min400" ? "max-[399px]:pr-1" : "";

  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`liquid-cta inline-flex items-center justify-center whitespace-nowrap rounded-full font-semibold touch-manipulation ${sizes.box} ${iconOnly} ${className}`}
    >
      <Image
        src={WHATSAPP_LOGO}
        alt=""
        width={sizes.logo}
        height={sizes.logo}
        className="shrink-0 rounded-full shadow-[0_1px_4px_rgb(0_0_0/0.25)]"
        style={{ width: sizes.logo, height: sizes.logo }}
      />
      <span className={hideLabel}>{label}</span>
    </a>
  );
}

/* Botón secundario (anclas, sin WhatsApp): plano, de menor peso que el CTA. */
export function SecondaryLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a
      href={href}
      className={`fit-surface fit-focus inline-flex h-14 items-center justify-center rounded-full px-8 text-base font-medium text-fg transition-colors hover:border-cyan/50 hover:text-cyan touch-manipulation ${className}`}
    >
      {children}
    </a>
  );
}
