/* Textos del hub en React de /bellido-asesoramientos (la página de respaldo). translations.es (español) y
   translations.en (inglés) tienen la misma estructura: si se cambia un texto en uno, cambiar el equivalente en el otro. */

import { createUseLanguage, type Lang } from "@/context/LanguageContext";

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

type Copy = {
  hub: HubDict;
};

export const translations: Record<Lang, Copy> = {
  // Español (translations.es)
  es: {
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

export const useLanguage = createUseLanguage(translations);
