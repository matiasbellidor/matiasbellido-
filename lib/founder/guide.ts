import "server-only";
import type { FounderGuideContent, GuideExample, GuideExperience, GuideRole } from "./types";
import { SITE_URL } from "@/lib/site";

/* Guía privada «Founder LinkedIn Playbook» (es y en), en cuatro pestañas:
   la página de Bellido Asesoramientos (con qué postear), la experiencia como
   Founder, el post del TP de AE2 y el resto del perfil personal. Cada pestaña
   tiene secciones de color y cada sección, bloques. Este módulo SOLO corre en el servidor:
   con "server-only", si un componente cliente lo importa el build falla.
   /bellido-asesoramientos/founder lo manda al navegador recién después de
   verificar la cookie de sesión.
   Medidas y nombres verificados el 2026-11-26 (fuentes al final). Lo que no
   se pudo confirmar en una fuente oficial dice «verificá en LinkedIn».
   El nombre de Matías va siempre completo: Matías Rodrigo Bellido. */

/* El dominio real del deploy (antes apuntaba a portfoliobellido.vercel.app, que da 404) */
const SITE = SITE_URL;
const HUB = `${SITE}/bellido-asesoramientos`;

const SOURCES = [
  { es: "Ayuda de LinkedIn · Medidas de imágenes de las páginas", en: "LinkedIn Help · Image specifications for Pages", url: "https://www.linkedin.com/help/linkedin/answer/a563309" },
  { es: "Ayuda de LinkedIn · Portada del perfil", en: "LinkedIn Help · Profile cover image", url: "https://www.linkedin.com/help/linkedin/answer/a568217" },
  { es: "Ayuda de LinkedIn · URL pública del perfil", en: "LinkedIn Help · Public profile URL", url: "https://www.linkedin.com/help/linkedin/answer/a542685" },
  { es: "Ayuda de LinkedIn · Botón personalizado de la página", en: "LinkedIn Help · Page custom button", url: "https://www.linkedin.com/help/linkedin/answer/a5993422" },
  { es: "Ayuda de LinkedIn · Páginas de productos (Showcase)", en: "LinkedIn Help · Showcase Pages", url: "https://www.linkedin.com/help/linkedin/answer/a566168" },
  { es: "Ayuda de LinkedIn · Invitaciones para seguir una página", en: "LinkedIn Help · Invitations to follow a Page", url: "https://www.linkedin.com/help/linkedin/answer/a6202478" },
  { es: "Ayuda de LinkedIn · Fijar publicaciones", en: "LinkedIn Help · Pin posts", url: "https://www.linkedin.com/help/linkedin/answer/a547158" },
  { es: "Ayuda de LinkedIn · Destacar una publicación", en: "LinkedIn Help · Feature a post", url: "https://www.linkedin.com/help/linkedin/answer/a5944017" },
  { es: "Ayuda de LinkedIn · Publicar (límite de caracteres)", en: "LinkedIn Help · Post and share updates (character limit)", url: "https://www.linkedin.com/help/linkedin/answer/a528176" },
  { es: "Ayuda de LinkedIn · Ofrecer servicios", en: "LinkedIn Help · Offer services", url: "https://www.linkedin.com/help/linkedin/answer/a569554" },
  { es: "Ayuda de LinkedIn · Botón personalizado del perfil", en: "LinkedIn Help · Profile custom button", url: "https://www.linkedin.com/help/linkedin/answer/a1484520" },
  { es: "Ayuda de LinkedIn · Open to Work", en: "LinkedIn Help · Open to Work", url: "https://www.linkedin.com/help/linkedin/answer/a507508" },
  { es: "Ayuda de LinkedIn · Agrupación de cargos en Experiencia", en: "LinkedIn Help · Position grouping in Experience", url: "https://www.linkedin.com/help/linkedin/answer/a548226" },
  { es: "Ayuda de LinkedIn · Ordenar los cargos actuales", en: "LinkedIn Help · Reorder current positions", url: "https://www.linkedin.com/help/linkedin/answer/a786867" },
  { es: "Ayuda de LinkedIn · Sección Experiencia (aptitudes por cargo)", en: "LinkedIn Help · Experience section (skills per position)", url: "https://www.linkedin.com/help/learning/answer/a593695" },
  { es: "Ayuda de LinkedIn · Comportamiento no auténtico", en: "LinkedIn Help · Inauthentic behavior", url: "https://www.linkedin.com/help/linkedin/answer/a1425416" },
  { es: "LinkedIn Learning · Eslogan de la página (120 caracteres)", en: "LinkedIn Learning · Page tagline (120 characters)", url: "https://www.linkedin.com/learning/growing-your-business-with-linkedin-pages-22873022/creating-your-tagline" },
  { es: "LinkedIn Learning · «Acerca de» de la página (2.000 caracteres)", en: "LinkedIn Learning · Page About overview (2,000 characters)", url: "https://www.linkedin.com/learning/growing-your-business-with-linkedin-pages-22873022/about-overview-and-company-description" },
  { es: "Social Media Today · LinkedIn saca el modo creador (2024)", en: "Social Media Today · LinkedIn removes creator mode (2024)", url: "https://www.socialmediatoday.com/news/linkedins-removing-its-creator-mode-option/706585/" },
  { es: "LinkedIn · Aptitudes principales en el perfil", en: "LinkedIn · Top skills on the profile", url: "https://www.linkedin.com/pulse/new-profile-tools-spotlight-your-top-skills-projects-rohan-rajiv-2e" },
  { es: "Guía externa · Límites de titular y «Acerca de»", en: "Third-party guide · Headline and About limits", url: "https://www.linkedin.com/pulse/2023-linkedin-character-limits-eric-z-johnson" },
];

const HEADLINE_ES = "Data Analyst · Estudiante de Actuario (FCE-UBA) · Python, SQL y R · Fundador de Bellido Asesoramientos (coaching fitness y clases particulares)";
const HEADLINE_EN = "Data Analyst · Actuarial Science student (FCE-UBA) · Python, SQL and R · Founder of Bellido Asesoramientos (fitness coaching and private tutoring)";
const TAGLINE_ES = "Coaching fitness y clases particulares. Te armamos un plan a tu medida y te seguimos de cerca en cada paso.";
const TAGLINE_EN = "Fitness coaching and private tutoring. We build a plan around you and follow you closely every step of the way.";

/* Experiencia, como quedaría en el perfil: Bellido Asesoramientos con sus
   cargos agrupados (LinkedIn agrupa los de una misma empresa) y el resto, una
   entrada por empresa. Todo sale del portfolio: entrena clientes desde junio
   de 2023 (certificaciones IFBB Academy e ISSA), da clases desde abril de 2024
   (Análisis Matemático, Álgebra Lineal y Estadística Descriptiva para el CBC
   y primer año de la UBA), coordina el equipo, armó NutriOps (programación
   lineal con Excel Solver y precios de CABA por web scraping) y mide KPIs
   semanales. Números que dio Matías: +70 en total, +30 en fitness y +40 en
   clases. */
const FOUNDER_ES =
  "Fundé Bellido Asesoramientos en 2023 y la dirijo de punta a punta: coaching fitness y clases particulares 1 a 1, con un equipo de profes y entrenadores, un método propio y venta online propia. Más de 70 personas acompañadas desde entonces.\n\nMi rol, en concreto:\n• Dirección y equipo: lidero a los profes y entrenadores y asigno cada caso según el perfil de la persona y lo que necesita.\n• Oferta y precios: armé la oferta de las dos áreas (packs mensuales, planes semanales y clases sueltas) y diseñé el precio por volumen: en el pack de 20 clases, cada clase sale 29 % menos que la suelta.\n• Método: definí el proceso que sigue todo el equipo: diagnóstico inicial, plan a medida en unos 2 días, seguimiento por WhatsApp y ajuste según cómo responde cada persona.\n• Ventas: armé el canal propio, con una página por área, carrito, cobro por Mercado Pago y formulario posterior. La primera charla es gratis y funciona como puerta de entrada.\n• Gestión con datos: fijo objetivos por persona y reviso cada semana el avance y la adherencia para decidir cuándo ajustar un plan.\n• Contenido propio: creo material de estudio gratuito para la UBA (palacios de estudio) que muestra cómo trabajamos antes de que alguien contrate.";
const DATA_ES =
  "Uso los datos del negocio y de cada persona para decidir.\n• NutriOps: modelo de programación lineal (Excel Solver) que, con precios de supermercados de CABA obtenidos por web scraping, arma la compra al menor costo para cada plan de alimentación.\n• KPIs semanales de avance y adherencia, que marcan cuándo y cómo ajustar cada plan.";
const TRAINER_ES =
  "Planes de entrenamiento y alimentación a medida, virtuales o presenciales.\n• Diseño mesociclos y ajusto el volumen y la intensidad según el avance de cada semana.\n• Seguimiento por WhatsApp para sostener la constancia.\n• Más de 30 personas alcanzaron sus objetivos físicos.\nCertificaciones: IFBB Academy (Personal Trainer / Bodybuilding Instructor, Nutrición Deportiva y Cross Pro Fitness) e ISSA (Certified Personal Trainer).";
const TUTOR_ES =
  "Clases particulares 1 a 1, virtuales, de Análisis Matemático, Álgebra Lineal y Estadística Descriptiva para alumnos del CBC y de primer año de la UBA.\n• Traduzco los conceptos abstractos a pasos concretos, al ritmo de cada alumno, con material propio como los palacios de estudio.\n• Más de 40 alumnos acompañados.";
const IMPORTS_ES =
  "Fundé un servicio de importaciones minoristas bajo pedido desde Estados Unidos, sin stock: el capital no queda inmovilizado en inventario.\n• Comparo ofertas internacionales y precios locales para fijar precios competitivos.\n• Negocio con proveedores directos para evitar sobrecostos de intermediarios y coordino la logística de cada pedido.\n• Empezó en perfumería y hoy cubre cualquier categoría a pedido.";
const ARCOS_ES =
  "Atención en un entorno corporativo de altos estándares.\n• Procesos estandarizados medidos por tiempo y eficiencia.\n• Resolución de problemas en horas pico y coordinación con el equipo.";
const SOMECLUB_ES =
  "Prospección y calificación de leads para el equipo de ventas.\n• Base de leads en el CRM, siempre actualizada.\n• Análisis del funnel: tasa de respuesta y de agendamiento.\n• Comunicación B2B y B2C a partir de los puntos de dolor de cada cliente potencial.";
const FIAT_ES =
  "Ciclo de venta completo en el sector automotor, con objetivos mensuales.\n• Asesoramiento y cierre con negociación consultiva y manejo de objeciones.\n• Seguimiento de KPIs comerciales y de la satisfacción del cliente.";
const APOLO_ES =
  "Programa ACAP del Gobierno de la Ciudad de Buenos Aires, en proyectos de transparencia institucional y políticas públicas.\n• Búsqueda y síntesis de fuentes.\n• Resúmenes ejecutivos y organización de documentos.";

const FOUNDER_EN =
  "I founded Bellido Asesoramientos in 2023 and run it end to end: fitness coaching and 1-on-1 private tutoring, with a team of tutors and trainers, our own method and our own online sales channel. More than 70 people supported since then.\n\nMy role, specifically:\n• Leadership and team: I lead the tutors and trainers and assign each case based on the person's profile and needs.\n• Offer and pricing: I built the offer for both areas (monthly packs, weekly plans and single classes) and designed volume pricing: in the 20-class pack, each class costs 29% less than a single class.\n• Method: I defined the process the whole team follows: initial diagnosis, a tailored plan in about 2 days, WhatsApp follow-up and adjustments based on how each person responds.\n• Sales: I built our own channel, with a page per area, a cart, Mercado Pago checkout and a form after payment. The first conversation is free and works as the entry point.\n• Data-driven management: I set goals for each person and review progress and adherence every week to decide when to adjust a plan.\n• Own content: I create free study material for UBA students (study memory palaces) that shows how we work before anyone signs up.";
const DATA_EN =
  "I use business and client data to make decisions.\n• NutriOps: a linear programming model (Excel Solver) that uses Buenos Aires supermarket prices, collected with web scraping, to build the lowest-cost grocery list for each nutrition plan.\n• Weekly progress and adherence KPIs that decide when and how to adjust each plan.";
const TRAINER_EN =
  "Tailored training and nutrition plans, online or in person.\n• I design mesocycles and adjust volume and intensity to each week's progress.\n• Follow-up over WhatsApp to keep people consistent.\n• More than 30 people reached their physical goals.\nCertifications: IFBB Academy (Personal Trainer / Bodybuilding Instructor, Nutrición Deportiva and Cross Pro Fitness) and ISSA (Certified Personal Trainer).";
const TUTOR_EN =
  "1-on-1 online classes in Calculus, Linear Algebra and Descriptive Statistics for University of Buenos Aires (UBA) students in the CBC and first year.\n• I turn abstract concepts into concrete steps at each student's pace, with our own material such as the study memory palaces.\n• More than 40 students supported.";
const IMPORTS_EN =
  "I founded an on-demand retail import service from the United States with no inventory, so no capital sits tied up in stock.\n• I compare international offers and local prices to set competitive prices.\n• I negotiate directly with suppliers to avoid middlemen markups and coordinate the logistics of each order.\n• It started with fragrances and now covers any category on request.";
const ARCOS_EN =
  "Customer service in a high-standard corporate environment.\n• Standardized processes measured by time and efficiency.\n• Problem-solving at peak hours and coordination with the team.";
const SOMECLUB_EN =
  "Lead prospecting and qualification for the sales team.\n• Kept the lead database in the CRM up to date.\n• Funnel analysis: response and booking rates.\n• B2B and B2C outreach built on each prospect's pain points.";
const FIAT_EN =
  "Full sales cycle in the automotive sector, with monthly targets.\n• Sales advice and closing through consultative negotiation and objection handling.\n• Tracking of sales KPIs and customer satisfaction.";
const APOLO_EN =
  "City of Buenos Aires ACAP program, on institutional transparency and public policy projects.\n• Source research and synthesis.\n• Executive summaries and document organization.";

const BUDGENTS_ES =
  "Cofundé Budgents: agentes de IA que atienden el primer contacto, califican leads y agendan reuniones para PyMEs y marcas personales.\n• Diseñé la arquitectura de automatización: pasé de Make a n8n para integrar más APIs, con webhooks y Supabase.\n• Cada conversación queda registrada y ordenada en tiempo real para el seguimiento comercial.\n• Implementaciones en +3 PyMEs.";
const BUDGENTS_EN =
  "I co-founded Budgents: AI agents that handle first contact, qualify leads and book meetings for SMBs and personal brands.\n• I designed the automation architecture, moving from Make to n8n to integrate more APIs, with webhooks and Supabase.\n• Every conversation is logged and organized in real time for sales follow-up.\n• Deployed at 3+ SMBs.";

