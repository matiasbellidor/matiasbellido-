"use client";

/* Contenido del portfolio: es el único archivo que hay que editar para cambiar textos. translations.es (español) y
   translations.en (inglés) tienen la misma estructura: si se cambia un texto en uno, cambiar el equivalente en el
   otro. */

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Lang = "es" | "en";

type ProjectItem = {
  date: string;
  category: string;
  title: string;
  role?: string;
  /** Chip debajo del título, con el mismo estilo que `role` (ej. la hackathon donde se hizo) */
  badge?: string;
  desc: string;
  tags: string[];
  links?: { github?: string; review?: string; demo?: string };
};

type ExperienceItem = {
  /** Logo de la tarjeta (mapa en components/Experience.tsx). Atado al ítem, no a la posición: sacar o reordenar
      una experiencia no corre los logos de las demás */
  logo: "bellido" | "arcos" | "someclub" | "fiat" | "apolo";
  period: string;
  role: string;
  company: string;
  type: string;
  desc: string;
  tags: string[];
  /** Tarjeta agrupada (una empresa, varios puestos, como en LinkedIn): se dibuja como línea de tiempo con estos
      puestos, del más nuevo al más viejo. type pasa a ser la línea de la empresa (duración · país · modalidad);
      period, role, desc y tags quedan como resumen de respaldo y no se muestran. */
  roles?: ExperienceRole[];
};

type ExperienceRole = {
  period: string;
  /** Puesto vigente: lleva el distintivo "Actualidad". Un puesto con fecha de fin no lo lleva */
  current?: boolean;
  title: string;
  /** Tipo de empleo y ubicación, ej. "Autónomo · Argentina · En remoto" */
  meta?: string;
  desc?: string;
  bullets?: string[];
  /** Aptitudes (píldoras); si el puesto no tiene, no se dibuja nada */
  tags?: string[];
};

type EducationItem = {
  period: string;
  institution: string;
  degree: string;
  desc: string;
  /** Punteo con un link opcional (botón "Ver Proyecto"): solo los de la UBA lo llevan */
  descBullets?: { text: string; url?: string }[];
  /** Texto del enlace de la tarjeta; si falta, "Click para leer más →" */
  clickHint?: string;
  longDesc: string;
  /** Secciones "Proyecto Destacado" de la vista ampliada (modal); con url llevan el botón "Ver Proyecto" (las
      mismas 3 de descBullets, con su narrativa completa) */
  projects?: { title: string; bullets: string[]; url?: string }[];
};

/* Landing de /fitness (Bellido Asesoramientos). Contenido tomado del PDF de la propuesta
   (public/projects/Imagenes/Bellido-Asesoramientos-Fitness.pdf); lo que el PDF no trae (precios, datos de
   clientes) queda vacío y la página muestra un texto de respaldo. */
type FitnessPlan = {
  /** Identificador estable para el carrito (no cambiar aunque cambie el nombre) */
  id: string;
  name: string;
  /** La diferencia principal del plan, en una línea (se muestra destacada) */
  highlight: string;
  /** Lo que incluye (contenido del PDF, con palabras claras) */
  items: string[];
  /** Lo que ESTE plan no trae y otros de su grupo sí (se muestra en gris, tachado, para que se entienda qué se
      pierde). Solo hechos de la lista de arriba. */
  excluded?: string[];
  /** Precio en pesos argentinos, sin decimales. null → se muestra plans.priceFallback y no va al carrito */
  price: number | null;
  /** Sesiones guiadas por mes (solo los packs): se muestra el precio por sesión */
  sessions?: number;
};

/* Textos del carrito y del pago con Mercado Pago (ver components/fitness/FitnessCart.tsx) */
type FitnessCartDict = {
  add: string;
  inCart: string;
  open: string;
  title: string;
  close: string;
  steps: string[];
  empty: string;
  emptyCta: string;
  remove: string;
  less: string;
  more: string;
  total: string;
  monthNote: string;
  toPay: string;
  payTitle: string;
  payIntro: string;
  payButton: string;
  qrLabel: string;
  aliasLabel: string;
  cvuLabel: string;
  nameLabel: string;
  copy: string;
  copied: string;
  paid: string;
  back: string;
  doneTitle: string;
  doneDesc: string;
  formButton: string;
  formPending: string;
  receipt: string;
  /** {items}, {total} y {extras} se reemplazan; va precargado en WhatsApp */
  receiptMessage: string;
  finish: string;
  /* Código de descuento y quién recomendó (se cargan en la sección Afiliados).
     El código se resta solo; el porcentaje no se muestra en ningún texto. */
  codeLabel: string;
  /** Debajo del código en el carrito, si vale solo para suscripciones (BELLIDO10OFF) */
  codeSubscriptionsOnly: string;
  referrerLabel: string;
  removeExtra: string;
  subtotal: string;
  discount: string;
  /** Marca de los planes y packs con descuento (lo mensual: el descuento va en el primer mes) */
  discountChip: string;
  /** Marca de las clases presenciales e infoproductos con descuento */
  discountChipOnce: string;
  /** Para lectores de pantalla: el precio tachado y el precio final de cada línea */
  originalPrice: string;
  finalPrice: string;
  /** Se suman al mensaje del comprobante. Empiezan con un espacio. {code} / {name} */
  extrasCode: string;
  extrasReferrer: string;
  units: { month: string; once: string };
};

type FitnessDict = {
  /** Mensaje precargado de los botones generales de WhatsApp */
  whatsappMessage: string;
  nav: {
    links: { id: string; label: string }[];
    cta: string;
    menu: string;
    close: string;
    home: string;
    /** aria-label del botón de idioma: dice a qué idioma cambia */
    lang: string;
    /** El otro idioma, en ese idioma: la opción del menú en el celular */
    langOther: string;
  };
  hero: {
    tagline: string;
    who: string;
    /** El método en tres chips */
    method: string[];
    cta: string;
    ctaSecondary: string;
    photoAlt: string;
    /** Las tres palabras del chip sobre la foto */
    loop: string[];
  };
  audience: {
    eyebrow: string;
    title: string;
    whoTitle: string;
    who: string[];
    problemsTitle: string;
    problems: { title: string; desc: string }[];
    closing: string;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    photoAlt: string;
    facts: { label: string; value: string }[];
    certsTitle: string;
    /** Textuales, "Entidad — Título". No agregar otras. Las que tienen archivo en public/fitness/Certificados se
        pueden abrir. */
    certs: string[];
    /** Texto chico de las certificaciones que se pueden abrir */
    certView: string;
    /** Para lectores de pantalla, en las que son PDF */
    certNewTab: string;
    certClose: string;
    /** Va antes del nombre en el texto alternativo de la imagen */
    certAlt: string;
    /** El visor de una certificación que todavía no tiene archivo: "Error 404", título y bajada */
    certMissing: string;
    certMissingTitle: string;
    certMissingDesc: string;
  };
  start: {
    eyebrow: string;
    title: string;
    intro: string;
    freeCall: string;
    stepLabel: string;
    steps: { title: string; desc: string; when: string }[];
    cta: string;
  };
  method: {
    eyebrow: string;
    title: string;
    intro: string;
    items: { title: string; desc: string }[];
    sheet: {
      label: string;
      note: string;
      columns: string[];
      rows: { exercise: string; values: string[] }[];
    };
  };
  assimilation: {
    eyebrow: string;
    title: string;
    intro: string;
    monthLabel: string;
    months: string[];
  };
  results: {
    eyebrow: string;
    title: string;
    intro: string;
    before: string;
    after: string;
    clientLabel: string;
    pending: string;
    /** Una por cliente, en el mismo orden que las fotos (client-01, client-02…). Vacía → no se muestra */
    captions: string[];
    disclaimer: string;
    /** Cómo se usa el comparador (en tamaño de texto, no como etiqueta chica) */
    hint: string;
    /** Nombre del control para lectores de pantalla ("Cliente 01: …") */
    compare: string;
    /** El carrusel que se mueve solo: nombre para lectores de pantalla y botón de pausa */
    carouselLabel: string;
    pause: string;
    play: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    intro: string;
    groups: { title: string; items: { q: string; a: string }[] }[];
  };
  plans: {
    eyebrow: string;
    title: string;
    intro: string;
    tabsLabel: string;
    priceFallback: string;
    billing: string;
    /** Precio por sesión guiada en los packs; {price} = el monto */
    perSession: string;
    includes: string;
    cta: string;
    /** {plan} se reemplaza por el nombre del plan */
    message: string;
    /** label = nombre corto de la pestaña; sublabel = en qué se diferencia (en la pestaña) */
    groups: { id: string; label: string; sublabel: string; desc: string; /** Lo que trae TODO el grupo: se muestra una vez arriba y no se repite en cada tarjeta */ common?: { title: string; items: string[] }; plans: FitnessPlan[] }[];
    /** Packs: título de lo que suma cada pack */
    extras: string;
    /** Clases presenciales: se compran por unidad (el carrito deja elegir cuántas) */
    inPerson: { id: string; title: string; desc: string; price: number; unit: string; cta: string; message: string };
  };
  infoproducts: {
    eyebrow: string;
    title: string;
    intro: string;
    unit: string;
    items: { id: string; title: string; price: number; items: string[] }[];
  };
  cart: FitnessCartDict;
  affiliates: {
    eyebrow: string;
    title: string;
    intro: string;
    firstValue: string;
    firstLabel: string;
    afterValue: string;
    afterLabel: string;
    payout: string;
    example: string;
    cta: string;
    message: string;
    /** Dos bloques chicos: código de descuento y quién te recomendó. Quedan en el carrito. */
    referral: {
      code: { title: string; desc: string; label: string; placeholder: string; applied: string; invalid: string };
      referrer: { title: string; desc: string; label: string; placeholder: string };
      save: string;
      saved: string;
      clear: string;
    };
  };
  contact: {
    title: string;
    desc: string;
    cta: string;
    freeCall: string;
    /** Nombre del botón de email para lectores de pantalla (el visible es la dirección) */
    emailLabel: string;
    email: string;
    /** Link al formulario de inicio para quien ya compró (también va al final del carrito) */
    formQuestion: string;
    formLink: string;
  };
  /** withdrawal = "Botón de arrepentimiento" (Res. 424/2020, obligatorio en ventas online en Argentina) */
  footer: { back: string; health: string; rights: string; withdrawal: string; withdrawalMessage: string; privacy: string };
  /** Oferta: email a cambio de 10 % OFF el primer mes (LeadOffer.tsx). privacy = texto
   *  informativo de la Ley 25.326 (art. 6) y la leyenda de la Disposición 10/2008 de la AAIP. */
  lead: {
    title: string;
    desc: string;
    emailLabel: string;
    placeholder: string;
    submit: string;
    sending: string;
    consent: string;
    howLink: string;
    terms: string;
    /** Solo en la vista previa (?oferta) con el formulario de suscriptores sin conectar */
    preview: string;
    invalid: string;
    networkError: string;
    close: string;
    doneTitle: string;
    doneApplied: string;
    doneKept: string;
    copy: string;
    copied: string;
    seePlans: string;
    affiliateHint: string;
    affiliateCta: string;
    privacy: {
      title: string;
      back: string;
      items: { label: string; text: string }[];
      legal: string;
      deleteTitle: string;
      deleteDesc: string;
      deleteButton: string;
      deleted: string;
    };
  };
};

/* Landing de /educativo (Bellido Asesoramientos Educativo). Contenido del PDF de la propuesta
   (public/projects/Imagenes/Bellido-Asesoramientos-Educativo.pdf, que no se muestra en la página). Propuesta
   corta: pocas palabras, nada genérico, sin resultados ni testimonios inventados. Precios y links de la tienda y
   de los palacios: components/educativo/data.ts. */
export type EducativoPackId = "promotion" | "support" | "tec" | "black" | "avanzado" | "smart" | "clase";

type EducativoCard = { title: string; desc: string };

type EducativoDict = {
  /** Mensaje precargado del WhatsApp principal (header, hero, cómo arrancar, contacto) */
  whatsappMessage: string;
  nav: {
    links: { id: string; label: string }[];
    /** aria-label del menú de secciones */
    sections: string;
    cta: string;
    menu: string;
    close: string;
    home: string;
    lang: string;
    langOther: string;
  };
  hero: {
    kicker: string;
    tagline: string;
    who: string;
    cta: string;
    ctaSecondary: string;
    photoAlt: string;
  };
  method: {
    eyebrow: string;
    title: string;
    stepLabel: string;
    steps: EducativoCard[];
  };
  about: {
    eyebrow: string;
    title: string;
    text: string;
    subjectsTitle: string;
    /** Materias que da Matías, de más a menos pedidas (la última invita a consultar por otras) */
    subjects: string[];
    /** Carrusel de materias: botón que despliega la lista completa, consulta por otras (WhatsApp) y pausa (WCAG
        2.2.2) */
    subjectsAll: string;
    subjectsHide: string;
    subjectsAsk: string;
    subjectsAskMessage: string;
    subjectsPause: string;
    subjectsPlay: string;
    /** Carrusel de 2 filas con logos de universidades: título y aclaración (sin convenio ni relación institucional) */
    unisTitle: string;
    unisNote: string;
    /** Lo que se oye al enfocar el carrusel de universidades (lector de pantalla) */
    unisHint: string;
    /** Niveles a los que adapta las clases */
    levels: string;
    /** Invitación al portfolio profesional (link a /) */
    portfolioIntro: string;
    portfolioCta: string;
  };
  problem: {
    eyebrow: string;
    title: string;
    items: string[];
    closing: string;
    benefitsTitle: string;
    /** Textuales de la propuesta de Matías: no cambiar la redacción */
    benefits: string[];
    benefitsNote: string;
  };
  packs: {
    eyebrow: string;
    title: string;
    /** Lo que traen los tres packs de clases, en una línea */
    common: string;
    othersTitle: string;
    descriptions: Record<EducativoPackId, string>;
    /** Lo que incluye cada plan, textual de las fichas de la tienda de Matías */
    includes: Record<"black" | "avanzado" | "smart", string[]>;
    /** Lo que ese plan NO trae (se muestra con "−"): beneficios que sí están en otro plan, para comparar de un
        vistazo */
    excludes: Record<"black" | "avanzado" | "smart", string[]>;
    /** Títulos de las dos listas de un plan: lo que incluye y lo que no */
    yes: string;
    no: string;
    featured: string;
    perMonth: string;
    perClass: string;
    /** Precio por clase de los packs y cuánto menos que la clase suelta: {price}, {pct} */
    unitPrice: string;
    vsSingle: string;
    before: string;
    newTab: string;
    /** Botón tranquilo de consulta por WhatsApp; el mensaje lleva {pack} = nombre del pack */
    consult: string;
    message: string;
    /** Link a ese producto en la tienda (solo si hay buyUrl en data.ts) */
    store: string;
    /** Link a la tienda completa (solo si hay STORE_CART_URL) */
    storeAll: string;
  };
  /** Carrito, con el mismo flujo que /fitness: Carrito → Pago (Mercado Pago) → Formulario */
  cart: {
    add: string;
    inCart: string;
    open: string;
    title: string;
    close: string;
    steps: string[];
    empty: string;
    emptyCta: string;
    remove: string;
    less: string;
    more: string;
    total: string;
    monthNote: string;
    toPay: string;
    payTitle: string;
    payIntro: string;
    payButton: string;
    qrLabel: string;
    aliasLabel: string;
    cvuLabel: string;
    nameLabel: string;
    copy: string;
    copied: string;
    paid: string;
    back: string;
    doneTitle: string;
    doneDesc: string;
    formButton: string;
    formPending: string;
    receipt: string;
    /** {items}, {total} y {extras} (el código, si hay) */
    receiptMessage: string;
    extrasCode: string;
    finish: string;
    units: { month: string; class: string };
    /** Botón flotante sin nada adentro */
    emptyShort: string;
    codeTitle: string;
    codePlaceholder: string;
    codeApply: string;
    codeInvalid: string;
    codeApplied: string;
    codeRemove: string;
    /** Los códigos valen solo para el primer mes de packs y planes */
    codeNote: string;
    subtotal: string;
    discount: string;
    discountChip: string;
    originalPrice: string;
    finalPrice: string;
  };
  start: {
    eyebrow: string;
    title: string;
    stepLabel: string;
    steps: (EducativoCard & { when: string })[];
    cta: string;
  };
  /** Material UBA: fila discreta que se despliega (no va en el menú, pedido de Matías) */
  study: {
    title: string;
    intro: string;
    toggleOpen: string;
    toggleClose: string;
    topicsTitle: string;
    open: string;
    soon: string;
    newTab: string;
    note: string;
    items: { id: "macro" | "stats"; subject: string; title: string; part: string; topics: string[] }[];
  };
  faq: {
    eyebrow: string;
    title: string;
    groups: { title: string; items: { q: string; a: string }[] }[];
  };
  affiliates: {
    eyebrow: string;
    title: string;
    cta: string;
    message: string;
  };
  contact: {
    title: string;
    desc: string;
    freeCall: string;
    cta: string;
    emailLabel: string;
    email: string;
    linkedin: string;
    linkedinLabel: string;
    /** Título de las otras vías de contacto */
    otherTitle: string;
    formQuestion: string;
    formLink: string;
    /** Solo en desarrollo, mientras EDU_FORM_URL esté vacío */
    formMissing: string;
  };
  footer: {
    back: string;
    rights: string;
    withdrawal: string;
    withdrawalMessage: string;
    notes: string;
  };
};

/* Hub de marca (/bellido-asesoramientos): la empresa, no la persona. Qué problema resuelve, desde cuándo, cuántas
   personas acompañó, el método, los servicios y, al final, el contacto de Matías; su historia personal ya está en
   /fitness y /educativo. Solo datos que publican esas landings o que dio Matías (2023, +70). */
type HubDict = {
  whatsappMessage: string;
  nav: {
    /** Anclas del header, en el orden de la página (n = número de sección) */
    links: { id: string; n: string; label: string }[];
    sections: string;
    menu: string;
    close: string;
    lang: string;
    langOther: string;
    /** Índice numerado 01–05 que sigue al scroll (escritorio) */
    index: string;
    indexLabels: string[];
  };
  intro: { label: string; skip: string };
  hero: {
    kicker: string;
    /** Titular partido en líneas: cada una se revela por separado */
    lines: string[];
    /** Texto de `lines` que va en itálica dorada */
    accent: string;
    lead: string;
    doors: { href: string; label: string; hint: string }[];
    /** Prueba debajo de las puertas: solo datos reales (2023, +70, primera charla gratis) */
    proof: string[];
  };
  marquee: { label: string; items: string[]; pause: string; play: string };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    facts: { value: string; label: string }[];
    card: { tagline: string; since: string; place: string };
    whyTitle: string;
    why: { title: string; desc: string }[];
  };
  method: { eyebrow: string; title: string; steps: { title: string; desc: string }[] };
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    /** Etiqueta de la línea de precios de cada servicio */
    priceLabel: string;
    /** price: «desde» calculado con los mismos datos de las landings ({packs}, {online}, {single}) */
    items: { id: "fitness" | "educativo"; name: string; desc: string; includes: string[]; cta: string; price: string }[];
    extras: { id: "material" | "afiliados"; text: string; cta: string }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    person: string;
    role: string;
    whatsapp: string;
    email: string;
    linkedin: string;
    newTab: string;
  };
  footer: { rights: string; pages: string; fitness: string; educativo: string; portfolio: string };
};

