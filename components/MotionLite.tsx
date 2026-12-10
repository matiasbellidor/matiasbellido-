"use client";

import { LazyMotion, domAnimation } from "framer-motion";

/** Las animaciones de la home: variantes, whileInView, hover, tap, foco y salida. Sin layout ni drag. */
export default function MotionLite({ children }: { children: React.ReactNode }) {
  return <LazyMotion features={domAnimation}>{children}</LazyMotion>;
}
