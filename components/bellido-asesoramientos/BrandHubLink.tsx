import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandName } from "@/components/fitness/shared";
import logo from "@/app/icon.png";

/* La marca del pie de /fitness y de /educativo, hecha botón: lleva a la
   página principal de Bellido Asesoramientos (/bellido-asesoramientos).
   Mismo logo y logotipo que antes, dentro de una pastilla simétrica con
   una flecha; 44 px de alto como mínimo. Sin aria-label: el nombre sale del
   texto visible («Bellido Asesoramientos»), WCAG 2.5.3. */
export default function BrandHubLink() {
  return (
    <Link
      href="/bellido-asesoramientos"
      className="fit-focus group inline-flex min-h-11 items-center gap-3 rounded-full border border-white/15 bg-white/[0.03] py-2 pl-3 pr-4 transition-colors duration-200 hover:border-cyan/50 hover:bg-white/[0.06]"
    >
      <Image src={logo} alt="" width={32} height={32} className="h-8 w-8 shrink-0 object-contain" />
      <BrandName className="text-[1.5rem]" sub={0.38} />
      <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-cyan transition-transform duration-200 motion-reduce:transition-none group-hover:translate-x-0.5" />
    </Link>
  );
}
