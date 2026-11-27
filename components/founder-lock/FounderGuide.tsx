"use client";

import { Fragment, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Copy, Languages, Lock } from "lucide-react";
import { founderLockText, useLanguage } from "@/context/LanguageContext";
import type { FounderGuideContent, GuideBullet, GuideContent, GuideExample, GuideExperience, GuidePart, GuideSection } from "@/lib/founder/types";
import { ArtworkCard } from "./Artwork";
import { ExperienceReference, Reference } from "./Reference";

/* Vista de la guía privada. El contenido llega por props desde el servidor
   (app/bellido-asesoramientos/founder/page.tsx) en los dos idiomas, y acá se
   elige con el idioma del sitio. Este archivo no trae ningún texto de la
   guía: solo la arma. Tres partes con índice: perfil personal, página de la
   empresa y qué postear (con piezas para descargar). */

type Ui = (typeof founderLockText)[keyof typeof founderLockText];

const VERIFY = /(verificá en LinkedIn|verify in LinkedIn)/;

/* Resalta cada «verificá en LinkedIn» para encontrarlos de un vistazo */
function withVerify(text: string): ReactNode {
  return text.split(VERIFY).map((part, i) =>
    VERIFY.test(part) ? (
      <span key={i} className="font-semibold text-[#C9A961]">
        {part}
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

export default function FounderGuide({ guide }: { guide: FounderGuideContent }) {
  const { lang, setLang } = useLanguage();
  const g = guide[lang];
  const ui = founderLockText[lang];
  const router = useRouter();
  const [locking, setLocking] = useState(false);

  const lockAgain = async () => {
    setLocking(true);
    try {
      await fetch("/api/founder/lock", { method: "POST", cache: "no-store" });
    } catch {
      /* Sin red igual se sale: la cookie vence sola a las 12 h */
    }
    router.replace("/bellido-asesoramientos");
    router.refresh();
  };

  return (
    <div className="relative min-h-screen bg-[#050505]">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#050505]/95">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link href="/bellido-asesoramientos" className="fit-focus inline-flex min-h-10 items-center rounded text-sm font-medium text-fg-soft transition-colors hover:text-fg">
            {ui.back}
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(lang === "es" ? "en" : "es")}
              aria-label={`${lang.toUpperCase()}, ${ui.lang}`}
              className="fit-focus inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-xs font-mono uppercase text-fg-soft transition-colors hover:bg-white/5"
            >
              <Languages aria-hidden="true" className="h-4 w-4 text-cyan" />
              {lang}
            </button>
            <button
              type="button"
              onClick={() => void lockAgain()}
              disabled={locking}
              className="fit-focus inline-flex h-10 items-center gap-2 rounded-full border border-white/15 px-4 text-sm font-semibold text-fg transition-colors hover:border-[#C9A961]/60 disabled:opacity-60"
            >
              <Lock aria-hidden="true" className="h-4 w-4 text-[#C9A961]" />
              {ui.lockAgain}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-24 pt-10 sm:px-6 lg:grid lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-12">
        <nav aria-label={ui.toc} className="hidden lg:block">
          <div className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2">
            <Toc g={g} ui={ui} />
          </div>
        </nav>

        <article className="min-w-0">
          <h1 className="font-hub text-[clamp(2.25rem,6vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-fg">{g.title}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-fg-soft">{g.subtitle}</p>
          <p className="mt-3 max-w-3xl text-sm text-fg-muted">{withVerify(g.checked)}</p>

          {/* Índice: las tres partes */}
          <nav aria-label={ui.index} className="mt-10">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan">{ui.index}</p>
            <ol className="mt-4 grid gap-3 md:grid-cols-3">
              {g.parts.map((part) => (
                <li key={part.id}>
                  <a
                    href={`#${part.id}`}
                    className="fit-focus group flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-[#C9A961]/50 hover:bg-white/[0.04]"
                  >
                    <span className="font-hub text-3xl font-semibold tabular-nums text-[#C9A961]">{part.label}</span>
                    <span className="mt-3 font-hub text-lg font-semibold leading-snug text-fg group-hover:text-white">{part.title}</span>
                    <span className="mt-2 text-sm leading-relaxed text-fg-muted">{part.summary}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {g.parts.map((part) => (
            <Part key={part.id} part={part} ui={ui} />
          ))}

          <section id="fuentes" aria-labelledby="fuentes-title" className="mt-20 scroll-mt-20 border-t border-white/10 pt-8">
            <h2 id="fuentes-title" className="font-hub text-2xl font-semibold text-fg">
              {ui.sources}
            </h2>
            <ul className="mt-4 grid gap-2 md:grid-cols-2">
              {g.sources.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="fit-focus rounded text-sm text-fg-soft underline decoration-white/25 underline-offset-4 transition-colors hover:text-fg hover:decoration-cyan"
                  >
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </main>
    </div>
  );
}

function Part({ part, ui }: { part: GuidePart; ui: Ui }) {
  const artworks = part.artworks ?? [];
  const isPosts = artworks.some((a) => a.kind === "post");
  return (
    <section id={part.id} aria-labelledby={`${part.id}-title`} className="mt-20 scroll-mt-20">
      <div className="border-t border-white/10 pt-10">
        <p className="font-hub text-5xl font-semibold tabular-nums text-[#C9A961]">{part.label}</p>
        <h2 id={`${part.id}-title`} className="mt-3 font-hub text-[clamp(1.875rem,4.5vw,3rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-fg">
          {part.title}
        </h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-fg-soft">{part.intro}</p>
      </div>

      {part.reference && (
        <div className="mt-8">
          <Reference data={part.reference} artworks={artworks} />
        </div>
      )}

      {artworks.length > 0 && (
        <div className="mt-10">
          <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan">{ui.downloads}</h3>
          <div className={`mt-4 grid gap-4 ${isPosts ? "md:grid-cols-2" : ""}`}>
            {artworks.map((art) => (
              <ArtworkCard key={art.id} art={art} ui={ui} />
            ))}
          </div>
        </div>
      )}

      <div className="mt-10 space-y-4">
        {part.sections.map((section) => (
          <GuideBlock key={section.id} section={section} ui={ui} />
        ))}
      </div>
    </section>
  );
}

function Toc({ g, ui }: { g: GuideContent; ui: Ui }) {
  return (
    <ol className="space-y-6 text-sm">
      {g.parts.map((part) => (
        <li key={part.id}>
          <a href={`#${part.id}`} className="fit-focus flex gap-2 rounded font-semibold text-fg hover:text-cyan">
            <span className="font-hub tabular-nums text-[#C9A961]">{part.label}</span>
            <span>{part.title}</span>
          </a>
          <ol className="mt-2 space-y-1.5 border-l border-white/10 pl-3">
            {part.sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="fit-focus rounded text-fg-muted transition-colors hover:text-fg">
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </li>
      ))}
      <li>
        <a href="#fuentes" className="fit-focus rounded font-semibold text-fg hover:text-cyan">
          {ui.sources}
        </a>
      </li>
    </ol>
  );
}

function Bullet({ item }: { item: GuideBullet }) {
  return (
    <li className="flex gap-3 text-[15px] leading-relaxed text-fg-soft">
      <span aria-hidden="true" className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A961]" />
      <span className="min-w-0">
        {typeof item === "string" ? (
          withVerify(item)
        ) : (
          <>
            <strong className="font-semibold text-fg">{item.lead}</strong> {withVerify(item.text)}
          </>
        )}
      </span>
    </li>
  );
}

function GuideBlock({ section, ui }: { section: GuideSection; ui: Ui }) {
  return (
    <section id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-20 rounded-3xl border border-white/10 bg-white/[0.02] p-5 sm:p-7">
      <h3 id={`${section.id}-title`} className="font-hub text-xl font-semibold text-fg md:text-2xl">
        {section.title}
      </h3>
      {section.intro && <p className="mt-3 leading-relaxed text-fg-soft">{withVerify(section.intro)}</p>}
      {section.bullets && (
        <ul className="mt-4 space-y-3">
          {section.bullets.map((item, i) => (
            <Bullet key={i} item={item} />
          ))}
        </ul>
      )}
      {section.weeks && (
        <ol className="mt-5 grid gap-3 sm:grid-cols-2">
          {section.weeks.map((week) => (
            <li key={week.title} className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
              <p className="text-sm font-semibold text-fg">{week.title}</p>
              <ul className="mt-3 space-y-2">
                {week.items.map((item) => (
                  <li key={item} className="flex gap-2 text-sm leading-relaxed text-fg-soft">
                    <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                    <span className="min-w-0">{item}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      )}
      {section.experience && <ExperienceBlock data={section.experience} ui={ui} />}
      {section.examples?.map((example) => (
        <Example key={example.label} example={example} ui={ui} />
      ))}
    </section>
  );
}

/* Experiencia: el esquema de cómo quedaría la sección y, por cargo, la
   descripción lista para copiar con sus aptitudes sugeridas */
function ExperienceBlock({ data, ui }: { data: GuideExperience; ui: Ui }) {
  const roles = data.companies.flatMap((company) => company.roles.map((role) => ({ company: company.company, role })));
  return (
    <>
      <div className="mt-6">
        <ExperienceReference data={data} />
      </div>
      {roles.map(({ company, role }, i) => (
        <div key={i}>
          <Example example={{ label: `${role.title} · ${company}`, text: role.description, limit: 2000 }} ui={ui} />
          <p className="mt-2 px-1 text-xs leading-relaxed text-fg-muted">
            <span className="font-semibold text-fg-soft">{data.skillsLabel}:</span> {role.skills.join(" · ")}
          </p>
        </div>
      ))}
    </>
  );
}

function Example({ example, ui }: { example: GuideExample; ui: Ui }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(example.text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      /* Sin permiso de portapapeles: el texto se puede seleccionar a mano */
    }
  };

  return (
    <figure className="mt-5 rounded-2xl border border-[#C9A961]/25 bg-[#C9A961]/[0.04] p-4 sm:p-5">
      <figcaption className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A961]">{example.label}</span>
        <span className="flex items-center gap-3">
          {example.limit && (
            <span className="text-xs tabular-nums text-fg-muted">
              {example.text.length} / {example.limit}
            </span>
          )}
          <button
            type="button"
            onClick={() => void copy()}
            className="fit-focus inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 px-3 text-xs font-semibold text-fg-soft transition-colors hover:text-fg"
          >
            {copied ? <Check aria-hidden="true" className="h-3.5 w-3.5 text-cyan" /> : <Copy aria-hidden="true" className="h-3.5 w-3.5" />}
            <span aria-live="polite">{copied ? ui.copied : ui.copy}</span>
          </button>
        </span>
      </figcaption>
      <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-fg">{example.text}</p>
    </figure>
  );
}
