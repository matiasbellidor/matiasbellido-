"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import { MotionConfig } from "framer-motion";
import IntroLoader from "@/components/IntroLoader";
import PauseOffscreenGradients from "@/components/PauseOffscreenGradients";
import FitnessHeader from "./FitnessHeader";
import FitnessHero from "./FitnessHero";
import FitnessAudience from "./FitnessAudience";
import FitnessAbout from "./FitnessAbout";
import FitnessSteps from "./FitnessSteps";
import FitnessMethod from "./FitnessMethod";
import FitnessAssimilation from "./FitnessAssimilation";
import FitnessResults from "./FitnessResults";
import FitnessFaq from "./FitnessFaq";
import FitnessPlans from "./FitnessPlans";
import { FitnessAffiliates, FitnessInfoproducts } from "./FitnessOffers";
import FitnessFinalCta from "./FitnessFinalCta";
import FitnessCart from "./FitnessCart";
import SectionStepper from "@/components/SectionStepper";
import { CartProvider } from "./cart";
import { LEADS_ENABLED, type FitnessAssets } from "./shared";
import profilePhoto from "@/public/projects/Imagenes/profile.webp";

/* Apagada (LEADS_ENABLED) no viaja con la página; prendida se baja aparte, sin frenar la carga. */
const LeadOffer = dynamic(() => import("./LeadOffer"), { ssr: false });

/* Foto del Hero del portfolio, respaldo mientras falten las de /fitness.
   Importada: el link cambia si cambia la foto (sin versión vieja en caché). */
const PROFILE_PHOTO = profilePhoto.src;

/* Landing de /fitness (Bellido Asesoramientos), 100 % entrenamiento. Orden: propuesta de valor (hero, para quién,
   quién soy), resultados (la prueba de que funciona, antes de explicar cómo se empieza), método y asimilación
   (juntas: en el menú son el mismo link), cómo empezar, servicios con precios, infoproductos, afiliados, preguntas
   y contacto. Las preguntas van después de los precios: primero la oferta y, justo antes del contacto, las dudas
   que quedan.
   MotionConfig "user": con "reducir movimiento" Framer saca los desplazamientos y deja solo los fundidos. */
export default function FitnessLanding({ assets }: { assets: FitnessAssets }) {
  /* La misma foto nunca aparece dos veces: el Hero usa la de entrenamiento (o la del portfolio si todavía no está)
     y Quién soy usa la suya (o la del portfolio solo si el Hero ya no la ocupa; si no, el panel con el logo). */
  const heroPhoto = assets.hero ?? PROFILE_PHOTO;
  const aboutPhoto = assets.about ?? (assets.hero ? PROFILE_PHOTO : null);

  /* /fitness es siempre oscuro, sin importar el tema guardado ni el del sistema. El script del layout raíz lo
     aplica antes del primer paint; esto cubre la navegación con <Link> desde el portfolio (que puede estar en
     claro). Al salir se restaura el tema guardado; el Header del portfolio también lo hace al montarse, así que no
     hay parpadeo al volver. */
  useEffect(() => {
    document.documentElement.classList.add("dark");
    return () => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem("theme");
      } catch {
        /* storage bloqueado: oscuro, el valor por defecto */
      }
      document.documentElement.classList.toggle("dark", saved !== "light");
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
      {/* overflow-x-clip (no hidden): hidden rompería los sticky */}
      <main id="top" className="relative min-h-screen overflow-x-clip">
        <IntroLoader />
        <PauseOffscreenGradients />
        {/* Flechas y clic en el fondo: de sección completa en sección completa (no se anuncia) */}
        <SectionStepper mode="sections" />
        <div className="fit-backdrop" aria-hidden="true" />
        <div className="fixed inset-0 z-0 grid-bg pointer-events-none opacity-60" aria-hidden="true" />
        <FitnessHeader />
        <div className="relative z-10">
          <FitnessHero photo={heroPhoto} />
          <FitnessAudience />
          <FitnessAbout photo={aboutPhoto} certificates={assets.certificates} />
          <FitnessResults clients={assets.clients} />
          <FitnessMethod />
          <FitnessAssimilation />
          <FitnessSteps />
          <FitnessPlans />
          <FitnessInfoproducts />
          <FitnessAffiliates />
          <FitnessFaq />
          <FitnessFinalCta />
        </div>
        {/* Carrito: botón flotante + panel de compra con Mercado Pago */}
        <FitnessCart />
        {/* 10 % OFF a cambio del email: tarjeta chica que aparece sola unos segundos después de entrar */}
        {LEADS_ENABLED && <LeadOffer />}
      </main>
      </CartProvider>
    </MotionConfig>
  );
}
