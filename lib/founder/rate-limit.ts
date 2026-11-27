import "server-only";

/* Límite de intentos del PIN. Es BEST-EFFORT: los contadores viven en la
   memoria de la función. En Vercel cada instancia serverless tiene su propia
   memoria y la pierde en cada arranque en frío, así que alguien que reparte
   intentos entre instancias consigue más de los que dice este archivo. Para
   un límite robusto hay que guardar los contadores en un almacén compartido
   (Upstash Redis o Vercel KV) con la misma lógica.

   Con un PIN de 4 números (10.000 combinaciones), el límite por IP, el tope
   global y la demora creciente vuelven muy lento probar todas, pero no lo
   hacen imposible: por eso la guía no tiene nada que no se pueda publicar. */

const WINDOW_MS = 15 * 60 * 1000;
const MAX_PER_IP = 5;
/* Tope de fallos por instancia sumando todas las IP: frena a quien rota de IP.
   El costo: durante un ataque tampoco entra el dueño hasta que pase la ventana. */
const MAX_GLOBAL = 30;

type Bucket = { failures: number; since: number };

const byIp = new Map<string, Bucket>();
const global: Bucket = { failures: 0, since: 0 };

const expired = (bucket: Bucket, now: number) => now - bucket.since >= WINDOW_MS;
const secondsLeft = (bucket: Bucket, now: number) => Math.max(1, Math.ceil((bucket.since + WINDOW_MS - now) / 1000));

export type LimitCheck = { blocked: false } | { blocked: true; retryAfter: number };

export function checkLimit(ip: string, now = Date.now()): LimitCheck {
  if (global.failures > 0 && expired(global, now)) global.failures = 0;
  if (byIp.size > 1000) {
    for (const [key, bucket] of byIp) if (expired(bucket, now)) byIp.delete(key);
  }
  const own = byIp.get(ip);
  if (own && expired(own, now)) byIp.delete(ip);
  else if (own && own.failures >= MAX_PER_IP) return { blocked: true, retryAfter: secondsLeft(own, now) };
  if (global.failures >= MAX_GLOBAL) return { blocked: true, retryAfter: secondsLeft(global, now) };
  return { blocked: false };
}

/** Suma un fallo y devuelve cuántos lleva esa IP en la ventana */
export function recordFailure(ip: string, now = Date.now()) {
  if (global.failures === 0) global.since = now;
  global.failures += 1;
  const own = byIp.get(ip);
  if (own && !expired(own, now)) {
    own.failures += 1;
    return own.failures;
  }
  byIp.set(ip, { failures: 1, since: now });
  return 1;
}

export function clearFailures(ip: string) {
  byIp.delete(ip);
}

/** Demora antes de responder un intento fallido: 0,5 s, 1 s, 2 s, 4 s (tope 8 s) */
export const failureDelay = (failures: number) => Math.min(8000, 500 * 2 ** Math.max(0, failures - 1));
