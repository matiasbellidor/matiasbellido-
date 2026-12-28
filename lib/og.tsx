import { ImageResponse } from "next/og";
import { SITE_HOST } from "@/lib/site";

/* Imagen para compartir (Open Graph, 1200 × 630) con la identidad del sitio: fondo #0F172A → negro, volanta dorada
   #C9A961, título blanco y dominio en cian #00E5FF. La usan las rutas de Bellido Asesoramientos desde su
   opengraph-image.tsx con los textos que esa página ya publica; la home tiene su imagen fija (app/opengraph-image.jpg). */
export const OG_SIZE = { width: 1200, height: 630 };

type BrandOg = { kicker: string; title: string; subtitle: string };

export function brandOg({ kicker, title, subtitle }: BrandOg) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #0F172A 0%, #070b14 55%, #050505 100%)",
          color: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", fontSize: 24, letterSpacing: 6, color: "#C9A961", textTransform: "uppercase" }}>{kicker}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 74, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>{title}</div>
          <div style={{ display: "flex", marginTop: 26, fontSize: 32, lineHeight: 1.35, color: "rgba(255,255,255,0.76)" }}>{subtitle}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", fontSize: 24, color: "#00E5FF" }}>
          <div style={{ display: "flex", width: 48, height: 4, marginRight: 16, background: "#00E5FF" }} />
          {SITE_HOST}
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
