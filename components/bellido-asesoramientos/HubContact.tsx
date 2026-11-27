"use client";

import { useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent as ReactPointerEvent } from "react";
import Image, { type StaticImageData } from "next/image";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type PanInfo } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Magnetic, { useHasFinePointer } from "@/components/Magnetic";
import { useLanguage } from "@/context/LanguageContext";
import { useGmailLink, whatsappUrl } from "@/components/fitness/shared";
import { LINKEDIN_URL } from "@/components/educativo/data";
/* Logos de las apps tal cual, sin círculo ni fondo blanco (regla de Matías) */
import whatsappLogo from "@/public/logos/whatsapp-round.png";
import gmailLogo from "@/public/educativo/gmail.png";
import linkedinLogo from "@/public/educativo/linkedin.png";
/* La foto completa, sin recortes (la misma de /educativo) */
import profilePhoto from "@/public/projects/Imagenes/profile.webp";
/* La portada de la tarjeta: el logo de Bellido Asesoramientos del portfolio */
import bannerImage from "@/public/projects/Imagenes/bellido_asesoramientos_vf.png";
import { SectionLabel, useReveal } from "./shared";

const EMAIL = "rbellidomatias@gmail.com";

type Pill = {
  key: string;
  label: string;
  logo: StaticImageData;
  href: string;
  primary?: boolean;
  target?: string;
  rel?: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
};

const clamp = (v: number) => Math.max(-1, Math.min(1, v));

/* 05 · Contacto. En escritorio, el titular y el texto a la izquierda y la
   tarjeta a la derecha (sin columna vacía); en celular y tablet, uno debajo
   del otro. El titular sube palabra por palabra al entrar (CSS, .hub-words)
   y se desliza un poco con el scroll. */
export default function HubContact() {
  const { t } = useLanguage();
  const c = t.hub.contact;
  const gmail = useGmailLink(EMAIL);
  const ref = useRef<HTMLElement>(null);
  const still = useRef(false);
  still.current = !!useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  /* Arranca en 0 (igual en el servidor y en el cliente, con o sin "reducir
     movimiento") y se corre un poco a la izquierda al llegar al final */
  const drift = useTransform(scrollYProgress, (v) => `${still.current ? 0 : -v * 3}%`);
  const words = c.title.split(" ");
  const titleRef = useReveal<HTMLHeadingElement>();

  const pills: Pill[] = [
    { key: "whatsapp", label: c.whatsapp, logo: whatsappLogo, href: whatsappUrl(t.hub.whatsappMessage), primary: true, target: "_blank", rel: "noopener noreferrer" },
    { key: "linkedin", label: c.linkedin, logo: linkedinLogo, href: LINKEDIN_URL, target: "_blank", rel: "noopener noreferrer" },
    { key: "email", label: c.email, logo: gmailLogo, ...gmail },
  ];

  return (
    <section id="contacto" ref={ref} className="relative overflow-hidden px-4 pb-16 pt-24 sm:px-6 md:px-16 md:pt-32">
      <div className="mx-auto max-w-6xl">
        <SectionLabel n="05" label={c.eyebrow} />
        <div className="mt-8 grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16">
          <div className="min-w-0">
            <motion.h2
              ref={titleRef}
              style={{ x: drift }}
              className="hub-words font-hub text-[clamp(2.5rem,9vw,8rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-fg lg:text-[clamp(3.25rem,5.2vw,5.5rem)]"
            >
              {words.map((word, i) => (
                <span key={`${word}-${i}`}>
                  {i > 0 && " "}
                  <span className="hub-word">
                    <span style={{ "--i": i } as CSSProperties}>{word}</span>
                  </span>
                </span>
              ))}
            </motion.h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-fg-soft md:mt-8 md:text-lg">{c.lead}</p>
          </div>
          <ContactCard person={c.person} role={c.role} newTab={c.newTab} pills={pills} />
        </div>
      </div>
    </section>
  );
}

/* Tarjeta de perfil, como la de LinkedIn: portada con el logo de la empresa,
   foto redonda centrada, nombre y rol, y los botones (WhatsApp, LinkedIn y
   Email) magnéticos y escalonados.
   Se mueve: con el mouse se inclina en 3D hacia el cursor y se puede agarrar
   y arrastrar (estira como un elástico y vuelve a su lugar); en el celular,
   arrastrando de costado (el scroll vertical sigue andando). Si el arrastre
   empezó sobre un botón, al soltar no lo abre. Con "reducir movimiento",
   quieta. */
