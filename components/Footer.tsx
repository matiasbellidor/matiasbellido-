"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import CVModal from "@/components/CVModal";
import ContactForm from "@/components/ContactForm";
import ContactNotice from "@/components/ContactNotice";
import FooterBMark from "@/components/footer/FooterBMark";
/* Logos importados (no "/logos/…" como texto): el link lleva una huella del
   contenido, así un logo nuevo con el mismo nombre se ve al toque */
import gmailLogo from "@/public/logos/gmail.png";
import linkedinLogo from "@/public/logos/linkedin-round.png";
import githubLogo from "@/public/logos/github.png";
import whatsappLogo from "@/public/logos/whatsapp-round.png";

/* Curva de easing premium (la misma del Hero) */
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const EMAIL = "rbellidomatias@gmail.com";

/* ══ Enlaces del pie · EDITÁ ACÁ ═══════════════════════════════════════════
   Único lugar del sitio con las redes. Para cambiar un destino se toca solo
   la constante; el resto del pie la lee. El mail sale de EMAIL (arriba). */
const GITHUB_URL = "https://github.com/matiasbellidor"; // GitHub (perfil)
const LINKEDIN_URL = "https://www.linkedin.com/in/matiasbellido"; // LinkedIn (perfil)
const WHATSAPP_URL = "https://wa.me/message/RRG5RHLSINR3M1"; // WhatsApp (link directo)
/* Página de Bellido Asesoramientos: HTML estático servido por un rewrite de
   next.config.js (public/bellido-asesoramientos/index.html). Por eso los links
   van con <a> y no con <Link>: Link intentaría precargarla como ruta de React
   y recibiría un 404 en cada visita. Los #ids son los de ese HTML. */
const BRAND_URL = "/bellido-asesoramientos";
const WHATSAPP_PHONE = "+54 9 11 6830 0606"; // número que se ve al pasar el mouse por WhatsApp
/* ═══════════════════════════════════════════════════════════════════════ */

/* ÍNDICE: mismo orden y ids que el menú del Header y que app/page.tsx.
   "bio" es el id real de la sección de Habilidades. */
const INDEX_LINKS = [
  { href: "#home", key: "home" },
  { href: "#servicios", key: "services" },
  { href: "#projects", key: "projects" },
  { href: "#experience", key: "experience" },
  { href: "#bio", key: "skills" },
  { href: "#contact", key: "contact" },
] as const;

/* Secciones de Bellido Asesoramientos (anidadas bajo su nombre en el ÍNDICE) */
const BRAND_LINKS = [
  { href: BRAND_URL, key: "home" },
  { href: `${BRAND_URL}#features`, key: "areas" },
  { href: `${BRAND_URL}#solutions`, key: "story" },
  { href: `${BRAND_URL}#cta`, key: "contact" },
  { href: "/fitness", key: "fitness" },
  { href: "/educativo", key: "education" },
] as const;

/* CONTACTO, en este orden de prioridad: LinkedIn, correo electrónico, Curriculum Vitae,
   GitHub, WhatsApp. Cada enlace lleva el PNG de su app, no un ícono genérico (GitHub un poco
   más grande: su círculo trae aire propio). El Curriculum Vitae no es un link: abre un modal.
   Los nombres de "email" y "cv" están en el diccionario (es/en); los demás son marcas. */
const CONTACT_LINKS = [
  { id: "linkedin", label: "LinkedIn", reveal: null, href: LINKEDIN_URL, logo: linkedinLogo, external: true, size: 18 },
  { id: "email", label: null, reveal: EMAIL, href: `mailto:${EMAIL}`, logo: gmailLogo, external: false, size: 18 },
  { id: "cv", label: null, reveal: null, href: null, logo: null, external: false, size: 18 },
  { id: "github", label: "GitHub", reveal: null, href: GITHUB_URL, logo: githubLogo, external: true, size: 20 },
  { id: "whatsapp", label: "WhatsApp", reveal: WHATSAPP_PHONE, href: WHATSAPP_URL, logo: whatsappLogo, external: true, size: 18 },
] as const;

