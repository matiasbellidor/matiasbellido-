import iconSrc from "@/app/icon.png";
import type { ArtworkKind, GuideArtwork } from "@/lib/founder/types";

/* Piezas de marca dibujadas en canvas al tamaño exacto (portadas, logo y
   posts), con la identidad de la web: negro #050505, cian, dorado, Plus
   Jakarta Sans en los títulos, Inter en el texto y el logotipo en Cinzel.
   Sin dependencias: usa las fuentes que ya cargó la página y la «B» del
   sitio. El texto llega por props desde el servidor (lib/founder/guide.ts). */

export const ARTWORK_SIZE: Record<ArtworkKind, [number, number]> = {
  banner: [1584, 396],
  cover: [1512, 256],
  logo: [400, 400],
  post: [1080, 1080],
};

const BLACK = "#050505";
const WHITE = "#FFFFFF";
const SOFT = "rgba(255,255,255,0.74)";
const GOLD = "#C9A961";
const CYAN = "#00E5FF";

/* Dónde se miden los dos tonos del degradé diagonal del fondo del ícono
   (fracción del lado, sobre la diagonal y lejos de la «B») */
const SHADE_AT: [number, number] = [0.16, 0.84];

type Rgb = [number, number, number];
type Env = { display: string; italic: string; body: string; brand: string; icon: HTMLImageElement; shade: [Rgb, Rgb] };
type Ctx = CanvasRenderingContext2D & { letterSpacing?: string };

let envPromise: Promise<Env> | null = null;

/* Fuentes y ícono, una sola vez por página */
export function loadArtworkEnv(): Promise<Env> {
  envPromise ??= (async () => {
    const host = document.querySelector(".hub") ?? document.body;
    const styles = getComputedStyle(host);
    const read = (name: string, fallback: string) => styles.getPropertyValue(name).trim() || fallback;
    const display = read("--font-hub-display", "system-ui, sans-serif");
    const italic = read("--font-hub-italic", display);
    const body = read("--font-inter", "system-ui, sans-serif");
    const brand = '"Bellido Cinzel", Georgia, serif';
    await Promise.all([
      document.fonts.load(`800 64px ${display}`),
      document.fonts.load(`italic 600 64px ${italic}`),
      document.fonts.load(`500 32px ${body}`),
      document.fonts.load(`700 32px ${body}`),
      document.fonts.load(`700 64px ${brand}`, "BELLIDO"),
    ]).catch(() => undefined);
    const icon = new Image();
    icon.src = iconSrc.src;
    await icon.decode().catch(() => undefined);
    /* Los dos tonos del degradé del ícono: el logo cuadrado los extiende a
       todo el fondo, sin costuras */
    let shade: [Rgb, Rgb] = [
      [23, 23, 23],
      [13, 13, 13],
    ];
    try {
      const probe = document.createElement("canvas");
      probe.width = icon.naturalWidth;
      probe.height = icon.naturalHeight;
      const p = probe.getContext("2d");
      if (p && probe.width) {
        p.drawImage(icon, 0, 0);
        const at = (f: number): Rgb => {
          const [r, g, b] = p.getImageData(Math.round(probe.width * f), Math.round(probe.height * f), 1, 1).data;
          return [r, g, b];
        };
        shade = [at(SHADE_AT[0]), at(SHADE_AT[1])];
      }
    } catch {
      /* sin acceso a los píxeles: quedan los tonos medidos a mano */
    }
    return { display, italic, body, brand, icon, shade };
  })();
  return envPromise;
}

function spacing(ctx: Ctx, value: string) {
  if ("letterSpacing" in ctx) ctx.letterSpacing = value;
}

function glow(ctx: Ctx, x: number, y: number, r: number, color: string) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
}

/* Fondo de la marca: negro, resplandor cian arriba a la derecha, dorado abajo
   a la izquierda y una retícula fina que se desvanece hacia los bordes */
function backdrop(ctx: Ctx, w: number, h: number) {
  ctx.fillStyle = BLACK;
  ctx.fillRect(0, 0, w, h);
  const big = Math.max(w, h);
  glow(ctx, w * 0.92, -h * 0.08, big * 0.72, "rgba(0,229,255,0.16)");
  glow(ctx, w * 0.04, h * 1.1, big * 0.66, "rgba(201,169,97,0.15)");
  ctx.save();
  ctx.strokeStyle = "rgba(255,255,255,0.05)";
  ctx.lineWidth = 1;
  const step = Math.max(48, Math.round(Math.min(w, h) / 5.5));
  for (let x = step; x < w; x += step) {
    ctx.beginPath();
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, h);
    ctx.stroke();
  }
  for (let y = step; y < h; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(w, y + 0.5);
    ctx.stroke();
  }
  ctx.restore();
  const v = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.25, w / 2, h / 2, big * 0.75);
  v.addColorStop(0, "rgba(5,5,5,0)");
  v.addColorStop(1, "rgba(5,5,5,0.9)");
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, w, h);
}

