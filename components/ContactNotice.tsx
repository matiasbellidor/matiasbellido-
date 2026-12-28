"use client";

import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { useLanguage } from "@/context/copy/portfolio";
/* Ícono actual de la App Store, transparente: sin círculo blanco (regla de Matías para logos de apps) */
import linkedinLogo from "@/public/logos/linkedin-app.png";

/* Deslizar para cerrar, como una notificación del celular. Con el dedo apoyado la tarjeta ES el dedo (1:1, sin
   transición); hacia la izquierda se resiste (ELASTIC). Al soltar se cierra si pasó el 40 % del ancho o si iba
   rápido hacia la derecha (FLICK, px/ms, medido en los últimos movimientos); si no, vuelve rápido. */
const ELASTIC = 0.2;
const FLICK = 0.45;
const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";
type Drag = { id: number; x0: number; y0: number; base: number; w: number; axis: "x" | "y" | null; x: number; t: number; v: number };

/* Aviso al llegar a la sección de contacto: LinkedIn como otra vía de contacto. Formal y discreto (pedido de
   Matías, 2026-12-28): sin emoji ni botón lleno; título, una línea, una pill de borde fino con el logo de LinkedIn.
   Se cierra hasta la próxima carga con la ✕ o deslizándolo a la derecha; no guarda nada en localStorage. Tarjeta
   fija abajo a la derecha (de borde a borde en el celular).
   Aparece cuando el pie (#contact) entra en la parte de arriba de la pantalla; se corre cuando ya se ve el bloque
   de contacto completo (#contact-panel), donde es redundante, y vuelve al subir; se esconde con el modal del CV
   abierto. Visible solo con el estado "on": invisible lo saca del orden de tabulación. */
