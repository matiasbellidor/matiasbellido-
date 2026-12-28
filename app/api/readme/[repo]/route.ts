import { NextResponse } from "next/server";

/* README de un repo de GitHub para leerlo adentro del portfolio (DocViewer), sin salir a github.com. GitHub lo
   devuelve ya convertido a HTML y sin scripts (el mismo que muestra en su página); acá además se sacan por las dudas
   scripts, estilos, iframes y atributos on*, las imágenes y links relativos pasan a absolutos y los links externos
   se abren en otra pestaña. Solo los repos de esta lista: no es un proxy abierto. Cada README se guarda 5 minutos (acá y
   en el CDN): un cambio en GitHub aparece al rato sin redeploy, y GitHub, que sin token deja 60 pedidos por hora,
   recibe como mucho 12 por repo. */
const REPOS: Record<string, string> = {
  zira: "Goat-Builders/zira",
  picantehacka: "matiasbellidor/picante-hacka",
};

const FIVE_MIN = 5 * 60;

function clean(html: string, fullName: string) {
  const path = (p: string) => p.replace(/^\.?\//, "");
  const raw = (p: string) => `https://raw.githubusercontent.com/${fullName}/HEAD/${path(p)}`;
  const blob = (p: string) => `https://github.com/${fullName}/blob/HEAD/${path(p)}`;
  /* Relativo: sin esquema (https:, mailto:, data:), sin // y sin #. Los que empiezan con / son de github.com. */
  const isRelative = (url: string) => !/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(url);
  const absolute = (url: string, attr: "src" | "href") =>
    url.startsWith("/") ? `https://github.com${url}` : attr === "src" ? raw(url) : blob(url);

  return html
    .replace(/<(script|style|iframe|object|embed|form|template)\b[\s\S]*?<\/\1\s*>/gi, "")
    .replace(/<(script|style|iframe|object|embed|link|meta|base)\b[^>]*>/gi, "")
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/\s(href|src)\s*=\s*"\s*(?:javascript|vbscript):[^"]*"/gi, "")
    /* El ícono de link que GitHub pone al lado de cada título: se va, pero su id queda (el índice del README apunta
       ahí; DocViewer hace el salto adentro del visor) */
    .replace(/<a\b([^>]*)class="anchor"[^>]*>[\s\S]*?<\/a>/gi, (match) => {
      const id = /\sid="([^"]+)"/i.exec(match)?.[1];
      return id ? `<span id="${id}"></span>` : "";
    })
    .replace(/\s(src|href)="([^"]+)"/gi, (match, attr: "src" | "href", url: string) =>
      isRelative(url) ? ` ${attr}="${absolute(url, attr)}"` : match,
    )
    /* target y rel los pone esta función (GitHub ya trae algunos): sin duplicados */
    .replace(/<a\b[^>]*>/gi, (tag) => tag.replace(/\s(?:target|rel)\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, ""))
    .replace(/<a\s(?=[^>]*href="https?:)/gi, '<a target="_blank" rel="noopener noreferrer nofollow" ')
    .replace(/<img\s/gi, '<img loading="lazy" decoding="async" ');
}

export async function GET(_request: Request, { params }: { params: { repo: string } }) {
  const fullName = REPOS[params.repo];
  if (!fullName) return NextResponse.json({ error: "not_found" }, { status: 404 });

  try {
    const res = await fetch(`https://api.github.com/repos/${fullName}/readme`, {
      headers: {
        Accept: "application/vnd.github.html+json",
        "User-Agent": "portfolio-readme-viewer/1.0",
        "X-GitHub-Api-Version": "2022-11-28",
      },
      next: { revalidate: FIVE_MIN },
    });
    if (!res.ok) throw new Error(`GitHub ${res.status}`);
    const html = clean(await res.text(), fullName);
    return NextResponse.json(
      { html, url: `https://github.com/${fullName}` },
      { headers: { "Cache-Control": `public, s-maxage=${FIVE_MIN}, stale-while-revalidate=${FIVE_MIN * 12}` } },
    );
  } catch {
    return NextResponse.json({ error: "unavailable" }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}