/* Logotipo: "BELLIDO" en Cinzel y debajo "ASESORAMIENTOS" repartido en el
   mismo ancho, como el BrandName de la web */
function wordmark(ctx: Ctx, env: Env, x: number, y: number, size: number, align: "left" | "right" = "left") {
  ctx.save();
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  spacing(ctx, "0px");
  ctx.font = `700 ${size}px ${env.brand}`;
  const top = "BELLIDO";
  const width = ctx.measureText(top).width;
  const left = align === "right" ? x - width : x;
  ctx.fillStyle = WHITE;
  ctx.fillText(top, left, y);
  const sub = [..."ASESORAMIENTOS"];
  const subSize = Math.round(size * 0.34);
  ctx.font = `600 ${subSize}px ${env.body}`;
  ctx.fillStyle = CYAN;
  const widths = sub.map((letter) => ctx.measureText(letter).width);
  const gap = (width - widths.reduce((a, b) => a + b, 0)) / (sub.length - 1);
  let cx = left;
  const sy = y + subSize * 1.4;
  sub.forEach((letter, i) => {
    ctx.fillText(letter, cx, sy);
    cx += widths[i] + gap;
  });
  ctx.restore();
}

/* Renglones parejos (como text-wrap: balance): el ancho más angosto que
   mantiene la misma cantidad de renglones, así no queda una palabra sola
   abajo */
function balance(maxWidth: number, count: (width: number) => number) {
  const target = count(maxWidth);
  if (target < 2) return maxWidth;
  let lo = maxWidth / target;
  let hi = maxWidth;
  for (let i = 0; i < 14; i++) {
    const mid = (lo + hi) / 2;
    if (count(mid) > target) lo = mid;
    else hi = mid;
  }
  return hi;
}

function wrap(ctx: Ctx, text: string, maxWidth: number) {
  const words = text.split(/\s+/).filter(Boolean);
  const lay = (width: number) => {
    const lines: string[] = [];
    let line = "";
    for (const word of words) {
      const next = line ? `${line} ${word}` : word;
      if (line && ctx.measureText(next).width > width) {
        lines.push(line);
        line = word;
      } else {
        line = next;
      }
    }
    if (line) lines.push(line);
    return lines;
  };
  return lay(balance(maxWidth, (width) => lay(width).length));
}

/* Párrafo en renglones parejos. Con dry no dibuja: solo mide (para centrar).
   Devuelve la línea de base del último renglón. */
function paragraph(ctx: Ctx, text: string, x: number, y: number, maxWidth: number, font: string, color: string, lineHeight: number, dry = false) {
  ctx.save();
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = "left";
  const lines = wrap(ctx, text, maxWidth);
  if (!dry) lines.forEach((line, i) => ctx.fillText(line, x, y + i * lineHeight));
  ctx.restore();
  return y + (lines.length - 1) * lineHeight;
}

/* Título con la palabra acento en itálica dorada, en renglones parejos. Con
   dry no dibuja: solo mide. Devuelve la línea de base del último renglón. */
function title(ctx: Ctx, env: Env, text: string, accent: string | undefined, x: number, y: number, maxWidth: number, size: number, align: "left" | "right" = "left", dry = false) {
  const normal = `800 ${size}px ${env.display}`;
  const italic = `italic 600 ${size}px ${env.italic}`;
  const start = accent ? text.indexOf(accent) : -1;
  const end = start >= 0 && accent ? start + accent.length : -1;
  ctx.save();
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  spacing(ctx, `${-0.025 * size}px`);
  let at = 0;
  const words = text
    .split(" ")
    .filter(Boolean)
    .map((word) => {
      const wStart = text.indexOf(word, at);
      at = wStart + word.length;
      const isAccent = start >= 0 && wStart < end && at > start;
      ctx.font = isAccent ? italic : normal;
      return { text: word, accent: isAccent, width: ctx.measureText(word).width };
    });
  ctx.font = normal;
  const space = ctx.measureText(" ").width + 0.12 * size;
  const lay = (limit: number) => {
    const lines: (typeof words)[] = [[]];
    let lineWidth = 0;
    for (const word of words) {
      const current = lines[lines.length - 1];
      const add = current.length ? space + word.width : word.width;
      if (current.length && lineWidth + add > limit) {
        lines.push([word]);
        lineWidth = word.width;
      } else {
        current.push(word);
        lineWidth += add;
      }
    }
    return lines;
  };
  const lines = lay(balance(maxWidth, (limit) => lay(limit).length));
  const lineHeight = size * 1.06;
  if (!dry) {
    lines.forEach((line, i) => {
      const total = line.reduce((sum, word, j) => sum + word.width + (j ? space : 0), 0);
      let cx = align === "right" ? x - total : x;
      for (const word of line) {
        ctx.font = word.accent ? italic : normal;
        ctx.fillStyle = word.accent ? GOLD : WHITE;
        ctx.fillText(word.text, cx, y + i * lineHeight);
        cx += word.width + space;
      }
    });
  }
  ctx.restore();
  return y + (lines.length - 1) * lineHeight;
}

