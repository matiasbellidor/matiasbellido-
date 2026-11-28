"use client";

import { useRef, type PointerEvent as ReactPointerEvent } from "react";
import Image from "next/image";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { BrandName } from "@/components/fitness/shared";
import logo from "@/app/icon.png";

/* La marca del pie de /fitness y de /educativo, hecha botón: lleva a la
   página principal de Bellido Asesoramientos (/bellido-asesoramientos).
   Con el mouse encima se inclina hacia el puntero, como la tarjeta de perfil
   del hub anterior: resorte, el logo, el logotipo y la flecha a distinta
   profundidad (translateZ) y un brillo que sigue al puntero. Todo es
   transform. Con el dedo no se inclina (el toque es para entrar) y con
   "reducir movimiento" queda quieta. Sin aria-label: el nombre sale del
   texto visible («Bellido Asesoramientos»), WCAG 2.5.3. */
const SPRING = { stiffness: 150, damping: 16, mass: 0.6 };
const BASE_BG = "linear-gradient(135deg, #0F172A 0%, #0a0f1c 50%, #050505 100%)";

export default function BrandHubLink() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const lift = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const glowA = useMotionValue(0);
  const springX = useSpring(rotateX, SPRING);
  const springY = useSpring(rotateY, SPRING);
  const springLift = useSpring(lift, SPRING);
  const gx = useSpring(glowX, { stiffness: 150, damping: 20 });
  const gy = useSpring(glowY, { stiffness: 150, damping: 20 });
  const ga = useSpring(glowA, { stiffness: 120, damping: 20 });
  const background = useMotionTemplate`radial-gradient(140px circle at ${gx}% ${gy}%, rgb(255 255 255 / ${ga}), transparent 70%), ${BASE_BG}`;

  const onPointerMove = (e: ReactPointerEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (reduced || !el || e.pointerType === "touch") return;
    const rect = el.getBoundingClientRect();
    const fx = (e.clientX - rect.left) / rect.width;
    const fy = (e.clientY - rect.top) / rect.height;
    /* px y py van de -1 a 1 (centro = 0). La pastilla es ancha: inclina más en x */
    rotateY.set((fx * 2 - 1) * 12);
    rotateX.set(-(fy * 2 - 1) * 18);
    lift.set(-3);
    glowX.set(fx * 100);
    glowY.set(fy * 100);
    glowA.set(0.16);
  };
  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
    lift.set(0);
    glowA.set(0);
  };

  return (
    <div className="[perspective:700px]">
      <motion.div style={{ rotateX: springX, rotateY: springY, y: springLift, transformStyle: "preserve-3d" }} className="rounded-full">
        {/* <a> y no <Link>: /bellido-asesoramientos es un HTML estático (rewrite), no una ruta de React.
            Con <Link>, Next intenta precargarla como página (?_rsc=) y recibe un 404 en cada visita. */}
        <a
          ref={ref}
          href="/bellido-asesoramientos"
          onPointerMove={onPointerMove}
          onPointerLeave={reset}
          onBlur={reset}
          className="fit-focus group relative inline-flex min-h-11 items-center gap-3 rounded-full border border-[#C9A961]/35 py-2 pl-3 pr-4 shadow-[0_18px_40px_-20px_rgb(0_0_0/0.9),inset_0_1px_0_rgb(255_255_255/0.08)] transition-[border-color,box-shadow] duration-300 hover:border-cyan/50 hover:shadow-[0_22px_50px_-18px_rgb(0_229_255/0.35),inset_0_1px_0_rgb(255_255_255/0.1)] [transform-style:preserve-3d] active:scale-[0.98] motion-reduce:active:scale-100"
        >
          <motion.span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit]" style={{ background }} />
          <span className="relative shrink-0" style={{ transform: "translateZ(26px)" }}>
            <Image src={logo} alt="" width={32} height={32} className="h-8 w-8 object-contain drop-shadow-[0_6px_12px_rgb(0_0_0/0.6)]" />
          </span>
          <span className="relative" style={{ transform: "translateZ(16px)" }}>
            <BrandName className="text-[1.5rem]" sub={0.38} />
          </span>
          <span className="relative" style={{ transform: "translateZ(22px)" }}>
            <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-cyan transition-transform duration-200 motion-reduce:transition-none group-hover:translate-x-1" />
          </span>
        </a>
      </motion.div>
    </div>
  );
}
