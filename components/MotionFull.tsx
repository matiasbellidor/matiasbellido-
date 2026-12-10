"use client";

import { LazyMotion, domMax } from "framer-motion";

/** Variantes, whileInView, hover, tap, foco y salida, más layoutId (las píldoras de los menús, también la del
    Header de la home) y drag (la tarjeta del hub). */
export default function MotionFull({ children }: { children: React.ReactNode }) {
  return <LazyMotion features={domMax}>{children}</LazyMotion>;
}