/* Títulos de columna: chicos, en mayúsculas y con aire, como los del pie de Gestelt */
const columnTitle =
  "mb-3 flex h-8 items-start text-[10px] font-medium uppercase leading-[1.5] tracking-[0.28em] text-fg-muted sm:h-auto";
/* Todas las filas de links (índice, secciones de la marca, contacto) comparten
   estilo: livianas, y con un desplazamiento mínimo hacia la derecha solo con mouse */
const linkRow =
  "inline-flex min-h-10 items-center gap-2.5 text-[13px] text-fg-soft transition-[color,transform] duration-300 ease-out hover:text-cyan focus-visible:text-cyan focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-cyan motion-reduce:transition-none lg:min-h-8 can-hover:hover:translate-x-0.5";

/* "Contacto" dentro del ÍNDICE, destacado: píldora con el cyan de la marca, borde y un halo
   suave (formal, sin parpadeos), con una flecha que avanza al pasar el mouse. */
const indexHot =
  "group/hot mt-2 inline-flex min-h-10 items-center gap-2 rounded-full border border-cyan/45 bg-cyan/10 pl-4 pr-3 text-[13px] font-semibold text-cyan shadow-[0_0_20px_rgb(0_229_255/0.16)] transition-[background-color,box-shadow,transform] duration-300 ease-out hover:bg-cyan/20 hover:shadow-[0_0_28px_rgb(0_229_255/0.32)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan motion-reduce:transition-none lg:min-h-8 can-hover:hover:translate-x-0.5";
/* Línea separadora vertical entre columnas (escritorio): degradé cyan que se apaga en las puntas */
const vDivider =
  "w-px bg-gradient-to-b from-transparent via-cyan/45 to-transparent";

/* Al pasar el mouse (o enfocar), "Correo electrónico" y "WhatsApp" se transforman en el dato
   real: el nombre sube y se apaga, el dato sube desde abajo. Los dos textos comparten celda, así
   la fila ya mide lo del dato y no se mueve nada. Con "reducir movimiento" solo se funde. */
const swapOut =
  "col-start-1 row-start-1 transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-opacity group-focus-visible/row:opacity-0 group-focus-visible/row:-translate-y-1.5 can-hover:group-hover/row:opacity-0 can-hover:group-hover/row:-translate-y-1.5 motion-reduce:!translate-y-0";
const swapIn =
  "col-start-1 row-start-1 whitespace-nowrap opacity-0 translate-y-1.5 transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-opacity group-focus-visible/row:opacity-100 group-focus-visible/row:translate-y-0 can-hover:group-hover/row:opacity-100 can-hover:group-hover/row:translate-y-0 motion-reduce:!translate-y-0";

/* CONTACTO sin íconos a la vista: el logo de la app está oculto, a la derecha del nombre, y al
   pasar el mouse (solo con mouse) o enfocar con teclado gira una vuelta entera y aparece.
   Con "reducir movimiento" no gira: solo se desvanece. El lugar está reservado (18 px
   fijos), así que aparecer no mueve nada. */
const hoverLogo =
  "shrink-0 opacity-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [transform:rotateY(-360deg)_scale(0.3)] group-focus-visible/row:opacity-100 group-focus-visible/row:[transform:none] can-hover:group-hover/row:opacity-100 can-hover:group-hover/row:[transform:none] motion-reduce:duration-200 motion-reduce:[transform:none]";