function kicker(ctx: Ctx, env: Env, text: string, x: number, y: number) {
  ctx.save();
  ctx.font = `700 26px ${env.body}`;
  ctx.fillStyle = GOLD;
  ctx.textAlign = "left";
  spacing(ctx, "5px");
  ctx.fillText(text.toUpperCase(), x, y);
  ctx.restore();
}

function footer(ctx: Ctx, env: Env, w: number, h: number, m: number) {
  const size = 64;
  if (env.icon.naturalWidth) ctx.drawImage(env.icon, m, h - m - size, size, size);
  wordmark(ctx, env, m + size + 24, h - m - size + 36, 36);
  ctx.save();
  ctx.strokeStyle = "rgba(255,255,255,0.1)";
  ctx.beginPath();
  ctx.moveTo(m, h - m - size - 36.5);
  ctx.lineTo(w - m, h - m - size - 36.5);
  ctx.stroke();
  ctx.restore();
}

/* Portada del perfil: el texto va a la derecha porque la foto tapa la
   esquina de abajo a la izquierda */
function drawBanner(ctx: Ctx, env: Env, art: GuideArtwork, w: number, h: number) {
  backdrop(ctx, w, h);
  const right = w - 96;
  title(ctx, env, art.title ?? "", undefined, right, 172, w * 0.6, 68, "right");
  const [first = "", second = ""] = art.lines ?? [];
  ctx.save();
  ctx.textAlign = "right";
  ctx.font = `500 30px ${env.body}`;
  ctx.fillStyle = SOFT;
  ctx.fillText(first, right, 226);
  ctx.font = `700 22px ${env.body}`;
  ctx.fillStyle = GOLD;
  spacing(ctx, "4px");
  const upper = second.toUpperCase();
  ctx.fillText(upper, right, 276);
  /* Raya dorada delante de la última línea, como la de los posts */
  if (upper) ctx.fillRect(right - ctx.measureText(upper).width - 64, 267, 44, 3);
  ctx.restore();
}

function drawCover(ctx: Ctx, env: Env, art: GuideArtwork, w: number, h: number) {
  backdrop(ctx, w, h);
  const left = 420;
  title(ctx, env, art.title ?? "", art.accent, left, 122, w - left - 340, 44);
  paragraph(ctx, art.lines?.[0] ?? "", left, 168, w - left - 340, `500 22px ${env.body}`, SOFT, 30);
  wordmark(ctx, env, w - 72, 112, 38, "right");
}

/* Logo cuadrado: la «B» del ícono sin sus esquinas redondeadas ni su borde
   claro, sobre el mismo degradé diagonal extendido a todo el cuadrado, así
   LinkedIn lo recorta limpio */
function drawLogo(ctx: Ctx, env: Env, w: number, h: number) {
  const src = env.icon.naturalWidth || 256;
  const crop = Math.round(src * 0.094);
  const k = (w * 0.9) / src;
  const d = w / 2 - (src / 2 - crop) * k;
  const [fa, fb] = SHADE_AT;
  const [from, to] = env.shade;
  /* Tono que tendría el ícono en ese punto de la diagonal del logo */
  const tone = (along: number) => {
    const u = ((crop + (along - d) / k) / src - fa) / (fb - fa);
    return `rgb(${from.map((c, i) => Math.min(255, Math.max(0, Math.round(c + (to[i] - c) * u)))).join(",")})`;
  };
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, tone(0));
  g.addColorStop(1, tone(w));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  if (!env.icon.naturalWidth) return;
  const size = src - crop * 2;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(env.icon, crop, crop, size, size, d, d, size * k, size * k);
}

