"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { ArrowUp, Check, Copy, Languages, Lock } from "lucide-react";
import { founderLockText, useLanguage } from "@/context/LanguageContext";
import type { BandTone, FounderGuideContent, GuideBand, GuideBlock, GuideBullet, GuideExample, GuideExperience, GuideTab } from "@/lib/founder/types";
import { ArtworkCard } from "./Artwork";
import { ExperienceReference, Reference } from "./Reference";

/* Vista de la guía privada. El contenido llega por props desde el servidor
   (app/bellido-asesoramientos/founder/page.tsx) en los dos idiomas, y acá se
   elige con el idioma del sitio. Este archivo no trae ningún texto de la
   guía: solo la arma.
   Estructura: 4 pestañas (el índice principal). Cada pestaña tiene secciones
   con su propio color de fondo, para ver de un vistazo cuándo se cambia de
   sección, y cada sección tiene bloques (tarjetas). El mismo color identifica
   a la sección en el índice de la pestaña, en el menú lateral y en su franja.
   El cian queda para la pestaña activa y las acciones. */

type Ui = (typeof founderLockText)[keyof typeof founderLockText];

/* Colores de sección: fondo, línea e ink (texto y detalles). Contraste del ink
   sobre el fondo de 7 a 8:1 y del texto atenuado sobre la tarjeta de 5:1 */
const TONES: Record<BandTone, { bg: string; edge: string; ink: string }> = {
  gold: { bg: "#2A220D", edge: "rgba(212,182,108,0.30)", ink: "#D4B66C" },
  violet: { bg: "#231B4A", edge: "rgba(185,168,255,0.30)", ink: "#B9A8FF" },
  emerald: { bg: "#0D3326", edge: "rgba(82,221,166,0.30)", ink: "#52DDA6" },
  rose: { bg: "#3B1830", edge: "rgba(255,147,172,0.30)", ink: "#FF93AC" },
  blue: { bg: "#11284F", edge: "rgba(128,182,255,0.30)", ink: "#80B6FF" },
};

const toneStyle = (tone: BandTone): CSSProperties =>
  ({ "--tone-bg": TONES[tone].bg, "--tone-edge": TONES[tone].edge, "--tone-ink": TONES[tone].ink }) as CSSProperties;

const pad = (n: number) => String(n).padStart(2, "0");

/* «verificá en LinkedIn» (dorado) y los pendientes [TODO] y [TAGUEAR EQUIPO]
   (naranja) se resaltan para encontrarlos de un vistazo */
const MARKS = /(verificá en LinkedIn|verify in LinkedIn|\[TODO[^\]]*\]|\[TAGUEAR EQUIPO\])/;

