"use client";

import Image, { type StaticImageData } from "next/image";
import { Building2, Gem } from "lucide-react";
import type { GuideArtwork, GuideCompany, GuideExperience, GuideReference, GuideRole } from "@/lib/founder/types";
import avatar from "@/public/projects/Imagenes/profile.webp";
import bellidoLogo from "@/app/icon.png";
/* Los mismos logos que usa la sección Experiencia del portfolio */
import arcosLogo from "@/public/projects/Imagenes/arcosdorados.png";
import someclubLogo from "@/public/projects/Imagenes/SOMECLUB.webp";
import fiatLogo from "@/public/projects/Imagenes/fiat.png";
import apoloLogo from "@/public/projects/Imagenes/fundacionapolo.png";
import { ArtworkCanvas } from "./Artwork";

const LOGOS: Record<Exclude<GuideCompany["logo"], "none">, StaticImageData> = {
  bellido: bellidoLogo,
  arcos: arcosLogo,
  someclub: someclubLogo,
  fiat: fiatLogo,
  apolo: apoloLogo,
};

/* Esquemas de referencia: dónde va cada cosa en el perfil personal y en la
   página de la empresa. No imitan la interfaz de LinkedIn: es un plano con
   las piezas reales (la portada y el logo que se descargan) y marcadores
   numerados que coinciden con la lista de abajo. */

function Marker({ n, className = "" }: { n: number; className?: string }) {
  return (
    <span aria-hidden="true" className={`absolute z-10 grid h-7 w-7 place-items-center rounded-full bg-[#C9A961] text-xs font-bold text-black shadow-[0_0_0_3px_rgb(5_5_5)] ${className}`}>
      {n}
    </span>
  );
}

export function Reference({ data, artworks }: { data: GuideReference; artworks: GuideArtwork[] }) {
  const cover = artworks.find((a) => a.kind === "banner" || a.kind === "cover");
  const logo = artworks.find((a) => a.kind === "logo");
  const isProfile = data.kind === "profile";

  return (
    <figure className="rounded-3xl border border-white/10 bg-[#0b0f17] p-3 sm:p-4">
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d121c]">
        <div className="relative">
          {cover && <ArtworkCanvas art={cover} />}
          {/* Arriba a la izquierda: esa zona de la portada queda libre (en el
              celular, a la derecha tapaba el texto) */}
          <Marker n={1} className="left-3 top-3" />
        </div>
        <div className="relative px-4 pb-5 sm:px-6">
          <div className="relative -mt-10 mb-3 h-20 w-20 sm:-mt-12 sm:h-24 sm:w-24">
            {isProfile ? (
              <Image src={avatar} alt="" width={96} height={96} className="h-full w-full rounded-full object-cover ring-4 ring-[#0d121c]" />
            ) : (
              logo && (
                <div className="h-full w-full overflow-hidden rounded-xl ring-4 ring-[#0d121c]">
                  <ArtworkCanvas art={logo} />
                </div>
              )
            )}
            <Marker n={2} className="-right-2 -top-1" />
          </div>
          <p className="font-hub text-xl font-semibold text-fg">{data.name}</p>
          <div className="relative mt-1 pr-9">
            <p className="text-sm leading-snug text-fg-soft">{data.headline}</p>
            <Marker n={3} className="right-0 top-0" />
          </div>
          <p className="mt-1 text-xs text-fg-muted">{data.meta}</p>
          {data.button && (
            <div className="relative mt-4 inline-flex gap-2 pr-9">
              <span className="inline-flex h-9 items-center rounded-full bg-electric px-4 text-sm font-semibold text-white">{data.button}</span>
              <Marker n={4} className="right-0 top-1" />
            </div>
          )}
          <div className="relative mt-5 rounded-xl border border-white/10 bg-white/[0.02] p-4">
            <p className="pr-9 text-xs font-semibold uppercase tracking-[0.2em] text-fg-muted">{data.markers[isProfile ? 3 : 4]}</p>
            <p className="mt-2 text-sm leading-relaxed text-fg-soft">{data.about}</p>
            <Marker n={isProfile ? 4 : 5} className="right-3 top-3" />
          </div>
          {isProfile && data.featured && (
            <div className="relative mt-4 rounded-xl border border-white/10 bg-white/[0.02] p-4">
              <p className="pr-9 text-xs font-semibold uppercase tracking-[0.2em] text-fg-muted">{data.markers[4]}</p>
              <ul className="mt-3 grid grid-cols-1 gap-2 min-[360px]:grid-cols-2 md:grid-cols-4">
                {data.featured.map((item) => (
                  <li key={item} className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-3 text-xs font-medium text-fg-soft [overflow-wrap:normal]">
                    {item}
                  </li>
                ))}
              </ul>
              <Marker n={5} className="right-3 top-3" />
            </div>
          )}
        </div>
      </div>
      <Legend note={data.note} markers={data.markers} />
    </figure>
  );
}