function ContactCard({ person, role, newTab, pills }: { person: string; role: string; newTab: string; pills: Pill[] }) {
  const reduced = !!useReducedMotion();
  const fine = useHasFinePointer();
  const pillsRef = useReveal<HTMLUListElement>();
  const dragging = useRef(false);
  const moved = useRef(false);
  /* Mientras se arrastra (y hasta que vuelve) va por encima del índice
     lateral (z-40), no del header (z-50). Va en el envoltorio: la
     perspectiva crea su propio contexto de apilado. */
  const [lifted, setLifted] = useState(false);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 160, damping: 18, mass: 0.6 });
  const rotateY = useSpring(tiltY, { stiffness: 160, damping: 18, mass: 0.6 });
  /* El brillo acompaña la inclinación */
  const glareX = useTransform(rotateY, (v) => `${v * 3}%`);
  const glareY = useTransform(rotateX, (v) => `${-v * 3}%`);

  /* px y py van de -1 a 1 (centro = 0) */
  const tilt = (px: number, py: number) => {
    tiltY.set(px * 10);
    tiltX.set(-py * 8);
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType === "touch" || dragging.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    tilt(((e.clientX - rect.left) / rect.width) * 2 - 1, ((e.clientY - rect.top) / rect.height) * 2 - 1);
  };
  const onDrag = (_: unknown, info: PanInfo) => tilt(clamp(info.offset.x / 180), clamp(info.offset.y / 180));
  const onDragStart = () => {
    dragging.current = true;
    moved.current = true;
    setLifted(true);
  };
  const onDragEnd = () => {
    dragging.current = false;
    tilt(0, 0);
    /* El clic llega justo después de soltar: recién ahí se vuelve a permitir */
    window.setTimeout(() => {
      moved.current = false;
    }, 0);
  };

  return (
    <div className={`relative mx-auto w-full max-w-[420px] [perspective:1200px] lg:max-w-none ${lifted ? "z-[45]" : ""}`}>
      <motion.article
        data-contact-card=""
        drag={reduced ? false : fine ? true : "x"}
        dragConstraints={{ top: 0, right: 0, bottom: 0, left: 0 }}
        dragElastic={0.55}
        dragTransition={{ bounceStiffness: 280, bounceDamping: 18 }}
        whileDrag={{ scale: 1.02 }}
        onDragTransitionEnd={() => setLifted(false)}
        onDragStart={onDragStart}
        onDrag={onDrag}
        onDragEnd={onDragEnd}
        onPointerMove={onPointerMove}
        onPointerLeave={() => !dragging.current && tilt(0, 0)}
        onClickCapture={(e) => {
          if (!moved.current) return;
          e.preventDefault();
          e.stopPropagation();
        }}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d", touchAction: "pan-y" }}
        className={`relative select-none rounded-3xl border border-white/10 bg-[#0b0f17] text-center shadow-[0_30px_80px_-40px_rgb(0_0_0/0.9)] ${reduced ? "" : "cursor-grab active:cursor-grabbing"}`}
      >
        {/* Portada: el logo de Bellido Asesoramientos, recortado para que la
            foto no lo tape */}
        <div aria-hidden="true" className="relative aspect-[8/3] overflow-hidden rounded-t-[calc(1.5rem-1px)] border-b border-white/10">
          <Image
            src={bannerImage}
            alt=""
            fill
            draggable={false}
            sizes="(min-width: 1024px) 400px, (min-width: 480px) 420px, 92vw"
            className="object-cover"
            style={{ objectPosition: "50% 85%" }}
          />
        </div>
        <div className="px-5 pb-6">
          <Image
            src={profilePhoto}
            alt=""
            width={112}
            height={112}
            sizes="112px"
            draggable={false}
            className="relative mx-auto -mt-14 h-28 w-28 rounded-full object-cover ring-4 ring-[#0b0f17]"
            style={{ transform: "translateZ(36px)" }}
          />
          <p className="mt-3 font-hub text-xl font-semibold text-fg">{person}</p>
          <p className="mt-1 text-sm text-fg-muted">{role}</p>
          <ul ref={pillsRef} className="hub-pills mt-6 flex flex-col items-stretch gap-3">
            {pills.map(({ key, label, logo, primary, ...link }, i) => (
              <li key={key} style={{ "--i": i } as CSSProperties}>
                <Magnetic strength={0.2} className="w-full">
                  <a
                    {...link}
                    draggable={false}
                    className={`group fit-focus flex h-14 w-full items-center gap-2 rounded-full px-2.5 text-base font-semibold transition-colors ${
                      primary ? "liquid-cta" : "fit-surface text-fg hover:border-cyan/40"
                    }`}
                  >
                    <Image src={logo} alt="" width={36} height={36} draggable={false} className="h-9 w-9 shrink-0" />
                    <span className="relative flex-1 px-1 text-center">
                      {label}
                      {link.target === "_blank" && <span className="sr-only"> {newTab}</span>}
                    </span>
                    <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 can-hover:group-hover:-translate-y-0.5 can-hover:group-hover:translate-x-0.5" />
                    </span>
                  </a>
                </Magnetic>
              </li>
            ))}
          </ul>
        </div>
        {/* Brillo que se corre con la inclinación */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
          <motion.div style={{ x: glareX, y: glareY }} className="absolute -inset-1/2 bg-[radial-gradient(closest-side,rgb(255_255_255/0.07),transparent)]" />
        </div>
      </motion.article>
    </div>
  );
}
