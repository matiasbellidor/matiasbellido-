/* Forma de la guía privada. Solo tipos (sin "server-only"): los componentes
   cliente que la dibujan los importan con `import type`, que no deja código. */

export type GuideBullet = string | { lead: string; text: string };

export type GuideExample = {
  label: string;
  text: string;
  /** Límite de caracteres de LinkedIn para ese campo: la guía muestra el conteo */
  limit?: number;
  /** Aptitudes sugeridas para ese texto (se muestran debajo) */
  skills?: string[];
};

/* Un cargo, en la sección Experiencia */
export type GuideRole = {
  title: string;
  /** Fechas como las muestra LinkedIn ("jun. de 2023 - actualidad") */
  dates: string;
  /** Inicio y fin ("2023-06"); sin fin, es un cargo actual. La duración
      ("3 años 6 meses") se calcula con esto, como LinkedIn */
  start: string;
  end?: string;
  /** Descripción del cargo, lista para copiar (límite de LinkedIn: 2000) */
  description: string;
  /** Aptitudes sugeridas para ese cargo */
  skills: string[];
};

/* Una empresa: con un cargo, o con varios agrupados adentro */
export type GuideCompany = {
  company: string;
  /** Logo que dibuja el esquema; "none" = ícono genérico (empresa sin página) */
  logo: "bellido" | "arcos" | "someclub" | "fiat" | "apolo" | "none";
  /** Tipo de empleo ("Autónomo", "Jornada parcial"…) */
  type: string;
  place: string;
  roles: GuideRole[];
};

/* Esquema de la sección Experiencia completa, como quedaría en el perfil */
export type GuideExperience = {
  note: string;
  /** Etiqueta de los cargos actuales ("Actualidad") */
  current: string;
  /** "y {n} aptitud más" / "y {n} aptitudes más", como lo muestra LinkedIn */
  more: [string, string];
  /** Unidades de la duración: año, años, mes, meses */
  units: [string, string, string, string];
  /** Etiquetas de los marcadores numerados, en orden */
  markers: string[];
  skillsLabel: string;
  companies: GuideCompany[];
  /** Empresas cuyos textos se muestran para copiar debajo del esquema. Sin
      este campo van todas; con [] no va ninguna (el esquema solo ilustra) */
  copyCompanies?: string[];
};

/* Un bloque: una tarjeta con título dentro de una sección de color */
export type GuideBlock = {
  id: string;
  title: string;
  intro?: string;
  bullets?: GuideBullet[];
  /** Pasos con plazo (checklist de lanzamiento) */
  weeks?: { title: string; items: string[] }[];
  /** Textos listos para copiar y pegar en LinkedIn */
  examples?: GuideExample[];
  /** Experiencia con varios cargos en la misma empresa */
  experience?: GuideExperience;
};

/* Piezas con la identidad de la marca que la guía dibuja en el navegador
   (canvas, al tamaño exacto) y se descargan como PNG */
export type ArtworkKind = "banner" | "cover" | "logo" | "post";
export type PostLayout = "hero" | "steps" | "services" | "quote" | "stat";

export type GuideArtwork = {
  id: string;
  kind: ArtworkKind;
  layout?: PostLayout;
  label: string;
  /** Nombre del archivo al descargar */
  file: string;
  note?: string;
  kicker?: string;
  title?: string;
  /** Parte del título en itálica dorada */
  accent?: string;
  /** Renglones del cuerpo. En "services": "Nombre|Descripción" */
  lines?: string[];
  /** Texto para publicar junto con la imagen */
  caption?: string;
};

/* Esquema de referencia: dónde va cada cosa en el perfil o en la página */
export type GuideReference = {
  kind: "profile" | "company";
  note: string;
  name: string;
  headline: string;
  meta: string;
  about: string;
  button?: string;
  /** Etiquetas de los marcadores numerados, en orden */
  markers: string[];
  /** Perfil: los recuadros de Destacados */
  featured?: string[];
};

/* Color de una sección: cada una tiene el suyo para ver de un vistazo cuándo
   se cambia de sección (el cian queda para pestañas activas y acciones) */
export type BandTone = "gold" | "violet" | "emerald" | "rose" | "blue";

/* Una sección: franja de color con su número, título, resumen y bloques */
export type GuideBand = {
  id: string;
  tone: BandTone;
  title: string;
  /** Una línea para el índice */
  summary: string;
  intro?: string;
  reference?: GuideReference;
  artworks?: GuideArtwork[];
  blocks: GuideBlock[];
};

/* Una pestaña de la guía */
export type GuideTab = {
  id: string;
  /** Lo que dice la pestaña */
  label: string;
  /** Título del contenido de la pestaña */
  title: string;
  /** Una línea para el índice */
  summary: string;
  intro: string;
  bands: GuideBand[];
};

export type GuideContent = {
  title: string;
  subtitle: string;
  checked: string;
  tabs: GuideTab[];
  sources: { label: string; url: string }[];
};

export type FounderGuideContent = { es: GuideContent; en: GuideContent };
