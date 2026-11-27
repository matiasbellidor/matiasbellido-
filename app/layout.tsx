import type { Metadata, Viewport } from "next";
import { LanguageProvider } from "@/context/LanguageContext";
import { ModalProvider } from "@/context/ModalContext";
import CursorGlow from "@/components/CursorGlow";
import { SITE_URL } from "@/lib/site";
import { Inter } from "next/font/google";
import "./globals.css";

/* Única fuente del sitio (también la de los títulos, ver tailwind.config.ts) */
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

/* metadataBase: el dominio real del deploy (lib/site.ts). Las rutas hijas
   heredan la base y resuelven sus canonical y OG contra ella. La imagen para
   compartir sale de app/opengraph-image.tsx. */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: "Matías Bellido — Actuario & Data Analyst",
  description: "Portfolio profesional de Matías Bellido. Actuario, Data Analyst y emprendedor enfocado en soluciones digitales y gestión estratégica.",
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    title: "Matías Bellido — Actuario & Data Analyst",
    description: "Portfolio profesional de Matías Bellido. Actuario, Data Analyst y emprendedor enfocado en soluciones digitales y gestión estratégica.",
    url: "/",
    siteName: "Portfolio Bellido",
    locale: "es_AR",
    alternateLocale: ["en_US"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Matías Bellido — Actuario & Data Analyst",
    description: "Portfolio profesional de Matías Bellido.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/icon.png" type="image/png" sizes="any" />
        {/* Antes del primer paint: tema guardado (sin flash claro→oscuro;
            /fitness es siempre oscuro) y, si la intro ya se vio en esta sesión,
            marca el <html> para que el loader no aparezca ni un cuadro.
            Para volver a verla: abrir la URL con ?intro. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var d=document.documentElement,t=localStorage.getItem("theme");if(location.pathname.indexOf("/fitness")===0||t!=="light")d.classList.add("dark");if(sessionStorage.getItem("intro-seen")&&!/[?&]intro\\b/.test(location.search))d.classList.add("intro-seen")}catch(e){}`,
          }}
        />
      </head>
      <body className={`${inter.variable} font-sans bg-[var(--bg)] text-[var(--fg)] transition-colors`}>
        <LanguageProvider>
          <ModalProvider>
            {children}
          </ModalProvider>
        </LanguageProvider>
        {/* Resplandor que sigue al mouse, en todas las páginas (solo con mouse; ver globals.css) */}
        <CursorGlow />
      </body>
    </html>
  );
} 