type Dict = {
  nav: {
    home: string;
    services: string;
    skills: string;
    experience: string;
    projects: string;
    contact: string;
  };
  hero: {
    badge: string;
    location: string;
    /** Versión corta para el badge del Hero en pantallas de menos de 1280px */
    locationShort: string;
    titleLine1: string;
    titleLine2: string;
    desc: string;
    ctaProjects: string;
    ctaAbout: string;
  };
  /** Sección Servicios del inicio (components/Services.tsx): 4 tarjetas con ícono por posición (Compass,
      BarChart3, Code2, Mic) y viñetas de la más larga a la más corta. */
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { title: string; desc: string; bullets: string[] }[];
  };
  bio: {
    eyebrow: string;
    title: string;
    categories: {
      data: string;
      ai: string;
      dev: string;
      prof: string;
    };
    englishSkill: string;
    /** Metodologías Ágiles (Kanban, Scrum): el ejemplo entre paréntesis queda igual en los dos idiomas */
    agileSkill: string;
    publicSpeakingSkill: string;
    manifesto: string;
  };
  experience: {
    eyebrow: string;
    title: string;
    experienceTitle: string;
    educationTitle: string;
    coursesTitle: string;
    /** Distintivo de un puesto vigente y botones de "Ver más" de las tarjetas agrupadas (celular) */
    current: string;
    showMore: string;
    showLess: string;
    courses: { category: string; items: string[] }[];
    items: ExperienceItem[];
    education: EducationItem[];
  };
  projects: {
    eyebrow: string;
    title: string;
    digitalSubtitle: string;
    businessSubtitle: string;
    picantehacka: ProjectItem;
    agrocow: ProjectItem;
    symbiosis: ProjectItem & { comingSoonLabel: string; clickHint: string };
    zira: ProjectItem;
    oneiric: ProjectItem;
    nexstock: ProjectItem;
    budgents: ProjectItem;
    nutriops: ProjectItem;
    imports: ProjectItem;
    asesoramientos: ProjectItem;
    modal: {
      title: string;
      desc: string;
      placeholder: string;
      button: string;
    };
  };
  footer: {
    eyebrow: string;
    title: string;
    desc: string;
    emailLabel: string;
    locationLabel: string;
    location: string;
    role: string;
    tagline: string;
    rights: string;
    /* Pie nuevo: columnas ÍNDICE y CONTACTO, enlaces de la marca, 3D y barra inferior */
    indexTitle: string;
    contactTitle: string;
    bottomBrand: string;
    contactNote: string;
    contactLabels: { email: string; cv: string };
    /* Aviso lateral al llegar al contacto (como el de Palacio Macro): también por LinkedIn */
    notice: { label: string; title: string; text: string; cta: string; close: string };
    brand: { title: string; home: string; areas: string; story: string; contact: string; fitness: string; education: string };
    bMark: { label: string; hint: string; pause: string; play: string };
    form: {
      providerLabel: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submit: string;
      hint: string;
      opened: string;
      copyEmail: string;
      copied: string;
      /** Para lectores de pantalla: el link abre otra pestaña */
      newTab: string;
      subject: string;
      greeting: string;
      emailLine: string;
    };
  };
  fitness: FitnessDict;
  educativo: EducativoDict;
  hub: HubDict;
};

