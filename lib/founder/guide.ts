import "server-only";
import type { FounderGuideContent, GuideExperience } from "./types";
import { SITE_URL } from "@/lib/site";

/* Guía privada «Founder LinkedIn Playbook» (es y en), en tres partes:
   qué poner en el perfil personal, qué poner en la página de la empresa y qué
   postear (con piezas para descargar). Este módulo SOLO corre en el servidor:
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
  "Fundé y dirijo un servicio de acompañamiento en entrenamiento y estudio con un método propio: diagnóstico, plan a medida, seguimiento semanal y ajuste.\n• Lidero un equipo de profes y entrenadores y asigno cada caso según el perfil y la necesidad de cada persona.\n• Diseñé la estructura de precios por volumen: en el pack de 20 clases, cada clase sale 29 % menos que la clase suelta.\n• Armé el canal de venta propio: web con carrito y cobro por Mercado Pago.\n• Gestiono con datos: objetivos y control semanal del avance de cada persona para decidir cuándo ajustar el plan.\n• Más de 70 personas acompañadas desde 2023.";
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
  "I founded and run a coaching service for people who train or study, built on our own method: diagnosis, a tailored plan, weekly follow-up and adjustment.\n• I lead a team of tutors and trainers and assign each case based on the person's profile and needs.\n• I designed volume-based pricing: in the 20-class pack, each class costs 29% less than a single class.\n• I built our own sales channel: a website with a cart and Mercado Pago checkout.\n• I manage with data: goals and a weekly check on each person's progress to decide when to adjust the plan.\n• More than 70 people supported since 2023.";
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
  companies: [
    { company: "Bellido Asesoramientos", logo: "bellido", type: "Self-employed", place: "Buenos Aires, Argentina · Hybrid", roles: [{ title: "Founder", dates: "Jun 2023 - Present", start: "2023-06", description: FOUNDER_EN, skills: ["Team Leadership", "Sales Strategy", "Pricing Strategy", "Operations Management", "Data Analysis"] }] },
    { company: "Budgents", logo: "none", type: "[TODO: employment type]", place: "[TODO: location]", roles: [{ title: "Co-Founder & Chief AI Architect", dates: "May 2025 - Present [TODO: confirm]", start: "2025-05", description: BUDGENTS_EN, skills: ["AI Agents", "n8n", "LLMs", "APIs and Webhooks", "Supabase"] }] },
    { company: "Bellido Importaciones", logo: "none", type: "Self-employed", place: "Buenos Aires, Argentina", roles: [{ title: "Founder & Operations Lead", dates: "Mar 2025 - Present [TODO: confirm]", start: "2025-03", description: IMPORTS_EN, skills: ["Negotiation", "Logistics", "Pricing Analysis", "International Trade"] }] },
  ],
};

export const FOUNDER_GUIDE: FounderGuideContent = {
  es: {
    title: "Founder LinkedIn Playbook",
    subtitle: "Qué poner en tu perfil, qué poner en la página de Bellido Asesoramientos y qué postear, con las piezas listas para descargar.",
    checked:
      "Medidas y nombres verificados el 26/11/2026 en la ayuda oficial de LinkedIn. Lo que dice «verificá en LinkedIn» no se pudo confirmar en una fuente oficial: chequealo en el editor antes de usarlo.",
    parts: [
      {
        id: "perfil",
        label: "01",
        title: "Qué poner en tu perfil personal",
        summary: "Titular, «Acerca de», cómo quedaría tu experiencia, Destacados y la portada para descargar.",
        intro:
          "Objetivo: que un recruiter vea en 5 segundos a un Data Analyst con criterio cuantitativo que además fundó una empresa real, y que un posible cliente llegue a Bellido Asesoramientos en un clic.",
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
        sections: [
          {
            id: "b-titular",
            title: "1. Titular: rol + área + señal de credibilidad",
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
            id: "b-acerca",
            title: "2. «Acerca de»: 2 párrafos cortos y un CTA",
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
            id: "b-experiencia",
            title: "3. Experiencia: así quedaría tu perfil",
            intro: "Arriba, Bellido Asesoramientos con sus cargos adentro, como en el ejemplo de Floop: Founder (liderazgo y manejo de la empresa), Data Analyst, Personal Trainer y Profesor particular. Abajo, el resto de tu experiencia, una entrada por empresa, con textos que muestran tareas medibles.",
            bullets: [
              { lead: "Cómo cargarlo:", text: "en tu perfil, en Experiencia, tocá «+» y agregá un cargo; repetilo una vez por cargo. En «Empresa» escribí «Bellido Asesoramientos» y elegí la página del desplegable en los cuatro: LinkedIn agrupa los cargos de la misma empresa y muestra el logo una sola vez. Si la escribís a mano, no se agrupan." },
              { lead: "En los cuatro:", text: "tipo de empleo Autónomo, Buenos Aires (Argentina), híbrido, y marcá que es tu cargo actual." },
              { lead: "Data Analyst:", text: "lo sumé yo: es el trabajo con datos que ya hacés en la empresa (NutriOps y los KPIs de seguimiento), y en las búsquedas de los recruiters el cargo actual pesa, así que te encuentran cuando filtran «Data Analyst». Si no lo querés, sacalo y el resto queda igual." },
              { lead: "Fechas:", text: "Founder, Data Analyst y Personal Trainer desde junio de 2023, y Profesor particular desde abril de 2024, como en tu portfolio. Ojo: el proyecto del portfolio dice que lo académico arrancó en junio de 2023. Elegí una fecha y usala igual en LinkedIn, en el portfolio y en el CV." },
              { lead: "Orden:", text: "LinkedIn ordena por fecha: pondría arriba a Bellido Importaciones (empezó en 2025) y, dentro de Bellido Asesoramientos, a Profesor particular. Como son cargos actuales, se pueden reordenar: en Experiencia, tocá el lápiz y después el ícono de ordenar, y dejalos como en el esquema (verificá en LinkedIn). El de arriba es el que aparece como cargo actual en tu presentación." },
              { lead: "Bellido Importaciones:", text: "va como empresa aparte porque es otro negocio. Si ya no está activa, poné la fecha de cierre." },
              { lead: "El resto:", text: "Arcos Dorados, SomeClub, FIAT Argentina y Fundación Apolo, una entrada por empresa y de la más nueva a la más vieja, con 2 o 3 líneas de tareas medibles (CRM, funnel, KPIs). Los textos de abajo salen de tu portfolio, sin agregar nada." },
              { lead: "Aptitudes:", text: "cada cargo lleva las suyas (abajo, las sugeridas). LinkedIn te propone el nombre exacto mientras escribís." },
              { lead: "La UBA:", text: "si das clases particulares a alumnos de la UBA, la UBA no va como empresa: LinkedIn mostraría que trabajás ahí. Va dentro de Bellido Asesoramientos y la UBA se nombra en la descripción, como en el ejemplo. Solo si te contrató la UBA (por ejemplo, como ayudante de cátedra) va como una entrada aparte, con la UBA como empresa." },
              { lead: "En el portfolio:", text: "hoy figuran «Personal Trainer & Wellness Coach» y «Tutor Académico Particular» como Freelance - Autónomo. Para que coincida con LinkedIn, pasan a ser cargos de Bellido Asesoramientos, con Founder arriba." },
            ],
            experience: EXPERIENCE_ES,
          },
          {
            id: "b-founder",
            title: "3.1 Founder: cada emprendimiento reescrito",
            intro: "Solo las entradas de Founder, reescritas para roles de Research, Strategy y Data: verbo de acción, qué, cómo y un resultado que se pueda comprobar. Lo demás del perfil queda como está.",
            bullets: [
              { lead: "Decisión:", text: "una entrada por emprendimiento. LinkedIn agrupa por empresa, cada uno tiene fechas y rol propios (en Budgents sos cofundador) y una sola entrada mezclaría un producto de IA con dos negocios de servicios sin el logo de ninguno." },
              { lead: "Orden:", text: "Bellido Asesoramientos arriba (es la más larga y tiene equipo). LinkedIn ordena los cargos actuales por fecha y pondría primero a Budgents: se corrige con el ícono de ordenar (verificá en LinkedIn)." },
              { lead: "Para completar:", text: "en Budgents, tipo de empleo, ubicación y si sigue activo; en Bellido Importaciones, si sigue activa. Está marcado con [TODO] en el esquema." },
              { lead: "Con el cargo Data Analyst:", text: "si lo sumás dentro de Bellido Asesoramientos (punto 3), sacá del Founder la viñeta «Gestiono con datos» para no repetirla." },
            ],
            experience: FOUNDERS_ES,
          },
          {
            id: "b-destacados",
            title: "4. Destacados, en este orden",
            intro: "Admite publicaciones, artículos, links y archivos, y el orden se cambia arrastrando.",
            bullets: [
              { lead: "1. Portfolio:", text: `${SITE}. Es lo primero que va a abrir un recruiter.` },
              { lead: "2. La empresa:", text: `la página de empresa de Bellido Asesoramientos o, mientras la armás, ${HUB}.` },
              { lead: "3. Tu mejor proyecto:", text: "NutriOps (optimización y scraping de precios) o el que mejor muestre análisis de datos." },
              { lead: "4. Material gratis:", text: `los palacios de estudio para la UBA (${SITE}/educativo#material). Es un regalo útil y muestra cómo explican en el equipo.` },
            ],
          },
          {
            id: "b-url",
            title: "5. Portada, foto y URL",
            bullets: [
              { lead: "Portada:", text: "la de arriba, para descargar: 1584 × 396 px, JPG o PNG de menos de 8 MB. Tu nombre y tus roles a la derecha, porque la foto tapa la parte de abajo a la izquierda (mirá la vista previa en el celular y en la compu)." },
              { lead: "Foto:", text: "la misma del portfolio, de frente y con fondo limpio. Las medidas exactas de la foto no figuran en la ayuda oficial: verificá en LinkedIn." },
              { lead: "URL:", text: "ya tenés linkedin.com/in/matiasbellido, que está limpia: dejala. Reglas: de 3 a 100 caracteres, sin espacios, símbolos ni la palabra LinkedIn, y hasta 5 cambios cada 6 meses. Cambiarla rompe los links del CV y del portfolio." },
            ],
          },
          {
            id: "b-narrativa",
            title: "6. Una sola historia: datos aplicados a decisiones reales",
            intro: "OneiricAi, NutriOps, la carrera y Bellido Asesoramientos no son proyectos sueltos: son el mismo hilo en contextos distintos.",
            bullets: [
              { lead: "El hilo:", text: "«Uso datos para decidir mejor»: en riesgo (Actuario), en una empresa propia (Bellido Asesoramientos), en optimización (NutriOps) y en producto (OneiricAi, hecho en 4 horas en la hackatón SideQuest)." },
              { lead: "Dónde va cada uno:", text: "Bellido Asesoramientos en Experiencia; NutriOps y OneiricAi en Proyectos, vinculados a la empresa o a la facultad; la carrera en Educación." },
              { lead: "Cómo se describe:", text: "cada proyecto arranca por el problema y termina en un resultado o un número (precio, tiempo, personas), nunca en la lista de herramientas." },
            ],
          },
          {
            id: "b-recomendaciones",
            title: "7. Recomendaciones y aptitudes",
            bullets: [
              { lead: "Recomendaciones:", text: "pedí 3 reales: un cliente adulto de fitness (proceso y seguimiento), un alumno universitario (cómo explican) y un profesor o compañero de un trabajo de datos (análisis). Mandá el pedido con 2 o 3 puntos que pueden mencionar, sin escribírselas vos." },
              { lead: "Aptitudes principales (5):", text: "Python, SQL, R, análisis estadístico y análisis de datos. Más abajo: Excel (Solver), Power BI, coaching y docencia. El máximo total cambia según la fuente (verificá en LinkedIn)." },
            ],
          },
          {
            id: "b-servicios",
            title: "8. Servicios y modo creador",
            bullets: [
              { lead: "Servicios:", text: "se suman desde «Agregar sección del perfil» → «Servicios». El botón para pedir servicios y los archivos adjuntos piden Premium Business (verificá en LinkedIn cuántos servicios admite). Mientras postulás, mejor que los servicios los muestre la página de la empresa y no tu perfil." },
              { lead: "Modo creador:", text: "ya no existe como interruptor. LinkedIn lo sacó en 2024 y abrió sus herramientas (botón Seguir y estadísticas) a todos: no hay nada que activar." },
              { lead: "Botón principal:", text: "mientras buscás pasantía, dejá «Conectar», que es lo que usan los recruiters (verificá en LinkedIn dónde está el ajuste)." },
            ],
          },
          {
            id: "b-cv",
            title: "9. Coherencia con el CV para pasantías (JP Morgan, Carrefour y similares)",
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
            title: "10. Qué NO hacer en tu perfil",
            bullets: [
              "Titular solo de estudiante o lleno de adjetivos («apasionado», «proactivo»).",
              "Dos CTA en el «Acerca de» (contratame y contratá los servicios).",
              "Datos distintos en el CV, el portfolio y LinkedIn.",
              "Mostrarte buscando trabajo a todo el mundo mientras vendés servicios: si usás «Open to Work», elegí que lo vean solo los recruiters (LinkedIn aclara que no puede garantizar privacidad total).",
            ],
          },
        ],
      },
      {
        id: "empresa",
        label: "02",
        title: "Qué poner en el LinkedIn de la empresa",
        summary: "Nombre, logo, portada, eslogan, «Acerca de», datos y botón, con la portada y el logo para descargar.",
        intro: "Objetivo: que quien llega desde un post o desde tu perfil entienda en 5 segundos qué hace Bellido Asesoramientos, para quién y cómo contactarla.",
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
        sections: [
          {
            id: "a-nombre",
            title: "1. Nombre, URL y sitio",
            bullets: [
              { lead: "Nombre:", text: "«Bellido Asesoramientos», igual que el logo y la web. Sin agregados del estilo «| Coaching y clases»: las palabras clave van en el eslogan." },
              { lead: "URL pública:", text: "linkedin.com/company/bellido-asesoramientos. Si está tomada, bellidoasesoramientos. Corta, sin años ni «oficial»." },
              { lead: "Sitio web:", text: `${HUB}, la página que presenta la empresa y sus dos áreas.` },
            ],
          },
          {
            id: "a-imagenes",
            title: "2. Logo y portada",
            bullets: [
              { lead: "Logo:", text: "el de arriba, para descargar. 400 × 400 px recomendado (mínimo 268 × 268), PNG o JPEG de hasta 3 MB. La «B» se lee a 40 px en el feed; el logotipo completo, no." },
              { lead: "Portada:", text: "la de arriba, para descargar. 1512 × 256 px recomendado según la ayuda de LinkedIn, PNG o JPEG de hasta 3 MB. Mirá la vista previa en el celular, donde se recorta (verificá en LinkedIn cuánto)." },
            ],
          },
          {
            id: "a-eslogan",
            title: "3. Eslogan",
            intro: "Hasta 120 caracteres. Qué hacen + cómo. Es lo que se ve debajo del nombre en búsquedas y menciones.",
            examples: [{ label: "Eslogan", limit: 120, text: TAGLINE_ES }],
          },
          {
            id: "a-acerca",
            title: "4. «Acerca de»: problema → acompañamiento → prueba → CTA",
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
            title: "5. Industria, tamaño, tipo y especialidades",
            bullets: [
              { lead: "Industria:", text: "se elige una sola. Poné la del área que más factura: si es fitness, la de servicios de bienestar y actividad física; si son las clases, la de educación (verificá en LinkedIn el nombre exacto en el desplegable)." },
              { lead: "Tamaño:", text: "la franja real contando al equipo (probablemente 2-10). Inflarla se nota apenas alguien mira quién trabaja ahí." },
              { lead: "Tipo de empresa:", text: "la opción de empresa propia o unipersonal (verificá en LinkedIn las opciones)." },
              { lead: "Especialidades:", text: "el máximo cambia según la fuente (verificá en LinkedIn). En este orden: coaching fitness, entrenamiento de fuerza, planificación por mesociclos, clases particulares, matemática, estadística, economía y programación con Python y SQL." },
            ],
          },
          {
            id: "a-boton",
            title: "6. Botón personalizado",
            bullets: [
              "Opciones según la ayuda de LinkedIn: Visit website, Contact us, Learn more, Sign up, Register, Visit service page, Give, Volunteer, Request demo y Buy now (en la interfaz en español cambian los nombres).",
              { lead: "Recomendado:", text: "«Contact us» con el link de WhatsApp y un mensaje armado (wa.me/5491168300606), o «Visit website» a la web si preferís que primero lean." },
              { lead: "Importante:", text: "sin la suscripción Premium Company Page el botón aparece recién cuando el visitante toca «Más». No pagues por eso al principio: el CTA fuerte va en el post fijado." },
            ],
          },
          {
            id: "a-showcase",
            title: "7. Páginas de productos (Showcase): ¿una por área?",
            bullets: [
              "Se pueden crear hasta 25 por página principal, y cada una pertenece a una sola página.",
              { lead: "Cuándo valen la pena:", text: "cuando cada área tiene público propio y pueden sostener al menos 1 publicación por semana en cada una durante 2 meses. Antes de eso, dividen a los pocos seguidores que tienen." },
              { lead: "Hoy:", text: "una sola página y las piezas de «Qué postear». Vuelvan a pensarlo cuando las dos áreas publiquen con ritmo." },
            ],
          },
          {
            id: "a-no",
            title: "8. Qué NO hacer en la página",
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
        id: "postear",
        label: "03",
        title: "Qué postear",
        summary: "Seis piezas listas para descargar, cada una con su texto, y el plan para los primeros 30 días.",
        intro:
          "Las piezas usan la identidad de la web: negro, cian y dorado, la «B» y el logotipo. Cada una trae el texto para publicar: descargala, copiá el texto y publicala desde la página de la empresa (y compartila desde tu perfil).",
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
        sections: [
          {
            id: "c-post-ae2",
            title: "POST LINKEDIN DEL TP AE2",
            intro: "Post sobre el trabajo práctico de Análisis Estadístico II, con el prompt para regenerarlo con /humanizer. Todos los datos salen del repo matiasbellidor/trabajo_practico_AE2 (README y conclusión); el marco es PBI real del INDEC mensualizado, no el EMAE.",
            bullets: [
              { lead: "Gancho 1 (elegido):", text: "«¿Cuando la economía argentina crece, sube el bono AL30D? Con 56 meses de datos no encontramos evidencia de esa relación (p = 0,994).» Es la pregunta del trabajo con su respuesta y un número; se entiende sin saber estadística y entra completo antes de «ver más»." },
              { lead: "Gancho 2:", text: "«Tuvimos un p = 0,0142 y no lo tomamos como resultado: eran 19 datos y la conclusión se daba vuelta al sacar un trimestre.»" },
              { lead: "Gancho 3:", text: "«Fijamos todas las decisiones del análisis antes de calcular el primer p-valor. Después, 56 meses de datos no mostraron relación entre el PBI y el bono AL30D.»" },
              { lead: "Antes de publicar:", text: "reemplazá [TAGUEAR EQUIPO] por las menciones del grupo (María Victoria Acebedo, Melina Antonella Escalante, Luka Santino Orpianesi y Manuel Rodriguez figuran en el README) y publicalo desde tu perfil." },
            ],
            examples: [
              { label: "Prompt para /humanizer", text: "/humanizer\n\nEscribí un post de LinkedIn en español rioplatense (voseo) sobre el trabajo práctico de Análisis Estadístico II que defendimos la semana pasada. Usá solo estos datos; no agregues cifras, resultados ni nombres:\n\n- Materia: Análisis Estadístico II, FCE-UBA, cátedra Tito Lasanta, segundo cuatrimestre de 2026. Trabajo grupal (Grupo 1), defendido la semana pasada.\n- Pregunta: ¿la variación mensual del PBI real argentino se asocia con la variación del AL30D (bono del Estado en dólares que vence en 2030)?\n- Datos: precio diario del AL30D (Data912) y PBI trimestral del INDEC a precios de 2004, desestacionalizado con STL y llevado a mensual con un spline cúbico. 56 meses, de octubre de 2021 a mayo de 2026.\n- Método: regresión lineal simple como prueba principal (H0: β1 = 0, α = 0,05), más regresión múltiple, ANOVA, diferencia de medias, estimador, intervalo de confianza y bondad de ajuste. Cada herramienta programada en Python desde su fórmula y verificada contra scipy y statsmodels. Las decisiones de método se fijaron en config.yaml antes de calcular cualquier p-valor.\n- Resultado: β1 = 0,0154, IC 95 % [−4,0639 ; 4,0948], p = 0,9940: no se rechaza H0. Con el PBI del mes siguiente, p = 0,3573. Diferencia de medias, p = 0,9610.\n- Tamaño acotado: aun en el extremo del IC, un desvío estándar del PBI (0,84 pp) se asociaría con unos 3,4 pp de variación del bono, que se mueve típicamente 12,5 pp por mes.\n- Excepción: con datos trimestrales sin interpolar (n = 19), β1 = −4,5407 y p = 0,0142, con el signo opuesto. No se tomó como resultado: son menos de 50 observaciones y sin 2024Q1 la decisión se invierte.\n- Link (uno solo): https://matiasbellidor.github.io/trabajo_practico_AE2/\n\nInstrucciones:\n- Objetivo: posicionar mi marca como perfil técnico (actuarial + datos + IA aplicada) y mostrar el trabajo.\n- Gancho de 1 o 2 líneas con un dato concreto o una tensión, visible antes de «ver más». Escribí 3 variantes y elegí una.\n- Contá brevemente de qué trata, cómo lo encaramos y una lección central.\n- Máximo 1.800 caracteres, párrafos cortos y un solo link.\n- CTA suave, de 3 a 5 hashtags y el marcador [TAGUEAR EQUIPO].\n- Tono directo, analítico, formal pero humano. Sin relleno corporativo ni frases hechas: que llame la atención por lo específico.\n- Pasada de humanizer: sin contrastes «no X sino Y», sin cierres de una línea, sin tríadas forzadas, sin palabras de relleno típicas de IA, sin abuso de guiones y sin afirmaciones infladas." },
              { label: "Post final", limit: 1800, text: "¿Cuando la economía argentina crece, sube el bono AL30D? Con 56 meses de datos no encontramos evidencia de esa relación (p = 0,994).\n\nLa semana pasada defendimos el trabajo práctico de Análisis Estadístico II en la FCE-UBA (cátedra Tito Lasanta). Analizamos si la variación mensual del PBI real se asocia con la del AL30D, el bono del Estado argentino en dólares que vence en 2030.\n\nUsamos el precio diario del bono (Data912) y el PBI trimestral del INDEC, desestacionalizado y llevado a mensual con un spline, de octubre de 2021 a mayo de 2026. La prueba principal fue una regresión simple; la acompañamos con regresión múltiple, ANOVA y diferencia de medias, cada herramienta programada desde su fórmula y verificada contra scipy y statsmodels. Las decisiones de método quedaron fijadas antes de calcular el primer p-valor.\n\nMe llevo cómo leer un resultado que no rechaza H0. No prueba que la relación sea cero, pero el intervalo de β1 la acota: aun en su extremo, un movimiento típico del PBI explicaría unos 3,4 puntos de un bono que se mueve 12,5 por mes. Con la muestra trimestral apareció un p = 0,0142 que no tomamos como hallazgo, porque eran 19 datos y la decisión se invertía al sacar un solo trimestre.\n\nCódigo, datos y presentación: https://matiasbellidor.github.io/trabajo_practico_AE2/\n\nGracias al equipo: [TAGUEAR EQUIPO]. Si trabajás con datos del mercado argentino, me interesa saber cómo lo hubieras encarado.\n\n#Estadística #DataAnalysis #CienciasActuariales #FCEUBA #Python" },
            ],
          },
          {
            id: "c-pilares",
            title: "1. Pilares de contenido que unen las dos áreas",
            bullets: [
              { lead: "Método:", text: "el mismo ciclo en el gimnasio y en el estudio: diagnóstico, plan, seguimiento y ajuste (piezas 2 y 4)." },
              { lead: "Detrás de escena:", text: "cómo se arma un plan o un temario y cómo es el seguimiento por WhatsApp (pieza 5)." },
              { lead: "Resultados con permiso:", text: "el progreso de un cliente con su consentimiento por escrito, o dudas típicas de alumnos resueltas, sin nombres (pieza 6)." },
              { lead: "Servicios:", text: "qué ofrecen y cómo empezar, una vez por mes como mucho (pieza 3)." },
            ],
          },
          {
            id: "c-ritmo",
            title: "2. Ritmo",
            bullets: [
              { lead: "Página de la empresa:", text: "2 publicaciones por semana, siempre los mismos días." },
              { lead: "Tu perfil:", text: "compartí cada publicación de la empresa con 2 o 3 líneas tuyas, y sumá algo propio de datos o de la carrera una vez por semana." },
              "Cada publicación admite hasta 3.000 caracteres; para algo más largo, un artículo. No hace falta usarlos: lo que se ve antes de «ver más» tiene que enganchar solo.",
            ],
          },
          {
            id: "c-fijada",
            title: "3. Publicación fijada y destacadas",
            bullets: [
              "Se fija una sola publicación arriba de todo y se destacan hasta 3 en la sección Destacados de la pestaña Inicio (las destaca un superadministrador). Fijar una publicación no la suma sola a Destacados.",
              { lead: "Fijada:", text: "la pieza 1, el lanzamiento." },
              { lead: "Destacadas:", text: "el lanzamiento, el método (pieza 2) y un resultado real con permiso." },
            ],
          },
          {
            id: "c-lanzamiento",
            title: "4. Lanzamiento en 30 días",
            intro: "Primeros seguidores sin spam: inviten solo a quien tiene relación con fitness, educación o la UBA, y que tu perfil haga el resto.",
            weeks: [
              {
                title: "Días 1 a 7 · Página completa",
                items: [
                  "Nombre, URL, sitio, industria, tamaño, tipo, logo, portada, eslogan, «Acerca de», especialidades y botón.",
                  "Vinculá tus cargos de Bellido Asesoramientos a la página de la empresa (parte 01, punto 3).",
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
            title: "5. Reglas de consistencia",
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
    sources: SOURCES.map((s) => ({ label: s.es, url: s.url })),
  },

  en: {
    title: "Founder LinkedIn Playbook",
    subtitle: "What to put on your profile, what to put on the Bellido Asesoramientos page and what to post, with the graphics ready to download.",
    checked:
      "Specs and feature names checked on 26 Nov 2026 against LinkedIn's official Help Center. Anything marked “verify in LinkedIn” couldn't be confirmed in an official source: check it in the editor before using it.",
    parts: [
      {
        id: "perfil",
        label: "01",
        title: "What to put on your personal profile",
        summary: "Headline, About, how your experience would look, Featured and the banner to download.",
        intro:
          "Goal: a recruiter sees, in 5 seconds, a Data Analyst with quantitative judgment who also founded a real company, and a potential client reaches Bellido Asesoramientos in one click.",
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
        sections: [
          {
            id: "b-titular",
            title: "1. Headline: role + domain + credibility signal",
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
            id: "b-acerca",
            title: "2. About: 2 short paragraphs and one CTA",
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
            id: "b-experiencia",
            title: "3. Experience: how your profile would look",
            intro: "On top, Bellido Asesoramientos with its roles inside, like the Floop example: Founder (leading and running the company), Data Analyst, Personal Trainer and Private Tutor. Below, the rest of your experience, one entry per company, with lines that show measurable work.",
            bullets: [
              { lead: "How to add it:", text: "on your profile, in Experience, tap “+” and add a position; do it once per role. In “Company”, type “Bellido Asesoramientos” and pick the Page from the dropdown in all four: LinkedIn groups positions at the same company and shows the logo once. If you type it by hand, they don't group." },
              { lead: "In all four:", text: "employment type Self-employed, Buenos Aires (Argentina), hybrid, and mark it as your current position." },
              { lead: "Data Analyst:", text: "this one is my addition: it's the data work you already do at the company (NutriOps and the follow-up KPIs), and the current title weighs in recruiter searches, so you show up when they filter for “Data Analyst”. If you don't want it, remove it and nothing else changes." },
              { lead: "Dates:", text: "Founder, Data Analyst and Personal Trainer from June 2023, and Private Tutor from April 2024, as on your portfolio. Watch out: the portfolio project says tutoring started in June 2023. Pick one date and use it the same way on LinkedIn, the portfolio and the CV." },
              { lead: "Order:", text: "LinkedIn sorts by date: it would put Bellido Importaciones on top (it started in 2025) and, inside Bellido Asesoramientos, Private Tutor. Because they're current positions, you can reorder them: in Experience, tap the pencil, then the sort icon, and leave them as in the sketch (verify in LinkedIn). The top one is the role shown as current in your intro." },
              { lead: "Bellido Importaciones:", text: "it goes as a separate company because it's a different business. If it's no longer active, add the end date." },
              { lead: "Everything else:", text: "Arcos Dorados, SomeClub, FIAT Argentina and Fundación Apolo, one entry per company from newest to oldest, with 2 or 3 lines of measurable work (CRM, funnel, KPIs). The texts below come from your portfolio, with nothing added." },
              { lead: "Skills:", text: "each role gets its own (the suggested ones are below). LinkedIn suggests the exact name as you type." },
              { lead: "UBA:", text: "if you tutor UBA students privately, UBA doesn't go in as the company: LinkedIn would show that you work there. It goes inside Bellido Asesoramientos and UBA is named in the description, like in the example. Only if UBA hired you (for example, as a teaching assistant) does it go as a separate entry with UBA as the company." },
              { lead: "On the portfolio:", text: "today it lists “Personal Trainer & Wellness Coach” and “Tutor Académico Particular” as Freelance - Autónomo. To match LinkedIn, they become roles at Bellido Asesoramientos, with Founder on top." },
            ],
            experience: EXPERIENCE_EN,
          },
          {
            id: "b-founder",
            title: "3.1 Founder: each venture rewritten",
            intro: "Founder entries only, rewritten for Research, Strategy and Data roles: action verb, what, how and a result that can be checked. Everything else on the profile stays as it is.",
            bullets: [
              { lead: "Decision:", text: "one entry per venture. LinkedIn groups by company, each venture has its own dates and role (at Budgents you're a co-founder), and a single entry would mix an AI product with two service businesses without either logo." },
              { lead: "Order:", text: "Bellido Asesoramientos on top (it's the longest and has a team). LinkedIn sorts current positions by date and would put Budgents first: fix it with the sort icon (verify in LinkedIn)." },
              { lead: "To complete:", text: "for Budgents, employment type, location and whether it's still active; for Bellido Importaciones, whether it's still active. Marked [TODO] in the sketch." },
              { lead: "With the Data Analyst role:", text: "if you add it inside Bellido Asesoramientos (point 3), drop the “I manage with data” bullet from Founder so it isn't repeated." },
            ],
            experience: FOUNDERS_EN,
          },
          {
            id: "b-destacados",
            title: "4. Featured, in this order",
            intro: "It takes posts, articles, links and files, and you reorder by dragging.",
            bullets: [
              { lead: "1. Portfolio:", text: `${SITE}. It's the first thing a recruiter will open.` },
              { lead: "2. The company:", text: `the Bellido Asesoramientos company Page or, while you set it up, ${HUB}.` },
              { lead: "3. Your best project:", text: "NutriOps (optimization and price scraping) or whichever best shows data analysis." },
              { lead: "4. Free material:", text: `the UBA study palaces (${SITE}/educativo#material). A useful gift that shows how the team explains.` },
            ],
          },
          {
            id: "b-url",
            title: "5. Banner, photo and URL",
            bullets: [
              { lead: "Banner:", text: "the one above, ready to download: 1584 × 396 px, JPG or PNG under 8 MB. Your name and roles on the right, because the photo covers the bottom-left area (check the preview on mobile and desktop)." },
              { lead: "Photo:", text: "the same as your portfolio, facing the camera on a clean background. The official Help Center doesn't list exact photo specs: verify in LinkedIn." },
              { lead: "URL:", text: "you already have linkedin.com/in/matiasbellido, which is clean: keep it. Rules: 3 to 100 characters, no spaces, symbols or the word LinkedIn, and up to 5 changes every 6 months. Changing it breaks the links on your CV and portfolio." },
            ],
          },
          {
            id: "b-narrativa",
            title: "6. One story: data applied to real decisions",
            intro: "OneiricAi, NutriOps, your degree and Bellido Asesoramientos aren't scattered side projects: they're one thread in different settings.",
            bullets: [
              { lead: "The thread:", text: "“I use data to make better decisions”: in risk (Actuarial Science), in my own company (Bellido Asesoramientos), in optimization (NutriOps) and in product (OneiricAi, built in 4 hours at the SideQuest hackathon)." },
              { lead: "Where each goes:", text: "Bellido Asesoramientos under Experience; NutriOps and OneiricAi under Projects, linked to the company or to university; the degree under Education." },
              { lead: "How to describe them:", text: "every project starts with the problem and ends with a result or a number (price, time, people), never with a list of tools." },
            ],
          },
          {
            id: "b-recomendaciones",
            title: "7. Recommendations and skills",
            bullets: [
              { lead: "Recommendations:", text: "ask for 3 real ones: an adult fitness client (process and follow-up), a university student (how the team explains) and a professor or teammate from a data project (analysis). Send the request with 2 or 3 points they could mention, without writing it for them." },
              { lead: "Top skills (5):", text: "Python, SQL, R, statistical analysis and data analysis. Further down: Excel (Solver), Power BI, coaching and teaching. The total maximum varies by source (verify in LinkedIn)." },
            ],
          },
          {
            id: "b-servicios",
            title: "8. Services and creator mode",
            bullets: [
              { lead: "Services:", text: "added from “Add profile section” → “Services”. The request-services button and attachments need Premium Business (verify in LinkedIn how many services it allows). While job hunting, let the company Page show the services, not your profile." },
              { lead: "Creator mode:", text: "no longer exists as a toggle. LinkedIn removed it in 2024 and opened its tools (Follow button and analytics) to everyone: nothing to turn on." },
              { lead: "Primary button:", text: "while job hunting, keep “Connect”, which is what recruiters use (verify in LinkedIn where the setting is)." },
            ],
          },
          {
            id: "b-cv",
            title: "9. Staying consistent with your CV for internships (JP Morgan, Carrefour and similar)",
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
            title: "10. What NOT to do on your profile",
            bullets: [
              "A student-only headline or one full of adjectives (“passionate”, “proactive”).",
              "Two CTAs in your About (hire me and hire the services).",
              "Different facts on your CV, portfolio and LinkedIn.",
              "Showing everyone you're job hunting while selling services: if you use “Open to Work”, make it visible to recruiters only (LinkedIn notes it can't guarantee complete privacy).",
            ],
          },
        ],
      },
      {
        id: "empresa",
        label: "02",
        title: "What to put on the company LinkedIn",
        summary: "Name, logo, banner, tagline, About, details and button, with the banner and logo to download.",
        intro: "Goal: anyone arriving from a post or your profile understands in 5 seconds what Bellido Asesoramientos does, for whom, and how to reach it.",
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
        sections: [
          {
            id: "a-nombre",
            title: "1. Name, URL and website",
            bullets: [
              { lead: "Name:", text: "“Bellido Asesoramientos”, same as the logo and the website. No add-ons like “| Coaching & tutoring”: keywords belong in the tagline." },
              { lead: "Public URL:", text: "linkedin.com/company/bellido-asesoramientos. If it's taken, bellidoasesoramientos. Short, no years, no “official”." },
              { lead: "Website:", text: `${HUB}, the page that presents the company and its two areas.` },
            ],
          },
          {
            id: "a-imagenes",
            title: "2. Logo and cover",
            bullets: [
              { lead: "Logo:", text: "the one above, ready to download. 400 × 400 px recommended (minimum 268 × 268), PNG or JPEG up to 3 MB. The “B” reads at 40 px in the feed; the full wordmark doesn't." },
              { lead: "Cover:", text: "the one above, ready to download. 1512 × 256 px recommended per LinkedIn's Help Center, PNG or JPEG up to 3 MB. Check the mobile preview, where it gets cropped (verify in LinkedIn how much)." },
            ],
          },
          {
            id: "a-eslogan",
            title: "3. Tagline",
            intro: "Up to 120 characters. What you do + how. It shows under the name in search and mentions.",
            examples: [{ label: "Tagline", limit: 120, text: TAGLINE_EN }],
          },
          {
            id: "a-acerca",
            title: "4. About: problem → support → proof → CTA",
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
            title: "5. Industry, size, type and specialties",
            bullets: [
              { lead: "Industry:", text: "you pick only one. Choose the area that brings in more revenue: wellness and fitness services if it's fitness, education if it's tutoring (verify in LinkedIn the exact name in the dropdown)." },
              { lead: "Size:", text: "the real range counting the team (probably 2-10). Inflating it shows as soon as someone checks who works there." },
              { lead: "Company type:", text: "the self-owned or sole-proprietorship option (verify in LinkedIn the available options)." },
              { lead: "Specialties:", text: "the maximum varies by source (verify in LinkedIn). In this order: fitness coaching, strength training, mesocycle planning, private tutoring, math, statistics, economics, and programming with Python and SQL." },
            ],
          },
          {
            id: "a-boton",
            title: "6. Custom button",
            bullets: [
              "Button options per LinkedIn's Help Center: Visit website, Contact us, Learn more, Sign up, Register, Visit service page, Give, Volunteer, Request demo and Buy now.",
              { lead: "Recommended:", text: "“Contact us” with the WhatsApp link and a prefilled message (wa.me/5491168300606), or “Visit website” if you'd rather they read first." },
              { lead: "Important:", text: "without a Premium Company Page subscription the button only shows when visitors click “More”. Don't pay for that at first: the strong CTA lives in the pinned post." },
            ],
          },
          {
            id: "a-showcase",
            title: "7. Showcase Pages: one per area?",
            bullets: [
              "You can create up to 25 per parent Page, and each one belongs to a single parent Page.",
              { lead: "When they're worth it:", text: "when each area has its own audience and you can keep up at least 1 post a week on each for 2 months. Before that, they split your few followers." },
              { lead: "For now:", text: "one Page plus the graphics in “What to post”. Revisit it once both areas post consistently." },
            ],
          },
          {
            id: "a-no",
            title: "8. What NOT to do on the Page",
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
        id: "postear",
        label: "03",
        title: "What to post",
        summary: "Six graphics ready to download, each with its caption, and the plan for the first 30 days.",
        intro:
          "The graphics use the website's identity: black, cyan and gold, the “B” and the wordmark. Each one comes with its caption: download it, copy the text and post it from the company Page (then reshare it from your profile).",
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
        sections: [
          {
            id: "c-post-ae2",
            title: "POST LINKEDIN DEL TP AE2",
            intro: "Post about the Statistical Analysis II group project, with the prompt to regenerate it with /humanizer. Every fact comes from the matiasbellidor/trabajo_practico_AE2 repo (README and conclusion); the framing is INDEC's real GDP converted to monthly, not the EMAE. The post goes out in Spanish; the English version below is a faithful translation.",
            bullets: [
              { lead: "Hook 1 (chosen):", text: "“When Argentina's economy grows, does the AL30D bond go up? With 56 months of data, we found no evidence of that relationship (p = 0.994).” It's the project's question with its answer and a number; it reads without knowing statistics and fits before “see more”." },
              { lead: "Hook 2:", text: "“We had a p = 0.0142 and didn't take it as a result: it was 19 data points and the conclusion flipped when one quarter was removed.”" },
              { lead: "Hook 3:", text: "“We fixed every analysis decision before computing the first p-value. Then 56 months of data showed no relationship between GDP and the AL30D bond.”" },
              { lead: "Before posting:", text: "replace [TAGUEAR EQUIPO] with the group's mentions (María Victoria Acebedo, Melina Antonella Escalante, Luka Santino Orpianesi and Manuel Rodriguez are listed in the README) and post it from your profile." },
            ],
            examples: [
              { label: "Prompt for /humanizer", text: "/humanizer\n\nWrite a LinkedIn post in Rioplatense Spanish (voseo) about the Statistical Analysis II group project we defended last week. Use only these facts; don't add figures, results or names:\n\n- Course: Statistical Analysis II, FCE-UBA, Tito Lasanta's course, second term of 2026. Group project (Group 1), defended last week.\n- Question: is the monthly change in Argentina's real GDP associated with the change in the AL30D (the government's dollar bond maturing in 2030)?\n- Data: AL30D daily price (Data912) and INDEC's quarterly GDP at 2004 prices, seasonally adjusted with STL and converted to monthly with a cubic spline. 56 months, October 2021 to May 2026.\n- Method: simple linear regression as the main test (H0: β1 = 0, α = 0.05), plus multiple regression, ANOVA, difference of means, estimator, confidence interval and goodness of fit. Each tool coded in Python from its formula and checked against scipy and statsmodels. Method decisions were fixed in config.yaml before computing any p-value.\n- Result: β1 = 0.0154, 95% CI [−4.0639; 4.0948], p = 0.9940: H0 is not rejected. With next month's GDP, p = 0.3573. Difference of means, p = 0.9610.\n- Bounded size: even at the edge of the CI, one standard deviation of GDP (0.84 pp) would be associated with about 3.4 pp of bond change, while the bond typically moves 12.5 pp a month.\n- Exception: with non-interpolated quarterly data (n = 19), β1 = −4.5407 and p = 0.0142, with the opposite sign. Not taken as a result: fewer than 50 observations, and without 2024Q1 the decision flips.\n- Link (only one): https://matiasbellidor.github.io/trabajo_practico_AE2/\n\nInstructions:\n- Goal: position my brand as a technical profile (actuarial + data + applied AI) and showcase the work.\n- A 1–2 line hook with a concrete fact or tension, visible before \"see more\". Write 3 hook variants and pick one.\n- Briefly cover what the project is about, how we approached it and one central lesson.\n- Max 1,800 characters, short paragraphs, a single link.\n- Soft CTA, 3 to 5 hashtags and the [TAGUEAR EQUIPO] placeholder.\n- Direct, analytical tone, formal but human. No corporate fluff or stock phrases: eye-catching through specifics.\n- Humanizer pass: no \"not X but Y\" contrasts, no one-line closers, no forced triads, no stock AI filler words, no dash overuse, no inflated claims." },
              { label: "Final post (translation)", limit: 1800, text: "When Argentina's economy grows, does the AL30D bond go up? With 56 months of data, we found no evidence of that relationship (p = 0.994).\n\nLast week we defended our Statistical Analysis II group project at FCE-UBA (Tito Lasanta's course). We tested whether the monthly change in real GDP is associated with the change in the AL30D, the Argentine government's dollar bond maturing in 2030.\n\nWe used the bond's daily price (Data912) and INDEC's quarterly GDP, seasonally adjusted and converted to monthly with a spline, from October 2021 to May 2026. The main test was a simple regression, alongside multiple regression, ANOVA and a difference of means, each tool coded from its formula and checked against scipy and statsmodels. All method decisions were fixed before computing the first p-value.\n\nWhat I take away is how to read a result that doesn't reject H0. It doesn't prove the relationship is zero, but the β1 interval bounds it: even at its edge, a typical GDP move would explain about 3.4 points of a bond that moves 12.5 a month. The quarterly sample produced a p = 0.0142 that we didn't take as a finding, because it was 19 data points and the decision flipped when a single quarter was removed.\n\nCode, data and presentation: https://matiasbellidor.github.io/trabajo_practico_AE2/\n\nThanks to the team: [TAGUEAR EQUIPO]. If you work with Argentine market data, I'd like to hear how you would have approached it.\n\n#Statistics #DataAnalysis #ActuarialScience #FCEUBA #Python" },
            ],
          },
          {
            id: "c-pilares",
            title: "1. Content pillars that connect both areas",
            bullets: [
              { lead: "Method:", text: "the same cycle at the gym and in study: diagnosis, plan, follow-up and adjustment (graphics 2 and 4)." },
              { lead: "Behind the scenes:", text: "how a plan or a syllabus gets built and what WhatsApp follow-up looks like (graphic 5)." },
              { lead: "Results with permission:", text: "a client's progress with written consent, or common student questions answered, no names (graphic 6)." },
              { lead: "Services:", text: "what you offer and how to start, once a month at most (graphic 3)." },
            ],
          },
          {
            id: "c-ritmo",
            title: "2. Rhythm",
            bullets: [
              { lead: "Company Page:", text: "2 posts a week, always on the same days." },
              { lead: "Your profile:", text: "reshare each company post with 2 or 3 lines of your own, and add something of your own about data or your degree once a week." },
              "Each post allows up to 3,000 characters; for anything longer, write an article. You don't need to use them all: what shows before “see more” has to hook on its own.",
            ],
          },
          {
            id: "c-fijada",
            title: "3. Pinned and featured posts",
            bullets: [
              "You can pin one post at a time to the top, and feature up to 3 in the Featured section of the Home tab (a super admin does it). Pinning a post doesn't add it to Featured.",
              { lead: "Pinned:", text: "graphic 1, the launch." },
              { lead: "Featured:", text: "the launch, the method (graphic 2) and a real result shared with permission." },
            ],
          },
          {
            id: "c-lanzamiento",
            title: "4. 30-day launch",
            intro: "First followers without spam: invite only people connected to fitness, education or UBA, and let your profile do the rest.",
            weeks: [
              {
                title: "Days 1–7 · Complete Page",
                items: [
                  "Name, URL, website, industry, size, type, logo, cover, tagline, About, specialties and button.",
                  "Link your Bellido Asesoramientos roles to the company Page (part 01, point 3).",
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
            title: "5. Consistency rules",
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
    sources: SOURCES.map((s) => ({ label: s.en, url: s.url })),
  },
};