function drawPost(ctx: Ctx, env: Env, art: GuideArtwork, w: number, h: number) {
  backdrop(ctx, w, h);
  const m = 96;
  const max = w - m * 2;
  if (art.kicker) kicker(ctx, env, art.kicker, m, 150);
  const lines = art.lines ?? [];
  /* Los bloques cortos se centran entre la volanta y la línea del pie, para
     que la pieza no quede vacía abajo. block(top, dry) dibuja desde top (o
     solo mide) y devuelve su alto. */
  const zoneTop = 214;
  const zoneBottom = h - m - 64 - 36 - 72;
  const centered = (block: (top: number, dry: boolean) => number) => {
    const height = block(0, true);
    block(Math.max(zoneTop, zoneTop + (zoneBottom - zoneTop - height) / 2), false);
  };

  switch (art.layout) {
    case "steps": {
      title(ctx, env, art.title ?? "", art.accent, m, 290, max, 84);
      lines.forEach((line, i) => {
        const y = 520 + i * 100;
        ctx.save();
        ctx.font = `800 44px ${env.display}`;
        ctx.fillStyle = GOLD;
        ctx.fillText(String(i + 1).padStart(2, "0"), m, y);
        ctx.font = `700 46px ${env.display}`;
        ctx.fillStyle = WHITE;
        ctx.fillText(line, m + 110, y);
        ctx.strokeStyle = "rgba(255,255,255,0.1)";
        ctx.beginPath();
        ctx.moveTo(m, y + 34.5);
        ctx.lineTo(w - m, y + 34.5);
        ctx.stroke();
        ctx.restore();
      });
      break;
    }
    case "services": {
      title(ctx, env, art.title ?? "", art.accent, m, 290, max, 84);
      let y = 440;
      for (const line of lines) {
        const [name, desc = ""] = line.split("|");
        ctx.fillStyle = GOLD;
        ctx.fillRect(m, y - 44, 6, 150);
        ctx.save();
        ctx.font = `800 52px ${env.display}`;
        ctx.fillStyle = WHITE;
        ctx.fillText(name, m + 36, y);
        ctx.restore();
        paragraph(ctx, desc, m + 36, y + 56, max - 36, `500 32px ${env.body}`, SOFT, 44);
        y += 210;
      }
      break;
    }
    case "stat": {
      centered((top, dry) => {
        const base = top + 245;
        if (!dry) {
          ctx.save();
          ctx.font = `800 340px ${env.display}`;
          ctx.fillStyle = GOLD;
          spacing(ctx, "-14px");
          ctx.fillText(art.title ?? "", m - 12, base);
          ctx.restore();
        }
        return paragraph(ctx, lines[0] ?? "", m, base + 100, max, `700 52px ${env.display}`, WHITE, 62, dry) + 14 - top;
      });
      break;
    }
    case "quote": {
      centered((top, dry) => {
        if (!dry) {
          ctx.fillStyle = GOLD;
          ctx.fillRect(m, top, 80, 6);
        }
        const bottom = title(ctx, env, art.title ?? "", art.accent, m, top + 112, max, 78, "left", dry);
        return paragraph(ctx, lines[0] ?? "", m, bottom + 96, max, `500 38px ${env.body}`, SOFT, 54, dry) + 10 - top;
      });
      break;
    }
    default: {
      centered((top, dry) => {
        const bottom = title(ctx, env, art.title ?? "", art.accent, m, top + 80, max, 104, "left", dry);
        let end = paragraph(ctx, lines[0] ?? "", m, bottom + 110, max, `500 38px ${env.body}`, SOFT, 52, dry);
        if (lines[1]) {
          end += 66;
          if (!dry) {
            ctx.save();
            ctx.font = `700 30px ${env.body}`;
            ctx.fillStyle = GOLD;
            ctx.fillText(lines[1], m, end);
            ctx.restore();
          }
        }
        return end + 10 - top;
      });
    }
  }
  footer(ctx, env, w, h, m);
}

export function renderArtwork(canvas: HTMLCanvasElement, art: GuideArtwork, env: Env) {
  const [w, h] = ARTWORK_SIZE[art.kind];
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d") as Ctx | null;
  if (!ctx) return;
  ctx.textBaseline = "alphabetic";
  if (art.kind === "banner") drawBanner(ctx, env, art, w, h);
  else if (art.kind === "cover") drawCover(ctx, env, art, w, h);
  else if (art.kind === "logo") drawLogo(ctx, env, w, h);
  else drawPost(ctx, env, art, w, h);
}

export function downloadCanvas(canvas: HTMLCanvasElement, file: string) {
  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = file;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 2000);
  }, "image/png");
}
