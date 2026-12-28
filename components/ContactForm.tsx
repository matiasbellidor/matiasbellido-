"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, Copy } from "lucide-react";
import Image from "next/image";
import { useLanguage } from "@/context/copy/portfolio";
import { subscribeContactReason, type ContactReason } from "@/lib/contact";
/* Importados (no "/logos/…" como texto): el link lleva una huella del contenido, así un logo nuevo con el mismo
   nombre se ve al toque */
import gmailLogo from "@/public/logos/gmail.png";
import outlookLogo from "@/public/logos/outlook.png";

/* Formulario de contacto sin backend: arma la URL de "redactar" de Gmail u
   Outlook con destinatario, asunto y cuerpo, y la persona solo toca "Enviar". */

/* Cada proveedor con el logo actual de su app (el ícono de la App Store) */
const PROVIDERS = {
  gmail: {
    label: "Gmail",
    logo: gmailLogo,
    composeUrl: (to: string, subject: string, body: string) =>
      `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`,
  },
  outlook: {
    label: "Outlook",
    logo: outlookLogo,
    composeUrl: (to: string, subject: string, body: string) =>
      `https://outlook.office.com/mail/deeplink/compose?to=${to}&subject=${subject}&body=${body}`,
  },
};

type Provider = keyof typeof PROVIDERS;

const REASONS: ContactReason[] = ["job", "project", "event"];

/* Mismos inputs que el modal de Symbiosis. El radio va aparte: rounded-full en los de una línea, rounded-2xl en el
   textarea. */
const fieldClass =
  "w-full px-4 py-3 bg-white/5 border border-cyan/20 text-base text-fg placeholder:text-fg-faint focus:outline-none focus:border-cyan/60 transition-colors";
const labelClass = "block text-xs uppercase tracking-wider text-fg-muted mb-2 pl-4";