export default function ContactNotice({ href, suppressed }: { href: string; suppressed: boolean }) {
  const { t } = useLanguage();
  const n = t.footer.notice;
  const [inSection, setInSection] = useState(false);
  const [panelSeen, setPanelSeen] = useState(false);
  const [closed, setClosed] = useState(false);
  const [mounted, setMounted] = useState(false); // no existe en el DOM hasta que se llega al pie
  const [ready, setReady] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);
  /* Hubo arrastre: el clic que llega al soltar no abre LinkedIn */
  const dragged = useRef(false);

  useEffect(() => {
    const footer = document.getElementById("contact");
    if (!footer) return;
    const panel = document.getElementById("contact-panel");
    /* -40 % abajo: cuenta como "llegó" cuando el borde de arriba del pie pasó el 60 % de la pantalla */
    const ioSection = new IntersectionObserver(([e]) => setInSection(e.isIntersecting), { rootMargin: "0px 0px -40% 0px" });
    ioSection.observe(footer);
    const ioPanel = panel ? new IntersectionObserver(([e]) => setPanelSeen(e.isIntersecting), { threshold: 0.6 }) : null;
    if (panel) ioPanel?.observe(panel);
    return () => {
      ioSection.disconnect();
      ioPanel?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (inSection && !mounted) setMounted(true);
  }, [inSection, mounted]);
  /* un cuadro después de montarse, así la entrada anima */
  useEffect(() => {
    if (!mounted) return;
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, [mounted]);

  const on = ready && inSection && !panelSeen && !closed && !suppressed;
  if (!mounted) return null;

  const close = () => {
    /* El aviso se esconde: si el foco estaba adentro no puede quedar ahí (se pierde) */
    const hadFocus = cardRef.current?.contains(document.activeElement);
    setClosed(true);
    if (hadFocus) document.getElementById("contact")?.focus({ preventScroll: true });
  };

  /* Posición y opacidad escritas directo en la tarjeta: nada de estado de React en cada movimiento */
  const place = (el: HTMLElement, x: number, w: number) => {
    el.style.transform = x ? `translateX(${x}px)` : "";
    el.style.opacity = x > 0 ? String(Math.max(0, 1 - x / (w * 1.1))) : "";
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    // isPrimary: un segundo dedo no toma la tarjeta; la ✕ hace lo suyo
    if (!el || drag.current || !e.isPrimary || e.button !== 0 || (e.target as Element).closest("button")) return;
    dragged.current = false;
    // Si estaba volviendo a su lugar, se la agarra donde está (interrumpible)
    const tf = getComputedStyle(el).transform;
    const base = tf && tf !== "none" ? new DOMMatrixReadOnly(tf).m41 : 0;
    el.style.transition = "none";
    place(el, base, el.offsetWidth);
    drag.current = { id: e.pointerId, x0: e.clientX, y0: e.clientY, base, w: el.offsetWidth, axis: null, x: base, t: e.timeStamp, v: 0 };
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const el = cardRef.current;
    if (!d || !el || e.pointerId !== d.id) return;
    const dx = e.clientX - d.x0;
    if (!d.axis) {
      if (Math.hypot(dx, e.clientY - d.y0) < 6) return;
      d.axis = Math.abs(dx) > Math.abs(e.clientY - d.y0) ? "x" : "y";
      // Vertical: es scroll de la página, no un arrastre
      if (d.axis === "y") {
        drag.current = null;
        if (d.base) snapBack(el);
        return;
      }
      el.setPointerCapture(e.pointerId);
      dragged.current = true;
    }
    const raw = d.base + dx;
    const x = raw >= 0 ? raw : raw * ELASTIC;
    const dt = e.timeStamp - d.t;
    if (dt > 0) d.v = 0.8 * ((x - d.x) / dt) + 0.2 * d.v;
    d.x = x;
    d.t = e.timeStamp;
    place(el, x, d.w);
  };

  const snapBack = (el: HTMLElement) => {
    el.style.transition = `transform 220ms ${EASE_OUT}, opacity 220ms ${EASE_OUT}`;
    place(el, 0, 1);
  };

  const onPointerEnd = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const el = cardRef.current;
    if (!d || !el || e.pointerId !== d.id) return;
    drag.current = null;
    if (d.axis !== "x") {
      if (d.base) snapBack(el);
      return;
    }
    // Si el dedo se quedó quieto antes de soltar, ya no hay envión
    const v = e.timeStamp - d.t > 80 ? 0 : d.v;
    if (e.type === "pointerup" && (d.x > d.w * 0.4 || (v > FLICK && d.x > 0))) {
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      // Sale con el envión que traía: más rápido cuanto más rápido iba (entre 140 y 260 ms)
      const ms = reduced ? 150 : Math.round(Math.min(260, Math.max(140, (d.w + 24 - d.x) / Math.max(v, 1.2))));
      el.style.transition = `transform ${ms}ms ${EASE_OUT}, opacity ${ms}ms ${EASE_OUT}`;
      if (!reduced) el.style.transform = `translateX(${d.w + 24}px)`;
      el.style.opacity = "0";
      window.setTimeout(close, ms);
    } else {
      snapBack(el);
    }
  };

  const onClickCapture = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (!dragged.current) return;
    dragged.current = false;
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <aside
      aria-label={n.label}
      data-on={on}
      className="notice fixed bottom-[calc(0.75rem+env(safe-area-inset-bottom))] left-3 right-3 z-40 pointer-events-none invisible translate-y-2 opacity-0 [transition:opacity_.3s_ease,transform_.45s_cubic-bezier(.22,1,.36,1),visibility_0s_linear_.45s] data-[on=true]:pointer-events-auto data-[on=true]:visible data-[on=true]:translate-y-0 data-[on=true]:opacity-100 data-[on=true]:[transition:opacity_.35s_ease,transform_.5s_cubic-bezier(.22,1,.36,1),visibility_0s] motion-reduce:[transition:none] motion-reduce:data-[on=true]:[transition:none] sm:left-auto sm:right-5 sm:bottom-5 sm:w-[320px]"
    >
      {/* touch-pan-y: el desplazamiento vertical sigue siendo scroll; el horizontal es para deslizar. Con mouse, la
         mano abierta avisa que se puede mover (como en los carruseles) y se cierra al arrastrar; el link y la ✕
         siguen con su puntero. */}
      <div
        ref={cardRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onClickCapture={onClickCapture}
        className="relative cursor-grab touch-pan-y select-none active:cursor-grabbing rounded-xl border border-[var(--glass-border)] bg-[var(--bg)] p-4 pr-11 shadow-[0_8px_28px_rgb(0_0_0/0.16)] dark:shadow-[0_10px_32px_rgb(0_0_0/0.4)]"
      >
        <p className="text-sm font-semibold leading-tight tracking-tight text-fg">{n.title}</p>
        <p className="mt-1 text-[13px] leading-snug text-fg-soft">{n.text}</p>
        {/* Pill simétrica de borde fino: logo a la izquierda y un hueco del mismo ancho a la derecha, así el texto
           queda centrado. El logo va tal cual, sin círculo ni borde blanco. */}
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          draggable={false}
          className="mt-3 inline-flex h-9 items-center gap-1.5 rounded-full border border-cyan/25 px-1.5 text-[13px] font-medium text-fg transition-[border-color,background-color,transform] duration-200 can-hover:hover:border-cyan/40 can-hover:hover:bg-cyan/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan active:scale-[0.97] motion-reduce:transition-none"
        >
          <Image src={linkedinLogo} alt="" width={22} height={22} draggable={false} className="h-[22px] w-[22px] shrink-0 object-contain" />
          <span className="px-1 whitespace-nowrap">{n.cta}</span>
          <span aria-hidden="true" className="w-[22px] shrink-0" />
          <span className="sr-only">{t.footer.form.newTab}</span>
        </a>
        <button
          type="button"
          onClick={close}
          aria-label={n.close}
          className="absolute right-1 top-1 grid h-10 w-10 touch-manipulation place-items-center rounded-full text-fg-muted transition-colors can-hover:hover:bg-cyan/10 can-hover:hover:text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan"
        >
          <X aria-hidden="true" className="h-3.5 w-3.5" />
        </button>
      </div>
    </aside>
  );
}
