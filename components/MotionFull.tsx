"use client";

import { LazyMotion, domMax } from "framer-motion";

/** Lo de MotionLite más layoutId (las píldoras de los menús) y drag (la tarjeta del hub). */
export default function MotionFull({ children }: { children: React.ReactNode }) {
  return <LazyMotion features={domMax}>{children}</LazyMotion>;
}