const EXPERIENCE_ES: GuideExperience = {
  note: "Así quedaría tu sección Experiencia (esquema de referencia, no es una captura de LinkedIn). Las duraciones se calculan con la fecha de hoy, como en LinkedIn.",
  current: "Actualidad",
  more: ["y {n} aptitud más", "y {n} aptitudes más"],
  units: ["año", "años", "mes", "meses"],
  markers: ["La página de la empresa", "Cargos, en este orden", "Aptitudes de cada cargo", "El resto, una entrada por empresa"],
  skillsLabel: "Aptitudes sugeridas",
  companies: [
    {
      company: "Bellido Asesoramientos",
      logo: "bellido",
      type: "Autónomo",
      place: "Buenos Aires, Argentina · Híbrido",
      roles: [
        { title: "Founder", dates: "jun. de 2023 - actualidad", start: "2023-06", description: FOUNDER_ES, skills: ["Liderazgo de equipos", "Estrategia comercial", "Pricing", "Gestión de operaciones", "Análisis de datos"] },
        { title: "Data Analyst", dates: "jun. de 2023 - actualidad", start: "2023-06", description: DATA_ES, skills: ["Análisis de datos", "Programación lineal", "Microsoft Excel", "Web scraping", "Investigación de operaciones"] },
        { title: "Personal Trainer", dates: "jun. de 2023 - actualidad", start: "2023-06", description: TRAINER_ES, skills: ["Entrenamiento personal", "Planificación del entrenamiento", "Nutrición deportiva", "Coaching"] },
        { title: "Profesor particular · Matemática y Estadística", dates: "abr. de 2024 - actualidad", start: "2024-04", description: TUTOR_ES, skills: ["Docencia", "Análisis matemático", "Álgebra lineal", "Estadística", "Comunicación"] },
      ],
    },
    {
      company: "Budgents",
      logo: "none",
      type: "[TODO: tipo de empleo]",
      place: "[TODO: ubicación]",
      roles: [{ title: "Co-Founder & Chief AI Architect", dates: "may. de 2025 - actualidad [TODO: confirmar]", start: "2025-05", description: BUDGENTS_ES, skills: ["Agentes de IA", "n8n", "LLMs", "APIs y webhooks", "Supabase"] }],
    },
    {
      company: "Bellido Importaciones",
      logo: "none",
      type: "Autónomo",
      place: "Buenos Aires, Argentina",
      roles: [{ title: "Founder & Operations Lead", dates: "mar. de 2025 - actualidad", start: "2025-03", description: IMPORTS_ES, skills: ["Negociación", "Logística", "Análisis de precios", "Comercio internacional"] }],
    },
    {
      company: "Arcos Dorados",
      logo: "arcos",
      type: "Jornada parcial",
      place: "Argentina · Presencial",
      roles: [{ title: "Customer Experience", dates: "dic. de 2024 - nov. de 2025", start: "2024-12", end: "2025-11", description: ARCOS_ES, skills: ["Operaciones", "Trabajo en equipo", "Atención al cliente"] }],
    },
    {
      company: "SomeClub",
      logo: "someclub",
      type: "Jornada parcial",
      place: "Argentina · Híbrido",
      roles: [{ title: "Gerente de Desarrollo de Negocio", dates: "ago. de 2024 - dic. de 2024", start: "2024-08", end: "2024-12", description: SOMECLUB_ES, skills: ["CRM", "Análisis de funnels", "Prospección", "Desarrollo de negocio"] }],
    },
    {
      company: "FIAT Argentina",
      logo: "fiat",
      type: "Jornada completa",
      place: "Argentina · Presencial",
      roles: [{ title: "Consultor Comercial", dates: "feb. de 2024 - ago. de 2024", start: "2024-02", end: "2024-08", description: FIAT_ES, skills: ["Negociación", "Ventas", "KPIs comerciales"] }],
    },
    {
      company: "Fundación Apolo",
      logo: "apolo",
      type: "Contrato de prácticas",
      place: "Buenos Aires, Argentina · Presencial",
      roles: [{ title: "Asistente de Investigación (Pasante)", dates: "ago. de 2023 - dic. de 2023", start: "2023-08", end: "2023-12", description: APOLO_ES, skills: ["Investigación", "Políticas públicas", "Redacción de informes"] }],
    },
  ],
};

const EXPERIENCE_EN: GuideExperience = {
  note: "How your Experience section would look (reference sketch, not a LinkedIn screenshot). Durations are calculated from today's date, like LinkedIn does.",
  current: "Present",
  more: ["and {n} more skill", "and {n} more skills"],
  units: ["yr", "yrs", "mo", "mos"],
  markers: ["The company Page", "Roles, in this order", "Skills for each role", "Everything else, one entry per company"],
  skillsLabel: "Suggested skills",
  companies: [
    {
      company: "Bellido Asesoramientos",
      logo: "bellido",
      type: "Self-employed",
      place: "Buenos Aires, Argentina · Hybrid",
      roles: [
        { title: "Founder", dates: "Jun 2023 - Present", start: "2023-06", description: FOUNDER_EN, skills: ["Team Leadership", "Sales Strategy", "Pricing Strategy", "Operations Management", "Data Analysis"] },
        { title: "Data Analyst", dates: "Jun 2023 - Present", start: "2023-06", description: DATA_EN, skills: ["Data Analysis", "Linear Programming", "Microsoft Excel", "Web Scraping", "Operations Research"] },
        { title: "Personal Trainer", dates: "Jun 2023 - Present", start: "2023-06", description: TRAINER_EN, skills: ["Personal Training", "Training Programming", "Sports Nutrition", "Coaching"] },
        { title: "Private Tutor · Math and Statistics", dates: "Apr 2024 - Present", start: "2024-04", description: TUTOR_EN, skills: ["Teaching", "Calculus", "Linear Algebra", "Statistics", "Communication"] },
      ],
    },
    {
      company: "Budgents",
      logo: "none",
      type: "[TODO: employment type]",
      place: "[TODO: location]",
      roles: [{ title: "Co-Founder & Chief AI Architect", dates: "May 2025 - Present [TODO: confirm]", start: "2025-05", description: BUDGENTS_EN, skills: ["AI Agents", "n8n", "LLMs", "APIs and Webhooks", "Supabase"] }],
    },
    {
      company: "Bellido Importaciones",
      logo: "none",
      type: "Self-employed",
      place: "Buenos Aires, Argentina",
      roles: [{ title: "Founder & Operations Lead", dates: "Mar 2025 - Present", start: "2025-03", description: IMPORTS_EN, skills: ["Negotiation", "Logistics", "Pricing Analysis", "International Trade"] }],
    },
    {
      company: "Arcos Dorados",
      logo: "arcos",
      type: "Part-time",
      place: "Argentina · On-site",
      roles: [{ title: "Customer Experience", dates: "Dec 2024 - Nov 2025", start: "2024-12", end: "2025-11", description: ARCOS_EN, skills: ["Operations", "Teamwork", "Customer Service"] }],
    },
    {
      company: "SomeClub",
      logo: "someclub",
      type: "Part-time",
      place: "Argentina · Hybrid",
      roles: [{ title: "Business Development Manager", dates: "Aug 2024 - Dec 2024", start: "2024-08", end: "2024-12", description: SOMECLUB_EN, skills: ["CRM", "Funnel Analysis", "Prospecting", "Business Development"] }],
    },
    {
      company: "FIAT Argentina",
      logo: "fiat",
      type: "Full-time",
      place: "Argentina · On-site",
      roles: [{ title: "Sales Consultant", dates: "Feb 2024 - Aug 2024", start: "2024-02", end: "2024-08", description: FIAT_EN, skills: ["Negotiation", "Sales", "Sales KPIs"] }],
    },
    {
      company: "Fundación Apolo",
      logo: "apolo",
      type: "Internship",
      place: "Buenos Aires, Argentina · On-site",
      roles: [{ title: "Research Assistant (Intern)", dates: "Aug 2023 - Dec 2023", start: "2023-08", end: "2023-12", description: APOLO_EN, skills: ["Research", "Public Policy", "Report Writing"] }],
    },
  ],
};

/* Etapa 3: solo las entradas de Founder, una por emprendimiento */
const FOUNDERS_ES: GuideExperience = {
  note: "Solo las entradas de Founder, reescritas (esquema de referencia, no es una captura de LinkedIn).",
  current: "Actualidad",
  more: ["y {n} aptitud más", "y {n} aptitudes más"],
  units: ["año", "años", "mes", "meses"],
  markers: [],
  skillsLabel: "Aptitudes sugeridas",
  copyCompanies: ["Budgents", "Bellido Importaciones"],
  companies: [
    { company: "Bellido Asesoramientos", logo: "bellido", type: "Autónomo", place: "Buenos Aires, Argentina · Híbrido", roles: [{ title: "Founder", dates: "jun. de 2023 - actualidad", start: "2023-06", description: FOUNDER_ES, skills: ["Liderazgo de equipos", "Estrategia comercial", "Pricing", "Gestión de operaciones", "Análisis de datos"] }] },
    { company: "Budgents", logo: "none", type: "[TODO: tipo de empleo]", place: "[TODO: ubicación]", roles: [{ title: "Co-Founder & Chief AI Architect", dates: "may. de 2025 - actualidad [TODO: confirmar]", start: "2025-05", description: BUDGENTS_ES, skills: ["Agentes de IA", "n8n", "LLMs", "APIs y webhooks", "Supabase"] }] },
    { company: "Bellido Importaciones", logo: "none", type: "Autónomo", place: "Buenos Aires, Argentina", roles: [{ title: "Founder & Operations Lead", dates: "mar. de 2025 - actualidad [TODO: confirmar]", start: "2025-03", description: IMPORTS_ES, skills: ["Negociación", "Logística", "Análisis de precios", "Comercio internacional"] }] },
  ],
};

const FOUNDERS_EN: GuideExperience = {
  note: "Founder entries only, rewritten (reference sketch, not a LinkedIn screenshot).",
  current: "Present",
  more: ["and {n} more skill", "and {n} more skills"],
  units: ["yr", "yrs", "mo", "mos"],
  markers: [],
  skillsLabel: "Suggested skills",
  copyCompanies: ["Budgents", "Bellido Importaciones"],
  companies: [
    { company: "Bellido Asesoramientos", logo: "bellido", type: "Self-employed", place: "Buenos Aires, Argentina · Hybrid", roles: [{ title: "Founder", dates: "Jun 2023 - Present", start: "2023-06", description: FOUNDER_EN, skills: ["Team Leadership", "Sales Strategy", "Pricing Strategy", "Operations Management", "Data Analysis"] }] },
    { company: "Budgents", logo: "none", type: "[TODO: employment type]", place: "[TODO: location]", roles: [{ title: "Co-Founder & Chief AI Architect", dates: "May 2025 - Present [TODO: confirm]", start: "2025-05", description: BUDGENTS_EN, skills: ["AI Agents", "n8n", "LLMs", "APIs and Webhooks", "Supabase"] }] },
    { company: "Bellido Importaciones", logo: "none", type: "Self-employed", place: "Buenos Aires, Argentina", roles: [{ title: "Founder & Operations Lead", dates: "Mar 2025 - Present [TODO: confirm]", start: "2025-03", description: IMPORTS_EN, skills: ["Negotiation", "Logistics", "Pricing Analysis", "International Trade"] }] },
  ],
};

/* Los cargos de Bellido Asesoramientos, en el orden del esquema: Founder, Data Analyst, Personal Trainer y Profesor particular */
const ROLES_ES = EXPERIENCE_ES.companies[0].roles;
const ROLES_EN = EXPERIENCE_EN.companies[0].roles;

/* Esquema de la pestaña de Founder: solo Bellido Asesoramientos, con sus cuatro cargos (los textos van aparte) */
const BELLIDO_ES: GuideExperience = {
  ...EXPERIENCE_ES,
  note: "Así quedaría tu sección Experiencia con Bellido Asesoramientos y sus cuatro cargos agrupados (esquema de referencia, no es una captura de LinkedIn). Las duraciones se calculan con la fecha de hoy, como en LinkedIn.",
  markers: EXPERIENCE_ES.markers.slice(0, 3),
  companies: EXPERIENCE_ES.companies.slice(0, 1),
  copyCompanies: [],
};
const BELLIDO_EN: GuideExperience = {
  ...EXPERIENCE_EN,
  note: "How your Experience section would look with Bellido Asesoramientos and its four roles grouped (reference sketch, not a LinkedIn screenshot). Durations are calculated from today's date, like LinkedIn does.",
  markers: EXPERIENCE_EN.markers.slice(0, 3),
  companies: EXPERIENCE_EN.companies.slice(0, 1),
  copyCompanies: [],
};

/* Esquema completo del perfil: los textos para copiar son solo los de las empresas que no son de Founder */
const REST_ES: GuideExperience = { ...EXPERIENCE_ES, copyCompanies: ["Arcos Dorados", "SomeClub", "FIAT Argentina", "Fundación Apolo"] };
const REST_EN: GuideExperience = { ...EXPERIENCE_EN, copyCompanies: ["Arcos Dorados", "SomeClub", "FIAT Argentina", "Fundación Apolo"] };

/* Texto de un cargo, listo para copiar, con sus aptitudes */
const roleExample = (company: string, role: GuideRole): GuideExample => ({ label: `${role.title} · ${company}`, text: role.description, limit: 2000, skills: role.skills });