export const translations: Record<Lang, Dict> = {
  // Español (translations.es)
  es: {
    nav: {
      home: "Inicio",
      services: "Servicios",
      skills: "Habilidades",
      projects: "Proyectos",
      experience: "Experiencia",
      contact: "Contacto",
    },
    hero: {
      badge: "Actuario & Data Analyst",
      location: "CABA, Argentina",
      locationShort: "CABA",
      titleLine1: "Hola! Soy",
      titleLine2: "Matías Bellido",
      // Lo que va entre **dobles asteriscos** se resalta con el color de acento. La unión invisible (U+2060) evita
      // que "FCE-UBA" se corte en el guion; el guion no separable (U+2011) no sirve porque Inter no lo trae.
      desc: "Estudiante de **Actuario** (FCE-⁠UBA), con foco en **Data Analysis** e IA aplicada. Construyo soluciones que convierten datos complejos en decisiones claras.",
      ctaProjects: "Ver Proyectos",
      ctaAbout: "Sobre mí",
    },
    services: {
      eyebrow: "Services",
      title: "Servicios",
      subtitle: "Cuatro áreas de trabajo en producto, datos, inteligencia artificial y divulgación tecnológica.",
      items: [
        {
          title: "Producto & Marketing",
          desc: "Producto y marketing con mirada de fundador y actuario: requisitos claros, clientes bien definidos y decisiones medidas.",
          bullets: ["Definición de producto y alcance", "Go-to-market y posicionamiento", "Análisis de funnel y métricas", "Análisis de ROI y viabilidad", "UX / UI funcional", "Definición de ICP"],
        },
        {
          title: "Data Science & Analytics",
          desc: "Dashboards, limpieza y análisis de datos, modelos estadísticos e insights con enfoque actuarial.",
          bullets: ["Power BI / Looker Studio", "Insights estratégicos", "Limpieza de datos", "Dashboards", "Python", "SQL"],
        },
        {
          title: "AI Automations",
          desc: "Automatización de procesos con IA, agentes inteligentes y prototipos de producto para clientes reales.",
          bullets: ["Pipelines de visión por computadora", "Prototipado de productos", "Workflows (n8n / Make)", "Deployment y monitoreo", "Integraciones", "Git / GitHub", "Agentes IA", "LLM APIs", "RAG"],
        },
        {
          title: "Speaker / Divulgación Tecnológica",
          desc: "Charlas, storytelling y comunicación efectiva de conceptos complejos de IA, datos y tecnología.",
          bullets: ["Workshops y charlas aplicadas", "Presentaciones técnicas", "Storytelling", "Contenido", "Charlas", "Pitch"],
        },
      ],
    },
    bio: {
      eyebrow: "Matías Rodrigo Bellido",
      title: "Habilidades",
      categories: {
        data: "Data & Analytics",
        ai: "AI & Automation",
        dev: "Development & Tools",
        prof: "Professional",
      },
      englishSkill: "Inglés C1",
      agileSkill: "Metodologías Ágiles (Kanban, Scrum)",
      publicSpeakingSkill: "Oratoria",
      manifesto:
        "Decidí estudiar Actuario por varias razones. Una es el desafío de cursar una carrera exigente como Ciencias Actuariales; otra, la posibilidad de aprender a usar y comprender herramientas estadísticas que me sirvan para cualquier proyecto que emprenda. La mirada analítica que me aporta la carrera es algo que agradezco.",
    },
    experience: {
      eyebrow: "Journey",
      title: "Experiencia & Educación",
      experienceTitle: "Experiencia",
      educationTitle: "Educación",
      coursesTitle: "Formación Complementaria",
      current: "Actualidad",
      showMore: "Ver más sobre mí",
      showLess: "Ver menos",
      items: [
        {
          period: "Jun 2023 - Actualidad",
          logo: "bellido",
          role: "Founder",
          company: "Bellido Asesoramientos",
          type: "3 años 7 meses · Argentina · Híbrido",
          desc: "Uso los datos del negocio y de cada persona para decidir.",
          tags: [],
          roles: [
            {
              period: "Jun 2023 - Actualidad",
              current: true,
              title: "Founder",
              meta: "Autónomo · Argentina · Híbrido",
              desc: "Fundé Bellido Asesoramientos en 2023 y la dirijo de punta a punta: coaching fitness y clases particulares 1 a 1, con un equipo de profes y entrenadores, un método propio y venta online propia. Más de 70 personas acompañadas...",
            },
            {
              period: "Dic 2025 - Actualidad",
              current: true,
              title: "Data Analyst",
              meta: "Autónomo · Argentina · En remoto",
              desc: "Uso los datos del negocio y de cada persona para decidir.",
              bullets: [
                "NutriOps: modelo de programación lineal (Excel Solver) que, con precios de supermercados de CABA obtenidos por web scraping, arma la compra al menor costo para cada plan de alimentación.",
                "KPIs semanales: de avance y adherencia, que marcan cuándo y cómo ajustar cada plan.",
              ],
            },
            {
              period: "Abr 2024 - Nov 2026",
              title: "Tutor Académico Particular (Matemática & Estadística)",
              meta: "Autónomo · Provincia de Buenos Aires, Argentina · En remoto",
              desc: "Gestión integral de servicios educativos y coordinación de equipo docente, combinando la enseñanza directa con la administración de recursos humanos...",
              tags: ["Docencia", "Oratoria"],
            },
            {
              period: "Jun 2023 - Nov 2026",
              title: "Personal Trainer & Wellness Coach",
              meta: "Profesional independiente · Provincia de Buenos Aires, Argentina · Híbrido",
              desc: "Gestión integral de cartera de clientes con foco en planificación estratégica y cumplimiento de objetivos a corto/mediano/largo plazo...",
              tags: ["Planificación estratégica", "Análisis de KPI"],
            },
          ],
        },
        {
          period: "Dic 2024 - Nov 2025",
          logo: "arcos",
          role: "Customer Experience",
          company: "Arcos Dorados",
          type: "Jornada parcial - Presencial",
          desc: "Experiencia laboral intensiva en un entorno corporativo de altos estándares operativos. Ejecución precisa de procesos estandarizados bajo métricas de tiempo y eficiencia, resolución de problemas en momentos de alta demanda y coordinación constante con el staff.",
          tags: ["Operaciones", "Trabajo en equipo", "Alta presión"],
        },
        {
          period: "Ago 2024 - Dic 2024",
          logo: "someclub",
          role: "Gerente de desarrollo de negocio",
          company: "SomeClub",
          type: "5 meses · Argentina · Híbrido",
          desc: "Gestión de CRM, análisis de funnels y estrategia de prospección.",
          tags: [],
          roles: [
            {
              period: "Sep 2024 - Dic 2024",
              title: "Gerente de desarrollo de negocio",
              meta: "Jornada completa",
              bullets: [
                "Gestión de CRM: administración y actualización de bases de datos de clientes, asegurando la integridad de la información para el seguimiento comercial.",
                "Análisis de funnels: seguimiento de KPIs de conversión (tasa de respuesta, tasa de agendamiento) para optimizar las campañas de outbound marketing.",
                "Estrategia de prospección: definición de criterios para identificar y priorizar leads según el ICP.",
              ],
              tags: ["Comunicación", "Generación de leads en línea"],
            },
            {
              period: "Ago 2024 - Dic 2024",
              title: "Appointment Setter & Closer",
              meta: "Jornada completa",
              bullets: [
                "Prospección: inicio de conversaciones con prospectos mediante Instagram.",
                "Calificación B2B y B2C: detección de puntos de dolor e interés según el perfil de cliente ideal (ICP).",
                "Agendamiento: coordinación, confirmación y seguimiento de reuniones con leads calificados.",
                "Cierre de ventas: presentación de la oferta, manejo de objeciones y concreción de la venta.",
              ],
            },
          ],
        },
        {
          period: "Feb 2024 - Ago 2024",
          logo: "fiat",
          role: "Consultor Comercial",
          company: "FIAT Argentina",
          type: "Jornada completa - Presencial",
          desc: "Gestión integral del ciclo de ventas y asesoramiento comercial en el sector automotriz, enfocado en cumplimiento de objetivos mensuales y satisfacción del cliente. Cierre mediante técnicas de negociación consultiva y manejo de objeciones.",
          tags: ["Negociación", "Sales", "KPIs comerciales"],
        },
        {
          period: "Ago 2023 - Dic 2023",
          logo: "apolo",
          role: "Asistente de Investigación (Pasante)",
          company: "Fundación Apolo",
          type: "Contrato de prácticas - Presencial",
          desc: "Participación en el programa ACAP del Gobierno de la Ciudad. Colaboración en proyectos de transparencia institucional y políticas públicas: búsqueda y síntesis de fuentes, soporte en organización de documentos y redacción de resúmenes ejecutivos.",
          tags: ["Investigación", "Políticas públicas", "Research"],
        },
      ],
      education: [
        {
          period: "Abr 2024 - Oct 2028",
          institution: "Universidad de Buenos Aires",
          degree: "Actuario - Actuarial Science",
          desc: "Foco académico en Métodos Cuantitativos, Estadística Matemática y Macroeconomía. Investigación independiente en Data Science y aplicación de algoritmos (Python/R) a modelos actuariales.",
          descBullets: [
            {
              text: "Análisis Estadístico II: Contraste de la asociación entre el PBI real argentino y el bono AL30D con regresión, ANOVA e intervalos de confianza, en Python.",
              url: "https://matiasbellidor.github.io/trabajo_practico_AE2/",
            },
            {
              text: "Matemática Aplicada I: Desarrollo de algoritmo en Python (NumPy) para el cálculo automatizado de autovalores y autovectores.",
              url: "https://github.com/matiasbellidor/constrained-utility-optimizer",
            },
            {
              text: "Sistemas Administrativos: Consultoría de procesos, rediseño de circuitos de abastecimiento y gestión de riesgos en Empresa B certificada.",
              url: "https://docs.google.com/document/d/1ygmGIM6s-Y1OfcX8QJi6d50Hh4LEFxeFHqm2awqNAVY/edit?usp=sharing",
            },
          ],
          longDesc:
            "Foco académico en Métodos Cuantitativos, Estadística Matemática y Macroeconomía. Investigación independiente en Data Science y aplicación de algoritmos (Python/R) a modelos actuariales. Enfoque en la integración de modelos matemáticos con herramientas computacionales y análisis de procesos de negocio.",
          projects: [
            {
              title: "Proyecto Destacado: Análisis Estadístico II (PBI real y bono AL30D)",
              bullets: [
                "Contraste de la asociación entre la variación del PBI real argentino y la del bono AL30D, con regresión simple y múltiple, ANOVA e intervalos de confianza.",
                "Trabajo práctico expuesto en clase (cátedra de Análisis Estadístico II, FCE-UBA); no se encontró evidencia de asociación entre las dos series.",
              ],
              url: "https://matiasbellidor.github.io/trabajo_practico_AE2/",
            },
            {
              title: "Proyecto Destacado: Matemática Aplicada I (Modelado Computacional)",
              bullets: [
                "Desarrollo de algoritmo en Python utilizando la librería NumPy para el cálculo automatizado de autovalores y autovectores.",
                "Implementación práctica de conceptos de Álgebra Lineal para optimizar el análisis de matrices y sistemas de ecuaciones.",
              ],
              url: "https://github.com/matiasbellidor/constrained-utility-optimizer",
            },
            {
              title: "Proyecto Destacado: Sistemas Administrativos (Caso Real: Dar Sentido S.R.L.)",
              bullets: [
                "Consultoría de Procesos: Diagnóstico y rediseño del circuito de Abastecimiento/Compras en una Empresa B certificada, utilizando diagramas de interdependencia sectorial.",
                "Gestión de Riesgos y Control Interno: Detección de falencias en la segregación de funciones y diseño de un nuevo marco de control preventivo y documental.",
                "Análisis Organizacional: Evaluación de la estructura y mecanismos de coordinación para optimizar la toma de decisiones estratégicas.",
              ],
              url: "https://docs.google.com/document/d/1ygmGIM6s-Y1OfcX8QJi6d50Hh4LEFxeFHqm2awqNAVY/edit?usp=sharing",
            },
          ],
        },
        {
          period: "Mar 2018 - Nov 2023",
          institution: "Colegio Santa Teresa de Jesús",
          degree: "Bachiller en Ciencias Sociales y Humanidades",
          desc: "Formación humanista centrada en el pensamiento crítico y la conciencia social. Desarrollo de habilidades fundamentales que complementan mi formación técnica.",
          descBullets: [
            { text: "Iniciativa y Ventas: Gestión y liderazgo en ventas para financiamiento colectivo, asegurando el cumplimiento de objetivos grupales." },
            { text: "Voluntariado y Liderazgo: Participación activa en proyectos sociales (TECHO), desarrollando adaptabilidad, trabajo en equipo y gestión de recursos bajo presión." },
            { text: "Habilidades Blandas: Comunicación efectiva y empatía como bases que hoy complemento con la formación técnica." },
          ],
          // La tarjeta ya muestra todo el contenido: el click abre la vista ampliada
          clickHint: "Ver en pantalla completa →",
          longDesc:
            "Formación humanista centrada en el pensamiento crítico y la conciencia social. Voluntariado en TECHO, deportes y actividades de acción social. Desarrollo de habilidades fundamentales que hoy complemento con mi formación técnica en Actuario y Ciencia de Datos.\n\nIniciativa y Ventas:\n• Para costear el viaje de egresados, me encargué de la venta de productos (tortas, rifas).\n• No me limité a vender mi parte; me ofrecí a gestionar y vender los productos de algunos compañeros para asegurar que todos llegaran al objetivo.\n• Fue mi primer contacto real con la venta y el trato con la gente.\n\nVoluntariado y Liderazgo:\n• Participación activa en proyectos sociales (TECHO).\n• Desarrollo de habilidades de trabajo en equipo, adaptabilidad en terreno y gestión de recursos bajo presión.\n\nHabilidades Blandas:\n• Comunicación efectiva y empatía como bases que hoy complemento con la formación técnica.",
        },
      ],
      courses: [
        {
          category: "Ingeniería y Arquitectura de IA Avanzada",
          items: [
            "Model Context Protocol (MCP): Advanced Topics - Anthropic",
            "Introduction to Model Context Protocol - Anthropic",
            "Introduction to Agent Skills - Anthropic",
            "Introduction to Subagents - Anthropic",
          ],
        },
        {
          category: "Data Science y Rigor Cuantitativo",
          items: [
            "Data Science Methodology - IBM",
            "Data Science Tools - IBM",
            "Data Science Intro - Santander Open Academy",
            "Power BI - Santander Open Academy",
            "Business Intelligence - Talento Tech (Gobierno de la Ciudad de Buenos Aires)",
          ],
        },
        {
          category: "IA Aplicada y Flujos de Desarrollo",
          items: [
            "Claude Code in Action - Anthropic",
            "Claude Code 101 - Anthropic",
            "Claude Platform 101 - Anthropic",
          ],
        },
        {
          category: "Fluidez en IA y Frameworks de Interacción",
          items: [
            "AI Fluency: Framework & Foundations - Anthropic",
            "AI Fluency for Students - Anthropic",
            "AI Fluency for Educators - Anthropic",
            "Introduction to Claude Cowork - Anthropic",
            "Claude 101: Everyday Work Tasks - Anthropic",
          ],
        },
        {
          category: "Estrategia de Negocios y Liderazgo",
          items: [
            "Finanzas - FEMSA",
            "Gestión Agile - Santander Open Academy",
            "Negociación - Santander Open Academy",
            "Storytelling - Santander Open Academy",
            "Taller de debate y argumentación jurídica - Facultad de Derecho (UBA)",
          ],
        },
      ],
    },

    // Sección Proyectos
    projects: {
      eyebrow: "Work",
      title: "Proyectos",
      digitalSubtitle: "Soluciones Digitales & IA",
      businessSubtitle: "Operaciones de Negocio",

      // Fuente: README de matiasbellidor/picante-hacka. El portero es sombra por defecto (solo registra); no
      // prometer que desvía siempre.
      picantehacka: {
        date: "Dic 2026",
        category: "Hackathon · Seguridad Web",
        badge: "Picanthon",
        title: "Picante Hacka",
        desc: "En Picanthon, el hackathon de seguridad web de Picante, armé con mi equipo una tienda online en Flask con 10 funciones de ecommerce y la atacamos nosotros mismos antes que lo hiciera cualquier otro.\n\nEl portero\n• Un proxy vigila cada visita y, ante señales claras de ataque (inyección SQL, XSS, rutas trampa como /.env, escaneos automatizados), la desvía a una copia idéntica de la tienda con datos inventados.\n• La copia queda como evidencia: clientes, pedidos y reseñas falsos, nunca la base real.\n\nLas defensas\n• Cobertura del Top 10 de OWASP: control de acceso por dueño de sesión, cookies firmadas, consultas parametrizadas, cabeceras de seguridad, límite de intentos de login y verificación de firma en el webhook de pago.\n• 356 tests automatizados, más un script que verifica el despliegue en producción.",
        tags: ["Python", "Flask", "SQLite", "OWASP Top 10"],
      },

      // Fuente: README de Goat-Builders/agrocow. Es un prototipo sin métricas de precisión: no agregar cifras ni
      // promesas que el código no cumple.
      agrocow: {
        date: "Nov 2026",
        category: "Hackathon onchain · Twin Finance",
        title: "AgroCow",
        badge: "HackaTwin",
        desc: "Pipeline de computer vision con IA: un modelo YOLO11 detecta a cada vaca en el video y un algoritmo ByteTrack le asigna un ID y la sigue cuadro a cuadro. Mide su tiempo en las zonas de comedero y bebedero y marca cambios de conducta, como aislamiento o inmovilidad, que suelen aparecer antes que los signos clínicos. No diagnostica: señala qué vacas revisar primero, para que el cuidador encuentre lo antes posible a las que pueden estar enfermas y evite problemas más graves.",
        tags: ["Computer Vision", "Pipeline de datos", "Estrategia de producto", "Prototipado"],
      },

      symbiosis: {
        date: "Abr 2026",
        category: "Flagship · En pausa",
        title: "Symbiosis AI",
        desc: "Tras encuestar a +80 estudiantes universitarios en CABA de entre 17-28 años, identifiqué una frustración constante: el miedo a quedar obsoletos frente a las herramientas que exige el mercado laboral actual. SymbiosisAI nace para cerrar esa brecha. No es solo una plataforma de estudio, es un ecosistema que enseña material de estudio universitario a través de la programación y el uso de tecnología real. Monitorea el progreso en tiempo real y ajusta el plan de aprendizaje para que el estudiante no solo apruebe sus materias, sino que domine las herramientas que lo harán competitivo el día de mañana.",
        tags: ["Python Backend", "LLM API Integration", "Streamlit UI", "RAG (Retrieval-Augmented Generation)"],
        comingSoonLabel: "En pausa",
        clickHint: "Click para recibir novedades",
      },

      zira: {
        date: "Ago 2026",
        category: "Hackathon · 24 horas",
        badge: "Aleph Hackathon",
        title: "ZIRA - Agente de Conciliación Financiera con IA",
        desc: "Desarrollado en 24 horas durante el Aleph Hackathon. ZIRA es un agente de IA que recibe comprobantes desde una carpeta local y ejecuta OCR y matching 100% on-device contra un CSV bancario. Prioriza alertar anomalías antes que fallar en silencio, garantizando la privacidad total de los datos financieros sensibles mediante tecnología descentralizada QVAC.",
        tags: ["QVAC SDK", "Python", "Local UI"],
        links: {
          github: "", // TODO: pegar la URL del repo de GitHub (ya cubierto por el botón Propuesta)
          review: "", // TODO: pegar la URL del post/review
        },
      },

      oneiric: {
        date: "Julio 2026",
        category: "Hackathon · 1.ª edición",
        badge: "SideQuest Hackathon",
        title: "OneiricAi",
        desc: "Desarrollado en solo 4 horas durante la primera edición del hackathon SideQuest. OneiricAi nace de un problema que todos conocemos: casi todo lo que soñamos se borra a los pocos minutos de despertar, y con eso se pierden ideas, escenas y recuerdos que nos gustaría conservar.\n\nLa plataforma integra IA para reconstruir tus sueños en formato de video a partir del contexto que vos le aportás, es decir, los fragmentos que sí recordás al despertar. Esa información se combina con patrones biológicos como la frecuencia cardíaca y los ciclos de sueño, medidos a lo largo de la noche por dispositivos wearable como el Apple Watch.\n\nEse cruce entre tu relato y tus datos biológicos es lo que hace única a la propuesta: el video generado no es una invención, es una reconstrucción respaldada por lo que tu cuerpo registró esa noche. Esos videos se pueden publicar directamente desde la aplicación en la red social integrada de Oneiric o compartirlos en plataformas como TikTok e Instagram. La diferencia clave con el resto de las redes sociales es que acá no se puede mentir ni aparentar: cada video está anclado a datos biológicos reales, lo que elimina las falsas apariencias. Por eso la llamamos 'The Healthy Social Network'.",
        tags: ["Video con IA generativa", "Biometría", "Estrategia de producto", "Hackathon"],
      },

      nexstock: {
        date: "Mayo 2026",
        category: "Procesos y Operaciones",
        badge: "Bootcamp ITBA",
        title: "NexStock",
        desc: "Contexto de ejecución\n• Propuesta de valor y modelo de negocio desarrollados y validados en 3 días de inmersión intensiva.\n\nEl problema\n• Las PyMEs que venden en múltiples canales —Mercado Libre, WhatsApp, Tienda Nube, mostrador— no logran sincronizar su dato de stock en tiempo real.\n• El resultado son sobreventas, cancelaciones y pérdidas silenciosas de hasta el 10% de la facturación anual.\n\nLa solución\n• Sincronización del dato de stock de los distintos canales de venta en tiempo real para PyMEs, con distribución inteligente por canal y reposición automática con proveedores.\n\nMi rol\n• Lideré el equipo en el BootCamp Emprendedores ITBA 2026, dentro de la categoría Procesos y Operaciones (Pan American Silver).\n• Estuve a cargo del análisis de datos de mercado, el diseño de los mockups del producto, la estructuración de la propuesta de negocio y la coordinación del equipo para optimizar tiempos y llegar con la idea lista para vender.\n• Presentamos la solución ante un jurado integrado por el CEO de Bianca, la Brand Experience Leader de Supervielle y el Chief Innovation & Transformation Officer de Teleperformance.",
        tags: ["Product Strategy", "Data Analysis", "UX/UI", "Team Leadership"],
      },

      budgents: {
        date: "May 2025",
        category: "Automatización - +3 PYMEs",
        title: "Budgents - AI Agents",
        role: "Co-Founder & Chief AI Architect",
        desc: "Desarrollo de ecosistemas para escalar la atención al cliente sin perder calidad, permitiendo el foco en actividades de alto impacto. Evolucioné de Make a n8n para maximizar la flexibilidad técnica e integrar un mayor volumen de APIs. La solución automatiza el primer contacto, la calificación de leads y el agendamiento para PYMEs y marcas personales. Mediante webhooks e integración con Supabase, toda la data se registra y organiza automáticamente en tiempo real para un seguimiento estratégico impecable.",
        tags: ["LLMs", "APIs", "Webhooks", "N8N"],
      },

      nutriops: {
        date: "Dic 2025",
        category: "Operations Research - Fitness",
        title: "NutriOps",
        desc: "Uno de mis side-hustle es ser personal trainer, y muchos clientes me plantean la misma situación: no saben cómo hacer bien las compras de supermercado para seguir su alimentación sin gastar de más. Por eso creé NutriOps, un modelo de programación lineal que maximiza el rendimiento nutricional bajo restricciones presupuestarias. El sistema se alimenta de un pipeline de web scraping desarrollado para extraer, en tiempo real, precios y stock de las principales cadenas de supermercados en CABA. Mediante Excel Solver, el modelo procesa esta data para generar la combinación óptima de alimentos al menor costo posible.",
        tags: ["Excel Solver", "Linear Programming", "Web Scraping", "Operations Research"],
      },

      // Operaciones de negocio: Imports Bellido
      imports: {
        date: "Marzo 2025",
        category: "Importaciones - E-commerce",
        title: "Bellido Importaciones",
        role: "Founder & Operations Lead",
        desc: "Lo que comenzó en el nicho de la perfumería evolucionó hacia un servicio de importaciones minoristas 100% bajo pedido, eliminando costos operativos de stock y maximizando la eficiencia del capital. Mi enfoque central es conectar el mercado de Estados Unidos con el público local, garantizando precios competitivos mediante el análisis de ofertas internacionales.\n\nMi valor agregado no termina ahí: también optimizo la adquisición de productos nacionales. Me encargo de rastrear los mejores precios locales contactando directamente con proveedores para evitar sobrecostos de intermediarios. Me especializo en detectar oportunidades de ahorro en cualquier categoría y negociar condiciones ventajosas, logrando un equilibrio real entre la logística estratégica y la inteligencia financiera.",
        tags: ["Importaciones", "USA-LATAM", "Negociación", "Logística"],
      },

      // Operaciones de negocio: Bellido Asesoramientos
      asesoramientos: {
        date: "Junio 2023",
        category: "Coaching & Educación",
        title: "Bellido Asesoramientos",
        role: "Founder",
        desc: "Este proyecto nació de una necesidad personal de progreso y una vocación natural por la enseñanza. Comencé ayudando a otros jóvenes a dar sus primeros pasos en el gimnasio; lo que empezó como una búsqueda de mis primeros ingresos, se transformó rápidamente en un servicio con resultados reales que me llevó a profesionalizarme con certificaciones de la IFBB.\n\nEn este proceso, identifiqué una problemática común: el momento más crítico es el inicio. La falta de guía al empezar un hábito o una materia es lo que suele llevar al abandono. Por eso, en junio de 2023, decidí expandir esta filosofía al ámbito académico para atacar el mismo problema desde otro ángulo, aplicando un enfoque de gestión integral y resultados medibles.\n\nGestión Estratégica y Cartera:\n• Gestión integral de cartera de clientes: Planificación estratégica y cumplimiento de objetivos a corto, mediano y largo plazo para asegurar el éxito del proceso. (educación/fitness)\n• Gestión y retención de usuarios: Seguimiento personalizado para maximizar la adherencia al plan, logrando consistencia a través de comunicación efectiva y feedback continuo. (educación/fitness)\n• Enfoque orientado a resultados: Establecimiento de KPIs claros y monitoreo semanal para garantizar la evolución constante y la satisfacción del cliente. (educación/fitness)\n\nAcompañamiento e Inteligencia de Datos:\n• Planificación basada en datos: Diseño y periodización de mesociclos de entrenamiento, ajustando variables de volumen e intensidad según la respuesta fisiológica y el análisis de progreso. (fitness)\n• Navegación de procesos iniciales: Servicio diseñado para ayudar a las personas a transitar el comienzo de sus cursos o rutinas, brindando apoyo emocional y motivación. (educación/fitness)\n• Planificación personalizada: Creación de hojas de ruta individuales adaptadas al ritmo de vida y metas de cada usuario. (educación/fitness)\n\nLiderazgo y Dominio Técnico:\n• Gestión & Delegación: Liderazgo y coordinación de un equipo de profesionales para cubrir la demanda, asignándolos estratégicamente según el perfil y la necesidad técnica del cliente. (educación/fitness)\n• Dominio Técnico Avanzado: Dictado personal de materias de alta complejidad lógica (Análisis Matemático, Álgebra Lineal y Estadística Descriptiva). (educación)\n• Optimización de la Transición: Garantía de un proceso fluido entre la incertidumbre inicial y la aprobación de la materia o la consecución de la meta física. (educación/fitness)",
        tags: ["Liderazgo de equipos", "Gestión de clientes", "Mentorías", "Networking"],
      },

      modal: {
        title: "Quiero ser parte",
        desc: "Symbiosis AI está en pausa. Dejame tu email y te aviso cuando lo retome.",
        placeholder: "tu@email.com",
        button: "Avisarme",
      },
    },

    footer: {
      eyebrow: "Contacto",
      title: "Colaboremos",
      desc: "Abierto a colaboraciones, eventos y conversaciones sobre IA, Data y Emprendimientos.",
      emailLabel: "Email",
      locationLabel: "Ubicación",
      location: "CABA, Argentina",
      role: "Actuario & Data Analyst",
      tagline: "IA, Automatización y Estrategia de Negocios",
      rights: "© 2026 Matías Rodrigo Bellido. Todos los derechos reservados.",
      indexTitle: "Índice",
      contactTitle: "Contacto",
      bottomBrand: "Data, IA & Estrategia",
      contactNote: "Todos mis canales de contacto",
      contactLabels: { email: "Correo electrónico", cv: "Curriculum Vitae" },
      notice: {
        label: "Otra forma de contactarme",
        title: "¿Preferís LinkedIn?",
        text: "También podés contactarme por este medio.",
        cta: "Ir a LinkedIn",
        close: "Cerrar aviso",
      },
      // Secciones de /bellido-asesoramientos (página estática): "Áreas" = #features, "Historia" = #solutions
      brand: { title: "Bellido Asesoramientos", home: "Inicio", areas: "Áreas", story: "Historia", contact: "Contacto", fitness: "Fitness", education: "Educativo" },
      bMark: {
        label: "Logo B de Bellido Asesoramientos en 3D. Arrastralo, o usá las flechas izquierda y derecha, para girarlo.",
        hint: "Arrastrá para girar",
        pause: "Pausar rotación",
        play: "Reanudar rotación",
      },
      // Formulario de contacto. {provider} se reemplaza por "Gmail" u "Outlook".
      form: {
        providerLabel: "Enviar con",
        nameLabel: "Nombre (opcional)",
        namePlaceholder: "¿Cómo te llamás?",
        emailLabel: "Tu email",
        emailPlaceholder: "tu@email.com",
        messageLabel: "Mensaje",
        messagePlaceholder: "Contame en qué te puedo ayudar...",
        submit: "Abrir en {provider}",
        hint: "Se abre {provider} con el asunto y el mensaje listos: solo te queda tocar Enviar.",
        copyEmail: "Copiar mi email",
        copied: "Email copiado",
        newTab: "(se abre en otra pestaña)",
        opened: "Listo: {provider} se abrió en una pestaña nueva.",
        subject: "Consulta desde el portfolio",
        greeting: "Hola Matías,",
        emailLine: "Mi email:",
      },
    },

    // Landing de /fitness (Bellido Asesoramientos)
    fitness: {
      whatsappMessage: "Hola Matías, vi la página de Bellido Asesoramientos. Mi objetivo es: ",
      nav: {
        // En el orden de la página: el header marca en cuál estás y cuáles ya pasaste
        links: [
          { id: "sobre-mi", label: "Quién soy" },
          { id: "resultados", label: "Resultados" },
          { id: "metodo", label: "Método" },
          { id: "empezar", label: "Cómo empezar" },
          { id: "planes", label: "Planes" },
          { id: "preguntas", label: "Preguntas" },
        ],
        cta: "Escribime",
        menu: "Abrir menú",
        close: "Cerrar menú",
        home: "Ir al inicio de la página",
        lang: "Cambiar el idioma a inglés",
        langOther: "English",
      },
      hero: {
        tagline: "Entrenamiento con criterio real.",
        who: "Para quienes quieren mejorar su composición corporal, su rendimiento o su técnica y no logran sostener el progreso.",
        method: ["Mesociclos según tu progreso", "Alimentación sin prohibiciones", "Seguimiento por WhatsApp"],
        cta: "Escribime por WhatsApp",
        ctaSecondary: "Ver planes",
        photoAlt: "Matías Bellido entrenando",
        loop: ["Planificar", "Ajustar", "Progresar"],
      },
      audience: {
        eyebrow: "Para quién es",
        title: "Para quien entrena y no ve el progreso que busca.",
        whoTitle: "Te sirve si querés",
        who: ["Mejorar tu composición corporal", "Rendir más en cada entrenamiento", "Mejorar tu técnica", "Ser constante"],
        problemsTitle: "Lo que suele frenar el progreso",
        problems: [
          { title: "Falta de planificación", desc: "Entrenás lo que sale ese día. Sin un plan por etapas, el cuerpo no tiene motivo para seguir adaptándose." },
          { title: "Estancamiento", desc: "Las cargas y el espejo no se mueven hace meses, aunque no faltes al gimnasio." },
          { title: "Dietas restrictivas", desc: "Planes que te prohíben todo, que dejás a las pocas semanas y te devuelven al punto de partida." },
          { title: "Lesiones por mala técnica", desc: "Ejecuciones que nadie corrigió y que terminan en molestias o en lesiones que cortan la continuidad." },
          { title: "Falta de seguimiento", desc: "Nadie te pregunta cómo te fue ni ajusta el plan cuando algo no funciona." },
        ],
        closing: "Por eso trabajo con un plan por etapas, que se ajusta a tu respuesta y que se sigue de cerca.",
      },
      about: {
        eyebrow: "Quién soy",
        title: "Empecé ayudando a otros a dar sus primeros pasos en el gimnasio.",
        paragraphs: [
          // Texto de Matías
          "Soy Matías Bellido. En 2021 empecé a entrenar y me obsesioné con ganar músculo, verme bien y ser más fuerte. Entrené día tras día. Un año después, ya viendo resultados, iba al gimnasio y veía a chicos que recién arrancaban y me recordaban a mí cuando recién empezaba: con ganas, pero sin saber por dónde empezar.",
          "El fitness me apasiona: llevar una buena alimentación y seguir rutinas en base a un objetivo. Eso me llevó a darles una mano: los ayudaba con sus primeras rutinas y a entender qué hacían y para qué.",
          "Con el tiempo decidí especializarme en musculación, fuerza y distintos métodos de entrenamiento, para ayudar a personas a alcanzar su objetivo.",
          "Hoy, junto a Bellido Asesoramientos, lidero un equipo que me ayuda a seguir de cerca a cada persona, en modalidad virtual o presencial.",
          // Dato de Matías
          "Al día de hoy, más de 30 personas alcanzaron sus objetivos físicos con mi asesoramiento personalizado.",
        ],
        photoAlt: "Matías Bellido",
        facts: [
          { label: "Entrenando desde", value: "2021" },
          { label: "Con clientes desde", value: "2023" },
          { label: "Modalidad", value: "Virtual o presencial" },
        ],
        certsTitle: "Certificaciones",
        certs: [
          "IFBB Academy — Personal Trainer / Bodybuilding Instructor",
          "ISSA — Certified Personal Trainer",
          "IFBB Academy — Cross Pro Fitness",
          "IFBB Academy — Nutrición Deportiva",
        ],
        certView: "Ver certificado",
        certNewTab: "(se abre en otra pestaña)",
        certClose: "Cerrar certificado",
        certAlt: "Certificado",
        certMissing: "Error 404",
        certMissingTitle: "Certificado disponible próximamente",
        certMissingDesc: "La versión digital de este certificado todavía no está publicada. Mientras tanto, podés consultar el resto de mis certificaciones.",
      },
      start: {
        eyebrow: "Cómo empezar",
        title: "De este mensaje a tu primera sesión.",
        intro: "Esto es lo que pasa después de que me escribís, paso por paso.",
        freeCall: "Antes de decidir, si querés, tenés una charla gratis 1 a 1 conmigo sobre tu situación.",
        stepLabel: "Paso",
        steps: [
          { title: "Formulario inicial", desc: "Te mando un formulario corto con tus datos, tu historial y tus horarios. Es el requisito para armar un plan hecho para vos.", when: "Apenas me escribís" },
          { title: "Analizo tu objetivo", desc: "Con tus respuestas veo qué querés lograr y desde dónde arrancás: tu objetivo y tu estado físico actual.", when: "Con el formulario" },
          { title: "Rutina y alimentación", desc: "Recibís tu rutina de entrenamiento y tu programa de alimentación personalizados.", when: "En unos 2 días" },
          { title: "Seguimiento por WhatsApp", desc: "Cada vez que entrenás, te escribo para saber cómo te fue y ajusto lo que haga falta.", when: "Después de cada entrenamiento" },
        ],
        cta: "Escribime por WhatsApp",
      },
      method: {
        eyebrow: "Mi método",
        title: "Planificado, medido y ajustado a tu respuesta.",
        intro: "Antes de empezar es importante que entiendas cómo trabajo, para que no haya malentendidos.",
        items: [
          { title: "Mesociclos", desc: "Divido tu entrenamiento en bloques y ajusto el volumen y la intensidad según tu respuesta física y el análisis de tu progreso." },
          { title: "Alimentación sin prohibiciones", desc: "No prohíbo ningún alimento: te informo y te aconsejo lo más favorable para tu situación. Si querés sumar algo que te gusta, lo incorporo." },
          { title: "Seguimiento por WhatsApp", desc: "Después de cada entrenamiento te escribo para saber cómo te fue, mejorar tu rendimiento y que tengas ganas de seguir." },
          { title: "Virtual, con honestidad", desc: "En la modalidad virtual es más difícil corregir la ejecución. Por eso podés escribirme cuando quieras y te mando un video que la explica." },
        ],
        sheet: {
          label: "Ejemplo de un bloque",
          note: "Ejemplo ilustrativo: así sube la carga semana a semana dentro de un mesociclo.",
          columns: ["Ejercicio", "Sem 1", "Sem 2", "Sem 3", "Sem 4"],
          rows: [
            { exercise: "Sentadilla · kg", values: ["60", "62,5", "65", "67,5"] },
            { exercise: "Remo · kg", values: ["40", "42,5", "42,5", "45"] },
            { exercise: "Plancha · seg", values: ["30", "40", "45", "60"] },
          ],
        },
      },
      assimilation: {
        eyebrow: "Asimilación del deportista",
        title: "Tus primeros tres meses, etapa por etapa.",
        intro: "El entrenamiento personal es un servicio de mediano o largo plazo. Así se organizan los primeros meses, para que sepas exactamente qué hago y por qué.",
        monthLabel: "Mes",
        months: [
          "Entiendo tu objetivo y tu estado físico actual, y mejoro tu técnica en los ejercicios para que el progreso siguiente sea más eficiente y rápido.",
          "Con tu situación más clara, detecto tus puntos débiles para pulirlos, subo las cargas y ajusto tu dieta según tu rendimiento.",
          "Empiezo a intercalar bloques de fuerza e hipertrofia para mejorar tu rendimiento y tu composición corporal, evitando el estancamiento y posibles lesiones.",
        ],
      },
      results: {
        eyebrow: "Resultados",
        title: "Progresos de personas que entrenan conmigo.",
        intro: "Fotos de antes y después de clientes, publicadas con su autorización.",
        before: "Antes",
        after: "Después",
        clientLabel: "Cliente",
        pending: "Foto pendiente",
        // Tiempo del cambio de cada cliente. Vacío = no se muestra.
        captions: ["16 semanas", "22 semanas", "12 semanas", "28 semanas"],
        disclaimer: "Fotos publicadas con autorización de cada persona. Los resultados dependen del punto de partida, la constancia y el tiempo de cada uno.",
        hint: "Arrastrá la barra para comparar el antes y el después.",
        compare: "comparar antes y después",
        carouselLabel: "Resultados de clientes: antes y después",
        pause: "Pausar el carrusel",
        play: "Reanudar el carrusel",
      },
      faq: {
        eyebrow: "Preguntas frecuentes",
        title: "Lo que suelen preguntarme.",
        intro: "Si algo no queda claro, preguntame las veces que sea necesario.",
        groups: [
          {
            title: "Entrenamiento",
            items: [
              { q: "¿Qué hago si un ejercicio no me sale bien?", a: "Escribime y te mando un video explicativo para ayudarte." },
              { q: "¿Y si no quiero o no puedo ir al gimnasio?", a: "Contame el motivo y te armo una rutina que se adapte a tus necesidades." },
              { q: "¿Cuántos días por semana tengo que entrenar?", a: "Los decidís vos." },
              { q: "¿Puedo preguntar todas las veces que quiera?", a: "Sí. Si algo no quedó claro, preguntame las veces que sea necesario." },
            ],
          },
          {
            title: "Alimentación",
            items: [
              { q: "¿Me vas a prohibir comidas o el alcohol?", a: "No. Te doy recomendaciones y seguirlas es tu decisión." },
              { q: "¿La dieta puede incluir suplementos?", a: "Sí, si me lo pedís: armo tu dieta incluyendo la suplementación natural como recurso." },
              { q: "¿Tengo comidas libres?", a: "Sí. No hay un número fijo: contame qué te gustaría y te digo qué se alinea mejor con tus objetivos." },
            ],
          },
        ],
      },
      plans: {
        eyebrow: "Servicios",
        title: "Elegí cómo querés entrenar.",
        intro: "Hay **dos formas de trabajar conmigo**. Si querés entrenar acompañado, elegí __un pack__: suma sesiones guiadas cada mes. Si preferís entrenar por tu cuenta con un plan hecho para vos, elegí __un plan online__.",
        tabsLabel: "Tipo de servicio",
        priceFallback: "Consultá el valor",
        billing: "por mes",
        perSession: "≈ {price} por sesión guiada",
        includes: "Incluye",
        extras: "Este pack suma",
        cta: "Consultar por WhatsApp",
        message: "Hola Matías, me interesa el {plan}. Mi objetivo es: ",
        groups: [
          {
            id: "packs",
            label: "Packs",
            sublabel: "Con sesiones guiadas",
            desc: "Asesoramiento personalizado más sesiones de entrenamiento guiadas cada mes, virtuales o presenciales. Los packs se diferencian por la cantidad de sesiones.",
            common: { title: "Todos los packs incluyen", items: ["Asesoramiento personalizado 1 a 1", "Rutina de entrenamiento personalizada", "Programa de alimentación personalizado"] },
            plans: [
              {
                id: "intensive",
                name: "Intensive Pack",
                highlight: "20 sesiones guiadas por mes",
                price: 395700,
                sessions: 20,
                items: [
                  "20 sesiones de entrenamiento guiadas, virtuales o presenciales",
                  "Acceso anticipado a productos y servicios nuevos",
                  "Videollamadas semanales (opcionales)",
                  "Acompañamiento motivacional",
                  "Recetario de regalo",
                ],
              },
              {
                id: "discipline",
                name: "Discipline Pack",
                highlight: "15 sesiones guiadas por mes",
                price: 297300,
                sessions: 15,
                items: [
                  "15 sesiones de entrenamiento guiadas, virtuales o presenciales",
                  "Acceso anticipado a productos y servicios nuevos",
                  "Videollamadas semanales (opcionales)",
                  "Acompañamiento motivacional",
                  "Recetario de regalo",
                ],
              },
              {
                id: "inicial",
                name: "Inicial Pack",
                highlight: "8 sesiones guiadas por mes",
                price: 181000,
                sessions: 8,
                excluded: ["Acceso anticipado a productos y servicios nuevos", "Videollamadas semanales", "Acompañamiento motivacional", "Recetario de regalo"],
                items: ["8 sesiones de entrenamiento guiadas, virtuales o presenciales"],
              },
            ],
          },
          {
            id: "planes",
            label: "Planes online",
            sublabel: "Entrenás por tu cuenta",
            desc: "Recibís tu plan personalizado y entrenás por tu cuenta, sin sesiones guiadas. Van del más completo al más simple.",
            plans: [
              {
                id: "premium",
                name: "Asesoramiento Premium",
                highlight: "Videollamada semanal + 5% de descuento al renovar",
                price: 36120,
                items: [
                  "Asesoramiento personalizado 1 a 1",
                  "Rutina de entrenamiento personalizada",
                  "Programa de alimentación personalizado",
                  "Videollamadas semanales",
                  "Recetario de regalo",
                  "5% de descuento al renovar el mes siguiente",
                ],
              },
              {
                id: "black",
                name: "Asesoramiento Black",
                highlight: "Rutina y alimentación + videollamada semanal",
                price: 31730,
                items: [
                  "Asesoramiento personalizado 1 a 1",
                  "Rutina de entrenamiento personalizada",
                  "Programa de alimentación personalizado",
                  "Videollamadas semanales",
                  "Recetario de regalo",
                  "2,3% de descuento al renovar el mes siguiente",
                ],
              },
              {
                id: "avanzado",
                name: "Asesoramiento Avanzado",
                highlight: "Rutina y alimentación personalizadas",
                price: 29360,
                excluded: ["Videollamadas semanales", "Descuento al renovar"],
                items: [
                  "Asesoramiento personalizado 1 a 1",
                  "Rutina de entrenamiento personalizada",
                  "Programa de alimentación personalizado",
                  "Recetario de regalo",
                ],
              },
              {
                id: "rutina-alimentacion",
                name: "Rutina y Programa de alimentación",
                highlight: "Rutina o alimentación: elegís una",
                price: 26770,
                excluded: ["Rutina y alimentación juntas", "Videollamadas semanales", "Descuento al renovar"],
                items: [
                  "Asesoramiento personalizado 1 a 1",
                  "Rutina de entrenamiento o programa de alimentación personalizado (elegís uno)",
                  "Recetario de regalo",
                ],
              },
              {
                id: "rutinas-medida",
                name: "Rutinas a medida",
                highlight: "Rutina básica, la opción más económica",
                price: 22180,
                excluded: ["Programa de alimentación", "Videollamadas semanales", "Recetario de regalo", "Descuento al renovar"],
                items: ["Rutina de entrenamiento básica según tu objetivo", "Asesoramiento personalizado 1 a 1"],
              },
            ],
          },
        ],
        inPerson: {
          id: "presencial",
          title: "Entrenamiento asesorado presencial",
          desc: "Clases 1 a 1 en el gimnasio. Sumá al carrito las que quieras o consultame por un pack de clases. Antes de empezar te paso los términos y condiciones.",
          price: 24700,
          unit: "por clase",
          cta: "Consultar por un pack",
          message: "Hola Matías, quiero consultar por un pack de clases presenciales.",
        },
      },
      infoproducts: {
        eyebrow: "Infoproductos",
        title: "Material para entender lo que hacés.",
        intro: "Guías para seguir aprendiendo por tu cuenta, entre sesión y sesión.",
        unit: "pago único",
        // De mayor a menor precio
        items: [
          { id: "anatomia", title: "Anatomía muscular", price: 24700, items: ["Biomecánica y tips de entrenamiento fundamentados por la ciencia para mejorar tus resultados"] },
          {
            id: "alimentacion",
            title: "Alimentación saludable",
            price: 24700,
            items: ["Tips de alimentación y nutrición", "Teoría de suplementación", "Teoría científica", "Alteración hormonal por alimentación"],
          },
          { id: "recetario", title: "Recetario", price: 15800, items: ["Más de 10 recetas saludables que te ayudan a ahorrar tiempo en la cocina"] },
        ],
      },
      // El 🛒 lo pone AddToCartButton como imagen (cart.tsx): acá va solo el texto.
      cart: {
        add: "Agregar al carrito",
        inCart: "En el carrito · Ver",
        open: "Ver carrito",
        title: "Carrito",
        close: "Cerrar carrito",
        steps: ["Carrito", "Pago", "Formulario"],
        empty: "Tu carrito está vacío.",
        emptyCta: "Ver planes y packs",
        remove: "Quitar",
        less: "Una clase menos",
        more: "Una clase más",
        total: "Total",
        monthNote: "Los planes y packs son mensuales: este pago es el primer mes.",
        toPay: "Ir a pagar",
        payTitle: "Pagá con Mercado Pago",
        payIntro: "Transferí exactamente el total a Matías Rodrigo Bellido. Después volvé a esta página y tocá \"Ya pagué\".",
        payButton: "Pagar con Mercado Pago",
        qrLabel: "O escaneá el QR con la app de Mercado Pago",
        aliasLabel: "Alias",
        cvuLabel: "CVU",
        nameLabel: "Titular",
        copy: "Copiar",
        copied: "Copiado",
        paid: "Ya pagué",
        back: "Volver al carrito",
        doneTitle: "¡Gracias por tu compra!",
        doneDesc: "Último paso: completá el formulario para que pueda armar tu plan y enviarte lo que compraste.",
        formButton: "Completar el formulario",
        formPending: "El formulario va a estar acá muy pronto. Mientras tanto, mandame el comprobante por WhatsApp y te lo paso.",
        receipt: "Enviar comprobante por WhatsApp",
        receiptMessage: "Hola Matías, ya pagué por Mercado Pago. Compré: {items}. Total: {total}.{extras} Te mando el comprobante.",
        finish: "Terminar",
        codeLabel: "Código de descuento",
        codeSubscriptionsOnly: "Este código vale solo para el primer mes de planes y packs.",
        referrerLabel: "Te recomendó",
        removeExtra: "Quitar",
        subtotal: "Subtotal",
        discount: "Descuento",
        discountChip: "Primer mes con descuento",
        discountChipOnce: "Con descuento",
        originalPrice: "Precio original",
        finalPrice: "Precio con descuento",
        extrasCode: " Código de descuento: {code}.",
        extrasReferrer: " Me recomendó: {name}.",
        units: { month: "por mes", once: "pago único" },
      },
      affiliates: {
        eyebrow: "Afiliados",
        title: "Recomendá el servicio y llevate una comisión.",
        intro: "Por cada persona que contrate el servicio online por tu recomendación, te llevás una parte del valor de su plan.",
        firstValue: "25%",
        firstLabel: "del valor del primer mes",
        afterValue: "20%",
        afterLabel: "de los meses siguientes, como ingreso residual",
        payout: "Lo cobrás en tu cuenta o se descuenta de tu próximo pago, así el servicio te puede salir gratis.",
        example: "Ejemplo: si recomendás un plan de $100, el primer mes te llevás $25.",
        cta: "Quiero ser afiliado",
        message: "Hola Matías, quiero sumarme al programa de afiliados de Bellido Asesoramientos.",
        referral: {
          code: {
            title: "Código de descuento",
            desc: "Si tenés un código, anotalo acá. Se descuenta automáticamente de todo lo que compres (en planes y packs, del primer mes) y lo ves reflejado en el carrito.",
            label: "Tu código",
            placeholder: "Escribilo acá",
            applied: "Código aplicado",
            invalid: "Ese código no es válido. Revisalo y probá de nuevo.",
          },
          referrer: {
            title: "Afiliado",
            desc: "¿Te recomendó alguien? Escribí su nombre y queda anotado junto a tu compra, así puedo reconocer su recomendación.",
            label: "Nombre de quien te recomendó",
            placeholder: "Nombre y apellido",
          },
          save: "Guardar",
          saved: "Guardado en tu compra",
          clear: "Quitar",
        },
      },
      contact: {
        title: "Contame tu objetivo y armo tu punto de partida.",
        desc: "Escribime por WhatsApp con tu situación. Te respondo con honestidad si te puedo ayudar y qué plan te conviene.",
        cta: "Escribime por WhatsApp",
        freeCall: "La primera charla 1 a 1 es gratis.",
        emailLabel: "Escribir por email a rbellidomatias@gmail.com",
        email: "rbellidomatias@gmail.com",
        formQuestion: "¿Ya compraste?",
        formLink: "Completá el formulario de inicio",
      },
      footer: {
        back: "Ir al portfolio profesional →",
        health: "El entrenamiento no reemplaza la consulta médica. Si tenés una lesión o un dolor persistente, consultá primero con un profesional de la salud. Menores de 18 años, con autorización de un adulto responsable.",
        rights: "© 2026 Matías Rodrigo Bellido · Bellido Asesoramientos",
        withdrawal: "Botón de arrepentimiento",
        withdrawalMessage: "Hola Matías, quiero arrepentirme de mi compra (botón de arrepentimiento). Mi nombre es: ",
        privacy: "Privacidad y borrar mis datos",
      },
      lead: {
        title: "10% OFF en tu primer mes",
        desc: "Dejá tu email y te doy un 10% OFF en el primer mes de cualquier plan o pack.",
        emailLabel: "Tu email",
        placeholder: "nombre@email.com",
        submit: "Quiero mi 10% OFF",
        sending: "Guardando…",
        consent: "Al tocar el botón aceptás que guarde tu email para darte el descuento y mandarte novedades y ofertas por email. Podés darte de baja cuando quieras.",
        howLink: "Cómo uso tu email",
        terms: "Vale solo para el primer mes de planes y packs (suscripción mensual), no para clases presenciales ni infoproductos. Un código por compra, no se suma a otros códigos.",
        preview: "Vista previa: el formulario de suscriptores todavía no está conectado, así que este email no se guarda.",
        invalid: "Revisá el email: tiene que ser como nombre@email.com.",
        networkError: "No se pudo guardar. Revisá tu conexión y probá de nuevo.",
        close: "Cerrar",
        doneTitle: "¡Listo! Este es tu código",
        doneApplied: "Ya quedó aplicado en el carrito: se descuenta del primer mes del plan o pack que elijas.",
        doneKept: "Ya tenés un código con más descuento en el carrito, así que dejé ese. Guardá este para otra compra.",
        copy: "Copiar",
        copied: "Copiado",
        seePlans: "Ver planes",
        affiliateHint: "¿No tenés código?",
        affiliateCta: "Dejá tu email y llevate 10% OFF",
        privacy: {
          title: "Cómo uso tu email",
          back: "Volver",
          items: [
            { label: "Quién lo guarda", text: "Matías Rodrigo Bellido (Bellido Asesoramientos), rbellidomatias@gmail.com." },
            { label: "Para qué", text: "Para darte el código de descuento y mandarte novedades y ofertas de mis servicios. No lo vendo ni lo comparto." },
            { label: "Dónde", text: "En un formulario de Google a mi nombre. Google puede guardarlo en servidores fuera de Argentina." },
            { label: "Si no lo dejás", text: "No pasa nada: podés comprar igual, solo que sin este descuento." },
            { label: "Tus derechos", text: "Podés pedirme ver, corregir o borrar tu email cuando quieras, gratis: con el botón de abajo, por email o por WhatsApp. Lo borro en hasta 5 días hábiles, y cada email que te mande trae cómo darte de baja." },
            { label: "Menores de 18", text: "Antes de dejar tu email, pedile autorización a una persona adulta responsable." },
          ],
          legal: "El titular de los datos personales tiene la facultad de ejercer el derecho de acceso a los mismos en forma gratuita a intervalos no inferiores a seis meses, salvo que se acredite un interés legítimo al efecto conforme lo establecido en el artículo 14, inciso 3 de la Ley Nº 25.326. La Agencia de Acceso a la Información Pública, en su carácter de Órgano de Control de la Ley Nº 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.",
          deleteTitle: "Borrar mi email",
          deleteDesc: "Escribí el email que dejaste y te saco de la lista.",
          deleteButton: "Borrar mi email",
          deleted: "Listo: pediste que borre tu email. Lo saco de la lista en hasta 5 días hábiles.",
        },
      },
    },

    // Landing de /educativo (Bellido Asesoramientos Educativo). Fuente: PDF de la propuesta. Propuesta corta: pocas
    // palabras, nada genérico ni con doble sentido. Precios y links: components/educativo/data.ts.
    educativo: {
      whatsappMessage: "Hola Matías, vi tu página de clases. Necesito ayuda con la materia: ",
      nav: {
        // En el orden de la página: el header marca en cuál estás y cuáles ya pasaste
        links: [
          { id: "metodo", label: "Método" },
          { id: "sobre-mi", label: "Quién soy" },
          { id: "packs", label: "Packs" },
          { id: "preguntas", label: "Preguntas" },
        ],
        sections: "Secciones",
        cta: "Escribime",
        menu: "Abrir menú",
        close: "Cerrar menú",
        home: "Ir al inicio de la página",
        lang: "Cambiar el idioma a inglés",
        langOther: "English",
      },
      hero: {
        kicker: "Clases particulares · Virtuales y 1 a 1",
        tagline: "¿Estudiás y la materia no te cierra?",
        who: "Encuentro dónde te trabaste, armamos esa base y te ponés al día.",
        cta: "Quiero arrancar",
        ctaSecondary: "Ver packs",
        photoAlt: "Matías Bellido",
      },
      method: {
        eyebrow: "Método",
        title: "Tres pasos, siempre en este orden.",
        stepLabel: "Paso",
        steps: [
          { title: "Veo qué no te cierra", desc: "Averiguo en qué tema o concepto exacto te perdés. Ahí está el problema." },
          { title: "Arreglamos lo que falta", desc: "Repasamos lo básico que quedó flojo. Con esa base, lo que estás viendo ahora se entiende." },
          { title: "Seguimos adelante", desc: "Avanzamos con lo próximo de la materia, así no vas corriendo atrás." },
        ],
      },
      about: {
        eyebrow: "Quién soy",
        title: "Equipo docente coordinado por Matías Rodrigo Bellido.",
        text: "Bellido Asesoramientos da clases particulares desde 2023. Matías Rodrigo Bellido, estudiante de Actuario en la UBA, coordina el equipo docente y supervisa que todo funcione. Algunas clases las dicta él y otras un profesor asignado según la materia, siempre con el mismo método.",
        subjectsTitle: "Materias",
        subjects: ["Matemática", "Álgebra", "Estadística", "Economía", "Contabilidad", "Microeconomía", "Macroeconomía", "Inglés", "Excel", "Python", "SQL", "Inteligencia Artificial", "HTML", "Pensamiento Científico", "Historia Argentina", "CBC Derecho", "CBC Ingeniería", "CBC Económicas", "Y más: consultame la tuya"],
        subjectsAll: "Ver lista completa de materias",
        subjectsHide: "Ocultar la lista",
        subjectsAsk: "Consultar por otras materias",
        subjectsAskMessage: "Hola Matías, quería consultar si das clases de: ",
        subjectsPause: "Pausar el carrusel de materias",
        subjectsPlay: "Reanudar el carrusel de materias",
        unisTitle: "Acompañamos a alumnos de",
        unisNote: "No tenemos convenio ni relación con estas universidades: acompañamos a alumnos que cursan en ellas.",
        unisHint: "Deslizá para ver todas las universidades. Con el teclado, usá las flechas.",
        levels: "Adaptadas a nivel primario, secundario y universitario.",
        portfolioIntro: "¿Querés conocerme mejor?",
        portfolioCta: "Ver mi portfolio profesional",
      },
      problem: {
        eyebrow: "¿Te pasa?",
        title: "Si te pasa esto, algo de antes quedó flojo.",
        items: [
          "Le dedicás horas y no avanzás.",
          "Sabés las fórmulas de memoria, pero no por qué funcionan.",
          "Un tema flojo hoy son tres el mes que viene.",
          "Llegás al parcial rezando que tomen lo que practicaste.",
        ],
        closing: "Ahí arranco yo.",
        benefitsTitle: "Beneficios incluidos",
        benefits: [
          "Temario organizacional en pasos",
          "Asesoramiento personalizado P2P las 24 h",
          "Videos explicativos personalizados (opcional)",
          "20 clases de una hora cada una",
          "Reembolso de no obtener resultados esperados",
        ],
        benefitsNote: "Pack de 20 clases. P2P: uno a uno, por WhatsApp.",
      },
      packs: {
        eyebrow: "Packs",
        title: "Elegí cuántas clases necesitás.",
        common: "Todos los packs traen asesoramiento P2P 24 h, videos a pedido, temario semanal y reembolso.",
        othersTitle: "Otras opciones",
        descriptions: {
          promotion: "20 clases de una hora.",
          support: "15 clases de una hora.",
          tec: "10 clases de una hora.",
          black: "El plan completo: con una clase por semana.",
          avanzado: "Asesoramiento y videos personalizados, sin clases.",
          smart: "Una guía para organizar tu estudio, sin clases.",
          clase: "Una clase virtual 1 a 1 de una hora.",
        },
        includes: {
          black: [
            "1 clase semanal de 1 hora",
            "Temario organizacional en pasos",
            "Asesoramiento personalizado P2P las 24 h",
            "Videos explicativos personalizados",
            "Reembolso de no obtener resultados esperados",
            "22,3% de descuento en el próximo mes de suscripción",
          ],
          avanzado: ["Temario organizacional en pasos", "Asesoramiento semanal", "Videos explicativos personalizados", "16,1% de descuento en el próximo mes de suscripción"],
          smart: ["Temario organizacional en pasos", "Asesoramiento semanal", "12,7% de descuento en el próximo mes de suscripción"],
        },
        excludes: {
          black: [],
          avanzado: ["Clases 1 a 1", "Asesoramiento P2P las 24 h", "Reembolso de no obtener resultados esperados"],
          smart: ["Clases 1 a 1", "Asesoramiento P2P las 24 h", "Videos explicativos personalizados", "Reembolso de no obtener resultados esperados"],
        },
        yes: "Incluye",
        no: "No incluye",
        featured: "Recomendado",
        perMonth: "por mes",
        perClass: "por clase",
        unitPrice: "{price} por clase",
        vsSingle: "{pct} % menos que la clase suelta",
        before: "Antes",
        newTab: "(se abre en otra pestaña)",
        consult: "Consultar",
        message: "Hola Matías, quiero consultar por: {pack} (clases particulares).",
        store: "Ver en la tienda",
        storeAll: "Ver tienda completa",
      },
      cart: {
        add: "Agregar al carrito",
        inCart: "En el carrito · Ver",
        open: "Ver carrito",
        title: "Carrito",
        close: "Cerrar carrito",
        steps: ["Carrito", "Pago", "Formulario"],
        empty: "Tu carrito está vacío.",
        emptyCta: "Ver packs",
        remove: "Quitar",
        less: "Una clase menos",
        more: "Una clase más",
        total: "Total",
        monthNote: "Los packs y planes son mensuales: este pago es el primer mes.",
        toPay: "Ir a pagar",
        payTitle: "Pagá con Mercado Pago",
        payIntro: "Transferí exactamente el total a Matías Rodrigo Bellido. Después volvé a esta página y tocá «Ya pagué».",
        payButton: "Pagar con Mercado Pago",
        qrLabel: "O escaneá el QR con la app de Mercado Pago",
        aliasLabel: "Alias",
        cvuLabel: "CVU",
        nameLabel: "Titular",
        copy: "Copiar",
        copied: "Copiado",
        paid: "Ya pagué",
        back: "Volver al carrito",
        doneTitle: "¡Gracias por tu compra!",
        doneDesc: "Último paso: el formulario con tus datos. Con eso armo tu temario en unos 2 días.",
        formButton: "Completar el formulario",
        formPending: "Mandame el comprobante por WhatsApp y te paso el formulario.",
        receipt: "Enviar comprobante por WhatsApp",
        receiptMessage: "Hola Matías, ya pagué por Mercado Pago. Compré: {items}. Total: {total}.{extras} Te mando el comprobante.",
        extrasCode: " Código de descuento: {code}.",
        finish: "Terminar",
        units: { month: "por mes", class: "por clase" },
        emptyShort: "Vacío",
        codeTitle: "Código de descuento",
        codePlaceholder: "Escribilo acá",
        codeApply: "Aplicar",
        codeInvalid: "Ese código no es válido. Revisalo y probá de nuevo.",
        codeApplied: "Código aplicado",
        codeRemove: "Quitar",
        codeNote: "Vale solo para el primer mes de packs y planes.",
        subtotal: "Subtotal",
        discount: "Descuento",
        discountChip: "Primer mes con descuento",
        originalPrice: "Precio original",
        finalPrice: "Precio con descuento",
      },
      start: {
        eyebrow: "Cómo arrancar",
        title: "Tres pasos y arrancamos.",
        stepLabel: "Paso",
        steps: [
          { title: "Me escribís", desc: "Por WhatsApp, con la materia y lo que no entendés. Si querés, antes hacemos una llamada gratis.", when: "Cuando quieras" },
          { title: "Completás el formulario", desc: "Me pasás tus datos y en unos 2 días te mando el temario: qué vemos y en qué orden.", when: "En unos 2 días" },
          { title: "Tenés tu primera clase", desc: "Elegimos día y horario. Se agenda con al menos 48 horas de aviso.", when: "Con 48 h de aviso" },
        ],
        cta: "Quiero arrancar",
      },
      study: {
        title: "Material gratis para la UBA",
        intro: "Resúmenes, palacio de la memoria y práctica de Macroeconomía y Análisis Estadístico II. Sin registrarte.",
        toggleOpen: "Ver material",
        toggleClose: "Ocultar",
        topicsTitle: "Temas",
        open: "Abrir palacio",
        soon: "Próximamente",
        newTab: "(se abre en otra pestaña)",
        note: "Material propio, no oficial de la UBA.",
        items: [
          {
            id: "macro",
            subject: "Macroeconomía (262) · FCE-UBA",
            title: "Palacio Macroeconómico",
            part: "Segunda parte de la materia",
            topics: [
              "Mercados mundiales de bienes y crédito",
              "Balanza de pagos y cuenta corriente",
              "Ahorro, inversión y déficits gemelos",
              "Términos del intercambio",
              "Tipo de cambio nominal y real",
              "Paridad del poder adquisitivo",
              "Paridad de tasas de interés",
              "IS en economía abierta y curva J",
              "Modelo Mundell-Fleming",
              "Tipo de cambio fijo y flexible",
              "Crisis cambiarias y elección del régimen",
            ],
          },
          {
            id: "stats",
            subject: "Análisis Estadístico II · FCE-UBA",
            title: "Palacio de Análisis Estadístico",
            part: "Primera parte de la materia",
            topics: [
              "Estimadores: sesgo, ECM, eficiencia y consistencia",
              "Suficiencia y robustez",
              "Máxima verosimilitud y método de los momentos",
              "Información de Fisher y cota de Cramér-Rao",
              "Función generatriz de momentos",
              "Distribuciones en el muestreo: normal, χ², t y F",
              "Intervalos de confianza y tamaño de muestra",
              "Test de hipótesis, p-valor y potencia",
            ],
          },
        ],
      },
      faq: {
        eyebrow: "Preguntas",
        title: "Preguntas frecuentes",
        groups: [
          {
            title: "Las clases",
            items: [
              { q: "¿Cómo empiezo?", a: "Escribime por WhatsApp. Completás un formulario y en unos 2 días tenés tu temario." },
              { q: "¿Cómo son las clases?", a: "Virtuales, 1 a 1 y de una hora. Se agendan con al menos 48 h de aviso. Días y horarios, por WhatsApp." },
              { q: "¿Las clases las das vos?", a: "Algunas sí, y muchas las da un profe de mi equipo, elegido según tu materia. Todos trabajan con el mismo método y yo coordino." },
              { q: "¿Cómo funciona el asesoramiento P2P 24 h?", a: "Te trabás con algo y me escribís por WhatsApp a cualquier hora. Si hace falta, te mando un video." },
              { q: "¿Con qué materias me ayudás?", a: "Matemática, Álgebra, Estadística, Economía, Contabilidad, Microeconomía, Macroeconomía, Inglés, Excel, Python, SQL, Inteligencia Artificial y HTML, entre otras. Adaptadas a nivel primario, secundario y universitario. Si la tuya no está en la lista, escribime y te digo si puedo." },
            ],
          },
          {
            title: "Packs y compra",
            items: [
              { q: "¿Qué trae el pack de 20 clases?", a: "20 clases de una hora, asesoramiento P2P 24 h, videos a pedido, temario y reembolso de no obtener resultados esperados." },
              { q: "¿Cómo funciona el reembolso?", a: "Viene en los packs de clases. Cómo se pide, consultalo por WhatsApp antes de comprar." },
              { q: "¿Cómo compro y pago?", a: "Agregás el pack al carrito y pagás por Mercado Pago (link, QR o alias). Después me mandás el comprobante por WhatsApp." },
            ],
          },
        ],
      },
      affiliates: {
        eyebrow: "Afiliados",
        title: "Recomendá las clases: te llevás 25% del pago inicial y 20% residual.",
        cta: "Quiero ser afiliado",
        message: "Hola Matías, quiero sumarme al programa de afiliados de las clases.",
      },
      contact: {
        title: "¿Arrancamos?",
        desc: "Contame la materia y dónde te trabás. Te digo sin vueltas si te puedo ayudar.",
        freeCall: "La primera llamada es gratis.",
        cta: "Quiero arrancar",
        emailLabel: "Escribir por email a rbellidomatias@gmail.com",
        email: "rbellidomatias@gmail.com",
        linkedin: "Conectá conmigo en LinkedIn",
        linkedinLabel: "(se abre en otra pestaña)",
        otherTitle: "También podés",
        formQuestion: "¿Ya pagaste o tenés una consulta?",
        formLink: "Completá el formulario",
        formMissing: "Vista previa: falta pegar el link del formulario (EDU_FORM_URL). En el sitio publicado no se ve.",
      },
      footer: {
        back: "Ir al portfolio profesional →",
        rights: "© 2026 Matías Rodrigo Bellido · Bellido Asesoramientos",
        withdrawal: "Botón de arrepentimiento",
        withdrawalMessage: "Hola Matías, quiero arrepentirme de mi compra de clases (botón de arrepentimiento). Mi nombre es: ",
        notes: "No es un servicio oficial de la UBA. Menores de 18, con autorización de un adulto responsable. Los logos de universidades son marcas de sus titulares y solo indican dónde cursan nuestros alumnos; logos de la Universidad de San Andrés y de la UCA: Wikimedia Commons, CC BY-SA 4.0.",
      },
    },
    hub: {
      whatsappMessage: "Hola, vi la página de Bellido Asesoramientos. Quiero consultar por: ",
      nav: {
        links: [
          { id: "nosotros", n: "02", label: "Nosotros" },
          { id: "metodo", n: "03", label: "Método" },
          { id: "servicios", n: "04", label: "Servicios" },
          { id: "contacto", n: "05", label: "Contacto" },
        ],
        sections: "Secciones",
        menu: "Abrir menú",
        close: "Cerrar menú",
        lang: "Cambiar el idioma a inglés",
        langOther: "English",
        index: "Índice de la página",
        indexLabels: ["Inicio", "Nosotros", "Método", "Servicios", "Contacto"],
      },
      intro: { label: "Cargando Bellido Asesoramientos", skip: "Saltar intro" },
      hero: {
        kicker: "Bellido Asesoramientos · Desde 2023",
        lines: ["Entrená y estudiá", "acompañado."],
        accent: "acompañado",
        lead: "Coaching fitness y clases particulares. Te armamos un plan a tu medida y te seguimos de cerca en cada paso.",
        doors: [
          { href: "/fitness", label: "Fitness", hint: "Entrenamiento y alimentación" },
          { href: "/educativo", label: "Educativo", hint: "Clases particulares 1 a 1" },
        ],
        proof: ["+70 personas acompañadas desde 2023", "La primera charla es gratis"],
      },
      marquee: {
        label: "Lo que trabajamos",
        items: ["Mesociclos", "Fuerza", "Técnica", "Alimentación sin prohibiciones", "Seguimiento por WhatsApp", "Matemática", "Álgebra", "Estadística", "Economía", "Contabilidad", "Inglés", "Python", "SQL", "Excel"],
        pause: "Pausar el movimiento",
        play: "Reanudar el movimiento",
      },
      about: {
        eyebrow: "Nosotros",
        title: "Un equipo que acompaña de verdad.",
        paragraphs: [
          "Bellido Asesoramientos nació en 2023 para resolver un problema que vemos todo el tiempo: mucha gente le pone ganas, pero entrena sin un plan o estudia sin saber qué le falta, y sola se estanca o se frustra.",
          "Por eso trabajamos de otra forma. No damos una rutina o una clase y listo: cada persona tiene un plan armado para ella y alguien del equipo que la sigue de cerca en cada paso.",
        ],
        facts: [
          { value: "2023", label: "acompañando desde" },
          { value: "+70", label: "personas acompañadas" },
          { value: "2", label: "áreas: fitness y educativo" },
        ],
        card: { tagline: "Fitness · Educativo", since: "Desde 2023", place: "Buenos Aires, Argentina" },
        whyTitle: "Por qué funciona",
        why: [
          { title: "Un plan para vos", desc: "Arrancamos con un diagnóstico y armamos el plan desde donde estás, no desde una plantilla." },
          { title: "Seguimiento de cerca", desc: "Por WhatsApp, después de cada entrenamiento o cuando te trabás con un tema." },
          { title: "Un equipo, un método", desc: "Todos trabajamos igual: quien te acompañe sigue el mismo proceso." },
          { title: "Primera charla gratis", desc: "Antes de decidir, hablamos de tu situación y te decimos sin vueltas si te podemos ayudar." },
        ],
      },
      method: {
        eyebrow: "Método",
        title: "Cómo te acompañamos, paso a paso.",
        steps: [
          { title: "Diagnóstico", desc: "Vemos desde dónde arrancás: tu objetivo y tu estado actual, o el tema exacto en el que te trabaste." },
          { title: "Plan a medida", desc: "En unos 2 días tenés tu plan: rutina y alimentación, o el temario de clases en orden." },
          { title: "Seguimiento", desc: "Te acompañamos por WhatsApp: después de cada entrenamiento o cuando te trabás con un tema." },
          { title: "Ajuste y avance", desc: "Ajustamos según cómo respondés, para que sigas avanzando sin estancarte." },
        ],
      },
      services: {
        eyebrow: "Servicios",
        title: "Lo que ofrecemos.",
        intro: "Dos áreas, el mismo acompañamiento. Elegí la tuya y mirá todos los planes y precios.",
        priceLabel: "Precios",
        items: [
          {
            id: "fitness",
            name: "Fitness coaching",
            desc: "Entrenamiento y alimentación personalizados, con seguimiento por WhatsApp. Virtual o presencial.",
            includes: ["Entrenamiento presencial 1 a 1 en el gimnasio", "Packs con 8, 15 o 20 sesiones guiadas por mes", "Planes online para entrenar por tu cuenta", "Guías de anatomía, alimentación y recetas"],
            cta: "Ver planes de fitness",
            price: "Packs desde {packs} por mes · planes online desde {online} por mes",
          },
          {
            id: "educativo",
            name: "Clases particulares",
            desc: "Clases virtuales 1 a 1 de nivel primario, secundario y universitario, con temario y consultas las 24 h.",
            includes: ["Reembolso en los packs si no se obtienen los resultados esperados", "Planes con una clase por semana o solo asesoramiento", "Packs de 10, 15 o 20 clases por mes", "Clase suelta de una hora"],
            cta: "Ver packs de clases",
            price: "Packs desde {packs} por mes · clase suelta {single}",
          },
        ],
        extras: [
          { id: "material", text: "Material gratis para la UBA: Palacio Macroeconómico y Palacio de Análisis Estadístico.", cta: "Ver material" },
          { id: "afiliados", text: "Afiliados: recomendá el servicio y llevate 25% del primer pago y 20% residual.", cta: "Cómo funciona" },
        ],
      },
      contact: {
        eyebrow: "Contacto",
        title: "Contanos qué querés lograr.",
        lead: "Te respondemos sin vueltas si te podemos ayudar y por dónde arrancar. La primera charla es gratis.",
        person: "Matías Rodrigo Bellido",
        role: "Fundador de Bellido Asesoramientos",
        whatsapp: "WhatsApp",
        email: "Email",
        linkedin: "LinkedIn",
        newTab: "(se abre en otra pestaña)",
      },
      footer: {
        rights: "Matías Rodrigo Bellido · Bellido Asesoramientos",
        pages: "Páginas",
        fitness: "Fitness",
        educativo: "Educativo",
        portfolio: "Portfolio profesional",
      },
    },
  },

  // Inglés (translations.en)
  en: {
    nav: {
      home: "Home",
      services: "Services",
      skills: "Skills",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
    },
    hero: {
      badge: "Actuary & Data Analyst",
      location: "Buenos Aires, Argentina",
      locationShort: "Buenos Aires",
      titleLine1: "Hi! I'm",
      titleLine2: "Matías Bellido",
      desc: "**Actuarial Science** student (FCE-⁠UBA), focused on **Data Analysis** and applied AI. I build solutions that turn complex data into clear decisions.",
      ctaProjects: "View Projects",
      ctaAbout: "About me",
    },
    services: {
      eyebrow: "Services",
      title: "Services",
      subtitle: "Four areas of work across product, data, artificial intelligence and tech outreach.",
      items: [
        {
          title: "Product & Marketing",
          desc: "Product and marketing through a founder's and actuary's lens: clear requirements, well-defined customers and measured decisions.",
          bullets: ["Product and scope definition", "Go-to-market and positioning", "Funnel and metrics analysis", "ROI and viability analysis", "Functional UX/UI", "ICP definition"],
        },
        {
          title: "Data Science & Analytics",
          desc: "Dashboards, data cleaning and analysis, statistical models and insights with an actuarial approach.",
          bullets: ["Power BI / Looker Studio", "Strategic insights", "Data cleaning", "Dashboards", "Python", "SQL"],
        },
        {
          title: "AI Automations",
          desc: "AI-driven process automation, intelligent agents and product prototypes for real clients.",
          bullets: ["Computer vision pipelines", "Deployment and monitoring", "Workflows (n8n / Make)", "Product prototyping", "Git / GitHub", "Integrations", "AI agents", "LLM APIs", "RAG"],
        },
        {
          title: "Speaker / Tech Outreach",
          desc: "Talks, storytelling and clear communication of complex AI, data and technology concepts.",
          bullets: ["Applied workshops and talks", "Technical presentations", "Storytelling", "Content", "Talks", "Pitch"],
        },
      ],
    },
    bio: {
      eyebrow: "Matías Rodrigo Bellido",
      title: "Skills",
      categories: {
        data: "Data & Analytics",
        ai: "AI & Automation",
        dev: "Development & Tools",
        prof: "Professional",
      },
      englishSkill: "C1 English",
      agileSkill: "Agile Methodologies (Kanban, Scrum)",
      publicSpeakingSkill: "Public Speaking",
      manifesto:
        "I decided to study Actuarial Science for several reasons. One is the challenge of taking on a degree as demanding as this one; another is the chance to learn how to use and understand statistical tools that will help me in any project I take on. I'm grateful for the analytical mindset the degree gives me.",
    },
    experience: {
      eyebrow: "Journey",
      title: "Experience & Education",
      experienceTitle: "Experience",
      educationTitle: "Education",
      coursesTitle: "Complementary Training",
      current: "Current",
      showMore: "See more about me",
      showLess: "Show less",
      items: [
        {
          period: "Jun 2023 - Present",
          logo: "bellido",
          role: "Founder",
          company: "Bellido Asesoramientos",
          type: "3 yrs 7 mos · Argentina · Hybrid",
          desc: "I use business and individual data to make decisions.",
          tags: [],
          roles: [
            {
              period: "Jun 2023 - Present",
              current: true,
              title: "Founder",
              meta: "Self-employed · Argentina · Hybrid",
              desc: "I founded Bellido Asesoramientos in 2023 and run it end to end: fitness coaching and 1-on-1 private classes, with a team of teachers and trainers, my own method and my own online sales. More than 70 people supported...",
            },
            {
              period: "Dec 2025 - Present",
              current: true,
              title: "Data Analyst",
              meta: "Self-employed · Argentina · Remote",
              desc: "I use business and individual data to make decisions.",
              bullets: [
                "NutriOps: a linear programming model (Excel Solver) that, using supermarket prices from Buenos Aires City obtained through web scraping, builds the lowest-cost shopping list for each meal plan.",
                "Weekly KPIs: progress and adherence, which signal when and how to adjust each plan.",
              ],
            },
            {
              period: "Apr 2024 - Nov 2026",
              title: "Private Academic Tutor (Math & Statistics)",
              meta: "Self-employed · Buenos Aires Province, Argentina · Remote",
              desc: "End-to-end management of educational services and teaching team coordination, combining direct teaching with human resources administration...",
              tags: ["Teaching", "Public Speaking"],
            },
            {
              period: "Jun 2023 - Nov 2026",
              title: "Personal Trainer & Wellness Coach",
              meta: "Independent professional · Buenos Aires Province, Argentina · Hybrid",
              desc: "End-to-end client portfolio management focused on strategic planning and achieving short, medium and long-term goals...",
              tags: ["Strategic Planning", "KPI Analysis"],
            },
          ],
        },
        {
          period: "Dec 2024 - Nov 2025",
          logo: "arcos",
          role: "Customer Experience",
          company: "Arcos Dorados",
          type: "Part-time - On-site",
          desc: "Intense work experience in a corporate environment with high operational standards. Precise execution of standardized processes under time and efficiency metrics, problem-solving in high-demand moments, and constant coordination with staff.",
          tags: ["Operations", "Teamwork", "High Pressure"],
        },
        {
          period: "Aug 2024 - Dec 2024",
          logo: "someclub",
          role: "Business Development Manager",
          company: "SomeClub",
          type: "5 mos · Argentina · Hybrid",
          desc: "CRM management, funnel analysis and prospecting strategy.",
          tags: [],
          roles: [
            {
              period: "Sep 2024 - Dec 2024",
              title: "Business Development Manager",
              meta: "Full-time",
              bullets: [
                "CRM management: administering and updating customer databases, ensuring data integrity for commercial follow-up.",
                "Funnel analysis: tracking conversion KPIs (response rate, scheduling rate) to optimize outbound marketing campaigns.",
                "Prospecting strategy: defining criteria to identify and prioritize leads according to the ICP.",
              ],
              tags: ["Communication", "Online Lead Generation"],
            },
            {
              period: "Aug 2024 - Dec 2024",
              title: "Appointment Setter & Closer",
              meta: "Full-time",
              bullets: [
                "Prospecting: starting conversations with prospects through Instagram.",
                "B2B and B2C qualification: detecting pain points and interests based on the ideal customer profile (ICP).",
                "Scheduling: coordinating, confirming and following up on meetings with qualified leads.",
                "Closing sales: presenting the offer, handling objections and closing the deal.",
              ],
            },
          ],
        },
        {
          period: "Feb 2024 - Aug 2024",
          logo: "fiat",
          role: "Sales Consultant",
          company: "FIAT Argentina",
          type: "Full-time - On-site",
          desc: "End-to-end management of the sales cycle and commercial advisory in the automotive sector, focused on monthly target achievement and customer satisfaction. Closing through consultative negotiation techniques and objection handling.",
          tags: ["Negotiation", "Sales", "Sales KPIs"],
        },
        {
          period: "Aug 2023 - Dec 2023",
          logo: "apolo",
          role: "Research Assistant (Intern)",
          company: "Fundación Apolo",
          type: "Internship - On-site",
          desc: "Participation in the ACAP program of the City Government. Collaboration on institutional transparency and public policy projects: source research and synthesis, document organization support, and executive summary writing.",
          tags: ["Research", "Public Policy", "Analysis"],
        },
      ],
      education: [
        {
          period: "Apr 2024 - Oct 2028",
          institution: "University of Buenos Aires",
          degree: "Actuarial Science",
          desc: "Academic focus on Quantitative Methods, Mathematical Statistics, and Macroeconomics. Independent research in Data Science and the application of algorithms (Python/R) to actuarial models.",
          descBullets: [
            {
              text: "Statistical Analysis II: Tested the association between Argentina's real GDP and the AL30D bond with regression, ANOVA, and confidence intervals, in Python.",
              url: "https://matiasbellidor.github.io/trabajo_practico_AE2/",
            },
            {
              text: "Applied Mathematics I: Developed a Python algorithm (NumPy) for the automated calculation of eigenvalues and eigenvectors.",
              url: "https://github.com/matiasbellidor/constrained-utility-optimizer",
            },
            {
              text: "Administrative Systems: Process consulting, redesign of supply chain circuits, and risk management at a certified B Corp.",
              url: "https://docs.google.com/document/d/1ygmGIM6s-Y1OfcX8QJi6d50Hh4LEFxeFHqm2awqNAVY/edit?usp=sharing",
            },
          ],
          longDesc:
            "Academic focus on Quantitative Methods, Mathematical Statistics, and Macroeconomics. Independent research in Data Science and the application of algorithms (Python/R) to actuarial models. Focus on the integration of mathematical models with computational tools and business process analysis.",
          projects: [
            {
              title: "Featured Project: Statistical Analysis II (Real GDP and the AL30D bond)",
              bullets: [
                "Tested the association between Argentina's real GDP and the AL30D bond with simple and multiple regression, ANOVA, and confidence intervals.",
                "Practical work presented in class (Statistical Analysis II, FCE-UBA); no evidence of association was found between the two series.",
              ],
              url: "https://matiasbellidor.github.io/trabajo_practico_AE2/",
            },
            {
              title: "Featured Project: Applied Mathematics I (Computational Modeling)",
              bullets: [
                "Development of a Python algorithm using the NumPy library for the automated calculation of eigenvalues and eigenvectors.",
                "Practical implementation of Linear Algebra concepts to optimize matrix and equation system analysis.",
              ],
              url: "https://github.com/matiasbellidor/constrained-utility-optimizer",
            },
            {
              title: "Featured Project: Administrative Systems (Real Case: Dar Sentido S.R.L.)",
              bullets: [
                "Process Consulting: Diagnosis and redesign of the Procurement circuit at a certified B Corp, using sectoral interdependence diagrams.",
                "Risk Management and Internal Control: Detection of weaknesses in segregation of duties and design of a new preventive and documentary control framework.",
                "Organizational Analysis: Evaluation of structure and coordination mechanisms to optimize strategic decision-making.",
              ],
              url: "https://docs.google.com/document/d/1ygmGIM6s-Y1OfcX8QJi6d50Hh4LEFxeFHqm2awqNAVY/edit?usp=sharing",
            },
          ],
        },
        {
          period: "Mar 2018 - Nov 2023",
          institution: "Santa Teresa de Jesús School",
          degree: "High School Diploma in Social Sciences and Humanities",
          desc: "Humanist education centered on critical thinking and social awareness. Development of foundational skills that complement my technical training.",
          descBullets: [
            { text: "Initiative and Sales: Management and leadership in sales for collective fundraising, ensuring group goals were met." },
            { text: "Volunteering and Leadership: Active participation in social projects (TECHO), developing adaptability, teamwork, and resource management under pressure." },
            { text: "Soft Skills: Effective communication and empathy as foundations that I now complement with technical training." },
          ],
          clickHint: "View full screen →",
          longDesc:
            "Humanist education centered on critical thinking and social awareness. Volunteering at TECHO, sports, and social action activities. Development of foundational skills that I now complement with my technical training in Actuarial Science and Data Science.\n\nInitiative and Sales:\n• To pay for the senior class trip, I took charge of selling products (cakes, raffles).\n• I didn't limit myself to selling my own share; I offered to manage and sell my classmates' products to ensure everyone reached the goal.\n• It was my first real contact with sales and dealing with people.\n\nVolunteering and Leadership:\n• Active participation in social projects (TECHO).\n• Development of teamwork skills, field adaptability, and resource management under pressure.\n\nSoft Skills:\n• Effective communication and empathy as foundations that I now complement with technical training.",
        },
      ],
      courses: [
        {
          category: "Advanced AI Engineering & Architecture",
          items: [
            "Model Context Protocol (MCP): Advanced Topics - Anthropic",
            "Introduction to Model Context Protocol - Anthropic",
            "Introduction to Agent Skills - Anthropic",
            "Introduction to Subagents - Anthropic",
          ],
        },
        {
          category: "Data Science & Quantitative Rigor",
          items: [
            "Data Science Methodology - IBM",
            "Data Science Tools - IBM",
            "Data Science Intro - Santander Open Academy",
            "Power BI - Santander Open Academy",
            "Business Intelligence - Talento Tech (Government of the City of Buenos Aires)",
          ],
        },
        {
          category: "Applied AI & Development Workflows",
          items: [
            "Claude Code in Action - Anthropic",
            "Claude Code 101 - Anthropic",
            "Claude Platform 101 - Anthropic",
          ],
        },
        {
          category: "AI Fluency & Interaction Frameworks",
          items: [
            "AI Fluency: Framework & Foundations - Anthropic",
            "AI Fluency for Students - Anthropic",
            "AI Fluency for Educators - Anthropic",
            "Introduction to Claude Cowork - Anthropic",
            "Claude 101: Everyday Work Tasks - Anthropic",
          ],
        },
        {
          category: "Business Strategy & Leadership",
          items: [
            "Finance - FEMSA",
            "Agile Management - Santander Open Academy",
            "Negotiation - Santander Open Academy",
            "Storytelling - Santander Open Academy",
            "Debate and Legal Argumentation Workshop - Faculty of Law (UBA)",
          ],
        },
      ],
    },
    projects: {
      eyebrow: "Work",
      title: "Projects",
      digitalSubtitle: "Digital Solutions & AI",
      businessSubtitle: "Business Ops & Logic Models",

      picantehacka: {
        date: "Dec 2026",
        category: "Hackathon · Web Security",
        badge: "Picanthon",
        title: "Picante Hacka",
        desc: "At Picanthon, Picante's web security hackathon, I built an online store in Flask with 10 e-commerce features with my team, and we attacked it ourselves before anyone else could.\n\nThe gatekeeper\n• A proxy watches every visit and, on clear signs of an attack (SQL injection, XSS, trap paths like /.env, automated scans), diverts it to an identical copy of the store seeded with fake data.\n• The copy stays as evidence: fake customers, orders, and reviews, never the real database.\n\nThe defenses\n• OWASP Top 10 coverage: session-owner access control, signed cookies, parameterized queries, security headers, login rate limiting, and signature verification on the payment webhook.\n• 356 automated tests, plus a script that checks the production deployment.",
        tags: ["Python", "Flask", "SQLite", "OWASP Top 10"],
      },

      agrocow: {
        date: "Nov 2026",
        category: "Onchain hackathon · Twin Finance",
        title: "AgroCow",
        badge: "HackaTwin",
        desc: "An AI-powered computer vision pipeline: a YOLO11 model detects each cow in the video and a ByteTrack algorithm assigns it an ID and follows it frame by frame. It measures time in the feeder and water trough zones and flags behavior changes, such as isolation or immobility, that often appear before clinical signs. It doesn't diagnose: it points out which cows to check first, so the caretaker can find the ones that may be sick as early as possible and prevent bigger problems.",
        tags: ["Computer Vision", "Data Pipeline", "Product Strategy", "Prototyping"],
      },

      symbiosis: {
        date: "Apr 2026",
        category: "Flagship · On Hold",
        title: "Symbiosis AI",
        desc: "After surveying 80+ university students in Buenos Aires aged 17-28, I identified a constant frustration: the fear of becoming obsolete against the tools demanded by today's job market. SymbiosisAI was born to close that gap. It's not just a study platform, it's an ecosystem that teaches university material through programming and the use of real technology. It monitors progress in real time and adjusts the learning plan so that students don't just pass their courses, but master the tools that will make them competitive tomorrow.",
        tags: ["Python Backend", "LLM API Integration", "Streamlit UI", "RAG (Retrieval-Augmented Generation)"],
        comingSoonLabel: "On hold",
        clickHint: "Click to get notified",
      },

      zira: {
        date: "Aug 2026",
        category: "Hackathon · 24 hours",
        badge: "Aleph Hackathon",
        title: "ZIRA - AI Financial Reconciliation Agent",
        desc: "Built in 24 hours at the Aleph Hackathon. ZIRA is an AI agent that receives receipts from a local folder and runs OCR and matching 100% on-device against a bank CSV. It prioritizes alerting anomalies over failing silently, guaranteeing total privacy of sensitive financial data through decentralized QVAC technology.",
        tags: ["QVAC SDK", "Python", "Local UI"],
        links: {
          github: "", // TODO: paste the GitHub repo URL (already covered by the Proposal button)
          review: "", // TODO: paste the review/post URL
        },
      },

      oneiric: {
        date: "July 2026",
        category: "Hackathon · 1st edition",
        badge: "SideQuest Hackathon",
        title: "OneiricAi",
        desc: "Built in just 4 hours during the first edition of the SideQuest hackathon. OneiricAi was born from a problem we all know: almost everything we dream fades within minutes of waking up, and with it we lose ideas, scenes, and memories we would love to keep.\n\nThe platform integrates AI to reconstruct your dreams in video format from the context you provide, meaning the fragments you do remember when you wake up. That information is combined with biological patterns such as heart rate and sleep cycles, measured throughout the night by wearable devices like the Apple Watch.\n\nThat merge between your story and your biological data is what makes the product unique: the generated video is not an invention, it is a reconstruction backed by what your body recorded that night. These videos can be published directly from the app on Oneiric's built-in social network or shared to platforms like TikTok and Instagram. The key difference from other social networks is that you cannot lie or fake appearances here: every video is anchored to real biological data, which eliminates superficiality. That is why we call it 'The Healthy Social Network'.",
        tags: ["GenAI Video", "Biometrics", "Product Strategy", "Hackathon"],
      },

      nexstock: {
        date: "May 2026",
        category: "Processes & Operations",
        badge: "ITBA Bootcamp",
        title: "NexStock",
        desc: "Execution context\n• Business value proposition and model developed and validated in 3 days of intensive immersion.\n\nThe problem\n• SMBs selling across multiple channels —Mercado Libre, WhatsApp, Tienda Nube, in-store— can't sync their stock data in real time.\n• The result is overselling, cancellations, and silent losses of up to 10% of annual revenue.\n\nThe solution\n• Real-time synchronization of stock data across every sales channel for SMBs, with smart per-channel distribution and automatic supplier restocking.\n\nMy role\n• I led the team at the ITBA Entrepreneurs BootCamp 2026, within the Processes & Operations category (Pan American Silver).\n• I was in charge of market data analysis, product mockup design, structuring the business proposal, and coordinating the team to optimize time and get the idea ready to pitch.\n• We presented the solution to a jury made up of the CEO of Bianca, the Brand Experience Leader at Supervielle, and the Chief Innovation & Transformation Officer at Teleperformance.",
        tags: ["Product Strategy", "Data Analysis", "UX/UI", "Team Leadership"],
      },

      budgents: {
        date: "May 2025",
        category: "Automation - 3+ SMBs",
        title: "Budgents - AI Agents",
        role: "Co-Founder & Chief AI Architect",
        desc: "Building ecosystems to scale customer service without losing quality, freeing teams to focus on high-impact work. I evolved from Make to n8n to maximize technical flexibility and integrate more APIs. The solution automates first contact, lead qualification, and scheduling for SMBs and personal brands. Through webhooks and Supabase integration, all data is captured and organized automatically in real time for impeccable strategic follow-up.",
        tags: ["LLMs", "APIs", "Webhooks", "N8N"],
      },

      nutriops: {
        date: "Dec 2025",
        category: "Operations Research - Fitness",
        title: "NutriOps",
        desc: "One of my side-hustles is being a personal trainer, and many clients face the same problem: they don't know how to grocery shop efficiently to follow their nutrition plan without overspending. That's why I built NutriOps, a linear programming model that maximizes nutritional performance under budget constraints. The system is fed by a web scraping pipeline that extracts, in real time, prices and stock from the main supermarket chains in Buenos Aires. Through Excel Solver, the model processes this data to generate the optimal food combination at the lowest possible cost.",
        tags: ["Excel Solver", "Linear Programming", "Web Scraping", "Operations Research"],
      },

      imports: {
        date: "March 2025",
        category: "Imports - E-commerce",
        title: "Bellido Importaciones",
        role: "Founder & Operations Lead",
        desc: "What started in the perfumery niche evolved into a 100% on-demand retail import service, eliminating stock operating costs and maximizing capital efficiency. My core focus is connecting the United States market with the local audience, ensuring competitive prices through the analysis of international offers.\n\nMy value-add doesn't end there: I also optimize the acquisition of domestic products. I track the best local prices by contacting suppliers directly to avoid intermediary markups. I specialize in detecting savings opportunities across any category and negotiating advantageous conditions, achieving a real balance between strategic logistics and financial intelligence.",
        tags: ["Imports", "USA-LATAM", "Negotiation", "Logistics"],
      },

      asesoramientos: {
        date: "June 2023",
        category: "Coaching & Education",
        title: "Bellido Asesoramientos",
        role: "Founder",
        desc: "This project was born out of a personal need for progress and a natural vocation for teaching. I started by helping other young people take their first steps at the gym; what began as a search for my first income quickly transformed into a service with real results that led me to professionalize myself with IFBB certifications.\n\nIn this process, I identified a common problem: the most critical moment is the beginning. The lack of guidance when starting a habit or a subject is what usually leads to abandonment. That's why, in June 2023, I decided to expand this philosophy to the academic field to attack the same problem from another angle, applying an integral management approach with measurable results.\n\nStrategic Portfolio Management:\n• Integral client portfolio management: Strategic planning and short, medium, and long-term goal fulfillment to ensure the success of the process. (education/fitness)\n• User management and retention: Personalized follow-up to maximize plan adherence, achieving consistency through effective communication and continuous feedback. (education/fitness)\n• Results-oriented approach: Establishment of clear KPIs and weekly monitoring to guarantee constant progress and client satisfaction. (education/fitness)\n\nSupport and Data Intelligence:\n• Data-driven planning: Design and periodization of training mesocycles, adjusting volume and intensity variables according to physiological response and progress analysis. (fitness)\n• Initial process navigation: Service designed to help people navigate the beginning of their courses or routines, providing emotional support and motivation. (education/fitness)\n• Personalized planning: Creation of individual roadmaps adapted to each user's lifestyle and goals. (education/fitness)\n\nLeadership and Technical Mastery:\n• Management & Delegation: Leadership and coordination of a team of professionals to cover demand, strategically assigning them according to the profile and technical needs of the client. (education/fitness)\n• Advanced Technical Mastery: Personal teaching of subjects of high logical complexity (Mathematical Analysis, Linear Algebra and Descriptive Statistics). (education)\n• Transition Optimization: Guarantee of a smooth process between initial uncertainty and passing the subject or achieving the physical goal. (education/fitness)",
        tags: ["Team Leadership", "Client Management", "Mentoring", "Networking"],
       },

      modal: {
        title: "I want in",
        desc: "Symbiosis AI is on hold. Drop your email and I'll let you know when I pick it back up.",
        placeholder: "you@email.com",
        button: "Notify me",
      },
    },
    footer: {
      eyebrow: "Contact",
      title: "Let's Collaborate",
      desc: "Open to collaborations, events, and conversations about AI, Data, and Entrepreneurship.",
      emailLabel: "Email",
      locationLabel: "Location",
      location: "Buenos Aires, Argentina",
      role: "Actuary & Data Analyst",
      tagline: "AI, Automation, and Business Strategy",
      rights: "© 2026 Matías Rodrigo Bellido. All rights reserved.",
      indexTitle: "Index",
      contactTitle: "Contact",
      bottomBrand: "Data, AI & Strategy",
      contactNote: "All my contact channels",
      contactLabels: { email: "Email", cv: "Curriculum Vitae" },
      notice: {
        label: "Another way to reach me",
        title: "Prefer LinkedIn?",
        text: "You can also contact me through this channel.",
        cta: "Go to LinkedIn",
        close: "Close notice",
      },
      brand: { title: "Bellido Asesoramientos", home: "Home", areas: "Areas", story: "Story", contact: "Contact", fitness: "Fitness", education: "Education" },
      bMark: {
        label: "Bellido Asesoramientos B logo in 3D. Drag it, or use the left and right arrow keys, to rotate it.",
        hint: "Drag to rotate",
        pause: "Pause rotation",
        play: "Resume rotation",
      },
      form: {
        providerLabel: "Send with",
        nameLabel: "Name (optional)",
        namePlaceholder: "What's your name?",
        emailLabel: "Your email",
        emailPlaceholder: "you@email.com",
        messageLabel: "Message",
        messagePlaceholder: "Tell me how I can help...",
        submit: "Open in {provider}",
        hint: "{provider} opens with the subject and message ready: just hit Send.",
        copyEmail: "Copy my email",
        copied: "Email copied",
        newTab: "(opens in a new tab)",
        opened: "Done: {provider} opened in a new tab.",
        subject: "Inquiry from your portfolio",
        greeting: "Hi Matías,",
        emailLine: "My email:",
      },
    },

    fitness: {
      whatsappMessage: "Hi Matías, I saw the Bellido Asesoramientos page. My goal is: ",
      nav: {
        links: [
          { id: "sobre-mi", label: "About" },
          { id: "resultados", label: "Results" },
          { id: "metodo", label: "Method" },
          { id: "empezar", label: "How to start" },
          { id: "planes", label: "Plans" },
          { id: "preguntas", label: "FAQ" },
        ],
        cta: "Message me",
        menu: "Open menu",
        close: "Close menu",
        home: "Go to the top of the page",
        lang: "Switch language to Spanish",
        langOther: "Español",
      },
      hero: {
        tagline: "Training with real criteria.",
        who: "For people who want to improve their body composition, performance or technique and can't keep their progress going.",
        method: ["Mesocycles based on your progress", "No banned foods", "Follow-up on WhatsApp"],
        cta: "Message me on WhatsApp",
        ctaSecondary: "See plans",
        photoAlt: "Matías Bellido training",
        loop: ["Plan", "Adjust", "Progress"],
      },
      audience: {
        eyebrow: "Who it's for",
        title: "For people who train and don't see the progress they want.",
        whoTitle: "It's for you if you want to",
        who: ["Improve your body composition", "Perform better in every session", "Improve your technique", "Be consistent"],
        problemsTitle: "What usually holds progress back",
        problems: [
          { title: "No planning", desc: "You train whatever comes up that day. Without a plan in stages, your body has no reason to keep adapting." },
          { title: "Plateaus", desc: "Your loads and the mirror haven't moved in months, even though you never skip the gym." },
          { title: "Restrictive diets", desc: "Plans that ban everything, that you drop after a few weeks and that take you back to square one." },
          { title: "Injuries from poor technique", desc: "Form nobody corrected, ending in aches or injuries that break your consistency." },
          { title: "No follow-up", desc: "Nobody asks how it went or adjusts the plan when something isn't working." },
        ],
        closing: "That's why I work with a plan in stages, adjusted to how you respond and followed closely.",
      },
      about: {
        eyebrow: "About me",
        title: "I started by helping others take their first steps at the gym.",
        paragraphs: [
          "I'm Matías Bellido. I started training in 2021 and got obsessed with building muscle, looking good and getting stronger. I trained day after day. A year later, already seeing results, I'd go to the gym and see guys who were just starting out and reminded me of myself when I began: motivated, but not knowing where to start.",
          "I'm passionate about fitness: eating well and following routines built around a goal. That led me to give them a hand: I helped them with their first routines and with understanding what they were doing and why.",
          "Over time I decided to specialize in bodybuilding, strength and different training methods, to help people reach their goals.",
          "Today, with Bellido Asesoramientos, I lead a team that helps me follow each person closely, online or in person.",
          "To date, more than 30 people have reached their physical goals with my personalized coaching.",
        ],
        photoAlt: "Matías Bellido",
        facts: [
          { label: "Training since", value: "2021" },
          { label: "Coaching clients since", value: "2023" },
          { label: "Format", value: "Online or in person" },
        ],
        certsTitle: "Certifications",
        certs: [
          "IFBB Academy — Personal Trainer / Bodybuilding Instructor",
          "ISSA — Certified Personal Trainer",
          "IFBB Academy — Cross Pro Fitness",
          "IFBB Academy — Sports Nutrition",
        ],
        certView: "View certificate",
        certNewTab: "(opens in a new tab)",
        certClose: "Close certificate",
        certAlt: "Certificate",
        certMissing: "Error 404",
        certMissingTitle: "Certificate coming soon",
        certMissingDesc: "The digital version of this certificate hasn't been published yet. In the meantime, you can view my other certifications.",
      },
      start: {
        eyebrow: "How to start",
        title: "From this message to your first session.",
        intro: "This is what happens after you message me, step by step.",
        freeCall: "Before you decide, you can have a free 1-on-1 call with me about your situation if you'd like.",
        stepLabel: "Step",
        steps: [
          { title: "Intake form", desc: "I send you a short form with your details, your history and your schedule. It's what I need to build a plan made for you.", when: "Right after you message me" },
          { title: "I review your goal", desc: "With your answers I look at what you want to achieve and where you're starting from: your goal and your current fitness.", when: "With the form" },
          { title: "Routine and nutrition", desc: "You get your personalized training routine and nutrition program.", when: "In about 2 days" },
          { title: "Follow-up on WhatsApp", desc: "Every time you train, I message you to ask how it went and adjust whatever's needed.", when: "After every session" },
        ],
        cta: "Message me on WhatsApp",
      },
      method: {
        eyebrow: "My method",
        title: "Planned, measured and adjusted to how you respond.",
        intro: "Before you start, it's important that you understand how I work, so there are no misunderstandings.",
        items: [
          { title: "Mesocycles", desc: "I split your training into blocks and adjust volume and intensity based on your physical response and the analysis of your progress." },
          { title: "No banned foods", desc: "I don't ban any food: I inform you and advise what's best for your situation. If you want to add something you like, I work it in." },
          { title: "Follow-up on WhatsApp", desc: "After every session I message you to ask how it went, improve your performance and keep you wanting to continue." },
          { title: "Online, honestly", desc: "Online, correcting your form is harder. That's why you can message me anytime and I'll send you a video that explains it." },
        ],
        sheet: {
          label: "Sample block",
          note: "Illustrative example: this is how the load goes up week by week within a mesocycle.",
          columns: ["Exercise", "Wk 1", "Wk 2", "Wk 3", "Wk 4"],
          rows: [
            { exercise: "Squat · kg", values: ["60", "62.5", "65", "67.5"] },
            { exercise: "Row · kg", values: ["40", "42.5", "42.5", "45"] },
            { exercise: "Plank · sec", values: ["30", "40", "45", "60"] },
          ],
        },
      },
      assimilation: {
        eyebrow: "Athlete assimilation",
        title: "Your first three months, stage by stage.",
        intro: "Personal training is a medium to long-term service. This is how the first months are organized, so you know exactly what I do and why.",
        monthLabel: "Month",
        months: [
          "I get to know your goal and your current fitness, and improve your exercise technique so the progress that follows is more efficient and faster.",
          "With your situation clearer, I spot your weak points to polish them, increase the loads and adjust your diet based on your performance.",
          "I start alternating strength and hypertrophy blocks to improve your performance and body composition, avoiding plateaus and possible injuries.",
        ],
      },
      results: {
        eyebrow: "Results",
        title: "Progress from people who train with me.",
        intro: "Before and after photos from clients, published with their permission.",
        before: "Before",
        after: "After",
        clientLabel: "Client",
        pending: "Photo coming soon",
        // How long each client's change took. Empty = hidden.
        captions: ["16 weeks", "22 weeks", "12 weeks", "28 weeks"],
        disclaimer: "Photos published with each person's permission. Results depend on each person's starting point, consistency and time.",
        hint: "Drag the bar to compare before and after.",
        compare: "compare before and after",
        carouselLabel: "Client results: before and after",
        pause: "Pause the carousel",
        play: "Resume the carousel",
      },
      faq: {
        eyebrow: "FAQ",
        title: "What people usually ask me.",
        intro: "If something isn't clear, ask me as many times as you need.",
        groups: [
          {
            title: "Training",
            items: [
              { q: "What if I can't get an exercise right?", a: "Message me and I'll send you an explanatory video to help you." },
              { q: "What if I don't want to or can't go to the gym?", a: "Tell me why and I'll build a routine that fits your needs." },
              { q: "How many days a week do I have to train?", a: "You decide." },
              { q: "Can I ask as many questions as I want?", a: "Yes. If something wasn't clear, ask me as many times as you need." },
            ],
          },
          {
            title: "Nutrition",
            items: [
              { q: "Will you ban foods or alcohol?", a: "No. I give you recommendations, and following them is your decision." },
              { q: "Can the diet include supplements?", a: "Yes, if you ask me: I build your diet including natural supplementation as a resource." },
              { q: "Do I get cheat meals?", a: "Yes. There's no fixed number: tell me what you'd like and I'll tell you what fits your goals best." },
            ],
          },
        ],
      },
      plans: {
        eyebrow: "Services",
        title: "Choose how you want to train.",
        intro: "There are **two ways to work with me**. If you want to train with guidance, choose __a pack__: it adds guided sessions every month. If you'd rather train on your own with a plan made for you, choose __an online plan__.",
        tabsLabel: "Service type",
        priceFallback: "Ask for the price",
        billing: "per month",
        perSession: "≈ {price} per guided session",
        includes: "Includes",
        extras: "This pack adds",
        cta: "Ask on WhatsApp",
        message: "Hi Matías, I'm interested in the {plan}. My goal is: ",
        groups: [
          {
            id: "packs",
            label: "Packs",
            sublabel: "With guided sessions",
            desc: "Personalized coaching plus guided training sessions every month, online or in person. The packs differ in the number of sessions.",
            common: { title: "All packs include", items: ["Personalized 1-on-1 coaching", "Personalized training routine", "Personalized nutrition program"] },
            plans: [
              {
                id: "intensive",
                name: "Intensive Pack",
                highlight: "20 guided sessions a month",
                price: 395700,
                sessions: 20,
                items: [
                  "20 guided training sessions, online or in person",
                  "Early access to new products and services",
                  "Weekly video calls (optional)",
                  "Motivational support",
                  "Free recipe book",
                ],
              },
              {
                id: "discipline",
                name: "Discipline Pack",
                highlight: "15 guided sessions a month",
                price: 297300,
                sessions: 15,
                items: [
                  "15 guided training sessions, online or in person",
                  "Early access to new products and services",
                  "Weekly video calls (optional)",
                  "Motivational support",
                  "Free recipe book",
                ],
              },
              {
                id: "inicial",
                name: "Inicial Pack",
                highlight: "8 guided sessions a month",
                price: 181000,
                sessions: 8,
                excluded: ["Early access to new products and services", "Weekly video calls", "Motivational support", "Free recipe book"],
                items: ["8 guided training sessions, online or in person"],
              },
            ],
          },
          {
            id: "planes",
            label: "Online plans",
            sublabel: "You train on your own",
            desc: "You get your personalized plan and train on your own, without guided sessions. They go from the most complete to the simplest.",
            plans: [
              {
                id: "premium",
                name: "Premium Coaching",
                highlight: "Weekly video call + 5% off when you renew",
                price: 36120,
                items: [
                  "Personalized 1-on-1 coaching",
                  "Personalized training routine",
                  "Personalized nutrition program",
                  "Weekly video calls",
                  "Free recipe book",
                  "5% off when you renew for the next month",
                ],
              },
              {
                id: "black",
                name: "Black Coaching",
                highlight: "Routine and nutrition + weekly video call",
                price: 31730,
                items: [
                  "Personalized 1-on-1 coaching",
                  "Personalized training routine",
                  "Personalized nutrition program",
                  "Weekly video calls",
                  "Free recipe book",
                  "2.3% off when you renew for the next month",
                ],
              },
              {
                id: "avanzado",
                name: "Advanced Coaching",
                highlight: "Personalized routine and nutrition",
                price: 29360,
                excluded: ["Weekly video calls", "Renewal discount"],
                items: ["Personalized 1-on-1 coaching", "Personalized training routine", "Personalized nutrition program", "Free recipe book"],
              },
              {
                id: "rutina-alimentacion",
                name: "Routine and Nutrition Program",
                highlight: "Routine or nutrition: you choose one",
                price: 26770,
                excluded: ["Routine and nutrition together", "Weekly video calls", "Renewal discount"],
                items: ["Personalized 1-on-1 coaching", "Personalized training routine or nutrition program (you choose one)", "Free recipe book"],
              },
              {
                id: "rutinas-medida",
                name: "Custom Routines",
                highlight: "Basic routine, the most affordable option",
                price: 22180,
                excluded: ["Nutrition program", "Weekly video calls", "Free recipe book", "Renewal discount"],
                items: ["Basic training routine for your goal", "Personalized 1-on-1 coaching"],
              },
            ],
          },
        ],
        inPerson: {
          id: "presencial",
          title: "In-person guided training",
          desc: "1-on-1 sessions at the gym. Add as many as you want to the cart or ask me about a class pack. Before you start I'll send you the terms and conditions.",
          price: 24700,
          unit: "per session",
          cta: "Ask about a pack",
          message: "Hi Matías, I'd like to ask about a pack of in-person sessions.",
        },
      },
      infoproducts: {
        eyebrow: "Infoproducts",
        title: "Material to understand what you're doing.",
        intro: "Guides to keep learning on your own, between sessions.",
        unit: "one-time payment",
        // Highest to lowest price (same order as Spanish)
        items: [
          { id: "anatomia", title: "Muscle anatomy", price: 24700, items: ["Biomechanics and science-based training tips to improve your results"] },
          { id: "alimentacion", title: "Healthy eating", price: 24700, items: ["Eating and nutrition tips", "Supplementation theory", "Scientific theory", "Hormonal changes from diet"] },
          { id: "recetario", title: "Recipe book", price: 15800, items: ["10+ healthy recipes that help you save time in the kitchen"] },
        ],
      },
      cart: {
        add: "Add to cart",
        inCart: "In your cart · View",
        open: "View cart",
        title: "Cart",
        close: "Close cart",
        steps: ["Cart", "Payment", "Form"],
        empty: "Your cart is empty.",
        emptyCta: "See plans and packs",
        remove: "Remove",
        less: "One session less",
        more: "One more session",
        total: "Total",
        monthNote: "Plans and packs are monthly: this payment covers the first month.",
        toPay: "Go to payment",
        payTitle: "Pay with Mercado Pago",
        payIntro: "Transfer exactly the total to Matías Rodrigo Bellido. Then come back to this page and tap \"I've paid\".",
        payButton: "Pay with Mercado Pago",
        qrLabel: "Or scan the QR code with the Mercado Pago app",
        aliasLabel: "Alias",
        cvuLabel: "CVU",
        nameLabel: "Account holder",
        copy: "Copy",
        copied: "Copied",
        paid: "I've paid",
        back: "Back to cart",
        doneTitle: "Thanks for your purchase!",
        doneDesc: "Last step: fill in the form so I can build your plan and send you what you bought.",
        formButton: "Fill in the form",
        formPending: "The form will be here very soon. Meanwhile, send me the receipt on WhatsApp and I'll pass it on.",
        receipt: "Send receipt on WhatsApp",
        receiptMessage: "Hi Matías, I've paid with Mercado Pago. I bought: {items}. Total: {total}.{extras} Sending you the receipt.",
        finish: "Done",
        codeLabel: "Discount code",
        codeSubscriptionsOnly: "This code only applies to the first month of plans and packs.",
        referrerLabel: "Recommended by",
        removeExtra: "Remove",
        subtotal: "Subtotal",
        discount: "Discount",
        discountChip: "First month discounted",
        discountChipOnce: "Discounted",
        originalPrice: "Original price",
        finalPrice: "Discounted price",
        extrasCode: " Discount code: {code}.",
        extrasReferrer: " Recommended by: {name}.",
        units: { month: "per month", once: "one-time payment" },
      },
      affiliates: {
        eyebrow: "Affiliates",
        title: "Recommend the service and earn a commission.",
        intro: "For every person who signs up for the online service on your recommendation, you get part of the price of their plan.",
        firstValue: "25%",
        firstLabel: "of the first month's price",
        afterValue: "20%",
        afterLabel: "of the following months, as residual income",
        payout: "You get it paid into your account or taken off your next payment, so the service can end up free for you.",
        example: "Example: if you recommend a $100 plan, you get $25 for the first month.",
        cta: "I want to be an affiliate",
        message: "Hi Matías, I'd like to join the Bellido Asesoramientos affiliate program.",
        referral: {
          code: {
            title: "Discount code",
            desc: "If you have a code, enter it here. It is taken off everything you buy automatically (on plans and packs, off the first month), and you see it in your cart.",
            label: "Your code",
            placeholder: "Type it here",
            applied: "Code applied",
            invalid: "That code is not valid. Check it and try again.",
          },
          referrer: {
            title: "Affiliate",
            desc: "Did someone recommend this service to you? Write their name and it is noted with your purchase, so I can credit their recommendation.",
            label: "Name of the person who recommended you",
            placeholder: "First and last name",
          },
          save: "Save",
          saved: "Saved with your purchase",
          clear: "Remove",
        },
      },
      contact: {
        title: "Tell me your goal and I'll set your starting point.",
        desc: "Message me on WhatsApp with your situation. I'll tell you honestly whether I can help and which plan fits you.",
        cta: "Message me on WhatsApp",
        freeCall: "The first 1-on-1 call is free.",
        emailLabel: "Email rbellidomatias@gmail.com",
        email: "rbellidomatias@gmail.com",
        formQuestion: "Already bought?",
        formLink: "Fill in the starting form",
      },
      footer: {
        back: "Go to my professional portfolio →",
        health: "Training does not replace medical advice. If you have an injury or persistent pain, check with a health professional first. Under 18: with permission from a parent or guardian.",
        rights: "© 2026 Matías Rodrigo Bellido · Bellido Asesoramientos",
        withdrawal: "Cancel my purchase",
        withdrawalMessage: "Hi Matías, I want to cancel my purchase (botón de arrepentimiento). My name is: ",
        privacy: "Privacy and delete my data",
      },
      lead: {
        title: "10% OFF your first month",
        desc: "Leave your email and I'll give you 10% OFF the first month of any plan or pack.",
        emailLabel: "Your email",
        placeholder: "name@email.com",
        submit: "Get my 10% OFF",
        sending: "Saving…",
        consent: "By tapping the button you agree that I keep your email to give you the discount and send you news and offers by email. You can unsubscribe anytime.",
        howLink: "How I use your email",
        terms: "Only for the first month of plans and packs (monthly subscription), not for in-person sessions or digital products. One code per purchase, can't be combined with other codes.",
        preview: "Preview: the subscribers form isn't connected yet, so this email isn't saved.",
        invalid: "Check the email: it should look like name@email.com.",
        networkError: "It couldn't be saved. Check your connection and try again.",
        close: "Close",
        doneTitle: "Done! Here's your code",
        doneApplied: "It's already applied in the cart: it comes off the first month of the plan or pack you choose.",
        doneKept: "You already have a code with a bigger discount in the cart, so I kept that one. Save this one for another purchase.",
        copy: "Copy",
        copied: "Copied",
        seePlans: "See plans",
        affiliateHint: "Don't have a code?",
        affiliateCta: "Leave your email and get 10% OFF",
        privacy: {
          title: "How I use your email",
          back: "Back",
          items: [
            { label: "Who keeps it", text: "Matías Rodrigo Bellido (Bellido Asesoramientos), rbellidomatias@gmail.com." },
            { label: "What for", text: "To give you the discount code and send you news and offers about my services. I don't sell or share it." },
            { label: "Where", text: "In a Google form under my name. Google may store it on servers outside Argentina." },
            { label: "If you don't leave it", text: "Nothing happens: you can still buy, just without this discount." },
            { label: "Your rights", text: "You can ask me to see, correct or delete your email anytime, for free: with the button below, by email or by WhatsApp. I delete it within 5 business days, and every email I send includes how to unsubscribe." },
            { label: "Under 18", text: "Before leaving your email, ask a responsible adult for permission." },
          ],
          legal: "El titular de los datos personales tiene la facultad de ejercer el derecho de acceso a los mismos en forma gratuita a intervalos no inferiores a seis meses, salvo que se acredite un interés legítimo al efecto conforme lo establecido en el artículo 14, inciso 3 de la Ley Nº 25.326. La Agencia de Acceso a la Información Pública, en su carácter de Órgano de Control de la Ley Nº 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.",
          deleteTitle: "Delete my email",
          deleteDesc: "Type the email you left and I'll take you off the list.",
          deleteButton: "Delete my email",
          deleted: "Done: you asked me to delete your email. I'll take it off the list within 5 business days.",
        },
      },
    },

    // Landing de /educativo (Bellido Asesoramientos Educativo)
    educativo: {
      whatsappMessage: "Hi Matías, I saw your tutoring page. I need help with this subject: ",
      nav: {
        links: [
          { id: "metodo", label: "Method" },
          { id: "sobre-mi", label: "About" },
          { id: "packs", label: "Packs" },
          { id: "preguntas", label: "FAQ" },
        ],
        sections: "Sections",
        cta: "Message me",
        menu: "Open menu",
        close: "Close menu",
        home: "Go to the top of the page",
        lang: "Switch language to Spanish",
        langOther: "Español",
      },
      hero: {
        kicker: "Private tutoring · Online, 1-on-1",
        tagline: "Studying hard and the subject still doesn't click?",
        who: "I find where you got stuck, we fix that foundation and you catch up.",
        cta: "I want to start",
        ctaSecondary: "See packs",
        photoAlt: "Matías Bellido",
      },
      method: {
        eyebrow: "Method",
        title: "Three steps, always in this order.",
        stepLabel: "Step",
        steps: [
          { title: "I find what doesn't click", desc: "I work out the exact topic or concept where you get lost. That's where the problem is." },
          { title: "We fix what's missing", desc: "We go over the basics that were left shaky. With that base, what you're studying now makes sense." },
          { title: "We keep moving", desc: "We move on to what's next in the course, so you stop chasing it." },
        ],
      },
      about: {
        eyebrow: "About me",
        title: "A teaching team coordinated by Matías Rodrigo Bellido.",
        text: "Bellido Asesoramientos has offered private lessons since 2023. Matías Rodrigo Bellido, an Actuarial Science student at UBA, coordinates the teaching team and makes sure everything runs smoothly. He teaches some classes himself and a tutor assigned to the subject teaches the rest, always with the same method.",
        subjectsTitle: "Subjects",
        subjects: ["Mathematics", "Algebra", "Statistics", "Economics", "Accounting", "Microeconomics", "Macroeconomics", "English", "Excel", "Python", "SQL", "Artificial Intelligence", "HTML", "Scientific Thinking", "Argentine History", "CBC Law", "CBC Engineering", "CBC Economics", "And more: ask about yours"],
        subjectsAll: "See the full list of subjects",
        subjectsHide: "Hide the list",
        subjectsAsk: "Ask about other subjects",
        subjectsAskMessage: "Hi Matías, I'd like to ask if you teach: ",
        subjectsPause: "Pause the subjects carousel",
        subjectsPlay: "Resume the subjects carousel",
        unisTitle: "We support students from",
        unisNote: "We have no agreement or affiliation with these universities: we support students who attend them.",
        unisHint: "Swipe to see all the universities. With a keyboard, use the arrow keys.",
        levels: "Adapted to primary, secondary and university levels.",
        portfolioIntro: "Want to get to know me better?",
        portfolioCta: "See my professional portfolio",
      },
      problem: {
        eyebrow: "Sound familiar?",
        title: "If this happens to you, something earlier was left shaky.",
        items: [
          "You put in hours and don't move forward.",
          "You know the formulas by heart, but not why they work.",
          "One shaky topic today is three next month.",
          "You walk into the exam hoping they ask what you practiced.",
        ],
        closing: "That's where I start.",
        benefitsTitle: "Included benefits",
        benefits: [
          "Step-by-step study syllabus",
          "Personalized 1-on-1 (P2P) support, 24 h",
          "Personalized explanatory videos (optional)",
          "20 one-hour classes",
          "Refund if the expected results aren't achieved",
        ],
        benefitsNote: "20-class pack. P2P: one-on-one, on WhatsApp.",
      },
      packs: {
        eyebrow: "Packs",
        title: "Choose how many classes you need.",
        common: "Every pack includes P2P support 24 h, videos on request, a weekly syllabus and a refund.",
        othersTitle: "Other options",
        descriptions: {
          promotion: "20 one-hour classes.",
          support: "15 one-hour classes.",
          tec: "10 one-hour classes.",
          black: "The full plan: with one class per week.",
          avanzado: "Personalized support and videos, no classes.",
          smart: "A guide to organize your studying, no classes.",
          clase: "One online 1-on-1 class, one hour long.",
        },
        includes: {
          black: [
            "1 one-hour class per week",
            "Step-by-step study syllabus",
            "Personalized P2P support, 24 h",
            "Personalized explanatory videos",
            "Refund if the expected results aren't achieved",
            "22.3% off the next month of your subscription",
          ],
          avanzado: ["Step-by-step study syllabus", "Weekly support", "Personalized explanatory videos", "16.1% off the next month of your subscription"],
          smart: ["Step-by-step study syllabus", "Weekly support", "12.7% off the next month of your subscription"],
        },
        excludes: {
          black: [],
          avanzado: ["1-on-1 classes", "Personalized P2P support, 24 h", "Refund if the expected results aren't achieved"],
          smart: ["1-on-1 classes", "Personalized P2P support, 24 h", "Personalized explanatory videos", "Refund if the expected results aren't achieved"],
        },
        yes: "Includes",
        no: "Not included",
        featured: "Recommended",
        perMonth: "per month",
        perClass: "per class",
        unitPrice: "{price} per class",
        vsSingle: "{pct}% less than a single class",
        before: "Before",
        newTab: "(opens in a new tab)",
        consult: "Ask",
        message: "Hi Matías, I'd like to ask about: {pack} (private classes).",
        store: "See it in the store",
        storeAll: "See the full store",
      },
      cart: {
        add: "Add to cart",
        inCart: "In the cart · View",
        open: "See cart",
        title: "Cart",
        close: "Close cart",
        steps: ["Cart", "Payment", "Form"],
        empty: "Your cart is empty.",
        emptyCta: "See packs",
        remove: "Remove",
        less: "One class less",
        more: "One more class",
        total: "Total",
        monthNote: "Packs and plans are monthly: this payment is the first month.",
        toPay: "Go to payment",
        payTitle: "Pay with Mercado Pago",
        payIntro: "Transfer exactly the total to Matías Rodrigo Bellido. Then come back to this page and tap “I've paid”.",
        payButton: "Pay with Mercado Pago",
        qrLabel: "Or scan the QR code with the Mercado Pago app",
        aliasLabel: "Alias",
        cvuLabel: "CVU",
        nameLabel: "Account holder",
        copy: "Copy",
        copied: "Copied",
        paid: "I've paid",
        back: "Back to cart",
        doneTitle: "Thanks for your purchase!",
        doneDesc: "Last step: the form with your details. With it I put together your syllabus in about 2 days.",
        formButton: "Fill in the form",
        formPending: "Send me the receipt on WhatsApp and I'll send you the form.",
        receipt: "Send receipt on WhatsApp",
        receiptMessage: "Hi Matías, I've paid with Mercado Pago. I bought: {items}. Total: {total}.{extras} Sending you the receipt.",
        extrasCode: " Discount code: {code}.",
        finish: "Finish",
        units: { month: "per month", class: "per class" },
        emptyShort: "Empty",
        codeTitle: "Discount code",
        codePlaceholder: "Type it here",
        codeApply: "Apply",
        codeInvalid: "That code isn't valid. Check it and try again.",
        codeApplied: "Code applied",
        codeRemove: "Remove",
        codeNote: "Only valid for the first month of packs and plans.",
        subtotal: "Subtotal",
        discount: "Discount",
        discountChip: "First month discounted",
        originalPrice: "Original price",
        finalPrice: "Discounted price",
      },
      start: {
        eyebrow: "How to start",
        title: "Three steps and we start.",
        stepLabel: "Step",
        steps: [
          { title: "You message me", desc: "On WhatsApp, with the subject and what you don't understand. If you want, we start with a free call.", when: "Whenever you want" },
          { title: "You fill in the form", desc: "You send me your details and in about 2 days I send you the syllabus: what we cover and in what order.", when: "In about 2 days" },
          { title: "You have your first class", desc: "We pick a day and time. Classes are booked at least 48 hours ahead.", when: "With 48 h notice" },
        ],
        cta: "I want to start",
      },
      study: {
        title: "Free study material for UBA",
        intro: "Summaries, a memory palace and practice for Macroeconomics and Statistical Analysis II. No sign-up. In Spanish.",
        toggleOpen: "See material",
        toggleClose: "Hide",
        topicsTitle: "Topics",
        open: "Open the palace",
        soon: "Coming soon",
        newTab: "(opens in a new tab)",
        note: "My own material, not official UBA material.",
        items: [
          {
            id: "macro",
            subject: "Macroeconomics (262) · FCE-UBA",
            title: "Palacio Macroeconómico",
            part: "Second part of the course",
            topics: [
              "World markets for goods and credit",
              "Balance of payments and current account",
              "Saving, investment and twin deficits",
              "Terms of trade",
              "Nominal and real exchange rate",
              "Purchasing power parity",
              "Interest rate parity",
              "Open-economy IS and the J-curve",
              "Mundell-Fleming model",
              "Fixed and flexible exchange rates",
              "Currency crises and choice of regime",
            ],
          },
          {
            id: "stats",
            subject: "Statistical Analysis II · FCE-UBA",
            title: "Palacio de Análisis Estadístico",
            part: "First part of the course",
            topics: [
              "Estimators: bias, MSE, efficiency and consistency",
              "Sufficiency and robustness",
              "Maximum likelihood and method of moments",
              "Fisher information and the Cramér-Rao bound",
              "Moment generating function",
              "Sampling distributions: normal, χ², t and F",
              "Confidence intervals and sample size",
              "Hypothesis tests, p-value and power",
            ],
          },
        ],
      },
      faq: {
        eyebrow: "FAQ",
        title: "Frequently asked questions",
        groups: [
          {
            title: "The classes",
            items: [
              { q: "How do I get started?", a: "Message me on WhatsApp. You fill in a form and in about 2 days you get your syllabus." },
              { q: "What are the classes like?", a: "Online, 1-on-1 and one hour long. Booked with at least 48 h notice. Days and times, on WhatsApp." },
              { q: "Do you teach the classes yourself?", a: "Some, yes, and many are taught by a tutor on my team, chosen for your subject. They all use the same method and I coordinate." },
              { q: "How does the 24-hour P2P support work?", a: "You get stuck and message me on WhatsApp at any time. If needed, I send you a video." },
              { q: "Which subjects can you help with?", a: "Mathematics, Algebra, Statistics, Economics, Accounting, Microeconomics, Macroeconomics, English, Excel, Python, SQL, Artificial Intelligence and HTML, among others. Adapted to primary, secondary and university levels. If yours isn't on the list, message me and I'll tell you if I can." },
            ],
          },
          {
            title: "Packs and buying",
            items: [
              { q: "What does the 20-class pack include?", a: "20 one-hour classes, P2P support 24 h, videos on request, a syllabus and a refund if the expected results aren't achieved." },
              { q: "How does the refund work?", a: "It comes with the class packs. Ask me on WhatsApp how to request it before buying." },
              { q: "How do I buy and pay?", a: "Add the pack to the cart and pay with Mercado Pago (link, QR or alias). Then send me the receipt on WhatsApp." },
            ],
          },
        ],
      },
      affiliates: {
        eyebrow: "Affiliates",
        title: "Recommend the classes: you get 25% of the initial payment and 20% residual.",
        cta: "I want to be an affiliate",
        message: "Hi Matías, I'd like to join the tutoring affiliate program.",
      },
      contact: {
        title: "Shall we start?",
        desc: "Tell me the subject and where you get stuck. I'll tell you straight whether I can help.",
        freeCall: "The first call is free.",
        cta: "I want to start",
        emailLabel: "Email rbellidomatias@gmail.com",
        email: "rbellidomatias@gmail.com",
        linkedin: "Connect with me on LinkedIn",
        linkedinLabel: "(opens in a new tab)",
        otherTitle: "You can also",
        formQuestion: "Already paid or have a question?",
        formLink: "Fill in the form",
        formMissing: "Preview: the form link is missing (EDU_FORM_URL). It's hidden on the live site.",
      },
      footer: {
        back: "Go to my professional portfolio →",
        rights: "© 2026 Matías Rodrigo Bellido · Bellido Asesoramientos",
        withdrawal: "Cancel my purchase",
        withdrawalMessage: "Hi Matías, I want to cancel my classes purchase (botón de arrepentimiento). My name is: ",
        notes: "Not an official UBA service. Under 18: with permission from a parent or guardian. University logos are trademarks of their owners and only show where our students study; Universidad de San Andrés and UCA logos: Wikimedia Commons, CC BY-SA 4.0.",
      },
    },
    hub: {
      whatsappMessage: "Hi, I saw the Bellido Asesoramientos page. I'd like to ask about: ",
      nav: {
        links: [
          { id: "nosotros", n: "02", label: "About" },
          { id: "metodo", n: "03", label: "Method" },
          { id: "servicios", n: "04", label: "Services" },
          { id: "contacto", n: "05", label: "Contact" },
        ],
        sections: "Sections",
        menu: "Open menu",
        close: "Close menu",
        lang: "Switch the language to Spanish",
        langOther: "Español",
        index: "Page index",
        indexLabels: ["Home", "About", "Method", "Services", "Contact"],
      },
      intro: { label: "Loading Bellido Asesoramientos", skip: "Skip intro" },
      hero: {
        kicker: "Bellido Asesoramientos · Since 2023",
        lines: ["Train and study,", "never alone."],
        accent: "never alone",
        lead: "Fitness coaching and private tutoring. We build a plan around you and follow you closely every step of the way.",
        doors: [
          { href: "/fitness", label: "Fitness", hint: "Training and nutrition" },
          { href: "/educativo", label: "Education", hint: "1-on-1 private classes" },
        ],
        proof: ["+70 people supported since 2023", "The first chat is free"],
      },
      marquee: {
        label: "What we work on",
        items: ["Mesocycles", "Strength", "Technique", "No banned foods", "Follow-up on WhatsApp", "Math", "Algebra", "Statistics", "Economics", "Accounting", "English", "Python", "SQL", "Excel"],
        pause: "Pause the motion",
        play: "Resume the motion",
      },
      about: {
        eyebrow: "About us",
        title: "A team that's truly by your side.",
        paragraphs: [
          "Bellido Asesoramientos was born in 2023 to solve a problem we see all the time: plenty of people put in the effort, but they train without a plan or study without knowing what they're missing, and on their own they stall or get frustrated.",
          "That's why we work differently. We don't hand you a routine or a class and leave it there: each person gets a plan built for them and someone on the team who follows them closely at every step.",
        ],
        facts: [
          { value: "2023", label: "supporting people since" },
          { value: "+70", label: "people supported" },
          { value: "2", label: "areas: fitness and education" },
        ],
        card: { tagline: "Fitness · Education", since: "Since 2023", place: "Buenos Aires, Argentina" },
        whyTitle: "Why it works",
        why: [
          { title: "A plan for you", desc: "We start with a diagnosis and build the plan from where you are, not from a template." },
          { title: "Close follow-up", desc: "On WhatsApp, after every workout or whenever you get stuck on a topic." },
          { title: "One team, one method", desc: "We all work the same way: whoever supports you follows the same process." },
          { title: "Free first call", desc: "Before you decide, we talk about your situation and tell you straight whether we can help." },
        ],
      },
      method: {
        eyebrow: "Method",
        title: "How we support you, step by step.",
        steps: [
          { title: "Diagnosis", desc: "We see where you're starting from: your goal and current level, or the exact topic where you got stuck." },
          { title: "A tailored plan", desc: "In about 2 days you get your plan: training and nutrition, or the class syllabus in order." },
          { title: "Follow-up", desc: "We stay with you on WhatsApp: after every workout or whenever you get stuck on a topic." },
          { title: "Adjust and move on", desc: "We adjust to how you respond, so you keep progressing without stalling." },
        ],
      },
      services: {
        eyebrow: "Services",
        title: "What we offer.",
        intro: "Two areas, the same support. Pick yours to see every plan and price.",
        priceLabel: "Prices",
        items: [
          {
            id: "fitness",
            name: "Fitness coaching",
            desc: "Personalized training and nutrition, with follow-up on WhatsApp. Online or in person.",
            includes: ["Packs with 8, 15 or 20 guided sessions a month", "Guides on anatomy, nutrition and recipes", "In-person 1-on-1 training at the gym", "Online plans to train on your own"],
            cta: "See fitness plans",
            price: "Packs from {packs} a month · online plans from {online} a month",
          },
          {
            id: "educativo",
            name: "Private tutoring",
            desc: "Online 1-on-1 classes for primary, secondary and university students, with a syllabus and questions answered 24/7.",
            includes: ["Refund on packs if the expected results aren't achieved", "Plans with one class a week or support only", "Packs of 10, 15 or 20 classes a month", "Single one-hour class"],
            cta: "See class packs",
            price: "Packs from {packs} a month · single class {single}",
          },
        ],
        extras: [
          { id: "material", text: "Free study material for UBA: Palacio Macroeconómico and Palacio de Análisis Estadístico.", cta: "See material" },
          { id: "afiliados", text: "Affiliates: recommend the service and earn 25% of the first payment and 20% residual.", cta: "How it works" },
        ],
      },
      contact: {
        eyebrow: "Contact",
        title: "Tell us what you want to achieve.",
        lead: "We'll tell you straight whether we can help and where to start. The first call is free.",
        person: "Matías Rodrigo Bellido",
        role: "Founder of Bellido Asesoramientos",
        whatsapp: "WhatsApp",
        email: "Email",
        linkedin: "LinkedIn",
        newTab: "(opens in a new tab)",
      },
      footer: {
        rights: "Matías Rodrigo Bellido · Bellido Asesoramientos",
        pages: "Pages",
        fitness: "Fitness",
        educativo: "Education",
        portfolio: "Professional portfolio",
      },
    },
  },
};