function withMarks(text: string): ReactNode {
  return text.split(MARKS).map((part, i) =>
    MARKS.test(part) ? (
      <span key={i} className={part.startsWith("[") ? "rounded bg-[#FB923C]/15 px-1 font-semibold text-[#FDBA74]" : "font-semibold text-[#E3C77E]"}>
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
  const [locking, setLocking] = useState(false);
  const [tabId, setTabId] = useState(g.tabs[0].id);
  const [activeBand, setActiveBand] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pendingScroll = useRef<string | null>(null);
  const tabIdRef = useRef(tabId);
  const tabsRef = useRef(g.tabs);
  tabIdRef.current = tabId;
  tabsRef.current = g.tabs;

  const tab = g.tabs.find((item) => item.id === tabId) ?? g.tabs[0];

  const lockAgain = async () => {
    setLocking(true);
    try {
      await fetch("/api/founder/lock", { method: "POST", cache: "no-store" });
    } catch {
      /* Sin red igual se sale: la cookie vence sola a las 12 h */
    }
    /* La landing es un HTML estático: navegación completa (con router, Next pediría su versión de React y recibiría un 404) */
    window.location.replace("/bellido-asesoramientos");
  };

  const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Cambia de pestaña y deja la URL con su id (#experiencia) para volver o
     compartir el enlace. replaceState no dispara hashchange. */
  const selectTab = (id: string, scroll = false) => {
    setTabId(id);
    try {
      window.history.replaceState(null, "", `#${id}`);
    } catch {
      /* Sin history (entornos raros): la pestaña igual cambia */
    }
    if (scroll) {
      requestAnimationFrame(() => panelRef.current?.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" }));
    }
  };

  /* Un enlace con #id de una pestaña, de una sección o de un bloque abre la
     pestaña que lo tiene (y baja hasta ahí si es de otra pestaña) */
  useEffect(() => {
    const apply = () => {
      let id = "";
      try {
        id = decodeURIComponent(window.location.hash.slice(1));
      } catch {
        return;
      }
      if (!id) return;
      const target = tabsRef.current.find((item) => item.id === id || item.bands.some((band) => band.id === id || band.blocks.some((block) => block.id === id)));
      if (!target) return;
      if (target.id !== tabIdRef.current) {
        /* La sección todavía no existe: se baja hasta ella cuando la pestaña ya se pintó */
        if (target.id !== id) pendingScroll.current = id;
        setTabId(target.id);
      }
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  useEffect(() => {
    const id = pendingScroll.current;
    if (!id) return;
    const el = document.getElementById(id);
    /* En el primer montaje la sección todavía no está: se espera al cambio de pestaña */
    if (!el) return;
    pendingScroll.current = null;
    el.scrollIntoView();
  }, [tabId]);

  /* El encabezado fijo mide 56 px: sin esto, al enfocar con teclado un elemento
     de arriba de la pantalla quedaría tapado */
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.style.scrollPaddingTop;
    root.style.scrollPaddingTop = "5rem";
    return () => {
      root.style.scrollPaddingTop = previous;
    };
  }, []);

  /* Sección que se está leyendo, para marcarla en el menú lateral */
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.3;
      let current: string | null = null;
      for (const band of tab.bands) {
        const el = document.getElementById(band.id);
        if (el && el.getBoundingClientRect().top <= line) current = band.id;
      }
      setActiveBand(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [tab]);

  /* Teclado de las pestañas: flechas, Inicio y Fin (patrón WAI-ARIA) */
  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = g.tabs.length - 1;
    let next = -1;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    if (next < 0) return;
    event.preventDefault();
    selectTab(g.tabs[next].id);
    document.getElementById(`tab-${g.tabs[next].id}`)?.focus();
  };

  return (
    <div className="relative min-h-screen bg-[#050505]">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#050505]/95">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <a href="/bellido-asesoramientos" className="fit-focus inline-flex min-h-10 items-center rounded text-sm font-medium text-fg-soft transition-colors hover:text-fg">
            {ui.back}
          </a>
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

      <main className="mx-auto max-w-6xl px-4 pb-24 pt-10 sm:px-6">
        <h1 className="font-hub text-[clamp(2.25rem,6vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-fg">{g.title}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-fg-soft">{g.subtitle}</p>
        <p className="mt-3 max-w-3xl text-sm text-fg-muted">{withMarks(g.checked)}</p>

        {/* Pestañas: son el índice principal. Los cuadritos de color de cada
            una son sus secciones, con el mismo color que tienen abajo. */}
        <div role="tablist" aria-label={ui.tabs} className="mt-10 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
          {g.tabs.map((item, i) => {
            const selected = item.id === tab.id;
            return (
              <button
                key={item.id}
                id={`tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="guia-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => selectTab(item.id)}
                onKeyDown={(event) => onTabKeyDown(event, i)}
                className={`fit-focus relative flex h-full flex-col rounded-2xl border p-3 text-left transition-colors sm:p-5 ${
                  selected ? "border-cyan bg-cyan/[0.08]" : "border-white/10 bg-white/[0.02] hover:border-white/30 hover:bg-white/[0.05]"
                }`}
              >
                <span className="font-hub text-2xl font-semibold tabular-nums text-cyan sm:text-3xl">{pad(i + 1)}</span>
                <span className="mt-2 font-hub text-sm font-semibold leading-snug text-fg sm:text-lg">{item.label}</span>
                <span className="mt-2 hidden text-sm leading-relaxed text-fg-muted sm:block">{item.summary}</span>
                <span className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-1.5 pt-3">
                  <span aria-hidden="true" className="flex gap-1">
                    {item.bands.map((band) => (
                      <span key={band.id} className="h-2 w-3 rounded-full sm:w-6" style={{ background: TONES[band.tone].ink }} />
                    ))}
                  </span>
                  <span className="whitespace-nowrap text-xs tabular-nums text-fg-muted">{ui.sectionsCount.replace("{n}", String(item.bands.length))}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-10 lg:grid lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-10">
          <nav aria-label={ui.toc} className="hidden lg:block">
            <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-2">
              <Menu tabs={g.tabs} tabId={tab.id} activeBand={activeBand} onSelect={(id) => selectTab(id, true)} sources={ui.sources} />
            </div>
          </nav>

          <div ref={panelRef} id="guia-panel" role="tabpanel" aria-labelledby={`tab-${tab.id}`} className="min-w-0 scroll-mt-20">
            <TabPanel key={tab.id} tab={tab} ui={ui} />
          </div>
        </div>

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
                  className="fit-focus inline-flex min-h-8 items-center rounded text-sm text-fg-soft underline decoration-white/25 underline-offset-4 transition-colors hover:text-fg hover:decoration-cyan"
                >
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}

/* Menú lateral (desde lg): las cuatro pestañas y, abierta la activa, sus
   secciones con su color. La que se está leyendo queda marcada. */
function Menu({ tabs, tabId, activeBand, onSelect, sources }: { tabs: GuideTab[]; tabId: string; activeBand: string | null; onSelect: (id: string) => void; sources: string }) {
  return (
    <ol className="space-y-3 text-sm">
      {tabs.map((item, i) => {
        const open = item.id === tabId;
        return (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => onSelect(item.id)}
              aria-current={open ? "true" : undefined}
              className={`fit-focus flex w-full items-start gap-2 rounded-xl px-3 py-2 text-left font-semibold transition-colors ${open ? "bg-cyan/10 text-fg" : "text-fg-soft hover:bg-white/5 hover:text-fg"}`}
            >
              <span className="font-hub tabular-nums text-cyan">{pad(i + 1)}</span>
              <span className="min-w-0">{item.label}</span>
            </button>
            {open && (
              <ol className="mt-2 space-y-1 pl-3">
                {item.bands.map((band, bi) => {
                  const current = activeBand === band.id;
                  return (
                    <li key={band.id} style={toneStyle(band.tone)}>
                      <a
                        href={`#${band.id}`}
                        aria-current={current ? "location" : undefined}
                        className={`fit-focus flex items-start gap-2 rounded-lg border-l-[3px] border-[color:var(--tone-ink)] py-1.5 pl-2.5 pr-2 transition-colors ${
                          current ? "bg-[var(--tone-bg)] text-fg" : "text-fg-muted hover:bg-white/5 hover:text-fg"
                        }`}
                      >
                        <span className="tabular-nums text-[color:var(--tone-ink)]">{pad(bi + 1)}</span>
                        <span className="min-w-0">{band.title}</span>
                      </a>
                    </li>
                  );
                })}
              </ol>
            )}
          </li>
        );
      })}
      <li>
        <a href="#fuentes" className="fit-focus flex rounded-xl px-3 py-2 font-semibold text-fg-soft hover:bg-white/5 hover:text-fg">
          {sources}
        </a>
      </li>
    </ol>
  );
}