export const FOUNDER_GUIDE: FounderGuideContent = {
  es: {
    title: "Founder LinkedIn Playbook",
    subtitle: "La página de Bellido Asesoramientos, tu experiencia como Founder, el post del TP de AE2 y el resto de tu perfil, con las piezas listas para descargar.",
    checked: "Medidas y nombres verificados el 26/11/2026 en la ayuda oficial de LinkedIn. Lo que dice «verificá en LinkedIn» no se pudo confirmar en una fuente oficial: chequealo en el editor antes de usarlo.",
    tabs: [
      {
        id: "empresa",
        label: "Bellido Asesoramientos LinkedIn",
        title: "LinkedIn de Bellido Asesoramientos",
        summary: "La página de la empresa, completa, y lo que se publica en ella: piezas para descargar y plan de 30 días.",
        intro: "Objetivo: que quien llega desde un post o desde tu perfil entienda en 5 segundos qué hace Bellido Asesoramientos, para quién y cómo contactarla.",
        bands: [
          {
            id: "empresa-identidad",
            tone: "blue",
            title: "Identidad de la página",
            summary: "Logo, portada, nombre, URL y eslogan.",
            reference: {
              kind: "company",
              note: "Esquema de referencia: dónde va cada cosa (no es una captura de LinkedIn).",
              name: "Bellido Asesoramientos",
              headline: TAGLINE_ES,
              meta: "Buenos Aires, Argentina",
              about: "Desde 2023 acompañamos a personas que entrenan o estudian y sienten que no avanzan…",
              button: "Contactarnos",
              markers: ["Portada", "Logo", "Eslogan", "Botón", "Acerca de"],
            },
            artworks: [
              {
                id: "portada-empresa",
                kind: "cover",
                label: "Portada de la página",
                file: "bellido-asesoramientos-portada-linkedin-1512x256.png",
                note: "Página → Editar → Portada. 1512 × 256 px, la medida de la ayuda de LinkedIn (algunas guías dicen 4200 × 700: si el editor te pide otra, seguí al editor). El logo tapa la esquina de abajo a la izquierda.",
                title: "Entrená y estudiá acompañado.",
                accent: "acompañado",
                lines: ["Coaching fitness · Clases particulares · Desde 2023"],
              },
              {
                id: "logo-empresa",
                kind: "logo",
                label: "Logo de la página",
                file: "bellido-asesoramientos-logo-linkedin-400x400.png",
                note: "400 × 400 px, como recomienda la ayuda de LinkedIn. Sale del ícono de 256 px de la web: si tenés el archivo original de la «B», exportalo desde ahí para máxima nitidez.",
              },
            ],
            blocks: [
              {
                id: "a-nombre",
                title: "Nombre, URL y sitio",
                bullets: [
                  { lead: "Nombre:", text: "«Bellido Asesoramientos», igual que el logo y la web. Sin agregados del estilo «| Coaching y clases»: las palabras clave van en el eslogan." },
                  { lead: "URL pública:", text: "linkedin.com/company/bellido-asesoramientos. Si está tomada, bellidoasesoramientos. Corta, sin años ni «oficial»." },
                  { lead: "Sitio web:", text: `${HUB}, la página que presenta la empresa y sus dos áreas.` },
                ],
              },
              {
                id: "a-imagenes",
                title: "Logo y portada",
                bullets: [
                  { lead: "Logo:", text: "el de arriba, para descargar. 400 × 400 px recomendado (mínimo 268 × 268), PNG o JPEG de hasta 3 MB. La «B» se lee a 40 px en el feed; el logotipo completo, no." },
                  { lead: "Portada:", text: "la de arriba, para descargar. 1512 × 256 px recomendado según la ayuda de LinkedIn, PNG o JPEG de hasta 3 MB. Mirá la vista previa en el celular, donde se recorta (verificá en LinkedIn cuánto)." },
                ],
              },
              {
                id: "a-eslogan",
                title: "Eslogan",
                intro: "Hasta 120 caracteres. Qué hacen + cómo. Es lo que se ve debajo del nombre en búsquedas y menciones.",
                examples: [{ label: "Eslogan", limit: 120, text: TAGLINE_ES }],
              },
            ],
          },
          {
            id: "empresa-textos",
            tone: "violet",
            title: "Textos y datos",
            summary: "«Acerca de», datos de la empresa y botón.",
            blocks: [
              {
                id: "a-acerca",
                title: "«Acerca de»: problema → acompañamiento → prueba → CTA",
                intro: "Hasta 2.000 caracteres. Las primeras líneas son las que más se leen: arrancá por el problema de quien entra, no por la historia de la empresa.",
                examples: [
                  {
                    label: "«Acerca de» de la página",
                    limit: 2000,
                    text:
                      "¿Entrenás y no ves progreso? ¿Estudiás y la materia no te cierra? Mucha gente le pone ganas, pero sola, sin un plan, se estanca.\n\nBellido Asesoramientos nació en 2023 para resolver eso. Somos un equipo que acompaña a cada persona con un plan a su medida y seguimiento de cerca en cada paso. Desde entonces acompañamos a más de 70 personas.\n\n• Coaching fitness: entrenamiento y alimentación personalizados, con seguimiento por WhatsApp. Virtual o presencial.\n• Clases particulares: virtuales 1 a 1, de nivel primario, secundario y universitario, con temario y consultas las 24 h.\n\nFundada por Matías Rodrigo Bellido. Escribinos por WhatsApp o entrá a la web: la primera charla es gratis.",
                  },
                ],
              },
              {
                id: "a-datos",
                title: "Industria, tamaño, tipo y especialidades",
                bullets: [
                  { lead: "Industria:", text: "se elige una sola. Poné la del área que más factura: si es fitness, la de servicios de bienestar y actividad física; si son las clases, la de educación (verificá en LinkedIn el nombre exacto en el desplegable)." },
                  { lead: "Tamaño:", text: "la franja real contando al equipo (probablemente 2-10). Inflarla se nota apenas alguien mira quién trabaja ahí." },
                  { lead: "Tipo de empresa:", text: "la opción de empresa propia o unipersonal (verificá en LinkedIn las opciones)." },
                  { lead: "Especialidades:", text: "el máximo cambia según la fuente (verificá en LinkedIn). En este orden: coaching fitness, entrenamiento de fuerza, planificación por mesociclos, clases particulares, matemática, estadística, economía y programación con Python y SQL." },
                ],
              },
              {
                id: "a-boton",
                title: "Botón personalizado",
                bullets: [
                  "Opciones según la ayuda de LinkedIn: Visit website, Contact us, Learn more, Sign up, Register, Visit service page, Give, Volunteer, Request demo y Buy now (en la interfaz en español cambian los nombres).",
                  { lead: "Recomendado:", text: "«Contact us» con el link de WhatsApp y un mensaje armado (wa.me/5491168300606), o «Visit website» a la web si preferís que primero lean." },
                  { lead: "Importante:", text: "sin la suscripción Premium Company Page el botón aparece recién cuando el visitante toca «Más». No pagues por eso al principio: el CTA fuerte va en el post fijado." },
                ],
              },
            ],
          },
          {
            id: "empresa-cuidados",
            tone: "rose",
            title: "Productos y errores a evitar",
            summary: "Páginas de productos (Showcase) y qué no hacer.",
            blocks: [
              {
                id: "a-showcase",
                title: "Páginas de productos (Showcase): ¿una por área?",
                bullets: [
                  "Se pueden crear hasta 25 por página principal, y cada una pertenece a una sola página.",
                  { lead: "Cuándo valen la pena:", text: "cuando cada área tiene público propio y pueden sostener al menos 1 publicación por semana en cada una durante 2 meses. Antes de eso, dividen a los pocos seguidores que tienen." },
                  { lead: "Hoy:", text: "una sola página y las piezas de «Qué postear». Vuelvan a pensarlo cuando las dos áreas publiquen con ritmo." },
                ],
              },
              {
                id: "a-no",
                title: "Qué NO hacer en la página",
                bullets: [
                  "Dejarla vacía o a medias: sin logo, portada o «Acerca de» parece abandonada.",
                  "Usar otro logo, otros colores u otro nombre que en la web.",
                  "Comprar seguidores o sumarse a grupos para likearse entre todos: LinkedIn pide no ponerse de acuerdo para likear o compartir, prohíbe perfiles falsos y bots, y puede limitar el alcance o restringir la cuenta.",
                  "Publicar fotos, nombres o datos de clientes y alumnos sin permiso por escrito (con menores, siempre con autorización de un adulto responsable).",
                ],
              },
            ],
          },
          {
            id: "empresa-postear",
            tone: "gold",
            title: "Qué postear",
            summary: "Seis piezas para descargar, con su texto, y el ritmo de publicación.",
            intro: "Las piezas usan la identidad de la web: negro, cian y dorado, la «B» y el logotipo. Cada una trae el texto para publicar: descargala, copiá el texto y publicala desde la página de la empresa (y compartila desde tu perfil).",
            artworks: [
              {
                id: "post-lanzamiento",
                kind: "post",
                layout: "hero",
                label: "1 · Lanzamiento (para fijar)",
                file: "bellido-post-01-lanzamiento-1080x1080.png",
                kicker: "Bellido Asesoramientos",
                title: "Entrená y estudiá acompañado.",
                accent: "acompañado",
                lines: ["Coaching fitness y clases particulares.", "Desde 2023 · +70 personas acompañadas"],
                caption:
                  "Bellido Asesoramientos ya está en LinkedIn.\n\nDesde 2023 acompañamos a personas que entrenan o estudian y sienten que no avanzan. Ya son más de 70.\n\nTrabajamos en dos áreas con un mismo método:\n• Coaching fitness: entrenamiento y alimentación personalizados, virtual o presencial.\n• Clases particulares: virtuales 1 a 1, de nivel primario, secundario y universitario.\n\nTe armamos un plan a tu medida y te seguimos de cerca en cada paso. La primera charla es gratis: escribinos.",
              },
              {
                id: "post-metodo",
                kind: "post",
                layout: "steps",
                label: "2 · El método",
                file: "bellido-post-02-metodo-1080x1080.png",
                kicker: "Método",
                title: "Cómo te acompañamos",
                lines: ["Diagnóstico", "Plan a medida", "Seguimiento", "Ajuste y avance"],
                caption:
                  "Cómo te acompañamos, en el gimnasio y en el estudio:\n\n1. Diagnóstico: vemos desde dónde arrancás.\n2. Plan a medida: en unos 2 días tenés tu plan.\n3. Seguimiento: te acompañamos por WhatsApp.\n4. Ajuste y avance: ajustamos según cómo respondés.\n\nNo es una rutina o una clase y listo: es un proceso con alguien al lado.",
              },
              {
                id: "post-servicios",
                kind: "post",
                layout: "services",
                label: "3 · Los servicios",
                file: "bellido-post-03-servicios-1080x1080.png",
                kicker: "Servicios",
                title: "Lo que ofrecemos",
                lines: [
                  "Coaching fitness|Entrenamiento y alimentación personalizados. Virtual o presencial.",
                  "Clases particulares|Virtuales 1 a 1, de nivel primario, secundario y universitario.",
                ],
                caption:
                  "Lo que ofrecemos en Bellido Asesoramientos:\n\n• Coaching fitness: packs con sesiones guiadas, planes online para entrenar por tu cuenta y entrenamiento presencial 1 a 1.\n• Clases particulares: packs de 10, 15 o 20 clases por mes, planes con una clase por semana y clases sueltas.\n\nEn las dos áreas, lo mismo: un plan a tu medida y seguimiento de cerca. Planes y precios en la web.",
              },
              {
                id: "post-pilar-metodo",
                kind: "post",
                layout: "quote",
                label: "4 · Pilar «Método»",
                file: "bellido-post-04-mesociclo-temario-1080x1080.png",
                kicker: "Método",
                title: "Qué tienen en común un mesociclo y un temario",
                lines: ["Los dos ordenan el progreso por etapas y se ajustan con lo que vemos en cada una."],
                caption:
                  "Qué tienen en común un mesociclo y un temario.\n\nUn mesociclo divide el entrenamiento en bloques y ajusta las cargas según cómo responde el cuerpo. Un temario ordena los temas para que lo nuevo se apoye en lo que ya está firme.\n\nLos dos hacen lo mismo: ordenan el progreso por etapas y se ajustan con lo que vemos. Por eso en Bellido Asesoramientos usamos el mismo método para entrenar y para estudiar.",
              },
              {
                id: "post-detras",
                kind: "post",
                layout: "quote",
                label: "5 · Pilar «Detrás de escena»",
                file: "bellido-post-05-plan-en-2-dias-1080x1080.png",
                kicker: "Detrás de escena",
                title: "Así armamos tu plan en unos 2 días",
                lines: ["Formulario → diagnóstico → plan a tu medida."],
                caption:
                  "Así armamos tu plan en unos 2 días:\n\n1. Completás un formulario corto con tu objetivo, tu situación y tus horarios.\n2. Vemos desde dónde arrancás: tu estado físico, o el tema exacto en el que te trabaste.\n3. Te mandamos tu plan: rutina y alimentación, o el temario de clases en orden.\n\nDespués empieza lo más importante: el seguimiento.",
              },
              {
                id: "post-resultados",
                kind: "post",
                layout: "stat",
                label: "6 · Pilar «Resultados»",
                file: "bellido-post-06-70-personas-1080x1080.png",
                kicker: "Resultados",
                title: "+70",
                lines: ["personas acompañadas desde 2023"],
                caption:
                  "Más de 70 personas acompañadas desde 2023.\n\nDetrás de ese número hay planes de entrenamiento, temarios, mensajes después de cada entrenamiento y consultas a cualquier hora.\n\nGracias a cada persona que confió en Bellido Asesoramientos. Seguimos.",
              },
            ],
            blocks: [
              {
                id: "c-pilares",
                title: "Pilares de contenido que unen las dos áreas",
                bullets: [
                  { lead: "Método:", text: "el mismo ciclo en el gimnasio y en el estudio: diagnóstico, plan, seguimiento y ajuste (piezas 2 y 4)." },
                  { lead: "Detrás de escena:", text: "cómo se arma un plan o un temario y cómo es el seguimiento por WhatsApp (pieza 5)." },
                  { lead: "Resultados con permiso:", text: "el progreso de un cliente con su consentimiento por escrito, o dudas típicas de alumnos resueltas, sin nombres (pieza 6)." },
                  { lead: "Servicios:", text: "qué ofrecen y cómo empezar, una vez por mes como mucho (pieza 3)." },
                ],
              },
              {
                id: "c-ritmo",
                title: "Ritmo",
                bullets: [
                  { lead: "Página de la empresa:", text: "2 publicaciones por semana, siempre los mismos días." },
                  { lead: "Tu perfil:", text: "compartí cada publicación de la empresa con 2 o 3 líneas tuyas, y sumá algo propio de datos o de la carrera una vez por semana." },
                  "Cada publicación admite hasta 3.000 caracteres; para algo más largo, un artículo. No hace falta usarlos: lo que se ve antes de «ver más» tiene que enganchar solo.",
                ],
              },
              {
                id: "c-fijada",
                title: "Publicación fijada y destacadas",
                bullets: [
                  "Se fija una sola publicación arriba de todo y se destacan hasta 3 en la sección Destacados de la pestaña Inicio (las destaca un superadministrador). Fijar una publicación no la suma sola a Destacados.",
                  { lead: "Fijada:", text: "la pieza 1, el lanzamiento." },
                  { lead: "Destacadas:", text: "el lanzamiento, el método (pieza 2) y un resultado real con permiso." },
                ],
              },
            ],
          },
          {
            id: "empresa-lanzamiento",
            tone: "emerald",
            title: "Lanzamiento en 30 días",
            summary: "Qué hacer cada semana y las reglas para sostenerlo.",
            blocks: [
              {
                id: "c-lanzamiento",
                title: "Lanzamiento en 30 días",
                intro: "Primeros seguidores sin spam: inviten solo a quien tiene relación con fitness, educación o la UBA, y que tu perfil haga el resto.",
                weeks: [
                  {
                    title: "Días 1 a 7 · Página completa",
                    items: [
                      "Nombre, URL, sitio, industria, tamaño, tipo, logo, portada, eslogan, «Acerca de», especialidades y botón.",
                      "Vinculá tus cargos de Bellido Asesoramientos a la página de la empresa (pestaña «Experiencia como Founder de Bellido Asesoramientos», sección «Cómo cargarlo, paso a paso»).",
                      "Publicá la pieza 1 desde la página y fijala.",
                      "Compartila desde tu perfil con 2 o 3 líneas tuyas: por qué la fundaste.",
                    ],
                  },
                  {
                    title: "Días 8 a 14 · Primeros seguidores",
                    items: [
                      "Invitá contactos relevantes con los créditos de la página: son mensuales, los comparten los administradores, vuelven si alguien acepta y se renuevan el 1.º de cada mes.",
                      "Pedile al equipo que agregue la página en su experiencia.",
                      "Mandales el link a los clientes y alumnos actuales: ya conocen la empresa.",
                      "Publicá las piezas 2 y 4.",
                    ],
                  },
                  {
                    title: "Días 15 a 21 · Ritmo",
                    items: ["Publicá las piezas 3 y 5.", "Respondé todos los comentarios en el día.", "Sumá el link de la página de LinkedIn al pie de la web (hub, /fitness y /educativo)."],
                  },
                  {
                    title: "Días 22 a 30 · Medir y ajustar",
                    items: [
                      "Publicá la pieza 6 y elegí las 3 destacadas.",
                      "Mirá las estadísticas de la página (visitantes, seguidores, clics del botón) y quedate con los pilares que mejor rindieron.",
                      "Pedí un testimonio escrito real a un cliente y a un alumno.",
                    ],
                  },
                ],
              },
              {
                id: "c-consistencia",
                title: "Reglas de consistencia",
                bullets: [
                  { lead: "Visual:", text: "negro #050505, cian #00E5FF y dorado #C9A961; títulos en Plus Jakarta Sans y texto en Inter; la «B» como sello. Todas las piezas salen de la misma plantilla." },
                  { lead: "Tono:", text: "voseo, en voz de equipo («acompañamos», «te armamos»), directo y con datos reales. Nada de «resultados garantizados» ni números que no se puedan mostrar." },
                  { lead: "Nombre:", text: "siempre «Bellido Asesoramientos», igual en la web, LinkedIn y WhatsApp. El tuyo, siempre completo: Matías Rodrigo Bellido." },
                  "Publicar solo promociones cansa: cada post tiene que servirle a alguien aunque no compre.",
                ],
              },
            ],
          },
        ],
      },
      {
        id: "experiencia",
        label: "Experiencia como Founder de Bellido Asesoramientos",
        title: "Tu experiencia como Founder de Bellido Asesoramientos",
        summary: "Qué hacés y cuál es tu rol, con el texto listo para copiar, cómo queda en el perfil y cómo cargar cada cargo.",
        intro: "Objetivo: que en 10 segundos un recruiter entienda qué es la empresa, qué dirigís vos y con qué resultados, y que un cliente vea que detrás hay un equipo y un método.",
        bands: [
          {
            id: "experiencia-rol",
            tone: "gold",
            title: "Tu rol, en detalle",
            summary: "El texto del cargo Founder, cómo defender cada punto y qué datos lo mejorarían.",
            intro: "La primera línea es la que se ve antes de «…ver más». Las viñetas cuentan, área por área, qué hiciste.",
            blocks: [
              {
                id: "x-texto",
                title: "Descripción del cargo Founder",
                intro: "Lista para pegar en Experiencia → Founder → Descripción (hasta 2.000 caracteres). Lo que se ve antes de «…ver más» es el primer párrafo: dice qué es la empresa, qué hacés vos y cuántas personas acompañaron.",
                examples: [
                  roleExample("Bellido Asesoramientos", ROLES_ES[0]),
                ],
              },
              {
                id: "x-defender",
                title: "Cómo defender cada punto en una entrevista",
                intro: "Cada viñeta del texto tiene un respaldo concreto. Tenelo a mano: un recruiter suele pedir un ejemplo de cada afirmación.",
                bullets: [
                  {
                    lead: "Equipo:",
                    text: "tené claro cuántas personas lo integran hoy, qué hace cada una y con qué criterio asignás un caso (perfil de la persona y necesidad). [TODO: cantidad de personas del equipo]",
                  },
                  {
                    lead: "Oferta y precios:",
                    text: "la cuenta sale de la web: 390.000 ÷ 20 clases = 19.500 por clase, contra 27.330 de la clase suelta, o sea 29 % menos (precios de hoy en /educativo; si cambian, corregí el número).",
                  },
                  {
                    lead: "Método:",
                    text: "los cuatro pasos están publicados en las dos páginas (diagnóstico, plan a medida, seguimiento y ajuste); el «unos 2 días» es el plazo que prometés ahí.",
                  },
                  {
                    lead: "Ventas:",
                    text: "el recorrido se puede mostrar en vivo: página de cada área, carrito, pago por Mercado Pago y formulario posterior (/fitness y /educativo).",
                  },
                  {
                    lead: "Gestión con datos:",
                    text: "elegí un caso concreto: qué mirás cada semana (avance y adherencia), dónde lo registrás y qué decisión tomaste con eso. [TODO: un ejemplo real]",
                  },
                  {
                    lead: "Resultados:",
                    text: "el +70 es el total de personas acompañadas desde 2023, entre fitness y clases. Prepará la respuesta a «¿cuántas siguen hoy?». [TODO: el dato real, si lo tenés]",
                  },
                  {
                    lead: "Contenido propio:",
                    text: "los palacios de estudio están publicados y se abren desde /educativo.",
                  },
                ],
              },
              {
                id: "x-completar",
                title: "Datos que mejorarían el texto [TODO]",
                intro: "Si tenés estos datos, sumalos al texto; si no, dejalo como está. No hace falta inventar nada: una viñeta sin número igual es concreta.",
                bullets: [
                  {
                    lead: "Tamaño del equipo:",
                    text: "«lidero un equipo de [N] profes y entrenadores» dice más que «un equipo».",
                  },
                  {
                    lead: "Clientes activos hoy:",
                    text: "o cuánto dura en promedio un cliente, si lo registrás.",
                  },
                  {
                    lead: "Un resultado verificable:",
                    text: "aprobados en una materia, objetivos físicos alcanzados o renovaciones, con la cifra real.",
                  },
                  {
                    lead: "Una mejora medida:",
                    text: "algo que cambió desde que llevás KPIs semanales (por ejemplo, menos abandonos), solo si tenés el dato.",
                  },
                ],
              },
            ],
          },
          {
            id: "experiencia-esquema",
            tone: "blue",
            title: "Así queda en tu perfil",
            summary: "Bellido Asesoramientos una sola vez, con los cuatro cargos adentro.",
            blocks: [
              {
                id: "x-esquema",
                title: "Esquema de la sección Experiencia",
                intro: "Arriba, Bellido Asesoramientos una sola vez, con sus cargos adentro, como en el ejemplo de Floop: Founder (liderazgo y manejo de la empresa), Data Analyst, Personal Trainer y Profesor particular.",
                experience: BELLIDO_ES,
              },
            ],
          },
          {
            id: "experiencia-pasos",
            tone: "emerald",
            title: "Cómo cargarlo, paso a paso",
            summary: "Empresa, cargos, fechas, orden y qué hacer con la UBA.",
            blocks: [
              {
                id: "x-pasos",
                title: "Los cuatro cargos de la empresa",
                bullets: [
                  {
                    lead: "Cómo cargarlo:",
                    text: "en tu perfil, en Experiencia, tocá «+» y agregá un cargo; repetilo una vez por cargo. En «Empresa» escribí «Bellido Asesoramientos» y elegí la página del desplegable en los cuatro: LinkedIn agrupa los cargos de la misma empresa y muestra el logo una sola vez. Si la escribís a mano, no se agrupan.",
                  },
                  {
                    lead: "En los cuatro:",
                    text: "tipo de empleo Autónomo, Buenos Aires (Argentina), híbrido, y marcá que es tu cargo actual.",
                  },
                  {
                    lead: "Data Analyst:",
                    text: "lo sumé yo: es el trabajo con datos que ya hacés en la empresa (NutriOps y los KPIs de seguimiento), y en las búsquedas de los recruiters el cargo actual pesa, así que te encuentran cuando filtran «Data Analyst». Si no lo querés, sacalo y el resto queda igual.",
                  },
                  {
                    lead: "Fechas:",
                    text: "Founder, Data Analyst y Personal Trainer desde junio de 2023, y Profesor particular desde abril de 2024, como en tu portfolio. Ojo: el proyecto del portfolio dice que lo académico arrancó en junio de 2023. Elegí una fecha y usala igual en LinkedIn, en el portfolio y en el CV. [TODO: confirmar la fecha]",
                  },
                  {
                    lead: "Orden:",
                    text: "LinkedIn ordena por fecha y, dentro de Bellido Asesoramientos, pondría arriba a Profesor particular (empezó en 2024). Como son cargos actuales, se pueden reordenar: en Experiencia, tocá el lápiz y después el ícono de ordenar, y dejalos como en el esquema: Founder, Data Analyst, Personal Trainer y Profesor particular (verificá en LinkedIn). El de arriba es el que aparece como cargo actual en tu presentación.",
                  },
                  {
                    lead: "Aptitudes:",
                    text: "cada cargo lleva las suyas (están debajo de cada texto). LinkedIn te propone el nombre exacto mientras escribís.",
                  },
                  {
                    lead: "La UBA:",
                    text: "si das clases particulares a alumnos de la UBA, la UBA no va como empresa: LinkedIn mostraría que trabajás ahí. Va dentro de Bellido Asesoramientos y la UBA se nombra en la descripción, como en el ejemplo. Solo si te contrató la UBA (por ejemplo, como ayudante de cátedra) va como una entrada aparte, con la UBA como empresa.",
                  },
                  {
                    lead: "En el portfolio:",
                    text: "hoy figuran «Personal Trainer & Wellness Coach» y «Tutor Académico Particular» como Freelance - Autónomo. Para que coincida con LinkedIn, pasan a ser cargos de Bellido Asesoramientos, con Founder arriba.",
                  },
                ],
              },
            ],
          },
          {
            id: "experiencia-cargos",
            tone: "violet",
            title: "Los otros tres cargos",
            summary: "Data Analyst, Personal Trainer y Profesor particular, con su texto y aptitudes.",
            blocks: [
              {
                id: "x-data",
                title: "Data Analyst (opcional)",
                intro: "Si lo sumás, sacá del Founder la viñeta «Gestión con datos» para no repetirla.",
                examples: [
                  roleExample("Bellido Asesoramientos", ROLES_ES[1]),
                ],
              },
              {
                id: "x-trainer",
                title: "Personal Trainer",
                examples: [
                  roleExample("Bellido Asesoramientos", ROLES_ES[2]),
                ],
              },
              {
                id: "x-tutor",
                title: "Profesor particular · Matemática y Estadística",
                intro: "La UBA se nombra acá, en la descripción: no va como empresa.",
                examples: [
                  roleExample("Bellido Asesoramientos", ROLES_ES[3]),
                ],
              },
            ],
          },
          {
            id: "experiencia-otros",
            tone: "rose",
            title: "Los otros emprendimientos",
            summary: "Budgents y Bellido Importaciones: una entrada por empresa.",
            blocks: [
              {
                id: "b-founder",
                title: "Una entrada por emprendimiento",
                intro: "Solo las entradas de Founder, reescritas para roles de Research, Strategy y Data: verbo de acción, qué, cómo y un resultado que se pueda comprobar. Lo demás del perfil queda como está.",
                bullets: [
                  { lead: "Decisión:", text: "una entrada por emprendimiento. LinkedIn agrupa por empresa, cada uno tiene fechas y rol propios (en Budgents sos cofundador) y una sola entrada mezclaría un producto de IA con dos negocios de servicios sin el logo de ninguno." },
                  { lead: "Orden:", text: "Bellido Asesoramientos arriba (es la más larga y tiene equipo). LinkedIn ordena los cargos actuales por fecha y pondría primero a Budgents: se corrige con el ícono de ordenar (verificá en LinkedIn)." },
                  { lead: "Para completar:", text: "en Budgents, tipo de empleo, ubicación y si sigue activo; en Bellido Importaciones, si sigue activa. Está marcado con [TODO] en el esquema." },
                  { lead: "Con el cargo Data Analyst:", text: "si lo sumás dentro de Bellido Asesoramientos (sección «Cómo cargarlo, paso a paso»), sacá del Founder la viñeta «Gestión con datos» para no repetirla." },
                ],
                experience: FOUNDERS_ES,
              },
            ],
          },
        ],
      },
      {
        id: "post-ae2",
        label: "Post para el TP AE2",
        title: "POST LINKEDIN DEL TP AE2",
        summary: "Tres ganchos, el post final en primera persona y el prompt para regenerarlo con /humanizer.",
        intro: "Post sobre el trabajo práctico de Análisis Estadístico II, en primera persona y con palabras de todos los días. Todos los datos salen del repo matiasbellidor/trabajo_practico_AE2 (README y conclusión); el marco es el PBI real del INDEC mensualizado, no el EMAE.",
        bands: [
          {
            id: "post-ae2-ganchos",
            tone: "gold",
            title: "Tres ganchos",
            summary: "Las primeras líneas, las que se ven antes de «ver más».",
            intro: "LinkedIn muestra solo las primeras líneas antes de «ver más» (verificá en LinkedIn cuántas): el gancho decide si alguien abre el post. El 1 es el que usa el post final.",
            blocks: [
              {
                id: "p-ganchos",
                title: "Elegí el gancho",
                examples: [
                  {
                    label: "Gancho 1 · el del post final",
                    text: "La semana pasada defendí mi trabajo práctico de AE2. Con regresión, ANOVA y otras pruebas estadísticas buscamos si el PBI argentino se mueve junto con el bono AL30D.",
                  },
                  {
                    label: "Gancho 2 · el p-valor que no tomamos",
                    text: "Tuvimos un p = 0,0142 que parecía un hallazgo y no lo tomamos como resultado: eran 19 datos y la conclusión se invertía al sacar un solo trimestre.",
                  },
                  {
                    label: "Gancho 3 · decidir antes de mirar",
                    text: "Escribimos todas las decisiones del análisis antes de calcular el primer p-valor. Después, 56 meses de datos no mostraron relación entre el PBI y el bono AL30D.",
                  },
                ],
              },
            ],
          },
          {
            id: "post-ae2-final",
            tone: "blue",
            title: "El post final",
            summary: "En primera persona, con palabras de todos los días y un solo link.",
            blocks: [
              {
                id: "p-final",
                title: "Post listo para copiar",
                intro: "Hasta 1.800 caracteres (el límite de LinkedIn son 3.000: no hace falta usarlos). Reemplazá [TAGUEAR EQUIPO] antes de publicar.",
                bullets: [
                  {
                    lead: "Cómo está armado:",
                    text: "tu frase de arranque, la pregunta, las pruebas, el resultado, una lección y el link.",
                  },
                  {
                    lead: "Cómo se lee el resultado:",
                    text: "dice «no encontramos evidencia», y no «la relación no existe»: un p-valor alto no prueba que sea cero. Si lo cambiás, mantené esa diferencia.",
                  },
                ],
                examples: [
                  {
                    label: "Post final",
                    limit: 1800,
                    text: "La semana pasada defendí mi trabajo práctico de AE2. Con regresión, ANOVA y otras pruebas estadísticas buscamos si el PBI argentino se mueve junto con el bono AL30D.\n\nAE2 es Análisis Estadístico II, de la FCE-UBA, y lo hicimos en grupo. La pregunta: cuando la economía crece, ¿sube el AL30D, el bono del Estado en dólares que vence en 2030? Tomamos 56 meses de datos, de octubre de 2021 a mayo de 2026, y comparamos la variación mensual del PBI real con la del bono.\n\nProbamos la relación con regresión simple y múltiple, ANOVA y diferencia de medias. Cada una la programamos en Python desde su fórmula y la verificamos contra scipy y statsmodels. Las decisiones del análisis quedaron escritas antes de calcular el primer p-valor.\n\nEl resultado: con estos datos no encontramos evidencia de que el PBI y el bono se muevan juntos (p = 0,994). Un p-valor así no prueba que la relación sea cero, pero el intervalo de confianza la acota: aun en su extremo, un movimiento típico del PBI explicaría unos 3,4 puntos de los 12,5 que se mueve el bono por mes.\n\nLo que más me llevo: con la muestra trimestral (19 datos) apareció un p = 0,0142 que parecía un hallazgo. Al sacar un solo trimestre, la conclusión se invertía. Con pocos datos, un p-valor chico no alcanza.\n\nCódigo, datos y presentación: https://matiasbellidor.github.io/trabajo_practico_AE2/\n\nGracias al equipo: [TAGUEAR EQUIPO]. Si trabajás con datos del mercado argentino, me interesa saber cómo lo hubieras encarado.\n\n#Estadística #DataAnalysis #CienciasActuariales #FCEUBA #Python",
                  },
                ],
              },
            ],
          },
          {
            id: "post-ae2-prompt",
            tone: "violet",
            title: "Prompt para /humanizer",
            summary: "Para regenerar el post con otro enfoque sin perder los datos.",
            blocks: [
              {
                id: "p-prompt",
                title: "Prompt listo para pegar",
                intro: "Pegalo en Claude Code con la skill /humanizer. Trae todos los datos del repo: la skill reescribe la voz y no inventa cifras. Está en primera persona del singular y con tu frase de arranque.",
                examples: [
                  {
                    label: "Prompt para /humanizer",
                    text: "/humanizer\n\nEscribí un post de LinkedIn en español rioplatense (voseo), en primera persona del singular, sobre el trabajo práctico de Análisis Estadístico II (AE2) que defendí la semana pasada. Usá solo estos datos; no agregues cifras, resultados ni nombres:\n\n- Materia: Análisis Estadístico II, FCE-UBA, cátedra Tito Lasanta, segundo cuatrimestre de 2026. Trabajo grupal (Grupo 1), defendido la semana pasada.\n- Pregunta: ¿la variación mensual del PBI real argentino se asocia con la variación del AL30D (bono del Estado en dólares que vence en 2030)?\n- Datos: precio diario del AL30D (Data912) y PBI trimestral del INDEC a precios de 2004, desestacionalizado con STL y llevado a mensual con un spline cúbico. 56 meses, de octubre de 2021 a mayo de 2026.\n- Método: regresión lineal simple como prueba principal (H0: β1 = 0, α = 0,05), más regresión múltiple, ANOVA, diferencia de medias, estimador, intervalo de confianza y bondad de ajuste. Cada herramienta programada en Python desde su fórmula y verificada contra scipy y statsmodels. Las decisiones de método se fijaron en config.yaml antes de calcular cualquier p-valor.\n- Resultado: β1 = 0,0154, IC 95 % [−4,0639 ; 4,0948], p = 0,9940: no se rechaza H0. Con el PBI del mes siguiente, p = 0,3573. Diferencia de medias, p = 0,9610.\n- Tamaño acotado: aun en el extremo del IC, un desvío estándar del PBI (0,84 pp) se asociaría con unos 3,4 pp de variación del bono, que se mueve típicamente 12,5 pp por mes.\n- Excepción: con datos trimestrales sin interpolar (n = 19), β1 = −4,5407 y p = 0,0142, con el signo opuesto. No se tomó como resultado: son menos de 50 observaciones y sin 2024Q1 la decisión se invierte.\n- Link (uno solo): https://matiasbellidor.github.io/trabajo_practico_AE2/\n\nInstrucciones:\n- Objetivo: mostrar el trabajo y que se entienda sin saber estadística.\n- Voz: la mía, la de un estudiante de Actuario que cuenta lo que hizo con palabras de todos los días. Arrancá como arrancaría yo: «La semana pasada defendí mi trabajo práctico de AE2…». Frases cortas; si usás un término técnico (p-valor, ANOVA), que se entienda por el contexto. Aclarando que el trabajo fue en grupo.\n- Contá la pregunta, qué pruebas estadísticas usamos (regresión, ANOVA, diferencia de medias), qué encontramos y una lección.\n- Escribí 3 variantes de gancho (las primeras 2 líneas, visibles antes de «ver más») y elegí una.\n- Máximo 1.800 caracteres, párrafos cortos y un solo link.\n- CTA suave, de 3 a 5 hashtags y el marcador [TAGUEAR EQUIPO].\n- Pasada de humanizer: sin contrastes «no X sino Y», sin cierres de una línea, sin tríadas forzadas, sin palabras de relleno típicas de IA, sin abuso de guiones y sin afirmaciones infladas.",
                  },
                ],
              },
            ],
          },
          {
            id: "post-ae2-publicar",
            tone: "emerald",
            title: "Antes de publicar",
            summary: "Equipo, link y datos a chequear.",
            blocks: [
              {
                id: "p-publicar",
                title: "Antes de publicar",
                bullets: [
                  {
                    lead: "Taguear al equipo:",
                    text: "reemplazá [TAGUEAR EQUIPO] por las menciones del grupo (María Victoria Acebedo, Melina Antonella Escalante, Luka Santino Orpianesi y Manuel Rodriguez figuran en el README) y publicalo desde tu perfil.",
                  },
                  {
                    lead: "Desde tu perfil:",
                    text: "es un trabajo tuyo y de tu grupo, no de Bellido Asesoramientos.",
                  },
                  {
                    lead: "Link:",
                    text: "uno solo, el de la presentación en GitHub Pages. Abrilo antes de publicar para confirmar que carga.",
                  },
                  {
                    lead: "Datos:",
                    text: "todo sale del README y la conclusión del repo matiasbellidor/trabajo_practico_AE2: 56 meses (de octubre de 2021 a mayo de 2026), p = 0,994 y p = 0,0142 en la muestra trimestral de 19 datos. Si cambiás una cifra, volvé al repo.",
                  },
                  {
                    lead: "Marco:",
                    text: "es el PBI real del INDEC llevado a mensual, no el EMAE.",
                  },
                  {
                    lead: "Después:",
                    text: "respondé los comentarios en el día.",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "perfil",
        label: "Perfil personal",
        title: "Tu perfil personal de LinkedIn",
        summary: "Titular, «Acerca de», Destacados, URL, recomendaciones y el resto de tu experiencia.",
        intro: "Objetivo: que un recruiter vea en 5 segundos a un Data Analyst con criterio cuantitativo que además fundó una empresa real, y que un posible cliente llegue a Bellido Asesoramientos en un clic.",
        bands: [
          {
            id: "perfil-titular",
            tone: "blue",
            title: "Titular y portada",
            summary: "Titular, portada, foto y URL del perfil.",
            reference: {
              kind: "profile",
              note: "Esquema de referencia: dónde va cada cosa (no es una captura de LinkedIn).",
              name: "Matías Rodrigo Bellido",
              headline: HEADLINE_ES,
              meta: "Buenos Aires, Argentina",
              about: "Estudio Actuario en la FCE-UBA y trabajo como Data Analyst en proyectos propios: uso Python, SQL y R para medir, modelar y decidir con datos…",
              markers: ["Portada", "Foto", "Titular", "Acerca de", "Destacados"],
              featured: ["Portfolio", "Bellido Asesoramientos", "NutriOps", "Material UBA"],
            },
            artworks: [
              {
                id: "portada-perfil",
                kind: "banner",
                label: "Portada de tu perfil",
                file: "matias-rodrigo-bellido-portada-linkedin-1584x396.png",
                note: "Perfil → lápiz de la portada. 1584 × 396 px, la medida que recomienda la ayuda de LinkedIn. La foto tapa la esquina de abajo a la izquierda: por eso el texto va a la derecha.",
                title: "Matías Rodrigo Bellido",
                lines: ["Data Analyst · Estudiante de Actuario (FCE-UBA)", "Fundador de Bellido Asesoramientos"],
              },
            ],
            blocks: [
              {
                id: "b-titular",
                title: "Titular: rol + área + señal de credibilidad",
                intro:
                  "Hasta 220 caracteres según guías externas (verificá en LinkedIn con el contador del editor). Evitá el titular solo de estudiante («Estudiante en la UBA»): no dice qué sabés hacer.",
                bullets: [
                  { lead: "Mientras postulás a pasantías:", text: "abrí con el rol que buscás y dejá la empresa como prueba de que ejecutás (ejemplo 1)." },
                  { lead: "Si el foco pasa a vender el servicio:", text: "abrí con Bellido Asesoramientos (ejemplo 2). Cambiarlo lleva un minuto; no mezcles los dos en el mismo titular." },
                ],
                examples: [
                  { label: "Ejemplo 1 · pasantías", limit: 220, text: HEADLINE_ES },
                  { label: "Ejemplo 2 · servicio", limit: 220, text: "Fundador de Bellido Asesoramientos · Coaching fitness y clases particulares con acompañamiento · Data Analyst y estudiante de Actuario (FCE-UBA)" },
                ],
              },
              {
                id: "b-url",
                title: "Portada, foto y URL",
                bullets: [
                  { lead: "Portada:", text: "la de arriba, para descargar: 1584 × 396 px, JPG o PNG de menos de 8 MB. Tu nombre y tus roles a la derecha, porque la foto tapa la parte de abajo a la izquierda (mirá la vista previa en el celular y en la compu)." },
                  { lead: "Foto:", text: "la misma del portfolio, de frente y con fondo limpio. Las medidas exactas de la foto no figuran en la ayuda oficial: verificá en LinkedIn." },
                  { lead: "URL:", text: "ya tenés linkedin.com/in/matiasbellido, que está limpia: dejala. Reglas: de 3 a 100 caracteres, sin espacios, símbolos ni la palabra LinkedIn, y hasta 5 cambios cada 6 meses. Cambiarla rompe los links del CV y del portfolio." },
                ],
              },
            ],
          },
          {
            id: "perfil-acerca",
            tone: "violet",
            title: "«Acerca de» y Destacados",
            summary: "El texto de presentación y lo que se ve primero.",
            blocks: [
              {
                id: "b-acerca",
                title: "«Acerca de»: 2 párrafos cortos y un CTA",
                intro:
                  "Hasta 2.600 caracteres según guías externas (verificá en LinkedIn). Antes de «ver más» se ven pocas líneas: la primera oración tiene que decir quién sos y qué hacés. Ahí mismo elegís tus 5 aptitudes principales, del desplegable.",
                bullets: [
                  { lead: "Párrafo 1:", text: "quién sos y tu enfoque cuantitativo." },
                  { lead: "Párrafo 2:", text: "la empresa como prueba: qué construiste, con un número real." },
                  { lead: "CTA:", text: "uno solo, para recruiters. Los clientes llegan a la empresa desde Destacados; así no mezclás los dos mensajes." },
                ],
                examples: [
                  {
                    label: "«Acerca de» del perfil",
                    limit: 2600,
                    text:
                      "Estudio Actuario en la FCE-UBA y trabajo como Data Analyst en proyectos propios: uso Python, SQL y R para medir, modelar y decidir con datos.\n\nEn 2023 fundé Bellido Asesoramientos, un equipo que acompaña a personas en su entrenamiento y en su estudio con un plan a medida y seguimiento de cerca. Desde entonces acompañamos a más de 70 personas. De una duda frecuente de los clientes de fitness nació NutriOps, un modelo de programación lineal que arma la compra del súper al menor costo.\n\nBusco mi primera experiencia en datos, riesgo o finanzas cuantitativas. Si estás armando un equipo así, escribime: rbellidomatias@gmail.com",
                  },
                ],
              },
              {
                id: "b-destacados",
                title: "Destacados, en este orden",
                intro: "Admite publicaciones, artículos, links y archivos, y el orden se cambia arrastrando.",
                bullets: [
                  { lead: "1. Portfolio:", text: `${SITE}. Es lo primero que va a abrir un recruiter.` },
                  { lead: "2. La empresa:", text: `la página de empresa de Bellido Asesoramientos o, mientras la armás, ${HUB}.` },
                  { lead: "3. Tu mejor proyecto:", text: "NutriOps (optimización y scraping de precios) o el que mejor muestre análisis de datos." },
                  { lead: "4. Material gratis:", text: `los palacios de estudio para la UBA (${SITE}/educativo#material). Es un regalo útil y muestra cómo explican en el equipo.` },
                ],
              },
            ],
          },
          {
            id: "perfil-experiencia",
            tone: "gold",
            title: "El resto de tu experiencia",
            summary: "Esquema completo y textos de las demás empresas.",
            blocks: [
              {
                id: "p-experiencia",
                title: "Las demás empresas",
                intro: "Los cargos de Bellido Asesoramientos, Budgents y Bellido Importaciones están en la pestaña «Experiencia como Founder de Bellido Asesoramientos». Acá, el esquema completo con las demás empresas.",
                bullets: [
                  {
                    lead: "El resto:",
                    text: "Arcos Dorados, SomeClub, FIAT Argentina y Fundación Apolo, una entrada por empresa y de la más reciente a la más vieja, con 2 o 3 líneas de tareas medibles (CRM, funnel, KPIs). Los textos de abajo salen de tu portfolio, sin agregar nada.",
                  },
                  {
                    lead: "Aptitudes:",
                    text: "cada cargo lleva las suyas (están debajo de cada texto). LinkedIn te propone el nombre exacto mientras escribís.",
                  },
                ],
                experience: REST_ES,
              },
            ],
          },
          {
            id: "perfil-narrativa",
            tone: "emerald",
            title: "Narrativa y recomendaciones",
            summary: "Una sola historia, recomendaciones y aptitudes.",
            blocks: [
              {
                id: "b-narrativa",
                title: "Una sola historia: datos aplicados a decisiones reales",
                intro: "OneiricAi, NutriOps, la carrera y Bellido Asesoramientos no son proyectos sueltos: son el mismo hilo en contextos distintos.",
                bullets: [
                  { lead: "El hilo:", text: "«Uso datos para decidir mejor»: en riesgo (Actuario), en una empresa propia (Bellido Asesoramientos), en optimización (NutriOps) y en producto (OneiricAi, hecho en 4 horas en la hackatón SideQuest)." },
                  { lead: "Dónde va cada uno:", text: "Bellido Asesoramientos en Experiencia; NutriOps y OneiricAi en Proyectos, vinculados a la empresa o a la facultad; la carrera en Educación." },
                  { lead: "Cómo se describe:", text: "cada proyecto arranca por el problema y termina en un resultado o un número (precio, tiempo, personas), nunca en la lista de herramientas." },
                ],
              },
              {
                id: "b-recomendaciones",
                title: "Recomendaciones y aptitudes",
                bullets: [
                  { lead: "Recomendaciones:", text: "pedí 3 reales: un cliente adulto de fitness (proceso y seguimiento), un alumno universitario (cómo explican) y un profesor o compañero de un trabajo de datos (análisis). Mandá el pedido con 2 o 3 puntos que pueden mencionar, sin escribírselas vos." },
                  { lead: "Aptitudes principales (5):", text: "Python, SQL, R, análisis estadístico y análisis de datos. Más abajo: Excel (Solver), Power BI, coaching y docencia. El máximo total cambia según la fuente (verificá en LinkedIn)." },
                ],
              },
            ],
          },
          {
            id: "perfil-servicios",
            tone: "rose",
            title: "Servicios, CV y qué evitar",
            summary: "Servicios, coherencia con el CV y errores comunes.",
            blocks: [
              {
                id: "b-servicios",
                title: "Servicios y modo creador",
                bullets: [
                  { lead: "Servicios:", text: "se suman desde «Agregar sección del perfil» → «Servicios». El botón para pedir servicios y los archivos adjuntos piden Premium Business (verificá en LinkedIn cuántos servicios admite). Mientras postulás, mejor que los servicios los muestre la página de la empresa y no tu perfil." },
                  { lead: "Modo creador:", text: "ya no existe como interruptor. LinkedIn lo sacó en 2024 y abrió sus herramientas (botón Seguir y estadísticas) a todos: no hay nada que activar." },
                  { lead: "Botón principal:", text: "mientras buscás pasantía, dejá «Conectar», que es lo que usan los recruiters (verificá en LinkedIn dónde está el ajuste)." },
                ],
              },
              {
                id: "b-cv",
                title: "Coherencia con el CV para pasantías (JP Morgan, Carrefour y similares)",
                intro: "Para un recruiter, «fundador» puede leerse como «no va a tener tiempo» o «tiene un negocio que compite». Se desarma con hechos.",
                bullets: [
                  { lead: "Mismos datos:", text: "cargos, fechas y números iguales en el CV, el portfolio y LinkedIn: los cruzan." },
                  { lead: "Cómo presentarlo:", text: "Founder de Bellido Asesoramientos, a tiempo parcial: una empresa con equipo, que no compite con el negocio del empleador y que es compatible con la pasantía." },
                  { lead: "Actividades externas:", text: "los bancos suelen pedir que declares otras actividades. Tenelo listo para contarlo de entrada: ocultarlo es lo que genera el conflicto." },
                  { lead: "Si postulás a un supermercado:", text: "NutriOps usa precios de cadenas de CABA. Presentalo como proyecto personal y aclará qué datos usa y de dónde salen." },
                ],
              },
              {
                id: "b-no",
                title: "Qué NO hacer en tu perfil",
                bullets: [
                  "Titular solo de estudiante o lleno de adjetivos («apasionado», «proactivo»).",
                  "Dos CTA en el «Acerca de» (contratame y contratá los servicios).",
                  "Datos distintos en el CV, el portfolio y LinkedIn.",
                  "Mostrarte buscando trabajo a todo el mundo mientras vendés servicios: si usás «Open to Work», elegí que lo vean solo los recruiters (LinkedIn aclara que no puede garantizar privacidad total).",
                ],
              },
            ],
          },
        ],
      },
    ],
    sources: SOURCES.map((s) => ({ label: s.es, url: s.url })),
  },
  en: {
    title: "Founder LinkedIn Playbook",
    subtitle: "The Bellido Asesoramientos page, your experience as Founder, the AE2 project post and the rest of your profile, with the graphics ready to download.",
    checked: "Specs and feature names checked on 26 Nov 2026 against LinkedIn's official Help Center. Anything marked “verify in LinkedIn” couldn't be confirmed in an official source: check it in the editor before using it.",
    tabs: [
      {
        id: "empresa",
        label: "Bellido Asesoramientos LinkedIn",
        title: "Bellido Asesoramientos on LinkedIn",
        summary: "The company Page, complete, and what to post on it: graphics to download and a 30-day plan.",
        intro: "Goal: anyone arriving from a post or your profile understands in 5 seconds what Bellido Asesoramientos does, for whom, and how to reach it.",
        bands: [
          {
            id: "empresa-identidad",
            tone: "blue",
            title: "Page identity",
            summary: "Logo, cover, name, URL and tagline.",
            reference: {
              kind: "company",
              note: "Reference layout: where each piece goes (not a LinkedIn screenshot).",
              name: "Bellido Asesoramientos",
              headline: TAGLINE_EN,
              meta: "Buenos Aires, Argentina",
              about: "Since 2023 we've supported people who train or study and feel they're not progressing…",
              button: "Contact us",
              markers: ["Cover", "Logo", "Tagline", "Button", "About"],
            },
            artworks: [
              {
                id: "portada-empresa",
                kind: "cover",
                label: "Page cover",
                file: "bellido-asesoramientos-linkedin-cover-1512x256.png",
                note: "Page → Edit → Cover. 1512 × 256 px, the size in LinkedIn's Help Center (some guides say 4200 × 700: if the editor asks for another size, follow the editor). The logo covers the bottom-left corner.",
                title: "Train and study, never alone.",
                accent: "never alone",
                lines: ["Fitness coaching · Private tutoring · Since 2023"],
              },
              {
                id: "logo-empresa",
                kind: "logo",
                label: "Page logo",
                file: "bellido-asesoramientos-linkedin-logo-400x400.png",
                note: "400 × 400 px, as LinkedIn's Help Center recommends. It comes from the website's 256 px icon: if you have the original “B” file, export from it for maximum sharpness.",
              },
            ],
            blocks: [
              {
                id: "a-nombre",
                title: "Name, URL and website",
                bullets: [
                  { lead: "Name:", text: "“Bellido Asesoramientos”, same as the logo and the website. No add-ons like “| Coaching & tutoring”: keywords belong in the tagline." },
                  { lead: "Public URL:", text: "linkedin.com/company/bellido-asesoramientos. If it's taken, bellidoasesoramientos. Short, no years, no “official”." },
                  { lead: "Website:", text: `${HUB}, the page that presents the company and its two areas.` },
                ],
              },
              {
                id: "a-imagenes",
                title: "Logo and cover",
                bullets: [
                  { lead: "Logo:", text: "the one above, ready to download. 400 × 400 px recommended (minimum 268 × 268), PNG or JPEG up to 3 MB. The “B” reads at 40 px in the feed; the full wordmark doesn't." },
                  { lead: "Cover:", text: "the one above, ready to download. 1512 × 256 px recommended per LinkedIn's Help Center, PNG or JPEG up to 3 MB. Check the mobile preview, where it gets cropped (verify in LinkedIn how much)." },
                ],
              },
              {
                id: "a-eslogan",
                title: "Tagline",
                intro: "Up to 120 characters. What you do + how. It shows under the name in search and mentions.",
                examples: [{ label: "Tagline", limit: 120, text: TAGLINE_EN }],
              },
            ],
          },
          {
            id: "empresa-textos",
            tone: "violet",
            title: "Copy and details",
            summary: "About, company details and button.",
            blocks: [
              {
                id: "a-acerca",
                title: "About: problem → support → proof → CTA",
                intro: "Up to 2,000 characters. The first lines get read the most: open with the visitor's problem, not with the company's story.",
                examples: [
                  {
                    label: "Page About",
                    limit: 2000,
                    text:
                      "Training without seeing progress? Studying and the subject still doesn't click? Plenty of people put in the effort, but on their own, without a plan, they stall.\n\nBellido Asesoramientos was born in 2023 to solve that. We're a team that supports each person with a plan built around them and close follow-up at every step. Since then we've supported more than 70 people.\n\n• Fitness coaching: personalized training and nutrition, with follow-up on WhatsApp. Online or in person.\n• Private tutoring: online 1-on-1 classes for primary, secondary and university students, with a syllabus and questions answered 24/7.\n\nFounded by Matías Rodrigo Bellido. Message us on WhatsApp or visit the website: the first call is free.",
                  },
                ],
              },
              {
                id: "a-datos",
                title: "Industry, size, type and specialties",
                bullets: [
                  { lead: "Industry:", text: "you pick only one. Choose the area that brings in more revenue: wellness and fitness services if it's fitness, education if it's tutoring (verify in LinkedIn the exact name in the dropdown)." },
                  { lead: "Size:", text: "the real range counting the team (probably 2-10). Inflating it shows as soon as someone checks who works there." },
                  { lead: "Company type:", text: "the self-owned or sole-proprietorship option (verify in LinkedIn the available options)." },
                  { lead: "Specialties:", text: "the maximum varies by source (verify in LinkedIn). In this order: fitness coaching, strength training, mesocycle planning, private tutoring, math, statistics, economics, and programming with Python and SQL." },
                ],
              },
              {
                id: "a-boton",
                title: "Custom button",
                bullets: [
                  "Button options per LinkedIn's Help Center: Visit website, Contact us, Learn more, Sign up, Register, Visit service page, Give, Volunteer, Request demo and Buy now.",
                  { lead: "Recommended:", text: "“Contact us” with the WhatsApp link and a prefilled message (wa.me/5491168300606), or “Visit website” if you'd rather they read first." },
                  { lead: "Important:", text: "without a Premium Company Page subscription the button only shows when visitors click “More”. Don't pay for that at first: the strong CTA lives in the pinned post." },
                ],
              },
            ],
          },
          {
            id: "empresa-cuidados",
            tone: "rose",
            title: "Products and mistakes to avoid",
            summary: "Showcase Pages and what not to do.",
            blocks: [
              {
                id: "a-showcase",
                title: "Showcase Pages: one per area?",
                bullets: [
                  "You can create up to 25 per parent Page, and each one belongs to a single parent Page.",
                  { lead: "When they're worth it:", text: "when each area has its own audience and you can keep up at least 1 post a week on each for 2 months. Before that, they split your few followers." },
                  { lead: "For now:", text: "one Page plus the graphics in “What to post”. Revisit it once both areas post consistently." },
                ],
              },
              {
                id: "a-no",
                title: "What NOT to do on the Page",
                bullets: [
                  "Leave it empty or half done: without a logo, cover or About it looks abandoned.",
                  "Use a different logo, colors or name than the website.",
                  "Buy followers or join groups that like each other's posts: LinkedIn asks members not to pre-agree to like or reshare, bans fake profiles and bots, and can limit reach or restrict the account.",
                  "Post photos, names or data of clients and students without written permission (for minors, always with a parent's or guardian's consent).",
                ],
              },
            ],
          },
          {
            id: "empresa-postear",
            tone: "gold",
            title: "What to post",
            summary: "Six graphics to download, with their text, and the posting rhythm.",
            intro: "The graphics use the website's identity: black, cyan and gold, the “B” and the wordmark. Each one comes with its caption: download it, copy the text and post it from the company Page (then reshare it from your profile).",
            artworks: [
              {
                id: "post-lanzamiento",
                kind: "post",
                layout: "hero",
                label: "1 · Launch (to pin)",
                file: "bellido-post-01-launch-1080x1080.png",
                kicker: "Bellido Asesoramientos",
                title: "Train and study, never alone.",
                accent: "never alone",
                lines: ["Fitness coaching and private tutoring.", "Since 2023 · 70+ people supported"],
                caption:
                  "Bellido Asesoramientos is now on LinkedIn.\n\nSince 2023 we've supported people who train or study and feel they're not progressing. More than 70 so far.\n\nWe work in two areas with one method:\n• Fitness coaching: personalized training and nutrition, online or in person.\n• Private tutoring: online 1-on-1 classes for primary, secondary and university students.\n\nWe build a plan around you and follow you closely every step of the way. The first call is free: message us.",
              },
              {
                id: "post-metodo",
                kind: "post",
                layout: "steps",
                label: "2 · The method",
                file: "bellido-post-02-method-1080x1080.png",
                kicker: "Method",
                title: "How we support you",
                lines: ["Diagnosis", "A tailored plan", "Follow-up", "Adjust and move on"],
                caption:
                  "How we support you, at the gym and in your studies:\n\n1. Diagnosis: we see where you're starting from.\n2. A tailored plan: in about 2 days you get your plan.\n3. Follow-up: we stay with you on WhatsApp.\n4. Adjust and move on: we adjust to how you respond.\n\nIt's not a routine or a class and that's it: it's a process with someone by your side.",
              },
              {
                id: "post-servicios",
                kind: "post",
                layout: "services",
                label: "3 · The services",
                file: "bellido-post-03-services-1080x1080.png",
                kicker: "Services",
                title: "What we offer",
                lines: [
                  "Fitness coaching|Personalized training and nutrition. Online or in person.",
                  "Private tutoring|Online 1-on-1, for primary, secondary and university students.",
                ],
                caption:
                  "What we offer at Bellido Asesoramientos:\n\n• Fitness coaching: packs with guided sessions, online plans to train on your own and in-person 1-on-1 training.\n• Private tutoring: packs of 10, 15 or 20 classes a month, plans with one class a week and single classes.\n\nIn both areas, the same thing: a plan built around you and close follow-up. Plans and prices on the website.",
              },
              {
                id: "post-pilar-metodo",
                kind: "post",
                layout: "quote",
                label: "4 · “Method” pillar",
                file: "bellido-post-04-mesocycle-syllabus-1080x1080.png",
                kicker: "Method",
                title: "What a mesocycle and a syllabus have in common",
                lines: ["Both organize progress in stages and adjust to what we see in each one."],
                caption:
                  "What a mesocycle and a syllabus have in common.\n\nA mesocycle splits training into blocks and adjusts the load to how the body responds. A syllabus orders the topics so each new one rests on what's already solid.\n\nBoth do the same thing: they organize progress in stages and adjust to what we see. That's why at Bellido Asesoramientos we use the same method for training and for studying.",
              },
              {
                id: "post-detras",
                kind: "post",
                layout: "quote",
                label: "5 · “Behind the scenes” pillar",
                file: "bellido-post-05-plan-in-2-days-1080x1080.png",
                kicker: "Behind the scenes",
                title: "How we build your plan in about 2 days",
                lines: ["Form → diagnosis → a plan built around you."],
                caption:
                  "How we build your plan in about 2 days:\n\n1. You fill in a short form with your goal, your situation and your schedule.\n2. We see where you're starting from: your fitness level, or the exact topic where you got stuck.\n3. We send you your plan: training and nutrition, or the class syllabus in order.\n\nThen the most important part starts: the follow-up.",
              },
              {
                id: "post-resultados",
                kind: "post",
                layout: "stat",
                label: "6 · “Results” pillar",
                file: "bellido-post-06-70-people-1080x1080.png",
                kicker: "Results",
                title: "70+",
                lines: ["people supported since 2023"],
                caption:
                  "More than 70 people supported since 2023.\n\nBehind that number there are training plans, syllabi, check-ins after every workout and questions answered at any time.\n\nThank you to everyone who trusted Bellido Asesoramientos. On we go.",
              },
            ],
            blocks: [
              {
                id: "c-pilares",
                title: "Content pillars that connect both areas",
                bullets: [
                  { lead: "Method:", text: "the same cycle at the gym and in study: diagnosis, plan, follow-up and adjustment (graphics 2 and 4)." },
                  { lead: "Behind the scenes:", text: "how a plan or a syllabus gets built and what WhatsApp follow-up looks like (graphic 5)." },
                  { lead: "Results with permission:", text: "a client's progress with written consent, or common student questions answered, no names (graphic 6)." },
                  { lead: "Services:", text: "what you offer and how to start, once a month at most (graphic 3)." },
                ],
              },
              {
                id: "c-ritmo",
                title: "Rhythm",
                bullets: [
                  { lead: "Company Page:", text: "2 posts a week, always on the same days." },
                  { lead: "Your profile:", text: "reshare each company post with 2 or 3 lines of your own, and add something of your own about data or your degree once a week." },
                  "Each post allows up to 3,000 characters; for anything longer, write an article. You don't need to use them all: what shows before “see more” has to hook on its own.",
                ],
              },
              {
                id: "c-fijada",
                title: "Pinned and featured posts",
                bullets: [
                  "You can pin one post at a time to the top, and feature up to 3 in the Featured section of the Home tab (a super admin does it). Pinning a post doesn't add it to Featured.",
                  { lead: "Pinned:", text: "graphic 1, the launch." },
                  { lead: "Featured:", text: "the launch, the method (graphic 2) and a real result shared with permission." },
                ],
              },
            ],
          },
          {
            id: "empresa-lanzamiento",
            tone: "emerald",
            title: "30-day launch",
            summary: "What to do each week and the rules to keep it going.",
            blocks: [
              {
                id: "c-lanzamiento",
                title: "30-day launch",
                intro: "First followers without spam: invite only people connected to fitness, education or UBA, and let your profile do the rest.",
                weeks: [
                  {
                    title: "Days 1–7 · Complete Page",
                    items: [
                      "Name, URL, website, industry, size, type, logo, cover, tagline, About, specialties and button.",
                      "Link your Bellido Asesoramientos roles to the company Page (tab “Experience as Founder of Bellido Asesoramientos”, section “How to add it, step by step”).",
                      "Publish graphic 1 from the Page and pin it.",
                      "Reshare it from your profile with 2 or 3 lines of your own: why you founded it.",
                    ],
                  },
                  {
                    title: "Days 8–14 · First followers",
                    items: [
                      "Invite relevant connections with the Page's credits: they're monthly, shared across admins, returned when someone accepts and renewed on the 1st of each month.",
                      "Ask the team to add the Page to their experience.",
                      "Send the link to current clients and students: they already know the company.",
                      "Publish graphics 2 and 4.",
                    ],
                  },
                  {
                    title: "Days 15–21 · Rhythm",
                    items: ["Publish graphics 3 and 5.", "Reply to every comment the same day.", "Add the LinkedIn Page link to the website footer (hub, /fitness and /educativo)."],
                  },
                  {
                    title: "Days 22–30 · Measure and adjust",
                    items: [
                      "Publish graphic 6 and pick the 3 featured posts.",
                      "Check the Page analytics (visitors, followers, button clicks) and keep the pillars that performed best.",
                      "Ask one client and one student for a real written testimonial.",
                    ],
                  },
                ],
              },
              {
                id: "c-consistencia",
                title: "Consistency rules",
                bullets: [
                  { lead: "Visual:", text: "#050505 black, #00E5FF cyan and #C9A961 gold; headings in Plus Jakarta Sans and body in Inter; the “B” as a seal. All graphics come from the same template." },
                  { lead: "Tone:", text: "the team's voice (“we support you”, “we build your plan”), direct and backed by real data. No “guaranteed results” and no numbers you can't show." },
                  { lead: "Name:", text: "always “Bellido Asesoramientos”, the same on the website, LinkedIn and WhatsApp. Yours, always in full: Matías Rodrigo Bellido." },
                  "Posting only promotions wears people out: every post should help someone even if they don't buy.",
                ],
              },
            ],
          },
        ],
      },
      {
        id: "experiencia",
        label: "Experience as Founder of Bellido Asesoramientos",
        title: "Your experience as Founder of Bellido Asesoramientos",
        summary: "What you do and what your role is, with the text ready to copy, how it looks on your profile and how to add each role.",
        intro: "Goal: in 10 seconds a recruiter understands what the company is, what you run and with what results, and a client sees there is a team and a method behind it.",
        bands: [
          {
            id: "experiencia-rol",
            tone: "gold",
            title: "Your role, in detail",
            summary: "The Founder role text, how to back up each point and what data would improve it.",
            intro: "The first line is what shows before “…see more”. The bullets tell, area by area, what you did.",
            blocks: [
              {
                id: "x-texto",
                title: "Founder role description",
                intro: "Ready to paste into Experience → Founder → Description (up to 2,000 characters). What shows before “…see more” is the first paragraph: it says what the company is, what you do and how many people it has supported.",
                examples: [
                  roleExample("Bellido Asesoramientos", ROLES_EN[0]),
                ],
              },
              {
                id: "x-defender",
                title: "How to back up each point in an interview",
                intro: "Every bullet in the text has concrete backing. Keep it at hand: a recruiter usually asks for an example of each claim.",
                bullets: [
                  {
                    lead: "Team:",
                    text: "know how many people are on it today, what each one does and the criterion you use to assign a case (the person's profile and needs). [TODO: team headcount]",
                  },
                  {
                    lead: "Offer and pricing:",
                    text: "the math comes from the website: 390,000 ÷ 20 classes = 19,500 per class, against 27,330 for a single class, which is 29% less (today's prices on /educativo; if they change, fix the number).",
                  },
                  {
                    lead: "Method:",
                    text: "the four steps are published on both pages (diagnosis, tailored plan, follow-up and adjustment); the “about 2 days” is the time you promise there.",
                  },
                  {
                    lead: "Sales:",
                    text: "the whole flow can be shown live: a page per area, cart, Mercado Pago payment and a form afterwards (/fitness and /educativo).",
                  },
                  {
                    lead: "Data-driven management:",
                    text: "pick one concrete case: what you look at each week (progress and adherence), where you record it and what decision you made from it. [TODO: a real example]",
                  },
                  {
                    lead: "Results:",
                    text: "the 70+ is the total number of people supported since 2023, fitness and classes together. Prepare an answer to “how many are still active today?”. [TODO: the real figure, if you have it]",
                  },
                  {
                    lead: "Own content:",
                    text: "the study memory palaces are published and open from /educativo.",
                  },
                ],
              },
              {
                id: "x-completar",
                title: "Data that would improve the text [TODO]",
                intro: "If you have these numbers, add them to the text; if not, leave it as is. Nothing needs to be made up: a bullet without a number is still concrete.",
                bullets: [
                  {
                    lead: "Team size:",
                    text: "“I lead a team of [N] tutors and trainers” says more than “a team”.",
                  },
                  {
                    lead: "Active clients today:",
                    text: "or how long a client stays on average, if you track it.",
                  },
                  {
                    lead: "A verifiable result:",
                    text: "course passes, physical goals reached or renewals, with the real figure.",
                  },
                  {
                    lead: "A measured improvement:",
                    text: "something that changed since you started weekly KPIs (for example, fewer drop-outs), only if you have the data.",
                  },
                ],
              },
            ],
          },
          {
            id: "experiencia-esquema",
            tone: "blue",
            title: "How it looks on your profile",
            summary: "Bellido Asesoramientos once, with the four roles inside.",
            blocks: [
              {
                id: "x-esquema",
                title: "Experience section sketch",
                intro: "On top, Bellido Asesoramientos once, with its roles inside, like the Floop example: Founder (leading and running the company), Data Analyst, Personal Trainer and Private Tutor.",
                experience: BELLIDO_EN,
              },
            ],
          },
          {
            id: "experiencia-pasos",
            tone: "emerald",
            title: "How to add it, step by step",
            summary: "Company, roles, dates, order and what to do with UBA.",
            blocks: [
              {
                id: "x-pasos",
                title: "The four roles at the company",
                bullets: [
                  {
                    lead: "How to add it:",
                    text: "on your profile, in Experience, tap “+” and add a position; do it once per role. In “Company”, type “Bellido Asesoramientos” and pick the Page from the dropdown in all four: LinkedIn groups positions at the same company and shows the logo once. If you type it by hand, they don't group.",
                  },
                  {
                    lead: "In all four:",
                    text: "employment type Self-employed, Buenos Aires (Argentina), hybrid, and mark it as your current position.",
                  },
                  {
                    lead: "Data Analyst:",
                    text: "this one is my addition: it's the data work you already do at the company (NutriOps and the follow-up KPIs), and the current title weighs in recruiter searches, so you show up when they filter for “Data Analyst”. If you don't want it, remove it and nothing else changes.",
                  },
                  {
                    lead: "Dates:",
                    text: "Founder, Data Analyst and Personal Trainer from June 2023, and Private Tutor from April 2024, as on your portfolio. Watch out: the portfolio project says tutoring started in June 2023. Pick one date and use it the same way on LinkedIn, the portfolio and the CV. [TODO: confirm the date]",
                  },
                  {
                    lead: "Order:",
                    text: "LinkedIn sorts by date and, inside Bellido Asesoramientos, would put Private Tutor on top (it started in 2024). Because they're current positions, you can reorder them: in Experience, tap the pencil, then the sort icon, and leave them as in the sketch: Founder, Data Analyst, Personal Trainer and Private Tutor (verify in LinkedIn). The top one is the role shown as current in your intro.",
                  },
                  {
                    lead: "Skills:",
                    text: "each role gets its own (they're below each text). LinkedIn suggests the exact name as you type.",
                  },
                  {
                    lead: "UBA:",
                    text: "if you tutor UBA students privately, UBA doesn't go in as the company: LinkedIn would show that you work there. It goes inside Bellido Asesoramientos and UBA is named in the description, like in the example. Only if UBA hired you (for example, as a teaching assistant) does it go as a separate entry with UBA as the company.",
                  },
                  {
                    lead: "On the portfolio:",
                    text: "today it lists “Personal Trainer & Wellness Coach” and “Tutor Académico Particular” as Freelance - Autónomo. To match LinkedIn, they become roles at Bellido Asesoramientos, with Founder on top.",
                  },
                ],
              },
            ],
          },
          {
            id: "experiencia-cargos",
            tone: "violet",
            title: "The other three roles",
            summary: "Data Analyst, Personal Trainer and Private Tutor, with their text and skills.",
            blocks: [
              {
                id: "x-data",
                title: "Data Analyst (optional)",
                intro: "If you add it, drop the “Data-driven management” bullet from Founder so it isn't repeated.",
                examples: [
                  roleExample("Bellido Asesoramientos", ROLES_EN[1]),
                ],
              },
              {
                id: "x-trainer",
                title: "Personal Trainer",
                examples: [
                  roleExample("Bellido Asesoramientos", ROLES_EN[2]),
                ],
              },
              {
                id: "x-tutor",
                title: "Private Tutor · Math and Statistics",
                intro: "UBA is named here, in the description: it doesn't go in as the company.",
                examples: [
                  roleExample("Bellido Asesoramientos", ROLES_EN[3]),
                ],
              },
            ],
          },
          {
            id: "experiencia-otros",
            tone: "rose",
            title: "The other ventures",
            summary: "Budgents and Bellido Importaciones: one entry per company.",
            blocks: [
              {
                id: "b-founder",
                title: "One entry per venture",
                intro: "Founder entries only, rewritten for Research, Strategy and Data roles: action verb, what, how and a result that can be checked. Everything else on the profile stays as it is.",
                bullets: [
                  { lead: "Decision:", text: "one entry per venture. LinkedIn groups by company, each venture has its own dates and role (at Budgents you're a co-founder), and a single entry would mix an AI product with two service businesses without either logo." },
                  { lead: "Order:", text: "Bellido Asesoramientos on top (it's the longest and has a team). LinkedIn sorts current positions by date and would put Budgents first: fix it with the sort icon (verify in LinkedIn)." },
                  { lead: "To complete:", text: "for Budgents, employment type, location and whether it's still active; for Bellido Importaciones, whether it's still active. Marked [TODO] in the sketch." },
                  { lead: "With the Data Analyst role:", text: "if you add it inside Bellido Asesoramientos (section “How to add it, step by step”), drop the “Data-driven management” bullet from Founder so it isn't repeated." },
                ],
                experience: FOUNDERS_EN,
              },
            ],
          },
        ],
      },
      {
        id: "post-ae2",
        label: "Post for the AE2 project",
        title: "LINKEDIN POST FOR THE AE2 PROJECT",
        summary: "Three hooks, the final post in the first person and the prompt to regenerate it with /humanizer.",
        intro: "Post about the Statistical Analysis II practical project, in the first person and in everyday words. All data comes from the matiasbellidor/trabajo_practico_AE2 repo (README and conclusion); the frame is INDEC real GDP converted to monthly, not the EMAE.",
        bands: [
          {
            id: "post-ae2-ganchos",
            tone: "gold",
            title: "Three hooks",
            summary: "The first lines, the ones shown before “see more”.",
            intro: "LinkedIn shows only the first lines before “see more” (verify in LinkedIn how many): the hook decides whether someone opens the post. Hook 1 is the one the final post uses.",
            blocks: [
              {
                id: "p-ganchos",
                title: "Pick a hook",
                examples: [
                  {
                    label: "Hook 1 · the one in the final post",
                    text: "Last week I defended my practical project for AE2. With regression, ANOVA and other statistical tests we looked at whether Argentina's GDP moves together with the AL30D bond.",
                  },
                  {
                    label: "Hook 2 · the p-value we didn't take",
                    text: "We got a p = 0.0142 that looked like a finding and we didn't take it as a result: it was 19 data points and the conclusion flipped when we dropped a single quarter.",
                  },
                  {
                    label: "Hook 3 · decide before looking",
                    text: "We wrote down every analysis decision before computing the first p-value. After that, 56 months of data showed no relationship between GDP and the AL30D bond.",
                  },
                ],
              },
            ],
          },
          {
            id: "post-ae2-final",
            tone: "blue",
            title: "The final post",
            summary: "In the first person, in everyday words and with a single link.",
            blocks: [
              {
                id: "p-final",
                title: "Post ready to copy",
                intro: "Up to 1,800 characters (LinkedIn's limit is 3,000: you don't need to use it). Replace [TAGUEAR EQUIPO] before posting.",
                bullets: [
                  {
                    lead: "How it's built:",
                    text: "your opening line, the question, the tests, the result, one lesson and the link.",
                  },
                  {
                    lead: "How the result reads:",
                    text: "it says “we found no evidence”, and not “the relationship doesn't exist”: a high p-value doesn't prove it's zero. If you edit it, keep that difference.",
                  },
                ],
                examples: [
                  {
                    label: "Final post",
                    limit: 1800,
                    text: "Last week I defended my practical project for AE2. With regression, ANOVA and other statistical tests we looked at whether Argentina's GDP moves together with the AL30D bond.\n\nAE2 is Statistical Analysis II at FCE-UBA (University of Buenos Aires), and we did it as a group. The question: when the economy grows, does the AL30D, the Argentine government's dollar bond that matures in 2030, go up? We used 56 months of data, from October 2021 to May 2026, and compared the monthly change in real GDP with the bond's.\n\nWe tested the relationship with simple and multiple regression, ANOVA and a difference of means. We coded each one in Python from its formula and checked it against scipy and statsmodels. The analysis decisions were written down before we computed the first p-value.\n\nThe result: with this data we found no evidence that GDP and the bond move together (p = 0.994). A p-value like that doesn't prove the relationship is zero, but the confidence interval bounds it: even at its edge, a typical GDP move would explain about 3.4 points of the 12.5 the bond moves per month.\n\nWhat I take away most: with the quarterly sample (19 data points) a p = 0.0142 showed up that looked like a finding. Dropping a single quarter flipped the conclusion. With little data, a small p-value is not enough.\n\nCode, data and slides: https://matiasbellidor.github.io/trabajo_practico_AE2/\n\nThanks to the team: [TAGUEAR EQUIPO]. If you work with Argentine market data, I'd like to hear how you would have approached it.\n\n#Statistics #DataAnalysis #ActuarialScience #FCEUBA #Python",
                  },
                ],
              },
            ],
          },
          {
            id: "post-ae2-prompt",
            tone: "violet",
            title: "Prompt for /humanizer",
            summary: "To regenerate the post with another angle without losing the data.",
            blocks: [
              {
                id: "p-prompt",
                title: "Prompt ready to paste",
                intro: "Paste it into Claude Code with the /humanizer skill. It carries all the repo's data: the skill rewrites the voice and doesn't invent figures. It's in the first person singular and starts with your opening line.",
                examples: [
                  {
                    label: "Prompt for /humanizer",
                    text: "/humanizer\n\nWrite a LinkedIn post in English, in the first person singular, about the Statistical Analysis II (AE2) practical project I defended last week. Use only this data; don't add figures, results or names:\n\n- Course: Statistical Analysis II (AE2), FCE-UBA, Tito Lasanta's chair, second semester of 2026. Group project (Group 1), defended last week.\n- Question: is the monthly change in Argentina's real GDP associated with the change in the AL30D (the government's dollar bond that matures in 2030)?\n- Data: daily AL30D price (Data912) and INDEC quarterly GDP at 2004 prices, seasonally adjusted with STL and converted to monthly with a cubic spline. 56 months, October 2021 to May 2026.\n- Method: simple linear regression as the main test (H0: β1 = 0, α = 0.05), plus multiple regression, ANOVA, difference of means, estimator, confidence interval and goodness of fit. Each tool coded in Python from its formula and checked against scipy and statsmodels. The method decisions were fixed in config.yaml before computing any p-value.\n- Result: β1 = 0.0154, 95% CI [−4.0639 ; 4.0948], p = 0.9940: H0 is not rejected. With next month's GDP, p = 0.3573. Difference of means, p = 0.9610.\n- Bounded size: even at the edge of the CI, one standard deviation of GDP (0.84 pp) would be associated with about 3.4 pp of change in the bond, which typically moves 12.5 pp per month.\n- Exception: with quarterly data without interpolation (n = 19), β1 = −4.5407 and p = 0.0142, with the opposite sign. It was not taken as a result: fewer than 50 observations, and without 2024Q1 the decision flips.\n- Link (just one): https://matiasbellidor.github.io/trabajo_practico_AE2/\n\nInstructions:\n- Goal: show the work and make it understandable without knowing statistics.\n- Voice: mine, an Actuarial Science student telling what he did in everyday words. Start the way I would: “Last week I defended my practical project for AE2…”. Short sentences; if you use a technical term (p-value, ANOVA), make it clear from context. Make clear it was a group project.\n- Tell the question, which statistical tests we used (regression, ANOVA, difference of means), what we found and one lesson.\n- Write 3 hook variants (the first 2 lines, visible before “see more”) and pick one.\n- At most 1,800 characters, short paragraphs and a single link.\n- Soft CTA, 3 to 5 hashtags and the [TAGUEAR EQUIPO] marker.\n- Humanizer pass: no “not X but Y” contrasts, no one-line closers, no forced triads, no typical AI filler words, no dash overuse and no inflated claims.",
                  },
                ],
              },
            ],
          },
          {
            id: "post-ae2-publicar",
            tone: "emerald",
            title: "Before posting",
            summary: "Team, link and data to check.",
            blocks: [
              {
                id: "p-publicar",
                title: "Before posting",
                bullets: [
                  {
                    lead: "Tag the team:",
                    text: "replace [TAGUEAR EQUIPO] with the group's mentions (María Victoria Acebedo, Melina Antonella Escalante, Luka Santino Orpianesi and Manuel Rodriguez appear in the README) and post it from your profile.",
                  },
                  {
                    lead: "From your profile:",
                    text: "it's your and your group's work, not Bellido Asesoramientos'.",
                  },
                  {
                    lead: "Link:",
                    text: "just one, the slides on GitHub Pages. Open it before posting to confirm it loads.",
                  },
                  {
                    lead: "Data:",
                    text: "everything comes from the README and conclusion of the matiasbellidor/trabajo_practico_AE2 repo: 56 months (October 2021 to May 2026), p = 0.994 and p = 0.0142 on the quarterly sample of 19 data points. If you change a figure, go back to the repo.",
                  },
                  {
                    lead: "Frame:",
                    text: "it's INDEC real GDP converted to monthly, not the EMAE.",
                  },
                  {
                    lead: "Afterwards:",
                    text: "answer comments the same day.",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "perfil",
        label: "Personal profile",
        title: "Your personal LinkedIn profile",
        summary: "Headline, About, Featured, URL, recommendations and the rest of your experience.",
        intro: "Goal: a recruiter sees, in 5 seconds, a Data Analyst with quantitative judgment who also founded a real company, and a potential client reaches Bellido Asesoramientos in one click.",
        bands: [
          {
            id: "perfil-titular",
            tone: "blue",
            title: "Headline and banner",
            summary: "Headline, banner, photo and URL of the profile.",
            reference: {
              kind: "profile",
              note: "Reference layout: where each piece goes (not a LinkedIn screenshot).",
              name: "Matías Rodrigo Bellido",
              headline: HEADLINE_EN,
              meta: "Buenos Aires, Argentina",
              about: "I study Actuarial Science at FCE-UBA (University of Buenos Aires) and work as a Data Analyst on my own projects: I use Python, SQL and R to measure, model and decide with data…",
              markers: ["Banner", "Photo", "Headline", "About", "Featured"],
              featured: ["Portfolio", "Bellido Asesoramientos", "NutriOps", "UBA material"],
            },
            artworks: [
              {
                id: "portada-perfil",
                kind: "banner",
                label: "Your profile banner",
                file: "matias-rodrigo-bellido-linkedin-banner-1584x396.png",
                note: "Profile → pencil on the banner. 1584 × 396 px, the size LinkedIn's Help Center recommends. Your photo covers the bottom-left corner, so the text sits on the right.",
                title: "Matías Rodrigo Bellido",
                lines: ["Data Analyst · Actuarial Science student (FCE-UBA)", "Founder of Bellido Asesoramientos"],
              },
            ],
            blocks: [
              {
                id: "b-titular",
                title: "Headline: role + domain + credibility signal",
                intro: "Up to 220 characters per third-party guides (verify in LinkedIn with the editor's counter). Avoid a student-only headline (“Student at UBA”): it doesn't say what you can do.",
                bullets: [
                  { lead: "While applying for internships:", text: "lead with the role you want and keep the company as proof that you execute (example 1)." },
                  { lead: "If the focus shifts to selling the service:", text: "lead with Bellido Asesoramientos (example 2). Switching takes a minute; don't mix both in one headline." },
                ],
                examples: [
                  { label: "Example 1 · internships", limit: 220, text: HEADLINE_EN },
                  { label: "Example 2 · service", limit: 220, text: "Founder of Bellido Asesoramientos · Fitness coaching and private tutoring with real support · Data Analyst and Actuarial Science student (FCE-UBA)" },
                ],
              },
              {
                id: "b-url",
                title: "Banner, photo and URL",
                bullets: [
                  { lead: "Banner:", text: "the one above, ready to download: 1584 × 396 px, JPG or PNG under 8 MB. Your name and roles on the right, because the photo covers the bottom-left area (check the preview on mobile and desktop)." },
                  { lead: "Photo:", text: "the same as your portfolio, facing the camera on a clean background. The official Help Center doesn't list exact photo specs: verify in LinkedIn." },
                  { lead: "URL:", text: "you already have linkedin.com/in/matiasbellido, which is clean: keep it. Rules: 3 to 100 characters, no spaces, symbols or the word LinkedIn, and up to 5 changes every 6 months. Changing it breaks the links on your CV and portfolio." },
                ],
              },
            ],
          },
          {
            id: "perfil-acerca",
            tone: "violet",
            title: "About and Featured",
            summary: "The intro text and what shows first.",
            blocks: [
              {
                id: "b-acerca",
                title: "About: 2 short paragraphs and one CTA",
                intro: "Up to 2,600 characters per third-party guides (verify in LinkedIn). Only a few lines show before “see more”: the first sentence must say who you are and what you do. That's also where you pick your 5 top skills, from the dropdown.",
                bullets: [
                  { lead: "Paragraph 1:", text: "who you are and your quantitative approach." },
                  { lead: "Paragraph 2:", text: "the company as proof: what you built, with a real number." },
                  { lead: "CTA:", text: "just one, aimed at recruiters. Clients reach the company through Featured, so the two messages don't mix." },
                ],
                examples: [
                  {
                    label: "Profile About",
                    limit: 2600,
                    text:
                      "I study Actuarial Science at FCE-UBA (University of Buenos Aires) and work as a Data Analyst on my own projects: I use Python, SQL and R to measure, model and make decisions with data.\n\nIn 2023 I founded Bellido Asesoramientos, a team that supports people through their training and their studies with a tailored plan and close follow-up. Since then we've supported more than 70 people. A common question from our fitness clients led to NutriOps, a linear programming model that builds the grocery list at the lowest cost.\n\nI'm looking for my first role in data, risk or quantitative finance. If you're building a team like that, write to me: rbellidomatias@gmail.com",
                  },
                ],
              },
              {
                id: "b-destacados",
                title: "Featured, in this order",
                intro: "It takes posts, articles, links and files, and you reorder by dragging.",
                bullets: [
                  { lead: "1. Portfolio:", text: `${SITE}. It's the first thing a recruiter will open.` },
                  { lead: "2. The company:", text: `the Bellido Asesoramientos company Page or, while you set it up, ${HUB}.` },
                  { lead: "3. Your best project:", text: "NutriOps (optimization and price scraping) or whichever best shows data analysis." },
                  { lead: "4. Free material:", text: `the UBA study palaces (${SITE}/educativo#material). A useful gift that shows how the team explains.` },
                ],
              },
            ],
          },
          {
            id: "perfil-experiencia",
            tone: "gold",
            title: "The rest of your experience",
            summary: "Full sketch and texts for the other companies.",
            blocks: [
              {
                id: "p-experiencia",
                title: "The other companies",
                intro: "The roles at Bellido Asesoramientos, Budgents and Bellido Importaciones are in the tab “Experience as Founder of Bellido Asesoramientos”. Here, the full sketch with the other companies.",
                bullets: [
                  {
                    lead: "Everything else:",
                    text: "Arcos Dorados, SomeClub, FIAT Argentina and Fundación Apolo, one entry per company from newest to oldest, with 2 or 3 lines of measurable work (CRM, funnel, KPIs). The texts below come from your portfolio, with nothing added.",
                  },
                  {
                    lead: "Skills:",
                    text: "each role gets its own (they're below each text). LinkedIn suggests the exact name as you type.",
                  },
                ],
                experience: REST_EN,
              },
            ],
          },
          {
            id: "perfil-narrativa",
            tone: "emerald",
            title: "Story and recommendations",
            summary: "A single story, recommendations and skills.",
            blocks: [
              {
                id: "b-narrativa",
                title: "One story: data applied to real decisions",
                intro: "OneiricAi, NutriOps, your degree and Bellido Asesoramientos aren't scattered side projects: they're one thread in different settings.",
                bullets: [
                  { lead: "The thread:", text: "“I use data to make better decisions”: in risk (Actuarial Science), in my own company (Bellido Asesoramientos), in optimization (NutriOps) and in product (OneiricAi, built in 4 hours at the SideQuest hackathon)." },
                  { lead: "Where each goes:", text: "Bellido Asesoramientos under Experience; NutriOps and OneiricAi under Projects, linked to the company or to university; the degree under Education." },
                  { lead: "How to describe them:", text: "every project starts with the problem and ends with a result or a number (price, time, people), never with a list of tools." },
                ],
              },
              {
                id: "b-recomendaciones",
                title: "Recommendations and skills",
                bullets: [
                  { lead: "Recommendations:", text: "ask for 3 real ones: an adult fitness client (process and follow-up), a university student (how the team explains) and a professor or teammate from a data project (analysis). Send the request with 2 or 3 points they could mention, without writing it for them." },
                  { lead: "Top skills (5):", text: "Python, SQL, R, statistical analysis and data analysis. Further down: Excel (Solver), Power BI, coaching and teaching. The total maximum varies by source (verify in LinkedIn)." },
                ],
              },
            ],
          },
          {
            id: "perfil-servicios",
            tone: "rose",
            title: "Services, CV and what to avoid",
            summary: "Services, consistency with the CV and common mistakes.",
            blocks: [
              {
                id: "b-servicios",
                title: "Services and creator mode",
                bullets: [
                  { lead: "Services:", text: "added from “Add profile section” → “Services”. The request-services button and attachments need Premium Business (verify in LinkedIn how many services it allows). While job hunting, let the company Page show the services, not your profile." },
                  { lead: "Creator mode:", text: "no longer exists as a toggle. LinkedIn removed it in 2024 and opened its tools (Follow button and analytics) to everyone: nothing to turn on." },
                  { lead: "Primary button:", text: "while job hunting, keep “Connect”, which is what recruiters use (verify in LinkedIn where the setting is)." },
                ],
              },
              {
                id: "b-cv",
                title: "Staying consistent with your CV for internships (JP Morgan, Carrefour and similar)",
                intro: "To a recruiter, “founder” can read as “won't have time” or “runs a competing business”. Facts defuse it.",
                bullets: [
                  { lead: "Same facts:", text: "titles, dates and numbers identical on your CV, portfolio and LinkedIn: recruiters cross-check." },
                  { lead: "How to frame it:", text: "Founder of Bellido Asesoramientos, part-time: a company run with a team, that doesn't compete with the employer's business and is compatible with the internship." },
                  { lead: "Outside activities:", text: "banks usually ask you to disclose other activities. Have it ready to explain up front: hiding it is what creates the conflict." },
                  { lead: "If you apply to a supermarket chain:", text: "NutriOps uses prices from chains in Buenos Aires. Present it as a personal project and explain which data it uses and where it comes from." },
                ],
              },
              {
                id: "b-no",
                title: "What NOT to do on your profile",
                bullets: [
                  "A student-only headline or one full of adjectives (“passionate”, “proactive”).",
                  "Two CTAs in your About (hire me and hire the services).",
                  "Different facts on your CV, portfolio and LinkedIn.",
                  "Showing everyone you're job hunting while selling services: if you use “Open to Work”, make it visible to recruiters only (LinkedIn notes it can't guarantee complete privacy).",
                ],
              },
            ],
          },
        ],
      },
    ],
    sources: SOURCES.map((s) => ({ label: s.en, url: s.url })),
  },
};
