"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
/* Emoji de Apple literal al tema (apretón de manos = conectar) y el PNG de la app */
import handshake from "@/public/fitness/emojis/handshake.png";
import linkedinLogo from "@/public/logos/linkedin.png";

/* Aviso lateral al llegar a la sección de contacto: "también podés contactarme
   por LinkedIn". Es el mismo patrón del aviso de Palacio Macro (receta
   receta-pedido-recomendacion-linkedin del vault): tarjeta fija abajo a la
   derecha (en el celular, de borde a borde), emoji con una animación corta,
   botón azul de LinkedIn con el PNG de su logo y una ✕ que lo cierra hasta la
   próxima carga. No se guarda nada en localStorage.

   - Aparece cuando el pie (#contact) entra en la parte de arriba de la pantalla.
   - Se corre solo cuando ya se ve el bloque de contacto completo (#contact-panel),
     que trae LinkedIn: ahí es redundante y tapaba la columna. Vuelve al subir.
   - Se esconde con el modal del CV abierto.
   - Visible solo con el estado "on": invisible lo saca del orden de tabulación. */
export default function ContactNotice({ href, suppressed }: { href: string; suppressed: boolean }) {
  const { t } = useLanguage();
  const n = t.footer.notice;
  const [inSection, setInSection] = useState(false);
  const [panelSeen, setPanelSeen] = useState(false);
  const [closed, setClosed] = useState(false);
  const [mounted, setMounted] = useState(false); // no existe en el DOM hasta que se llega al pie
  const [ready, setReady] = useState(false);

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
    setClosed(true);
    /* El botón se esconde: el foco no puede quedar en él (se pierde) */
    document.getElementById("contact")?.focus({ preventScroll: true });
  };

  return (
    <aside
      aria-label={n.label}
      data-on={on}
      className="notice fixed bottom-[calc(0.75rem+env(safe-area-inset-bottom))] left-3 right-3 z-40 pointer-events-none invisible translate-y-4 opacity-0 [transition:opacity_.3s_ease,transform_.45s_cubic-bezier(.22,1,.36,1),visibility_0s_linear_.45s] data-[on=true]:pointer-events-auto data-[on=true]:visible data-[on=true]:translate-y-0 data-[on=true]:opacity-100 data-[on=true]:[transition:opacity_.35s_ease,transform_.5s_cubic-bezier(.22,1,.36,1),visibility_0s] motion-reduce:[transition:none] motion-reduce:data-[on=true]:[transition:none] sm:left-auto sm:right-5 sm:bottom-5 sm:w-[360px]"
    >
      <div className="relative flex items-start gap-3 rounded-2xl border border-cyan/30 bg-[var(--bg)] p-4 pr-11 shadow-[0_14px_44px_rgb(0_0_0/0.45)]">
        <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center">
          <Image src={handshake} alt="" width={40} height={40} className="notice-emoji h-10 w-10 object-contain" />
        </span>
        <div className="min-w-0">
          <p className="text-[15px] font-semibold leading-tight text-fg">{n.title}</p>
          <p className="mt-1 text-sm leading-snug text-fg-soft">{n.text}</p>
          {/* Pill simétrica: logo a la izquierda y un hueco del mismo ancho a la derecha,
              así el texto queda centrado. El logo va tal cual, sin círculo ni borde blanco. */}
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex h-10 items-center gap-2 rounded-full bg-[#0A66C2] px-2 text-sm font-semibold text-white transition-[filter,transform] duration-200 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan active:scale-[0.97] motion-reduce:transition-none"
          >
            <Image src={linkedinLogo} alt="" width={26} height={26} className="h-[26px] w-[26px] shrink-0 object-contain drop-shadow-[0_1px_2px_rgb(0_0_0/0.45)]" />
            <span className="px-1 whitespace-nowrap">{n.cta}</span>
            <span aria-hidden="true" className="w-[26px] shrink-0" />
            <span className="sr-only">{t.footer.form.newTab}</span>
          </a>
        </div>
        <button
          type="button"
          onClick={close}
          aria-label={n.close}
          className="absolute right-1.5 top-1.5 grid h-10 w-10 touch-manipulation place-items-center rounded-full text-fg-muted transition-colors hover:bg-cyan/10 hover:text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan"
        >
          <X aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>
    </aside>
  );
}