function TabPanel({ tab, ui }: { tab: GuideTab; ui: Ui }) {
  return (
    <>
      <header>
        <h2 className="font-hub text-[clamp(1.75rem,4.5vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-fg [text-wrap:balance]">{tab.title}</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-fg-soft">{withMarks(tab.intro)}</p>
      </header>

      {/* Índice de la pestaña: una tarjeta por sección, del color de su sección */}
      <nav id="guia-indice" aria-label={ui.inTab} className="mt-8 scroll-mt-24">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan">{ui.inTab}</p>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {tab.bands.map((band, i) => (
            <li key={band.id} style={toneStyle(band.tone)}>
              <a
                href={`#${band.id}`}
                className="fit-focus group flex h-full gap-4 rounded-2xl border border-[color:var(--tone-edge)] bg-[var(--tone-bg)] p-4 transition-colors hover:border-[color:var(--tone-ink)]"
              >
                <span className="font-hub text-3xl font-semibold tabular-nums text-[color:var(--tone-ink)]">{pad(i + 1)}</span>
                <span className="min-w-0">
                  <span className="block font-semibold leading-snug text-fg">{band.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-fg-muted">{band.summary}</span>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="mt-10">
        {tab.bands.map((band, i) => (
          <Band key={band.id} band={band} n={i + 1} ui={ui} />
        ))}
      </div>
    </>
  );
}

/* Una sección: franja con su color de fondo. En el celular ocupa todo el
   ancho de la pantalla, así el cambio de color marca el cambio de sección. */
function Band({ band, n, ui }: { band: GuideBand; n: number; ui: Ui }) {
  const artworks = band.artworks ?? [];
  const isPosts = artworks.some((a) => a.kind === "post");
  return (
    <section
      id={band.id}
      aria-labelledby={`${band.id}-title`}
      style={toneStyle(band.tone)}
      className="-mx-4 mt-6 scroll-mt-20 border-y border-[color:var(--tone-edge)] bg-[var(--tone-bg)] px-4 py-8 first:mt-0 sm:mx-0 sm:mt-12 sm:rounded-[2rem] sm:border sm:p-8 lg:p-10"
    >
      <header>
        <div className="flex items-center gap-4">
          <span className="font-hub text-5xl font-semibold leading-none tabular-nums text-[color:var(--tone-ink)]">{pad(n)}</span>
          <span aria-hidden="true" className="h-px flex-1 bg-[color:var(--tone-edge)]" />
          <a
            href="#guia-indice"
            className="fit-focus inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border border-[color:var(--tone-edge)] px-3 text-xs font-semibold text-fg-soft transition-colors hover:border-[color:var(--tone-ink)] hover:text-fg"
          >
            <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
            {ui.backToIndex}
          </a>
        </div>
        <h3 id={`${band.id}-title`} className="mt-4 font-hub text-[clamp(1.5rem,3.5vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-fg [text-wrap:balance]">
          {band.title}
        </h3>
        <p className="mt-2 max-w-3xl text-sm text-fg-muted">{band.summary}</p>
        {band.intro && <p className="mt-4 max-w-3xl leading-relaxed text-fg-soft">{withMarks(band.intro)}</p>}
      </header>

      {band.reference && (
        <div className="mt-8">
          <Reference data={band.reference} artworks={artworks} />
        </div>
      )}

      {artworks.length > 0 && (
        <div className="mt-8">
          <h4 className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--tone-ink)]">{ui.downloads}</h4>
          <div className={`mt-4 grid gap-4 ${isPosts ? "md:grid-cols-2" : ""}`}>
            {artworks.map((art) => (
              <ArtworkCard key={art.id} art={art} ui={ui} />
            ))}
          </div>
        </div>
      )}

      <div className="mt-8 space-y-4">
        {band.blocks.map((block, i) => (
          <Block key={block.id} block={block} number={`${n}.${i + 1}`} ui={ui} />
        ))}
      </div>
    </section>
  );
}

