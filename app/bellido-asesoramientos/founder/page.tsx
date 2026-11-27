import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { FOUNDER_COOKIE, isValidSession } from "@/lib/founder/session";
import { FOUNDER_GUIDE } from "@/lib/founder/guide";
import FounderGuide from "@/components/founder-lock/FounderGuide";

/* Guía privada. Se arma en el servidor en cada pedido: sin la cookie firmada
   (o vencida, o con el acceso apagado) responde 404 y la guía no sale del
   servidor. Título neutro: ni el <title> de un 404 dice qué hay acá. */

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Acceso privado · Bellido Asesoramientos",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function FounderPage() {
  if (!isValidSession(cookies().get(FOUNDER_COOKIE)?.value)) notFound();
  return <FounderGuide guide={FOUNDER_GUIDE} />;
}