// FOUNDER-LOCK:START
/* Textos del acceso privado del pie de /bellido-asesoramientos y de la guía /bellido-asesoramientos/founder, una
   función temporal: para quitarla se borra este bloque junto con app/bellido-asesoramientos/founder,
   app/api/founder, components/founder-lock, lib/founder y el <FounderLock /> del pie
   (components/bellido-asesoramientos/HubFooter.tsx). Acá solo hay textos de interfaz: el contenido de la guía vive
   en lib/founder/guide.ts, que solo corre en el servidor. */
export const founderLockText = {
  es: {
    button: "Acceso privado",
    title: "Acceso privado",
    hint: "Ingresá el código de 4 números.",
    group: "Código de 4 números",
    digit: "Número {n} de 4",
    submit: "Entrar",
    checking: "Verificando…",
    wrong: "Código incorrecto. Probá de nuevo.",
    limited: "Demasiados intentos. Probá de nuevo en {min} min.",
    error: "No se pudo verificar. Revisá la conexión y probá de nuevo.",
    close: "Cerrar",
    del: "Borrar el último número",
    back: "← Bellido Asesoramientos",
    lockAgain: "Bloquear de nuevo",
    toc: "Contenido",
    sources: "Fuentes",
    copy: "Copiar",
    copied: "Copiado",
    index: "Índice",
    tabs: "Pestañas de la guía",
    inTab: "En esta pestaña",
    backToIndex: "Volver al índice",
    skills: "Aptitudes sugeridas",
    sectionsCount: "{n} secciones",
    downloads: "Para descargar",
    download: "Descargar PNG",
    preparing: "Preparando…",
    caption: "Texto para publicar",
    lang: "Cambiar el idioma a inglés",
    langOther: "English",
  },
  en: {
    button: "Founder access",
    title: "Founder access",
    hint: "Enter the 4-digit code.",
    group: "4-digit code",
    digit: "Digit {n} of 4",
    submit: "Unlock",
    checking: "Checking…",
    wrong: "Wrong code. Try again.",
    limited: "Too many attempts. Try again in {min} min.",
    error: "Couldn't verify. Check your connection and try again.",
    close: "Close",
    del: "Delete the last digit",
    back: "← Bellido Asesoramientos",
    lockAgain: "Lock again",
    toc: "Contents",
    sources: "Sources",
    copy: "Copy",
    copied: "Copied",
    index: "Index",
    tabs: "Guide tabs",
    inTab: "In this tab",
    backToIndex: "Back to the index",
    skills: "Suggested skills",
    sectionsCount: "{n} sections",
    downloads: "To download",
    download: "Download PNG",
    preparing: "Preparing…",
    caption: "Caption to post",
    lang: "Switch the language to Spanish",
    langOther: "Español",
  },
};
// FOUNDER-LOCK:END

const LanguageContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dict;
}>({
  lang: "es",
  setLang: () => {},
  t: translations.es,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("es");

  useEffect(() => {
    const saved = localStorage.getItem("lang") as Lang | null;
    if (saved === "es" || saved === "en") {
      setLangState(saved);
    }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("lang", l);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);