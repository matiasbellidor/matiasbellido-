import dynamic from "next/dynamic";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ScrollBackground from "@/components/ScrollBackground";
import BellidoIntro from "@/components/BellidoIntro";
import MotionFull from "@/components/MotionFull";
import PauseOffscreenGradients from "@/components/PauseOffscreenGradients";
import SectionStepper from "@/components/SectionStepper";

/* Secciones bajo el fold, cada una en su chunk: se siguen renderizando en el servidor (SEO intacto) pero se
   hidratan aparte y no bloquean el primer paint del Hero. */
const Services = dynamic(() => import("@/components/Services"));
const Projects = dynamic(() => import("@/components/Projects"));
const Experience = dynamic(() => import("@/components/Experience"));
const Bio = dynamic(() => import("@/components/Bio"));
const Footer = dynamic(() => import("@/components/Footer"));

export default function Home() {
  return (
    <MotionFull>
      <main id="top" className="relative min-h-screen overflow-hidden">
        <BellidoIntro />
        <PauseOffscreenGradients />
        <SectionStepper />
        {/* Capa 1 (fondo): color interpolado por scroll */}
        <ScrollBackground />
        {/* Capa 2: grilla decorativa, transparente, sobre el color */}
        <div className="fixed inset-0 z-0 grid-bg pointer-events-none" aria-hidden="true" />
        {/* Capa 3 (arriba de todo): contenido */}
        <Header />
        {/* Orden: Inicio → Servicios → Proyectos → Experiencia → Habilidades → Contacto (Bio.tsx es la sección de
           Habilidades; el nav de Header.tsx sigue este mismo orden) */}
        <div className="relative z-10">
          <Hero />
          <Services />
          <Projects />
          <Experience />
          <Bio />
          <Footer />
        </div>
      </main>
    </MotionFull>
  );
}
