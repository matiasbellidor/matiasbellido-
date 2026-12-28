"use client";

import { useRef, type ButtonHTMLAttributes } from "react";
import { useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

/* "Leer más": el botón que abre la vista ampliada de una tarjeta (Proyectos, Educación y los puestos agrupados de
   Experiencia). Es uno solo para que se reconozca igual en todo el sitio. Los estilos viven en .read-more
   (app/globals.css): píldora de borde fino del color de acento con texto y flecha, discreta pero visible. Un reflejo
   suave la cruza una vez al entrar en pantalla (data-shown) y otra con el mouse encima de la tarjeta. */
type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & { label: string };

export default function ReadMoreButton({ label, className = "", ...rest }: Props) {
  const ref = useRef<HTMLButtonElement>(null);
  /* Entero a la vista: en los carruseles del celular el reflejo pasa recién cuando la tarjeta entra al deslizar */
  const shown = useInView(ref, { once: true, amount: 0.9 });
  return (
    <button ref={ref} type="button" aria-haspopup="dialog" data-shown={shown || undefined} className={`read-more ${className}`} {...rest}>
      <span className="min-w-0 text-left">{label}</span>
      <ArrowRight aria-hidden="true" className="read-more__icon" />
    </button>
  );
}
