/* Textos del portfolio (la home): menú, inicio, servicios, habilidades, experiencia, proyectos y pie. translations.es
   (español) y translations.en (inglés) tienen la misma estructura: si se cambia un texto en uno, cambiar el equivalente
   en el otro. Cada parte del sitio tiene su archivo en context/copy/ para que ninguna página baje los textos de las demás. */

import { createUseLanguage, type Lang } from "@/context/LanguageContext";

type ProjectItem = {
  date: string;
  category: string;
  title: string;
  role?: string;
  /** Chip debajo del título, con el mismo estilo que `role` (ej. la hackathon donde se hizo) */
  badge?: string;
  desc: string;
  /** La tarjeta muestra entero el primer párrafo de desc, sin cortarlo en 3 líneas; el resto se lee con «Leer más».
      Para descripciones con párrafos (la primera frase cuenta el proyecto) en tarjetas que quedaban con aire. */
  fullIntro?: boolean;
  tags: string[];
};

type ExperienceItem = {
  /** Logo de la tarjeta (mapa en components/Experience.tsx). Atado al ítem, no a la posición: sacar o reordenar
      una experiencia no corre los logos de las demás */
  logo: "bellido" | "arcos" | "someclub" | "fiat" | "apolo";
  period: string;
  role: string;
  company: string;
  type: string;
  /** Descripción en un párrafo, en viñetas (bullets, alineadas a la izquierda) o las dos: desc arriba, como frase de
      apertura, y las viñetas debajo (Arcos Dorados). Una viñeta "Título: texto" va con el título en negrita */
  desc?: string;
  bullets?: string[];
  tags: string[];
  /** Tarjeta agrupada (una empresa, varios puestos, como en LinkedIn): debajo del encabezado (period, role y company,
      igual que en las demás) va la línea de tiempo con estos puestos, del más nuevo al más viejo. En ellas, period
      va del puesto más viejo a hoy o al último, role es el puesto principal y type es país · modalidad; desc y tags
      quedan como respaldo y no se muestran. */
  roles?: ExperienceRole[];
  /** Agrupada que muestra un resumen de cada puesto adentro y "Ver más" para la vista ampliada (SomeClub). Sin esto,
      solo los títulos y "Ver logros". */
  preview?: boolean;
  /** Muestra el tiempo en la empresa junto al period ("3 años 7 meses"). No se escribe: se calcula del period y suma
      solo cada mes. Solo en Bellido Asesoramientos: en las demás, el rango alcanza. */
  showDuration?: boolean;
};

type ExperienceRole = {
  period: string;
  /** Puesto vigente: lleva el distintivo "Actualidad". Un puesto con fecha de fin no lo lleva */
  current?: boolean;
  title: string;
  /** Tipo de empleo y ubicación, ej. "Autónomo · Argentina · En remoto" */
  meta?: string;
  /** Resumen de una oración, para la tarjeta que muestra los puestos adentro (preview): así se leen todos. El detalle
      (desc y bullets) queda para la vista ampliada */
  summary?: string;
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
  /** Texto del botón de la tarjeta, sin flecha (el botón trae la suya); si falta, "Leer más" */
  clickHint?: string;
  longDesc: string;
  /** Secciones "Proyecto Destacado" de la vista ampliada (modal); con url llevan el botón "Ver Proyecto" (las
      mismas 3 de descBullets, con su narrativa completa) */
  projects?: { title: string; bullets: string[]; url?: string }[];
};

type Copy = {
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
    /** Tarjeta de la foto que se da vuelta (components/hero/): frente, reverso y etiquetas para lectores de pantalla */
    card: {
      flipLabel: string;
      backLabel: string;
      name: string;
      role: string;
      pitch: string;
      question: string;
      recruiter: string;
      project: string;
      browsing: string;
      outsideHint: string;
    };
    /** Barra que aparece abajo después de elegir en la tarjeta: la acción final de cada camino */
    intents: {
      close: string;
      recruiter: { title: string; cv: string; linkedin: string; write: string };
      project: { title: string; cta: string };
      browsing: { title: string; projects: string; linkedin: string };
    };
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
    /** Lista de cada tarjeta, una por idioma. El orden de acá no importa: Bio.tsx las ordena al mostrarlas, de la
        más larga a la más corta. Para sumar una habilidad, agregala en es y en. */
    skills: {
      data: string[];
      ai: string[];
      dev: string[];
      prof: string[];
    };
    manifesto: string;
  };
  experience: {
    eyebrow: string;
    title: string;
    experienceTitle: string;
    educationTitle: string;
    coursesTitle: string;
    /** Distintivo de un puesto vigente; botón de las tarjetas agrupadas que abre su vista ampliada ("Ver logros"), y
        el de la que muestra el detalle adentro cuando no entra ("Ver más") */
    current: string;
    showMore: string;
    seeMore: string;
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
      /** Motivo opcional: si se elige, el mail sale con su asunto, su primera línea y su placeholder */
      reasonLabel: string;
      reasons: Record<"job" | "project" | "event", { label: string; subject: string; intro: string; placeholder: string }>;
    };
  };
};