export default function Footer() {
  const { t } = useLanguage();
  const reduced = !!useReducedMotion();
  const [cvOpen, setCvOpen] = useState(false);
  const closeCv = useCallback(() => setCvOpen(false), []);
  const f = t.footer;

  /* Stagger de entrada al hacer scroll hasta la sección:
     eyebrow → título → texto → formulario */
  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduced ? 0 : 0.12 },
    },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 28 }, // igual en servidor y cliente (hidratación); con "reducir movimiento" el corrimiento es instantáneo
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduced ? 0.3 : 0.7, ease: EASE, ...(reduced ? { y: { duration: 0 } } : null) },
    },
  };

  return (
    <footer id="contact" tabIndex={-1} className="scroll-mt-9 px-5 sm:px-6 md:px-16 py-16 border-t border-white/5 outline-none">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="max-w-4xl mx-auto text-center"
      >
        <motion.p
          variants={fadeUp}
          className="text-sm uppercase tracking-[0.3em] text-cyan mb-4"
        >
          {f.eyebrow}
        </motion.p>

        <motion.h2
          variants={fadeUp}
          className="font-display text-[clamp(2.25rem,9vw,4.5rem)] leading-tight font-bold gradient-text mb-6"
        >
          {f.title}
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="text-lg sm:text-xl text-fg-soft max-w-xl mx-auto mb-10 leading-relaxed"
        >
          {f.desc}
        </motion.p>

        {/* Formulario = CTA principal: arma el email en Gmail u Outlook */}
        <motion.div variants={fadeUp} className="max-w-2xl mx-auto">
          <ContactForm to={EMAIL} />
        </motion.div>
      </motion.div>

      {/* ── Cuerpo del pie, inspirado en el de Gestelt: una sola fila en escritorio
          (B en 3D con quién soy · ÍNDICE · BELLIDO ASESORAMIENTOS · CONTACTO) y
          apilado en tablet y mobile. Todo liviano: títulos chicos, links finos,
          sin números ni flechas. Divisor con degradé cyan (se ve en ambos
          temas) y barra inferior. Entra con el mismo fade-up. ── */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-40px" }}
        className="max-w-6xl mx-auto mt-12 sm:mt-14"
      >
        <div className="h-px bg-gradient-to-r from-transparent via-cyan/30 to-transparent" />

        {/* Escritorio (desde 1200 px: antes el título de Bellido Asesoramientos se parte en dos líneas): B · [ÍNDICE | BELLIDO ASESORAMIENTOS] · línea · CONTACTO.
            Debajo de 1200 px todo apilado y una línea horizontal antes del contacto. */}
        <div className="grid gap-10 pt-10 min-[1200px]:grid-cols-[240px_1fr_auto_260px] min-[1200px]:items-center min-[1200px]:gap-x-10 min-[1280px]:grid-cols-[260px_1fr_auto_270px] min-[1280px]:gap-x-12">
          {/* La B interactiva y quién soy (centrada debajo de 1200 px, a la izquierda en la fila) */}
          <div className="flex flex-col items-center text-center min-[1200px]:items-start min-[1200px]:text-left">
            <FooterBMark />
            <div>
              <p className="font-display text-[15px] font-semibold text-fg">Matías Rodrigo Bellido</p>
              <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.22em] text-cyan">{f.role}</p>
              <p className="mt-1 text-xs leading-relaxed text-fg-muted">{f.tagline}</p>
            </div>
          </div>

          {/* ÍNDICE del portfolio | línea | Bellido Asesoramientos con sus secciones */}
          <div className="mx-auto grid w-full max-w-md grid-cols-[1fr_auto_1fr] gap-x-5 min-[1200px]:mx-0 min-[1200px]:max-w-none min-[1200px]:gap-x-8">
            <nav aria-label={f.indexTitle} className="w-fit justify-self-center min-[1200px]:justify-self-start">
              <h3 className={columnTitle}>{f.indexTitle}</h3>
              <ul>
                {INDEX_LINKS.map(({ href, key }) => (
                  <li key={href}>
                    {key === "contact" ? (
                      <a href={href} className={indexHot}>
                        {t.nav[key]}
                        <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 motion-reduce:transition-none can-hover:group-hover/hot:translate-x-0.5" />
                      </a>
                    ) : (
                      <a href={href} className={linkRow}>
                        {t.nav[key]}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            <span aria-hidden="true" className={`${vDivider} self-stretch min-[1200px]:h-60 min-[1200px]:self-center`} />

            <nav aria-label={f.brand.title} className="w-fit justify-self-center min-[1200px]:justify-self-start">
              <h3 className={columnTitle}>
                <a
                  href={BRAND_URL}
                  className="-my-1.5 py-1.5 transition-colors duration-300 hover:text-cyan focus-visible:text-cyan focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-cyan"
                >
                  {f.brand.title}
                </a>
              </h3>
              <ul>
                {BRAND_LINKS.map(({ href, key }) => (
                  <li key={href}>
                    <a href={href} className={linkRow}>
                      {f.brand[key]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Línea entre BELLIDO ASESORAMIENTOS y CONTACTO: vertical en escritorio, horizontal debajo */}
          <span aria-hidden="true" className={`${vDivider} hidden h-60 self-center min-[1200px]:block`} />
          <span aria-hidden="true" className="mx-auto h-px w-full max-w-md bg-gradient-to-r from-transparent via-cyan/45 to-transparent min-[1200px]:hidden" />

          {/* CONTACTO, resaltado: panel con el cyan de la marca, título en cyan, una frase que
              dice que acá está todo el contacto y un punteo (viñetas a la izquierda). id para
              que el aviso lateral sepa cuándo ya se ve. */}
          <div
            id="contact-panel"
            className="mx-auto w-full max-w-md rounded-2xl border border-cyan/30 bg-gradient-to-b from-cyan/[0.08] to-cyan/[0.02] p-5 shadow-[0_0_44px_-20px_rgb(0_229_255/0.5)] min-[1200px]:mx-0 min-[1200px]:max-w-none"
          >
            <h3 className="text-center text-[11px] font-semibold uppercase tracking-[0.28em] text-cyan min-[1200px]:text-left">{f.contactTitle}</h3>
            <p className="mb-3 mt-1 text-center text-xs text-fg-muted min-[1200px]:text-left">{f.contactNote}</p>
            <ul className="mx-auto grid w-fit grid-cols-1 gap-x-8 min-[1200px]:mx-0 min-[1200px]:w-auto min-[1200px]:gap-x-0">
              {CONTACT_LINKS.map(({ id, label, reveal, href, logo: src, external, size }) => {
                const text = id === "email" ? f.contactLabels.email : id === "cv" ? f.contactLabels.cv : label;
                const word = reveal ? (
                  <span className="inline-grid">
                    <span className={swapOut}>{text}</span>
                    <span aria-hidden="true" className={swapIn}>{reveal}</span>
                  </span>
                ) : (
                  text
                );
                const dot = (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan transition-transform duration-300 motion-reduce:transition-none can-hover:group-hover/row:scale-150"
                  />
                );
                return (
                  <li key={id}>
                    {href === null || src === null ? (
                      /* Abre el Curriculum Vitae en un modal, sin salir de la página. No es una app:
                         lleva el ícono de documento en un círculo lleno del color de acción */
                      <button
                        type="button"
                        onClick={() => setCvOpen(true)}
                        aria-haspopup="dialog"
                        className={`${linkRow} group/row touch-manipulation`}
                      >
                        {dot}
                        {word}
                        <span aria-hidden="true" className="inline-grid h-[18px] w-[18px] shrink-0 [perspective:240px]">
                          <span className={`grid place-items-center rounded-full bg-electric ${hoverLogo}`}>
                            <FileText className="h-2.5 w-2.5 text-white" />
                          </span>
                        </span>
                      </button>
                    ) : (
                      <a
                        href={href}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className={`${linkRow} group/row`}
                      >
                        {dot}
                        {word}
                        {external && <span className="sr-only">{f.form.newTab}</span>}
                        <span aria-hidden="true" className="inline-grid shrink-0 [perspective:240px]" style={{ width: size, height: size }}>
                          <Image src={src} alt="" width={size} height={size} className={`rounded-full object-contain ${hoverLogo}`} style={{ width: size, height: size }} />
                        </span>
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="mt-10 h-px bg-gradient-to-r from-transparent via-cyan/20 to-transparent" />
        <div className="flex flex-col items-center gap-1 pt-4 text-center text-[11px] text-fg-muted min-[1200px]:flex-row min-[1200px]:justify-between min-[1200px]:text-left">
          <p>{f.rights}</p>
          <p className="min-[1200px]:text-right">{f.bottomBrand}</p>
        </div>
      </motion.div>

      <ContactNotice href={LINKEDIN_URL} suppressed={cvOpen} />
      <CVModal open={cvOpen} onClose={closeCv} />
    </footer>
  );
}
