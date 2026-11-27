"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { HubEmoji, type HubEmojiName } from "./emoji";
import { HubReveal, SectionLabel } from "./shared";

/* 04 · Servicios: las dos áreas con lo que incluye cada una (sacado de
   /fitness y /educativo, donde están los planes y precios) y su CTA, más los
   extras (material gratis para la UBA y afiliados) en filas tranquilas. */

const HREF = { fitness: "/fitness", educativo: "/educativo" } as const;
const SERVICE_EMOJI: Record<"fitness" | "educativo", HubEmojiName> = { fitness: "weightlifter", educativo: "book" };
const EXTRA_HREF = { material: "/educativo#material", afiliados: "/fitness#afiliados" } as const;
const EXTRA_EMOJI: Record<"material" | "afiliados", HubEmojiName> = { material: "classicalBuilding", afiliados: "moneyBag" };

export default function HubServices() {
  const { t } = useLanguage();
  const s = t.hub.services;

  return (
    <section id="servicios" className="relative px-4 py-24 sm:px-6 md:px-16 md:py-32">
      <div className="mx-auto max-w-6xl">
        <HubReveal>
          <SectionLabel n="04" label={s.eyebrow} />
        </HubReveal>
        <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <HubReveal>
            <h2 className="font-hub text-[clamp(2.25rem,6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-fg">{s.title}</h2>
          </HubReveal>
          <HubReveal delay={0.08}>
            <p className="text-base leading-relaxed text-fg-soft md:text-lg">{s.intro}</p>
          </HubReveal>
        </div>

        <ul className="mt-12 grid gap-4 lg:grid-cols-2">
          {s.items.map((item, i) => (
            <li key={item.id}>
              <HubReveal delay={i * 0.08} className="h-full">
                <article className="fit-surface flex h-full flex-col rounded-3xl p-6 md:p-8">
                  <div className="flex items-center gap-4">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/[0.05]">
                      <HubEmoji name={SERVICE_EMOJI[item.id]} className="h-8 w-8" />
                    </span>
                    <h3 className="font-hub text-2xl font-semibold text-fg md:text-3xl">{item.name}</h3>
                  </div>
                  <p className="mt-5 leading-relaxed text-fg-soft">{item.desc}</p>
                  <ul className="mt-6 space-y-3">
                    {item.includes.map((line) => (
                      <li key={line} className="flex gap-3 text-sm leading-relaxed text-fg-soft">
                        <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                        <span className="min-w-0">{line}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-8">
                    <CtaLink href={HREF[item.id]}>{item.cta}</CtaLink>
                  </div>
                </article>
              </HubReveal>
            </li>
          ))}
        </ul>

        <HubReveal className="mt-4 grid gap-3 md:grid-cols-2">
          {s.extras.map((extra) => (
            <Link
              key={extra.id}
              href={EXTRA_HREF[extra.id]}
              // En el celular el link va debajo del texto: al costado lo dejaba en 5 o 6 renglones
              className="fit-surface fit-focus group flex flex-col gap-3 rounded-2xl px-5 py-4 transition-colors hover:border-cyan/40 sm:flex-row sm:items-center sm:gap-4"
            >
              <span className="flex min-w-0 flex-1 items-center gap-4">
                <HubEmoji name={EXTRA_EMOJI[extra.id]} className="h-7 w-7" />
                <span className="min-w-0 text-sm leading-relaxed text-fg-soft">{extra.text}</span>
              </span>
              <span className="inline-flex shrink-0 items-center gap-1.5 self-end text-sm font-semibold text-cyan sm:self-auto">
                {extra.cta}
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-200 can-hover:group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </HubReveal>
      </div>
    </section>
  );
}

/* El CTA de cada servicio: el color de acción de la marca */
function CtaLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="liquid-cta group inline-flex h-14 items-center justify-center gap-3 rounded-full pl-7 pr-2 text-base font-semibold">
      {children}
      <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-full bg-white/15 transition-transform duration-200 can-hover:group-hover:translate-x-1">
        <ArrowRight className="h-5 w-5" />
      </span>
    </Link>
  );
}