export const translations: Record<Lang, Copy> = {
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
      card: {
        flipLabel: "Dar vuelta la tarjeta de Matías Rodrigo Bellido",
        backLabel: "Volver a la foto",
        name: "Matías Rodrigo Bellido",
        role: "Actuario (UBA) · Data · AI",
        pitch: "Analizo datos con rigor actuarial y automatizo procesos críticos con IA para ahorrar tiempo y costos.",
        question: "¿Qué te trae por acá?",
        recruiter: "Soy reclutador",
        project: "Quiero ayuda en un proyecto",
        browsing: "Solo curioseando",
        outsideHint: "Tocá afuera para volver",
      },
      intents: {
        close: "Cerrar",
        recruiter: { title: "Para reclutadores", cv: "Ver CV", linkedin: "LinkedIn", write: "Escribime" },
        project: { title: "¿Alguno de estos servicios te sirve?", cta: "Contame tu proyecto" },
        browsing: { title: "Seguí recorriendo", projects: "Ver proyectos", linkedin: "Seguime en LinkedIn" },
      },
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
      skills: {
        data: ["Python", "R", "SQL", "Excel", "Power BI", "DAX", "Looker Studio", "Pandas", "NumPy", "Scikit-learn", "Inferencia estadística", "Análisis exploratorio (EDA)"],
        ai: ["N8N & Make", "APIs / Webhooks", "RAG", "Agentic AI"],
        dev: ["Git / GitHub", "PostgreSQL", "MySQL", "Notion"],
        prof: ["Inglés C1", "Data Storytelling", "Metodologías Ágiles (Kanban, Scrum)", "Oratoria", "Comunicación con perfiles no técnicos"],
      },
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
      showMore: "Ver logros",
      seeMore: "Ver más",
      items: [
        {
          period: "Jun 2023 - Actualidad",
          logo: "bellido",
          role: "Founder & Data Analyst",
          company: "Bellido Asesoramientos",
          type: "Argentina · Híbrido",
          showDuration: true,
          desc: "Uso los datos del negocio y de cada persona para decidir.",
          tags: [],
          roles: [
            {
              period: "Jun 2023 - Actualidad",
              current: true,
              title: "Founder",
              meta: "Autónomo · Argentina · Híbrido",
              desc: "Fundé Bellido Asesoramientos en 2023 y la dirijo de punta a punta: coaching fitness y clases particulares 1 a 1, con un equipo de profes y entrenadores, un método propio y venta online propia. Más de 70 personas acompañadas desde entonces.\n\nMi rol, en concreto:",
              bullets: [
                "Dirección y equipo: lidero a los profes y entrenadores y asigno cada caso según el perfil de la persona y lo que necesita.",
                "Oferta y precios: armé la oferta de las dos áreas (packs mensuales, planes semanales y clases sueltas) y diseñé el precio por volumen: en el pack de 20 clases, cada clase sale 29 % menos que la suelta.",
                "Método: definí el proceso que sigue todo el equipo: diagnóstico inicial, plan a medida en unos 2 días, seguimiento por WhatsApp y ajuste según cómo responde cada persona.",
                "Ventas: armé el canal propio, con una página por área, carrito, cobro por Mercado Pago y formulario posterior. La primera charla es gratis y funciona como puerta de entrada.",
                "Gestión con datos: fijo objetivos por persona y reviso cada semana el avance y la adherencia para decidir cuándo ajustar un plan.",
                "Contenido propio: creo material de estudio gratuito para la UBA (palacios de estudio) que muestra cómo trabajamos antes de que alguien contrate.",
              ],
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
              desc: "Gestión integral de servicios educativos y coordinación de equipo docente, combinando la enseñanza directa con la administración de recursos humanos.",
              bullets: [
                "Liderazgo y Gestión de Recursos: Coordinación de un staff de profesionales capacitados para cubrir la demanda en niveles primario, secundario y universitario. Responsable de la captación de clientes y la delegación estratégica de clases para asegurar la cobertura del servicio.",
                "Dominio Técnico (Clases propias): Enseñanza avanzada de Análisis Matemático, Álgebra Lineal y Estadística Descriptiva (Ciclo Básico Común UBA y Primer Año).",
                "Comunicación Efectiva: Capacidad para simplificar y traducir conceptos abstractos complejos, adaptando la metodología al ritmo de aprendizaje del alumno.",
              ],
              tags: ["Docencia", "Oratoria"],
            },
            {
              period: "Jun 2023 - Nov 2026",
              title: "Personal Trainer & Wellness Coach",
              meta: "Profesional independiente · Provincia de Buenos Aires, Argentina · Híbrido",
              desc: "Gestión integral de cartera de clientes con foco en planificación estratégica y cumplimiento de objetivos a corto/mediano/largo plazo.",
              bullets: [
                "Planificación basada en datos: Diseño y periodización de mesociclos de entrenamiento, ajustando variables de volumen e intensidad según la respuesta fisiológica y el análisis de progreso.",
                "Gestión y retención de clientes: Seguimiento personalizado para maximizar la adherencia al plan, logrando consistencia en los resultados a través de comunicación efectiva y feedback continuo.",
                "Enfoque orientado a resultados: Establecimiento de KPIs físicos claros y monitoreo semanal para garantizar la evolución constante y la satisfacción del cliente.",
              ],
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
          desc: "Experiencia laboral intensiva en un entorno corporativo de altos estándares operativos.",
          bullets: [
            "Reputación Digital: Impulso de reseñas en Google y en la app de la marca, contribuyendo a mejorar la calificación del local.",
            "Gestión Operativa: Ejecución precisa de procesos estandarizados bajo métricas de tiempo y eficiencia.",
            "Resolución de Problemas: Respuesta a incidencias en momentos de alta demanda, sosteniendo la calidad del servicio.",
            "Trabajo en Equipo: Coordinación constante con el staff para cumplir objetivos de venta y tiempos de entrega.",
          ],
          tags: ["Customer Experience", "Reputación online", "Gestión operativa"],
        },
        {
          period: "Ago 2024 - Dic 2024",
          logo: "someclub",
          role: "Desarrollo de Negocio & Ventas",
          company: "SomeClub",
          type: "Argentina · Híbrido",
          preview: true,
          desc: "Gestión de CRM, análisis de funnels y estrategia de prospección.",
          tags: [],
          roles: [
            {
              period: "Sep 2024 - Dic 2024",
              title: "Gerente de desarrollo de negocio",
              meta: "Jornada completa",
              summary: "Gestioné el CRM, medí la conversión del funnel para optimizar las campañas de outbound y definí qué leads priorizar según el ICP.",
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
              summary: "Prospecté por Instagram, califiqué leads B2B y B2C, agendé reuniones y cerré ventas manejando objeciones.",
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
          desc: "Rol comercial de punta a punta, combinando asesoramiento financiero al cliente con seguimiento de cada oportunidad en CRM.",
          bullets: [
            "Gestioné 162 oportunidades en Salesforce, desde el primer contacto hasta el cierre, con una conversión del 16,8 %.",
            "Asesoré sobre modelos y planes de financiación, con negociación consultiva y manejo de objeciones.",
          ],
          tags: ["Salesforce", "Ventas consultivas", "Conversión"],
        },
        {
          period: "Ago 2023 - Dic 2023",
          logo: "apolo",
          role: "Asistente de Investigación",
          company: "Fundación Apolo",
          type: "Contrato de prácticas - Presencial",
          desc: "Research para decisiones públicas: evalué qué evidencia era sólida y la traduje en conclusiones claras y accionables.",
          bullets: [
            "Analicé 25 fuentes sobre transparencia y políticas públicas en el programa ACAP (GCBA) y las sinteticé en 4 resúmenes ejecutivos, usados como insumo para la toma de decisiones.",
          ],
          tags: ["Investigación", "Políticas públicas", "Síntesis ejecutiva"],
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
          clickHint: "Ver en pantalla completa",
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
        // El nombre del repo y de la portada es "Picante Hacka"; el título cuenta qué es y qué hace
        title: "Tienda “Anti-Hackers”",
        fullIntro: true,
        desc: "En Picanthon, el hackathon de seguridad web de Picante, armé con mi equipo una tienda online en Flask con 10 funciones de ecommerce y la atacamos nosotros mismos antes que lo hiciera cualquier otro.\n\nEl portero\n• Un proxy vigila cada visita y, ante señales claras de ataque (inyección SQL, XSS, rutas trampa como /.env, escaneos automatizados), la desvía a una copia idéntica de la tienda con datos inventados.\n• La copia queda como evidencia: clientes, pedidos y reseñas falsos, nunca la base real.\n\nLas defensas\n• Cobertura del Top 10 de OWASP: control de acceso por dueño de sesión, cookies firmadas, consultas parametrizadas, cabeceras de seguridad, límite de intentos de login y verificación de firma en el webhook de pago.\n• 356 tests automatizados, más un script que verifica el despliegue en producción.",
        tags: ["Python", "Flask", "SQLite", "OWASP Top 10"],
      },

      // Fuente: README de Goat-Builders/agrocow. Es un prototipo sin métricas de precisión: no agregar cifras ni
      // promesas que el código no cumple.
      agrocow: {
        date: "Nov 2026",
        category: "Hackathon onchain · Twin Finance",
        title: "AgroCow - Pipeline de Computer Vision",
        badge: "HackaTwin",
        desc: "Pipeline de computer vision con IA: un modelo YOLO11 detecta a cada vaca en el video y un algoritmo ByteTrack le asigna un ID y la sigue cuadro a cuadro. Mide su tiempo en las zonas de comedero y bebedero y marca cambios de conducta, como aislamiento o inmovilidad, que suelen aparecer antes que los signos clínicos. No diagnostica: señala qué vacas revisar primero, para que el cuidador encuentre lo antes posible a las que pueden estar enfermas y evite problemas más graves.",
        tags: ["Computer Vision", "Pipeline de datos", "Estrategia de producto", "Prototipado"],
      },

      symbiosis: {
        date: "Abr 2026",
        category: "Flagship · En pausa",
        title: "Symbiosis AI - Aprendizaje Universitario con IA",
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
      },

      oneiric: {
        date: "Julio 2026",
        category: "Hackathon · 1.ª edición",
        badge: "SideQuest Hackathon",
        title: "OneiricAi - Tus Sueños en Video con IA",
        desc: "Desarrollado en solo 4 horas durante la primera edición del hackathon SideQuest. OneiricAi nace de un problema que todos conocemos: casi todo lo que soñamos se borra a los pocos minutos de despertar, y con eso se pierden ideas, escenas y recuerdos que nos gustaría conservar.\n\nLa plataforma integra IA para reconstruir tus sueños en formato de video a partir del contexto que vos le aportás, es decir, los fragmentos que sí recordás al despertar. Esa información se combina con patrones biológicos como la frecuencia cardíaca y los ciclos de sueño, medidos a lo largo de la noche por dispositivos wearable como el Apple Watch.\n\nEse cruce entre tu relato y tus datos biológicos es lo que hace única a la propuesta: el video generado no es una invención, es una reconstrucción respaldada por lo que tu cuerpo registró esa noche. Esos videos se pueden publicar directamente desde la aplicación en la red social integrada de Oneiric o compartirlos en plataformas como TikTok e Instagram. La diferencia clave con el resto de las redes sociales es que acá no se puede mentir ni aparentar: cada video está anclado a datos biológicos reales, lo que elimina las falsas apariencias. Por eso la llamamos 'The Healthy Social Network'.",
        tags: ["Video con IA generativa", "Biometría", "Estrategia de producto", "Hackathon"],
      },

      nexstock: {
        date: "Mayo 2026",
        category: "Procesos y Operaciones",
        badge: "Bootcamp ITBA",
        title: "NexStock - Stock Multicanal en Tiempo Real",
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
        title: "NutriOps - Optimización de Compras Nutricionales",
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
      role: "Actuario & Data Analyst",
      tagline: "IA, Automatización y Estrategia de Negocios",
      rights: "© 2026 Matías Rodrigo Bellido. Todos los derechos reservados.",
      indexTitle: "Índice",
      contactTitle: "Contacto",
      bottomBrand: "Data, IA & Estrategia",
      contactNote: "Todos mis canales de contacto",
      contactLabels: { email: "Correo electrónico", cv: "Curriculum Vitae" },
      notice: {
        label: "Otra vía de contacto",
        title: "Contacto por LinkedIn",
        text: "Si lo preferís, también estoy disponible por esta vía para consultas y propuestas profesionales.",
        cta: "Ver perfil",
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
        messagePlaceholder: "Contame tu consulta o en qué te puedo ayudar...",
        submit: "Abrir en {provider}",
        hint: "Se abre {provider} con el asunto y el mensaje listos: solo te queda tocar Enviar.",
        copyEmail: "Copiar mi email",
        copied: "Email copiado",
        newTab: "(se abre en otra pestaña)",
        opened: "Listo: {provider} se abrió en una pestaña nueva.",
        subject: "Consulta desde el portfolio",
        greeting: "Hola Matías,",
        emailLine: "Mi email:",
        reasonLabel: "Motivo (opcional)",
        reasons: {
          job: {
            label: "Trabajo",
            subject: "Portfolio · Propuesta laboral",
            intro: "Te escribo por una propuesta laboral.",
            placeholder: "Contame el puesto, la empresa, la modalidad (remota, presencial o híbrida) y cómo sigue el proceso.",
          },
          project: {
            label: "Proyecto",
            subject: "Portfolio · Ayuda con un proyecto",
            intro: "Te escribo porque necesito ayuda con un proyecto.",
            placeholder: "Contame qué necesitás, con qué datos contás y para cuándo lo querés.",
          },
          event: {
            label: "Evento",
            subject: "Portfolio · Invitación a un evento o charla",
            intro: "Te escribo para invitarte a un evento o charla.",
            placeholder: "Contame del evento o la charla: el tema, la fecha, si es presencial u online y qué te gustaría que cuente o aporte.",
          },
        },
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
      card: {
        flipLabel: "Flip Matías Rodrigo Bellido's card",
        backLabel: "Back to the photo",
        name: "Matías Rodrigo Bellido",
        role: "Actuary (UBA) · Data · AI",
        pitch: "I analyze data with actuarial rigor and automate critical processes with AI to save time and costs.",
        question: "What brings you here?",
        recruiter: "I'm a recruiter",
        project: "I want help with a project",
        browsing: "Just browsing",
        outsideHint: "Tap outside to go back",
      },
      intents: {
        close: "Close",
        recruiter: { title: "For recruiters", cv: "View CV", linkedin: "LinkedIn", write: "Get in touch" },
        project: { title: "Does one of these services fit?", cta: "Tell me about your project" },
        browsing: { title: "Keep exploring", projects: "View projects", linkedin: "Follow me on LinkedIn" },
      },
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
      skills: {
        data: ["Python", "R", "SQL", "Excel", "Power BI", "DAX", "Looker Studio", "Pandas", "NumPy", "Scikit-learn", "Statistical Inference", "Exploratory Data Analysis (EDA)"],
        ai: ["N8N & Make", "APIs / Webhooks", "RAG", "Agentic AI"],
        dev: ["Git / GitHub", "PostgreSQL", "MySQL", "Notion"],
        prof: ["C1 English", "Data Storytelling", "Agile (Kanban, Scrum)", "Public Speaking", "Communication with non-technical stakeholders"],
      },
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
      showMore: "See achievements",
      seeMore: "See more",
      items: [
        {
          period: "Jun 2023 - Present",
          logo: "bellido",
          role: "Founder & Data Analyst",
          company: "Bellido Asesoramientos",
          type: "Argentina · Hybrid",
          showDuration: true,
          desc: "I use business and individual data to make decisions.",
          tags: [],
          roles: [
            {
              period: "Jun 2023 - Present",
              current: true,
              title: "Founder",
              meta: "Self-employed · Argentina · Hybrid",
              desc: "I founded Bellido Asesoramientos in 2023 and run it end to end: fitness coaching and 1-on-1 private classes, with a team of teachers and trainers, my own method and my own online sales. More than 70 people supported since then.\n\nMy role, specifically:",
              bullets: [
                "Leadership and team: I lead the teachers and trainers and assign each case based on the person's profile and what they need.",
                "Offer and pricing: I built the offer for both areas (monthly packs, weekly plans and single classes) and designed volume pricing: in the 20-class pack, each class costs 29% less than a single one.",
                "Method: I defined the process the whole team follows: an initial assessment, a tailored plan in about 2 days, follow-up over WhatsApp and adjustments based on how each person responds.",
                "Sales: I built our own channel, with a page for each area, a cart, payment through Mercado Pago and a follow-up form. The first chat is free and works as the way in.",
                "Data-driven management: I set goals for each person and review progress and adherence every week to decide when to adjust a plan.",
                "Own content: I create free study material for UBA (study palaces) that shows how we work before anyone signs up.",
              ],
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
              desc: "End-to-end management of educational services and teaching team coordination, combining direct teaching with human resources administration.",
              bullets: [
                "Leadership and Resource Management: Coordination of a staff of trained professionals to cover demand at primary, secondary and university levels. Responsible for client acquisition and the strategic delegation of classes to keep the service covered.",
                "Technical Expertise (own classes): Advanced teaching of Mathematical Analysis, Linear Algebra and Descriptive Statistics (UBA CBC and First Year).",
                "Effective Communication: Ability to simplify and translate complex abstract concepts, adapting the method to each student's learning pace.",
              ],
              tags: ["Teaching", "Public Speaking"],
            },
            {
              period: "Jun 2023 - Nov 2026",
              title: "Personal Trainer & Wellness Coach",
              meta: "Independent professional · Buenos Aires Province, Argentina · Hybrid",
              desc: "End-to-end client portfolio management focused on strategic planning and achieving short, medium and long-term goals.",
              bullets: [
                "Data-driven planning: Design and periodization of training mesocycles, adjusting volume and intensity based on physiological response and progress analysis.",
                "Client management and retention: Personalized follow-up to maximize adherence to the plan, achieving consistent results through effective communication and continuous feedback.",
                "Results-oriented approach: Clear physical KPIs and weekly monitoring to ensure steady progress and client satisfaction.",
              ],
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
          desc: "Intensive work experience in a corporate environment with high operational standards.",
          bullets: [
            "Digital Reputation: Drove reviews on Google and the brand's app, helping improve the store's rating.",
            "Operational Management: Precise execution of standardized processes under time and efficiency metrics.",
            "Problem Solving: Handled incidents during peak demand, maintaining service quality.",
            "Teamwork: Constant coordination with the staff to meet sales targets and delivery times.",
          ],
          tags: ["Customer Experience", "Online Reputation", "Operations"],
        },
        {
          period: "Aug 2024 - Dec 2024",
          logo: "someclub",
          role: "Business Development & Sales",
          company: "SomeClub",
          type: "Argentina · Hybrid",
          preview: true,
          desc: "CRM management, funnel analysis and prospecting strategy.",
          tags: [],
          roles: [
            {
              period: "Sep 2024 - Dec 2024",
              title: "Business Development Manager",
              meta: "Full-time",
              summary: "Managed the CRM, tracked funnel conversion to optimize outbound campaigns and defined which leads to prioritize by ICP.",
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
              summary: "Prospected on Instagram, qualified B2B and B2C leads, booked meetings and closed sales, handling objections.",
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
          desc: "End-to-end sales role, combining financial advice for customers with tracking every opportunity in the CRM.",
          bullets: [
            "Managed 162 opportunities in Salesforce, from first contact to closing, with a 16.8% conversion rate.",
            "Advised clients on car models and financing plans through consultative selling and objection handling.",
          ],
          tags: ["Salesforce", "Consultative Sales", "Conversion"],
        },
        {
          period: "Aug 2023 - Dec 2023",
          logo: "apolo",
          role: "Research Assistant",
          company: "Fundación Apolo",
          type: "Internship - On-site",
          desc: "Research for public decision-making: I assessed which evidence was solid and turned it into clear, actionable conclusions.",
          bullets: [
            "Analyzed 25 sources on transparency and public policy for the ACAP program (Buenos Aires City Government) and synthesized them into 4 executive summaries used to support decision-making.",
          ],
          tags: ["Research", "Public Policy", "Executive Synthesis"],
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
          clickHint: "View full screen",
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
        title: "“Anti-Hacker” Store",
        fullIntro: true,
        desc: "At Picanthon, Picante's web security hackathon, I built an online store in Flask with 10 e-commerce features with my team, and we attacked it ourselves before anyone else could.\n\nThe gatekeeper\n• A proxy watches every visit and, on clear signs of an attack (SQL injection, XSS, trap paths like /.env, automated scans), diverts it to an identical copy of the store seeded with fake data.\n• The copy stays as evidence: fake customers, orders, and reviews, never the real database.\n\nThe defenses\n• OWASP Top 10 coverage: session-owner access control, signed cookies, parameterized queries, security headers, login rate limiting, and signature verification on the payment webhook.\n• 356 automated tests, plus a script that checks the production deployment.",
        tags: ["Python", "Flask", "SQLite", "OWASP Top 10"],
      },

      agrocow: {
        date: "Nov 2026",
        category: "Onchain hackathon · Twin Finance",
        title: "AgroCow - Computer Vision Pipeline",
        badge: "HackaTwin",
        desc: "An AI-powered computer vision pipeline: a YOLO11 model detects each cow in the video and a ByteTrack algorithm assigns it an ID and follows it frame by frame. It measures time in the feeder and water trough zones and flags behavior changes, such as isolation or immobility, that often appear before clinical signs. It doesn't diagnose: it points out which cows to check first, so the caretaker can find the ones that may be sick as early as possible and prevent bigger problems.",
        tags: ["Computer Vision", "Data Pipeline", "Product Strategy", "Prototyping"],
      },

      symbiosis: {
        date: "Apr 2026",
        category: "Flagship · On Hold",
        title: "Symbiosis AI - AI-Powered University Learning",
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
      },

      oneiric: {
        date: "July 2026",
        category: "Hackathon · 1st edition",
        badge: "SideQuest Hackathon",
        title: "OneiricAi - AI Dream Reconstruction",
        desc: "Built in just 4 hours during the first edition of the SideQuest hackathon. OneiricAi was born from a problem we all know: almost everything we dream fades within minutes of waking up, and with it we lose ideas, scenes, and memories we would love to keep.\n\nThe platform integrates AI to reconstruct your dreams in video format from the context you provide, meaning the fragments you do remember when you wake up. That information is combined with biological patterns such as heart rate and sleep cycles, measured throughout the night by wearable devices like the Apple Watch.\n\nThat merge between your story and your biological data is what makes the product unique: the generated video is not an invention, it is a reconstruction backed by what your body recorded that night. These videos can be published directly from the app on Oneiric's built-in social network or shared to platforms like TikTok and Instagram. The key difference from other social networks is that you cannot lie or fake appearances here: every video is anchored to real biological data, which eliminates superficiality. That is why we call it 'The Healthy Social Network'.",
        tags: ["GenAI Video", "Biometrics", "Product Strategy", "Hackathon"],
      },

      nexstock: {
        date: "May 2026",
        category: "Processes & Operations",
        badge: "ITBA Bootcamp",
        title: "NexStock - Multichannel Stock Sync",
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
        title: "NutriOps - Nutrition Shopping Optimizer",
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
        title: "Contact via LinkedIn",
        text: "If you prefer, I am also available here for professional inquiries and proposals.",
        cta: "View profile",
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
        messagePlaceholder: "Tell me your question or how I can help...",
        submit: "Open in {provider}",
        hint: "{provider} opens with the subject and message ready: just hit Send.",
        copyEmail: "Copy my email",
        copied: "Email copied",
        newTab: "(opens in a new tab)",
        opened: "Done: {provider} opened in a new tab.",
        subject: "Inquiry from your portfolio",
        greeting: "Hi Matías,",
        emailLine: "My email:",
        reasonLabel: "Reason (optional)",
        reasons: {
          job: {
            label: "Job",
            subject: "Portfolio · Job opportunity",
            intro: "I'm reaching out about a job opportunity.",
            placeholder: "Tell me about the role, the company, the work model (remote, on-site or hybrid) and the next steps.",
          },
          project: {
            label: "Project",
            subject: "Portfolio · Help with a project",
            intro: "I'm reaching out because I need help with a project.",
            placeholder: "Tell me what you need, what data you have and when you need it.",
          },
          event: {
            label: "Event",
            subject: "Portfolio · Event or talk invitation",
            intro: "I'm reaching out to invite you to an event or talk.",
            placeholder: "Tell me about the event or talk: the topic, the date, whether it's in person or online and what you'd like me to share or contribute.",
          },
        },
      },
    },
  },
};

export const useLanguage = createUseLanguage(translations);
