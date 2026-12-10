"use client";

import dynamic from "next/dynamic";
import { MotionConfig } from "framer-motion";
import SectionStepper from "@/components/SectionStepper";
import HubIntro from "./HubIntro";
import HubHeader from "./HubHeader";
import HubHero from "./HubHero";
import HubMarquee from "./HubMarquee";

/* Hub de Bellido Asesoramientos (/bellido-asesoramientos): página propia como /fitness y /educativo, siempre
   oscura y sin el header del portfolio. Habla la empresa, no la persona.
   Orden: 01 inicio → ticker → 02 nosotros → 03 método (4 pasos) → 04 servicios → 05 contacto → pie. Lo de debajo
   de la primera pantalla va en trozos next/dynamic: se arma en el servidor (SEO, sin saltos) pero cada trozo se
   hidrata aparte; el índice lateral solo existe desde lg y no va en el HTML del servidor.
   MotionConfig "user": con "reducir movimiento" quedan solo los fundidos. */
const HubIndex = dynamic(() => import("./HubIndex"), { ssr: false });
const HubAbout = dynamic(() => import("./HubAbout"));
const HubMethod = dynamic(() => import("./HubMethod"));
const HubServices = dynamic(() => import("./HubServices"));
const HubContact = dynamic(() => import("./HubContact"));
const HubFooter = dynamic(() => import("./HubFooter"));

export default function HubLanding() {
  return (
    <MotionConfig reducedMotion="user">
      {/* overflow-x-clip (no hidden): hidden rompería los sticky */}
      <main id="top" className="relative min-h-screen overflow-x-clip">
        <HubIntro />
        <SectionStepper mode="sections" />
        <div className="hub-backdrop" aria-hidden="true" />
        <div className="hub-noise" aria-hidden="true" />
        <HubHeader />
        <HubIndex />
        <div className="relative z-10">
          <HubHero />
          <HubMarquee />
          <HubAbout />
          <HubMethod />
          <HubServices />
          <HubContact />
          <HubFooter />
        </div>
      </main>
    </MotionConfig>
  );
}
