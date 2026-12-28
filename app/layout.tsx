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

/* metadataBase: el dominio real del deploy (lib/site.ts); las rutas hijas resuelven canonical y OG contra él.
   La imagen para compartir sale de app/opengraph-image.tsx. */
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
        {/* Antes del primer paint: tema guardado (sin flash; /fitness es siempre oscuro) e intro-seen si el loader
           ya se vio en la sesión (?intro la repite).
           Intro de la raíz (BellidoIntro + .bintro): solo en "/", una vez por sesión y sin "reducir movimiento".
           Pone html.bi, precarga la B y Montserrat y arranca en el primer cuadro (html.bi-r); lo que llega tarde
           aparece con un fundido. Clic, toque, tecla o rueda la saltan (bi-x); al terminar avisa con "bi-end".
           theme-color (barras del navegador en el celular), solo en "/": el fondo de la intro mientras se ve y
           después el color de arriba del sitio según el tema (#050a1c oscuro, #e2e7ed claro; Header lo sigue
           al cambiar de tema). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var d=document.documentElement,t=localStorage.getItem("theme");if(location.pathname.indexOf("/fitness")===0||t!=="light")d.classList.add("dark");var T=document.createElement("meta"),K=function(){T.content=d.classList.contains("dark")||d.classList.contains("bi")?"#050a1c":"#e2e7ed"};if(location.pathname=="/"){T.name="theme-color";document.head.append(T)}if(sessionStorage.getItem("intro-seen")&&!/[?&]intro\\b/.test(location.search))d.classList.add("intro-seen");if(location.pathname=="/"&&!sessionStorage.bi&&!matchMedia("(prefers-reduced-motion:reduce)").matches){sessionStorage.bi=1;var c=d.classList,U="/bellido-b.webp",W="/fonts/montserrat-intro.woff2",E=["pointerdown","keydown","wheel"],O={capture:!0,passive:!0},b=0,f=0,r=0,m=new Image,M=new FontFace("Bellido Montserrat","url("+W+")",{weight:"500 600",display:"swap"}),S=function(){c.add("bi-x")},L=function(h,a){var k=document.createElement("link");k.rel="preload";k.as=a;k.href=h;k.fetchPriority="high";if(a=="font"){k.type="font/woff2";k.crossOrigin="anonymous"}document.head.append(k)},A=function(){r||(r=1,b||c.add("bi-nb"),f||c.add("bi-nf"),c.add("bi-r"))},B=function(){b=1;c.add("bi-b")},N=function(){f=1;c.add("bi-f")},F=function(e){var n=e.animationName;if(n=="bi-life"||n=="bi-x"){r=1;[].slice.call(c).forEach(function(x){x.indexOf("bi")||c.remove(x)});E.forEach(function(x){removeEventListener(x,S,O)});removeEventListener("animationend",F,!0);K();dispatchEvent(new Event("bi-end"))}};c.add("bi");L(U,"image");L(W,"font");m.src=U;m.decode().then(B,function(){});document.fonts.add(M);M.load().then(N,N);E.forEach(function(x){addEventListener(x,S,O)});addEventListener("animationend",F,!0);requestAnimationFrame(A);setTimeout(function(){c.contains("bi")&&F({animationName:"bi-x"})},6e3)}K()}catch(e){}`,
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