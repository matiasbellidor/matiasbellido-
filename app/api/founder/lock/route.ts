import { NextResponse } from "next/server";
import { sessionCookie } from "@/lib/founder/session";

/* POST → borra la cookie de la guía ("Bloquear de nuevo"). Funciona aunque el acceso esté apagado: cerrar sesión
   nunca tiene que fallar. */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function POST() {
  const res = NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  res.cookies.set(sessionCookie("", 0));
  return res;
}
