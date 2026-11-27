import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";

/* Sesión del acceso privado (función temporal, ver FOUNDER-LOCK en
   context/LanguageContext.tsx). El PIN y el secreto solo existen como
   variables de entorno del servidor: nunca llegan al navegador ni al repo.

   La cookie guarda `v1.<vencimiento>.<firma>`. La firma es HMAC-SHA256 con
   FOUNDER_COOKIE_SECRET: sin el secreto no se puede fabricar una cookie ni
   estirar su vencimiento. */

export const FOUNDER_COOKIE = "bellido_founder";
/* La cookie solo viaja a la guía (y a los pedidos internos de Next para esa
   ruta), no al resto del sitio */
export const FOUNDER_COOKIE_PATH = "/bellido-asesoramientos/founder";
export const SESSION_SECONDS = 12 * 60 * 60;

const secret = () => process.env.FOUNDER_COOKIE_SECRET ?? "";

/* Apagado si falta el flag público, si el PIN no son 4 números o si el
   secreto es corto: con una variable mal cargada en Vercel no se abre nada */
export function founderEnabled() {
  return (
    process.env.NEXT_PUBLIC_FOUNDER_ENABLED === "true" &&
    /^\d{4}$/.test(process.env.FOUNDER_PIN ?? "") &&
    secret().length >= 32
  );
}

const sign = (payload: string) => createHmac("sha256", secret()).update(payload).digest("base64url");

export function createSessionToken(now = Date.now()) {
  const payload = `v1.${Math.floor(now / 1000) + SESSION_SECONDS}`;
  return `${payload}.${sign(payload)}`;
}

export function isValidSession(token: string | undefined, now = Date.now()) {
  if (!token || !founderEnabled()) return false;
  const [version, expires, signature, ...rest] = token.split(".");
  if (version !== "v1" || !/^\d{9,11}$/.test(expires ?? "") || !signature || rest.length > 0) return false;
  if (Number(expires) * 1000 <= now) return false;
  const expected = Buffer.from(sign(`v1.${expires}`));
  const given = Buffer.from(signature);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

/* timingSafeEqual exige dos buffers del mismo largo: se comparan los hashes */
export function pinMatches(input: string) {
  const pin = process.env.FOUNDER_PIN ?? "";
  if (!pin) return false;
  const digest = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(digest(input), digest(pin));
}

export const sessionCookie = (value: string, maxAge: number) => ({
  name: FOUNDER_COOKIE,
  value,
  httpOnly: true,
  secure: true,
  sameSite: "strict" as const,
  path: FOUNDER_COOKIE_PATH,
  maxAge,
});