function Legend({ note, markers }: { note: string; markers: string[] }) {
  return (
    <figcaption className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 px-1 text-xs text-fg-muted">
      <span>{note}</span>
      <ol className="flex flex-wrap gap-x-3 gap-y-1">
        {markers.map((marker, i) => (
          <li key={marker} className="inline-flex items-center gap-1.5">
            <span className="grid h-4 w-4 place-items-center rounded-full bg-[#C9A961] text-[10px] font-bold text-black">{i + 1}</span>
            {marker}
          </li>
        ))}
      </ol>
    </figcaption>
  );
}

/* "LLMs, SaaS y 1 aptitud más", como lo resume LinkedIn */
function skillsLine(skills: string[], [one, many]: [string, string]) {
  const shown = skills.slice(0, 2).join(", ");
  const rest = skills.length - 2;
  return rest > 0 ? `${shown} ${(rest === 1 ? one : many).replace("{n}", String(rest))}` : shown;
}

/* Duración como la muestra LinkedIn: cuenta el mes de inicio y el de fin
   (jul. a nov. = 5 meses); sin fin, hasta el mes actual */
function months(start: string, end?: string) {
  const [sy, sm] = start.split("-").map(Number);
  const now = new Date();
  const [ey, em] = end ? end.split("-").map(Number) : [now.getFullYear(), now.getMonth() + 1];
  return (ey - sy) * 12 + (em - sm) + 1;
}

function duration(total: number, [year, years, month, monthsLabel]: GuideExperience["units"]) {
  const y = Math.floor(total / 12);
  const m = total % 12;
  return [y ? `${y} ${y === 1 ? year : years}` : "", m ? `${m} ${m === 1 ? month : monthsLabel}` : ""].filter(Boolean).join(" ");
}

function CompanyLogo({ logo }: { logo: GuideCompany["logo"] }) {
  const box = "h-10 w-10 shrink-0 rounded-lg sm:h-12 sm:w-12";
  if (logo === "none") {
    return (
      <span className={`${box} grid place-items-center bg-white/[0.06] text-fg-muted`}>
        <Building2 aria-hidden="true" className="h-5 w-5" />
      </span>
    );
  }
  return <Image src={LOGOS[logo]} alt="" width={48} height={48} className={`${box} object-contain ${logo === "bellido" ? "" : "bg-white"}`} />;
}

function CurrentBadge({ role, label }: { role: GuideRole; label: string }) {
  return role.end ? null : <span className="rounded bg-cyan/10 px-1.5 py-0.5 text-[11px] font-semibold text-cyan">{label}</span>;
}

/* Lo de abajo de cada cargo: fechas con duración, descripción (dos renglones,
   como el «…más» de LinkedIn) y aptitudes */
