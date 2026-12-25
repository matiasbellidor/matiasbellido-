import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import FitnessLanding from "@/components/fitness/FitnessLanding";
import type { FitnessAssets } from "@/components/fitness/shared";

/* Fotos de la landing: se buscan solas en public/fitness/ (no hace falta tocar código).
   Nombres aceptados, sin importar mayúsculas, espacios ni guiones:
   - Portada: portada….jpg o matias-fitness-hero.jpg
   - Quién soy: quien-soy….jpg, sobre-mi….jpg o matias-fitness-about.jpg
   - Clientes (clients/): "clientes 1 antes.jpg" + "clientes 1 despues.jpg", o client-01-before.jpg +
     client-01-after.jpg
   - Certificados (Certificados/): <certificación>.jpg, .png o .pdf. El nombre dice la entidad (IFBB, ISSA)
     y una palabra del título (matchCertificates en FitnessAbout.tsx); sin archivo, el visor muestra "ERROR 404".
   Extensiones: .jpg .jpeg .png .webp .avif. Se usa el nombre real del archivo (Vercel distingue mayúsculas).
   Solo se muestran los clientes con alguna foto; sus textos van en t.fitness.results.captions.
   Una copia "-hd" más nueva que el original (node scripts/fitness-photos.mjs) tiene prioridad. */

const PUBLIC_DIR = path.join(process.cwd(), "public");
const EXT = String.raw`\.(?:jpe?g|png|webp|avif)$`;
const HERO = new RegExp(String.raw`^(?:matias-fitness-hero|portada.*)` + EXT, "i");
const ABOUT = new RegExp(String.raw`^(?:matias-fitness-about|quien[\s_-]*soy.*|sobre[\s_-]*mi.*)` + EXT, "i");
// "clientes 1 antes", "cliente_2_después", "client-03-before"…
const CLIENT = new RegExp(String.raw`^client(?:e|es)?[\s_-]*0*(\d+)[\s_-]*(before|after|antes|despu[eé]s)` + EXT, "i");
/* Sin ninguna foto de clientes, se muestran estos lugares vacíos */
const PLACEHOLDER_CLIENTS = 2;

function filesIn(folder: string): string[] {
  try {
    return fs.readdirSync(path.join(PUBLIC_DIR, folder)).sort();
  } catch {
    return []; // la carpeta todavía no existe
  }
}

const mtime = (folder: string, file: string) => fs.statSync(path.join(PUBLIC_DIR, folder, file)).mtimeMs;

/* ?v= sale del contenido del archivo: next/image guarda cada foto optimizada 30 días con el link como clave, así que
   una foto nueva con el mismo nombre necesita un link nuevo. No usa la fecha porque en Vercel cambia en cada deploy
   (clona el repo) y todas las fotos se volvían a optimizar y a bajar sin haber cambiado. */
const version = (folder: string, file: string) =>
  createHash("sha1").update(fs.readFileSync(path.join(PUBLIC_DIR, folder, file))).digest("hex").slice(0, 8);
const url = (folder: string, file: string) => `/${folder}/${encodeURIComponent(file)}?v=${version(folder, file)}`;

/* Devuelve el nombre del archivo. La copia "-hd" solo se usa si es más nueva que el original: si se reemplaza la
   foto y nadie corrió scripts/fitness-photos.mjs, se ve la nueva y no la -hd vieja. */
function findOne(folder: string, pattern: RegExp): string | null {
  const isHd = (f: string) => /-hd\.[a-z]+$/i.test(f);
  const hits = filesIn(folder).filter((f) => pattern.test(f));
  const original = hits.find((f) => !isHd(f));
  if (!original) return hits[0] ?? null; // solo quedó una -hd
  const hd = hits.find((f) => isHd(f) && f.replace(/-hd\.[a-z]+$/i, "") === original.replace(/\.[a-z]+$/i, ""));
  return hd && mtime(folder, hd) >= mtime(folder, original) ? hd : original;
}


function findClients(): FitnessAssets["clients"] {
  const byNumber = new Map<number, { before: string | null; after: string | null }>();
  for (const file of filesIn("fitness/clients")) {
    const m = CLIENT.exec(file.normalize("NFC"));
    if (!m) continue;
    const n = Number(m[1]);
    const slot = byNumber.get(n) ?? { before: null, after: null };
    if (/^(before|antes)$/i.test(m[2])) slot.before = url("fitness/clients", file);
    else slot.after = url("fitness/clients", file);
    byNumber.set(n, slot);
  }
  if (byNumber.size === 0) {
    return Array.from({ length: PLACEHOLDER_CLIENTS }, (_, i) => ({ n: i + 1, before: null, after: null }));
  }
  return [...byNumber.entries()].sort(([a], [b]) => a - b).map(([n, slot]) => ({ n, ...slot }));
}

/* Certificados: imágenes o PDF. La carpeta se busca sin distinguir mayúsculas ("Certificados" o "certificados"):
   Vercel (Linux) sí las distingue. */
const CERT_FILE = /\.(?:jpe?g|png|webp|avif|pdf)$/i;
function findCertificates(): FitnessAssets["certificates"] {
  const folderName = filesIn("fitness").find((f) => /^certificados?$/i.test(f));
  if (!folderName) return [];
  const folder = `fitness/${folderName}`;
  return filesIn(folder)
    .filter((f) => CERT_FILE.test(f))
    .map((file) => ({
      name: file.normalize("NFC").replace(/\.[a-z0-9]+$/i, ""),
      url: url(folder, file),
      pdf: /\.pdf$/i.test(file),
    }));
}

function getFitnessAssets(): FitnessAssets {
  const hero = findOne("fitness", HERO);
  const about = findOne("fitness", ABOUT);
  return {
    hero: hero ? url("fitness", hero) : null,
    about: about ? url("fitness", about) : null,
    clients: findClients(),
    certificates: findCertificates(),
  };
}

export default function FitnessPage() {
  return <FitnessLanding assets={getFitnessAssets()} />;
}
