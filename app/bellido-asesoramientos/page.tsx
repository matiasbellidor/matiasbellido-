import HubLanding from "@/components/bellido-asesoramientos/HubLanding";
import MotionFull from "@/components/MotionFull";

/* /bellido-asesoramientos: hub de la marca, con las dos áreas y su CTA a
   /fitness y /educativo. Copy en context/copy/hub.ts (t.hub).
   Framer se carga acá y no en el layout: la guía privada comparte el layout y no lo usa. */
export default function BellidoAsesoramientosPage() {
  return (
    <MotionFull>
      <HubLanding />
    </MotionFull>
  );
}
