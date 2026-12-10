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
            Para volver a verla: abrir la URL con ?intro.
            Intro de la raíz (components/BellidoIntro.tsx + .bintro en globals.css): solo en "/",
            una vez por sesión (sessionStorage "bi") y sin "reducir movimiento". Pone html.bi antes
            del primer paint (sin JS no se ve), y solo entonces precarga la B y Montserrat (la
            fuente la declara acá con FontFace) y empieza a decodificar la B. Salta al fade con un
            clic, toque, tecla o rueda (pointerdown cubre el toque; html.bi-x).
            Arranque: este script corre recién cuando llegó el CSS (va después de las hojas de
            estilo), así que la espera de la B y la fuente es el tiempo hasta el primer cuadro; en
            ese cuadro (el primer requestAnimationFrame) pone html.bi-r y todo corre desde ahí.
            Esperar más después del primer paint sería, justamente, un cuadro quieto: con la CPU
            lenta el hilo principal queda ocupado hidratando la página y un arranque pedido aunque
            sea 100 ms después se corría casi un segundo. Lo que falte queda marcado (html.bi-nb /
            bi-nf) y aparece con un fundido al llegar (bi-b / bi-f). Al terminar saca todas las
            clases bi* y avisa con "bi-end" (React quita la intro del DOM). Respaldo: a los 6 s se
            cierra sola. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var d=document.documentElement,t=localStorage.getItem("theme");if(location.pathname.indexOf("/fitness")===0||t!=="light")d.classList.add("dark");if(sessionStorage.getItem("intro-seen")&&!/[?&]intro\\b/.test(location.search))d.classList.add("intro-seen");if(location.pathname=="/"&&!sessionStorage.bi&&!matchMedia("(prefers-reduced-motion:reduce)").matches){sessionStorage.bi=1;var c=d.classList,U="/bellido-b.webp",W="/fonts/montserrat-intro.woff2",E=["pointerdown","keydown","wheel"],O={capture:!0,passive:!0},b=0,f=0,r=0,m=new Image,M=new FontFace("Bellido Montserrat","url("+W+")",{weight:"500 600",display:"swap"}),S=function(){c.add("bi-x")},L=function(h,a){var k=document.createElement("link");k.rel="preload";k.as=a;k.href=h;k.fetchPriority="high";if(a=="font"){k.type="font/woff2";k.crossOrigin="anonymous"}document.head.append(k)},A=function(){r||(r=1,b||c.add("bi-nb"),f||c.add("bi-nf"),c.add("bi-r"))},B=function(){b=1;c.add("bi-b")},N=function(){f=1;c.add("bi-f")},F=function(e){var n=e.animationName;if(n=="bi-life"||n=="bi-x"){r=1;[].slice.call(c).forEach(function(x){x.indexOf("bi")||c.remove(x)});E.forEach(function(x){removeEventListener(x,S,O)});removeEventListener("animationend",F,!0);dispatchEvent(new Event("bi-end"))}};c.add("bi");L(U,"image");L(W,"font");m.src=U;m.decode().then(B,function(){});document.fonts.add(M);M.load().then(N,N);E.forEach(function(x){addEventListener(x,S,O)});addEventListener("animationend",F,!0);requestAnimationFrame(A);setTimeout(function(){c.contains("bi")&&F({animationName:"bi-x"})},6e3)}}catch(e){}`,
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