function RoleBody({ role, data, place, marker = false }: { role: GuideRole; data: GuideExperience; place?: string; marker?: boolean }) {
  return (
    <>
      <p className="mt-0.5 text-xs text-fg-muted" suppressHydrationWarning>
        {role.dates} · {duration(months(role.start, role.end), data.units)}
      </p>
      {/* En las empresas de un solo cargo, el lugar va debajo de las fechas, como en LinkedIn */}
      {place && <p className="text-xs text-fg-muted">{place}</p>}
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-fg-soft">{role.description.split("\n")[0]}</p>
      <p className="relative mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-fg-soft">
        <Gem aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
        {skillsLine(role.skills, data.more)}
      </p>
      {marker && <Marker n={3} className="bottom-0 right-0" />}
    </>
  );
}

/* Esquema de la sección Experiencia completa, como quedaría en el perfil.
   La empresa con varios cargos va una sola vez (logo, tipo de empleo,
   duración total y lugar) con los cargos adentro, unidos por una línea con
   un punto por cargo, como LinkedIn los agrupa. Las demás, un cargo cada una. */
export function ExperienceReference({ data }: { data: GuideExperience }) {
  const groupedIndex = data.companies.findIndex((company) => company.roles.length > 1);
  return (
    <figure className="rounded-3xl border border-white/10 bg-[#0b0f17] p-3 sm:p-4">
      <ol className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#0d121c] px-3 sm:px-6">
        {data.companies.map((company, c) => {
          if (company.roles.length === 1) {
            const role = company.roles[0];
            return (
              <li key={company.company} className="relative flex items-start gap-2 py-5 pr-8 sm:gap-3 sm:pr-9">
                <CompanyLogo logo={company.logo} />
                <div className="relative min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
                    <p className="font-semibold leading-snug text-fg">{role.title}</p>
                    <CurrentBadge role={role} label={data.current} />
                  </div>
                  <p className="text-sm text-fg-soft">
                    {company.company} · {company.type}
                  </p>
                  <RoleBody role={role} data={data} place={company.place} />
                </div>
                {data.markers.length >= 4 && groupedIndex >= 0 && c === groupedIndex + 1 && <Marker n={4} className="right-0 top-5" />}
              </li>
            );
          }
          /* Los marcadores 1 a 3 van solo si el esquema los define (el de Founder no tiene) */
          const first = c === groupedIndex && data.markers.length >= 3;
          const start = company.roles.map((role) => role.start).sort()[0];
          const ends = company.roles.map((role) => role.end);
          const end = ends.every(Boolean) ? (ends as string[]).sort().at(-1) : undefined;
          return (
            <li key={company.company} className="py-5">
              <div className="relative flex items-start gap-2 pr-8 sm:gap-3 sm:pr-9">
                <CompanyLogo logo={company.logo} />
                <div className="min-w-0">
                  <p className="font-semibold leading-snug text-fg">{company.company}</p>
                  <p className="text-sm text-fg-soft" suppressHydrationWarning>
                    {company.type} · {duration(months(start, end), data.units)}
                  </p>
                  <p className="text-xs text-fg-muted">{company.place}</p>
                </div>
                {first && <Marker n={1} className="right-0 top-0" />}
              </div>
              <ol className="mt-5">
                {company.roles.map((role, i) => (
                  <li key={role.title} className="relative grid grid-cols-[40px_minmax(0,1fr)] gap-2 pb-6 last:pb-0 sm:grid-cols-[48px_minmax(0,1fr)] sm:gap-3">
                    <span aria-hidden="true" className="relative flex justify-center">
                      <span className="mt-1.5 h-2.5 w-2.5 rounded-full bg-white/35" />
                      {i < company.roles.length - 1 && <span className="absolute bottom-0 top-5 w-px bg-white/15" />}
                    </span>
                    <div className="relative min-w-0 pr-8 sm:pr-9">
                      <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
                        <p className="font-semibold leading-snug text-fg">{role.title}</p>
                        <CurrentBadge role={role} label={data.current} />
                      </div>
                      <RoleBody role={role} data={data} marker={first && i === 0} />
                      {first && i === 0 && <Marker n={2} className="-top-1 right-0" />}
                    </div>
                  </li>
                ))}
              </ol>
            </li>
          );
        })}
      </ol>
      <Legend note={data.note} markers={data.markers} />
    </figure>
  );
}
