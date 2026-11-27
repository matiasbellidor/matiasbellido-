import { NextResponse, type NextRequest } from "next/server";
import { createSessionToken, founderEnabled, pinMatches, sessionCookie, SESSION_SECONDS } from "@/lib/founder/session";
import { checkLimit, clearFailures, failureDelay, recordFailure } from "@/lib/founder/rate-limit";

/* POST { pin } → si coincide con FOUNDER_PIN, deja la cookie firmada de la
   guía (12 h). Con el acceso apagado responde 404, como si no existiera. */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store" };
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/* En Vercel, request.ip y x-forwarded-for los pone la plataforma (no los
   puede inventar quien llama). En local suelen faltar: todo cae en "local". */
function clientIp(req: NextRequest) {
  return req.ip ?? req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
}

/* Solo desde la propia página: otro sitio no puede usar el navegador de
   alguien para probar códigos */
function sameOrigin(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === (req.headers.get("x-forwarded-host") ?? req.headers.get("host"));
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  if (!founderEnabled()) return new NextResponse(null, { status: 404, headers: NO_STORE });
  if (!sameOrigin(req)) return NextResponse.json({ error: "forbidden" }, { status: 403, headers: NO_STORE });

  const ip = clientIp(req);
  const now = Date.now();
  const limit = checkLimit(ip, now);
  if (limit.blocked) {
    return NextResponse.json(
      { error: "rate_limited", retryAfter: limit.retryAfter },
      { status: 429, headers: { ...NO_STORE, "Retry-After": String(limit.retryAfter) } },
    );
  }

  const body: unknown = await req.json().catch(() => null);
  const pin = body && typeof body === "object" && "pin" in body ? (body as { pin: unknown }).pin : null;
  if (typeof pin !== "string" || !/^\d{4}$/.test(pin)) {
    return NextResponse.json({ error: "invalid" }, { status: 400, headers: NO_STORE });
  }

  if (!pinMatches(pin)) {
    const failures = recordFailure(ip, now);
    await sleep(failureDelay(failures));
    return NextResponse.json({ error: "wrong_pin" }, { status: 401, headers: NO_STORE });
  }

  clearFailures(ip);
  const res = NextResponse.json({ ok: true }, { headers: NO_STORE });
  res.cookies.set(sessionCookie(createSessionToken(now), SESSION_SECONDS));
  return res;
}