export default function ContactForm({ to }: { to: string }) {
  const { t } = useLanguage();
  const f = t.footer.form;
  const [provider, setProvider] = useState<Provider>("gmail");
  /* Sin motivo elegido el mail sale con el asunto general; la barra del Hero puede dejar uno elegido */
  const [reason, setReason] = useState<ContactReason | null>(null);
  useEffect(() => subscribeContactReason(setReason), []);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [opened, setOpened] = useState(false);
  const [copied, setCopied] = useState(false);

  /* Copiar el email de Matías: botón chico en la esquina del recuadro */
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(to);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* el navegador bloqueó el portapapeles: no se rompe nada */
    }
  };
  const openedTimer = useRef<ReturnType<typeof setTimeout>>();

  const providerLabel = PROVIDERS[provider].label;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const chosen = reason ? f.reasons[reason] : null;
    const subject = encodeURIComponent(chosen ? chosen.subject : f.subject);
    const lines = [f.greeting, "", ...(chosen ? [chosen.intro, ""] : []), message.trim(), "", `${f.emailLine} ${email.trim()}`];
    if (name.trim()) lines.push("", `- ${name.trim()}`);
    const body = encodeURIComponent(lines.join("\n"));
    const url = PROVIDERS[provider].composeUrl(encodeURIComponent(to), subject, body);

    const win = window.open(url, "_blank");
    if (win) win.opener = null; // la pestaña nueva no puede tocar esta página
    else window.location.href = url; // ventanas emergentes bloqueadas: se abre acá mismo

    setOpened(true);
    clearTimeout(openedTimer.current);
    openedTimer.current = setTimeout(() => setOpened(false), 5000);
  };

  return (
    <form onSubmit={handleSubmit} className="relative glass rounded-2xl p-5 sm:p-8 text-left space-y-5">
      {/* Motivo opcional: tres píldoras que se prenden y se apagan (aria-pressed), en un renglón y del mismo ancho
         (flex-1), como una fila del formulario. Tocar la elegida la apaga y el mail vuelve al asunto general. Borde
         fino y la elegida rellena con el acento, como el chip de Gmail. Una palabra por píldora: con las frases
         completas no entraban en un renglón ni en la compu (606 px de ancho); el título "Motivo" y el placeholder
         de cada una dan el contexto. La tarjeta del Hero deja una elegida ("Soy reclutador" → job, "Quiero ayuda
         en un proyecto" → project). 36 px de alto, y el ::after suma 4 px arriba y abajo para el dedo (44 px). En
         celulares de 320 px, 13 px de letra y menos aire para que entren las tres. pr: no pisa el botón de copiar
         de la esquina. */}
      <div>
        <p id="contact-reason" className={`${labelClass} pr-8`}>{f.reasonLabel}</p>
        <div role="group" aria-labelledby="contact-reason" className="flex gap-1.5 min-[360px]:gap-2">
          {REASONS.map((key) => {
            const on = reason === key;
            return (
              <button
                key={key}
                id={`contact-reason-${key}`}
                type="button"
                aria-pressed={on}
                onClick={() => setReason(on ? null : key)}
                className={`relative inline-flex flex-1 min-h-9 items-center justify-center whitespace-nowrap rounded-full border px-2.5 min-[360px]:px-3.5 py-1.5 text-[13px] min-[360px]:text-sm font-medium leading-snug touch-manipulation transition-[background-color,border-color,color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/70 after:absolute after:inset-x-0 after:-inset-y-1 after:content-[''] ${on ? "border-cyan/50 bg-cyan/15 text-cyan" : "border-cyan/20 text-fg-soft can-hover:hover:border-cyan/45 can-hover:hover:text-fg"}`}
              >
                {f.reasons[key].label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-4">
        <div>
          <label htmlFor="contact-name" className={labelClass}>{f.nameLabel}</label>
          <input
            id="contact-name"
            type="text"
            name="name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={f.namePlaceholder}
            className={`${fieldClass} rounded-full`}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClass}>{f.emailLabel}</label>
          <input
            id="contact-email"
            type="email"
            name="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={f.emailPlaceholder}
            className={`${fieldClass} rounded-full`}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className={labelClass}>{f.messageLabel}</label>
        {/* maxLength: el texto viaja en la URL de redacción, que tiene un tope */}
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          maxLength={2000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={reason ? f.reasons[reason].placeholder : f.messagePlaceholder}
          className={`${fieldClass} rounded-2xl resize-none block`}
        />
      </div>

      {/* Selector de proveedor (radios nativos con forma de pill, con flechas del teclado) + botón: apilados en
         mobile, en una fila desde sm, ambos de 50 px. El activo usa el chip cyan del sitio para que el único botón
         lleno sea el de enviar. Pills simétricas como las del footer: logo en un círculo blanco, nombre centrado y
         un hueco del ancho del círculo a la derecha. */}
      <div>
        <p id="contact-provider" className={labelClass}>{f.providerLabel}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div role="radiogroup" aria-labelledby="contact-provider" className="grid grid-cols-2 gap-1 p-1 rounded-full bg-white/5 border border-cyan/20">
            {(Object.keys(PROVIDERS) as Provider[]).map((key) => (
              <label key={key} className="cursor-pointer">
                <input
                  type="radio"
                  name="provider"
                  value={key}
                  checked={provider === key}
                  onChange={() => setProvider(key)}
                  className="peer sr-only"
                />
                <span className="flex h-10 items-center px-1.5 rounded-full text-sm font-semibold text-fg-soft hover:text-cyan transition-all peer-checked:bg-cyan/15 peer-checked:text-cyan peer-checked:ring-1 peer-checked:ring-cyan/50 peer-focus-visible:ring-2 peer-focus-visible:ring-cyan/70">
                  <Image src={PROVIDERS[key].logo} alt="" width={28} height={28} className="h-7 w-7 shrink-0 rounded-full shadow-[0_1px_4px_rgb(0_0_0/0.25)]" />
                  <span className="flex-1 text-center whitespace-nowrap">{PROVIDERS[key].label}</span>
                  <span aria-hidden="true" className="w-7 shrink" />
                </span>
              </label>
            ))}
          </div>

          {/* Mismo patrón, con el logo del proveedor elegido */}
          <button
            type="submit"
            className="w-full h-[50px] px-[6px] rounded-full border border-transparent bg-electric text-white font-medium hover:shadow-glow transition-all flex items-center touch-manipulation"
          >
            <Image src={PROVIDERS[provider].logo} alt="" width={36} height={36} className="h-9 w-9 shrink-0 rounded-full shadow-[0_1px_4px_rgb(0_0_0/0.25)]" />
            <span className="flex-1 text-center whitespace-nowrap">{f.submit.replace("{provider}", providerLabel)}</span>
            <span aria-hidden="true" className="w-9 shrink" />
          </button>
        </div>
      </div>

      <p aria-live="polite" className={`text-center text-xs leading-relaxed ${opened ? "text-cyan" : "text-fg-muted"}`}>
        {(opened ? f.opened : f.hint).replace("{provider}", providerLabel)}
      </p>
      {/* Minimalista: solo el ícono, en la esquina; la zona táctil de 44 px es el ::after.
          Va al final y con !mt-0: el space-y del formulario no le suma margen ni empuja a los demás. */}
      <button
        type="button"
        onClick={copyEmail}
        aria-label={copied ? f.copied : f.copyEmail}
        title={copied ? f.copied : f.copyEmail}
        className="!mt-0 !min-h-0 absolute right-2.5 top-2.5 sm:right-3.5 sm:top-3.5 grid h-7 w-7 place-items-center rounded-full text-fg-muted transition-colors hover:text-cyan hover:bg-cyan/10 after:absolute after:-inset-2 after:content-[''] touch-manipulation"
      >
        {copied ? <Check className="w-3.5 h-3.5 text-cyan" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
      </button>
    </form>
  );
}
