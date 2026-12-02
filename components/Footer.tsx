"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { FileText } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import CVModal from "@/components/CVModal";
import ContactForm from "@/components/ContactForm";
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

/* CONTACTO, en este orden de prioridad: LinkedIn, Mail, CV, GitHub, WhatsApp.
   Cada enlace lleva el PNG de su app, no un ícono genérico (GitHub un poco más
   grande: su círculo trae aire propio). El CV no es un link: abre un modal. */
const CONTACT_LINKS = [
  { label: "LinkedIn", href: LINKEDIN_URL, logo: linkedinLogo, external: true, size: 18 },
  { label: "Mail", href: `mailto:${EMAIL}`, logo: gmailLogo, external: false, size: 18 },
  { label: "CV", href: null, logo: null, external: false, size: 18 },
  { label: "GitHub", href: GITHUB_URL, logo: githubLogo, external: true, size: 20 },
  { label: "WhatsApp", href: WHATSAPP_URL, logo: whatsappLogo, external: true, size: 18 },
] as const;

/* Títulos de columna: chicos, en mayúsculas y con aire, como los del pie de Gestelt */
const columnTitle =
  "mb-3 flex h-8 items-start text-[10px] font-medium uppercase leading-[1.5] tracking-[0.28em] text-fg-muted sm:h-auto";
/* Todas las filas de links (índice, secciones de la marca, contacto) comparten
   estilo: livianas, y con un desplazamiento mínimo hacia la derecha solo con mouse */
const linkRow =
  "inline-flex min-h-10 items-center gap-2.5 text-[13px] text-fg-soft transition-[color,transform] duration-300 ease-out hover:text-cyan focus-visible:text-cyan focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-cyan motion-reduce:transition-none lg:min-h-8 can-hover:hover:translate-x-0.5";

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
    hidden: { opacity: 0, y: reduced ? 0 : 28 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduced ? 0.3 : 0.7, ease: EASE },
    },
  };

  return (
    <footer id="contact" className="px-5 sm:px-6 md:px-16 py-16 border-t border-white/5">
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

        <div className="grid gap-10 pt-10 lg:grid-cols-[270px_1fr_130px] lg:gap-x-14">
          {/* La B interactiva y quién soy */}
          <div>
            <FooterBMark />
            <div>
              <p className="font-display text-[15px] font-semibold text-fg">Matías Rodrigo Bellido</p>
              <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.22em] text-cyan">{f.role}</p>
              <p className="mt-1 text-xs leading-relaxed text-fg-muted">{f.tagline}</p>
            </div>
          </div>

          {/* ÍNDICE del portfolio y, al lado, Bellido Asesoramientos con sus secciones */}
          <div className="grid grid-cols-2 gap-x-6 lg:self-start lg:pt-6">
            <nav aria-label={f.indexTitle}>
              <h3 className={columnTitle}>{f.indexTitle}</h3>
              <ul>
                {INDEX_LINKS.map(({ href, key }) => (
                  <li key={href}>
                    <a href={href} className={linkRow}>
                      {t.nav[key]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label={f.brand.title}>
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

          {/* CONTACTO */}
          <div className="lg:self-start lg:pt-6">
            <h3 className={columnTitle}>{f.contactTitle}</h3>
            <ul className="grid grid-cols-2 gap-x-6 sm:flex sm:flex-wrap sm:gap-x-8 lg:grid lg:grid-cols-1 lg:gap-x-0">
              {CONTACT_LINKS.map(({ label, href, logo: src, external, size }) => (
                <li key={label}>
                  {href === null || src === null ? (
                    /* Abre el CV en un modal, sin salir de la página. No es una app:
                       lleva el ícono de documento en un círculo lleno del color de acción */
                    <button
                      type="button"
                      onClick={() => setCvOpen(true)}
                      aria-label="CV (Curriculum Vitae)"
                      aria-haspopup="dialog"
                      className={`${linkRow} group/row touch-manipulation`}
                    >
                      {label}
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
                      {label}
                      {external && <span className="sr-only">{f.form.newTab}</span>}
                      <span aria-hidden="true" className="inline-grid shrink-0 [perspective:240px]" style={{ width: size, height: size }}>
                        <Image src={src} alt="" width={size} height={size} className={`rounded-full object-contain ${hoverLogo}`} style={{ width: size, height: size }} />
                      </span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="mt-10 h-px bg-gradient-to-r from-transparent via-cyan/20 to-transparent" />
        <div className="flex flex-col gap-1 pt-4 text-[11px] text-fg-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{f.rights}</p>
          <p className="sm:text-right">{f.bottomBrand}</p>
        </div>
      </motion.div>

      <CVModal open={cvOpen} onClose={closeCv} />
    </footer>
  );
}