function Bullet({ item }: { item: GuideBullet }) {
  return (
    <li className="flex gap-3 text-[15px] leading-relaxed text-fg-soft">
      <span aria-hidden="true" className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--tone-ink)]" />
      <span className="min-w-0">
        {typeof item === "string" ? (
          withMarks(item)
        ) : (
          <>
            <strong className="font-semibold text-fg">{item.lead}</strong> {withMarks(item.text)}
          </>
        )}
      </span>
    </li>
  );
}

function Block({ block, number, ui }: { block: GuideBlock; number: string; ui: Ui }) {
  return (
    <section id={block.id} aria-labelledby={`${block.id}-title`} className="scroll-mt-20 rounded-2xl border border-[color:var(--tone-edge)] bg-black/25 p-4 sm:p-6">
      <h4 id={`${block.id}-title`} className="font-hub text-xl font-semibold text-fg [text-wrap:balance] md:text-2xl">
        <span className="mr-2 tabular-nums text-[color:var(--tone-ink)]">{number}</span>
        {withMarks(block.title)}
      </h4>
      {block.intro && <p className="mt-3 leading-relaxed text-fg-soft">{withMarks(block.intro)}</p>}
      {block.bullets && (
        <ul className="mt-4 space-y-3">
          {block.bullets.map((item, i) => (
            <Bullet key={i} item={item} />
          ))}
        </ul>
      )}
      {block.weeks && (
        <ol className="mt-5 grid gap-3 sm:grid-cols-2">
          {block.weeks.map((week) => (
            <li key={week.title} className="rounded-2xl border border-[color:var(--tone-edge)] bg-black/20 p-4">
              <p className="text-sm font-semibold text-fg">{week.title}</p>
              <ul className="mt-3 space-y-2">
                {week.items.map((item) => (
                  <li key={item} className="flex gap-2 text-sm leading-relaxed text-fg-soft">
                    <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--tone-ink)]" />
                    <span className="min-w-0">{item}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      )}
      {block.experience && <ExperienceBlock data={block.experience} ui={ui} />}
      {block.examples?.map((example) => (
        <Example key={example.label} example={example} ui={ui} />
      ))}
    </section>
  );
}

/* Experiencia: el esquema de cómo quedaría la sección y, por cargo, la
   descripción lista para copiar con sus aptitudes sugeridas. `copyCompanies`
   limita de qué empresas se muestran los textos (sin él, todas; con [], ninguna). */
function ExperienceBlock({ data, ui }: { data: GuideExperience; ui: Ui }) {
  const roles = data.companies
    .filter((company) => !data.copyCompanies || data.copyCompanies.includes(company.company))
    .flatMap((company) => company.roles.map((role) => ({ company: company.company, role })));
  return (
    <>
      <div className="mt-6">
        <ExperienceReference data={data} />
      </div>
      {roles.map(({ company, role }) => (
        <Example key={`${company}-${role.title}`} example={{ label: `${role.title} · ${company}`, text: role.description, limit: 2000, skills: role.skills }} ui={ui} />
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
    <figure className="mt-5 rounded-2xl border border-[color:var(--tone-edge)] bg-black/30 p-4 sm:p-5">
      <figcaption className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--tone-ink)]">{example.label}</span>
        <span className="flex items-center gap-3">
          {example.limit && (
            <span className="text-xs tabular-nums text-fg-muted">
              {example.text.length} / {example.limit}
            </span>
          )}
          <button
            type="button"
            onClick={() => void copy()}
            className="fit-focus inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 px-3 text-xs font-semibold text-fg-soft transition-colors hover:border-white/40 hover:text-fg"
          >
            {copied ? <Check aria-hidden="true" className="h-3.5 w-3.5 text-cyan" /> : <Copy aria-hidden="true" className="h-3.5 w-3.5" />}
            <span aria-live="polite">{copied ? ui.copied : ui.copy}</span>
          </button>
        </span>
      </figcaption>
      <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-fg">{withMarks(example.text)}</p>
      {example.skills && example.skills.length > 0 && (
        <p className="mt-3 border-t border-[color:var(--tone-edge)] pt-3 text-xs leading-relaxed text-fg-muted">
          <span className="font-semibold text-fg-soft">{ui.skills}:</span> {example.skills.join(" · ")}
        </p>
      )}
    </figure>
  );
}
