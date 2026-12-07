// lib/landings.ts
// Páginas de servicio pensadas para una búsqueda concreta (plan SEO 2026-12-05).
//
// Una URL = una intención: cada página responde una búsqueda de alguien que
// quiere contratar ("desarrollo de software Córdoba", "nearshore software
// development"...). La respuesta va arriba (answer-first, para Google y para
// los motores de IA), después lo que hace falta para decidir, casos reales y
// preguntas frecuentes, que también viajan como FAQPage en JSON-LD.
//
// Las búsquedas salieron de las sugerencias de Google (Keyword Planner no dejó
// entrar sin campaña). Sin precios publicados: decisión de Franco, cada
// proyecto se presupuesta aparte.

import type { Locale } from './i18n';

export interface LandingBlock {
  title: string;
  text: string;
}

export interface LandingContent {
  meta: { title: string; description: string };
  /** Nombre corto para breadcrumbs y enlaces entre páginas. */
  name: string;
  h1: string;
  /** La respuesta directa a la búsqueda. Primer párrafo de la página. */
  lead: string;
  cta: string;
  blocksTitle: string;
  blocks: LandingBlock[];
  stepsTitle: string;
  steps: LandingBlock[];
  casesTitle: string;
  faqTitle: string;
  faqSubtitle: string;
  faq: { q: string; a: string }[];
}

export interface Landing {
  slug: string;
  /** Case studies que se muestran, por slug de app/data/projects.ts. */
  cases: string[];
  serviceType: string;
  content: Record<Locale, LandingContent>;
}

const STEPS_ES: LandingBlock[] = [
  {
    title: 'Primera reunión',
    text: 'Nos contás qué necesitás y qué tiene que resolver el proyecto. Dura media hora y es por videollamada.',
  },
  {
    title: 'Alcance y precio cerrado',
    text: 'Recibís una propuesta por escrito con las pantallas, las funciones, los plazos y el precio final.',
  },
  {
    title: 'Desarrollo con avances semanales',
    text: 'Cada semana ves el proyecto funcionando y lo ajustamos con vos. Se paga por etapas.',
  },
  {
    title: 'Entrega y soporte',
    text: 'El código, el dominio y las cuentas quedan a nombre de tu empresa. Incluye un período de soporte después del lanzamiento.',
  },
];

const STEPS_EN: LandingBlock[] = [
  {
    title: 'Intro call',
    text: 'You tell us what you need and what the project has to solve. It takes half an hour over video.',
  },
  {
    title: 'Fixed scope and price',
    text: 'You get a written proposal with the screens, features, timeline and final price.',
  },
  {
    title: 'Weekly progress',
    text: 'Every week you see the project running and we adjust it with you. Payments are split in stages.',
  },
  {
    title: 'Handover and support',
    text: 'The code, domain and accounts are in your company’s name. A support period after launch is included.',
  },
];

const OWNERSHIP_ES = {
  q: '¿El código queda a nombre de mi empresa?',
  a: 'Sí. El código, el repositorio, el dominio y las cuentas de los servicios quedan bajo tu control desde el primer día.',
};
const OWNERSHIP_EN = {
  q: 'Who owns the code?',
  a: 'You do. The code, the repository, the domain and the service accounts are under your control from day one.',
};

export const LANDINGS: Landing[] = [
  // ------------------------------------------------------------------ Web
  {
    slug: 'custom-web-development',
    cases: ['acer0', 'tecnomar', 'grupo-el-triunfo'],
    serviceType: 'Custom web development',
    content: {
      es: {
        meta: {
          title: 'Página Web a Medida para Empresas: Cómo se Presupuesta',
          description:
            'Qué define el presupuesto de una página web a medida: pantallas, pagos online, panel de administración e integraciones. Precio cerrado antes de empezar y la web a nombre de tu empresa.',
        },
        name: 'Página web a medida',
        h1: 'Página web a medida para empresas',
        lead: 'El presupuesto de una página web a medida depende de cuatro cosas: cuántas pantallas tiene, si cobra online, si tu equipo necesita un panel para cargar contenido y con qué sistemas se conecta. Con eso definido armamos un precio cerrado antes de empezar, y ese número se mantiene durante todo el proyecto.',
        cta: 'Pedí tu presupuesto',
        blocksTitle: 'Qué define el presupuesto',
        blocks: [
          {
            title: 'Pantallas y contenido',
            text: 'Una web institucional de cinco a ocho secciones es el punto de partida. Cada sección con diseño propio suma tiempo de diseño y desarrollo.',
          },
          {
            title: 'Pagos online',
            text: 'Cobrar con Mercado Pago o Stripe suma carrito, checkout, mails de confirmación y el registro de cada pago.',
          },
          {
            title: 'Panel de administración',
            text: 'Si tu equipo va a cargar productos, precios o novedades, la web lleva un panel propio con usuarios y permisos.',
          },
          {
            title: 'Integraciones e idiomas',
            text: 'Conectar la web con tu sistema de gestión, un CRM o Google Calendar, o sumar un segundo idioma, se presupuesta por integración.',
          },
          {
            title: '3D y animaciones',
            text: 'Escenas 3D y animaciones que acompañan el scroll llevan un modelo hecho a medida, como en la web de Tecnomar.',
          },
        ],
        stepsTitle: 'Cómo trabajamos',
        steps: STEPS_ES,
        casesTitle: 'Webs a medida que hicimos',
        faqTitle: 'Preguntas frecuentes',
        faqSubtitle: 'Presupuesto, plazos y qué queda a tu nombre.',
        faq: [
          {
            q: '¿Cuánto cuesta una página web a medida?',
            a: 'Depende del alcance: cantidad de pantallas, pagos online, panel de administración e integraciones. Después de una primera reunión te enviamos un presupuesto cerrado, con el precio final y los plazos por escrito.',
          },
          {
            q: '¿Cuánto tarda en estar online?',
            a: 'Entre 1 y 3 semanas para una landing, y entre 2 y 4 para una web con pagos, panel o integraciones. Los proyectos de mayor alcance pueden requerir más tiempo; el plazo final queda definido en la propuesta.',
          },
          {
            q: '¿Puedo cargar el contenido yo?',
            a: 'Sí, cuando el proyecto incluye panel de administración. Tu equipo carga productos, precios y novedades sin tocar código.',
          },
          {
            q: '¿Qué costos mensuales tiene?',
            a: 'El hosting y el dominio se pagan a nombre de tu empresa y los detallamos en el presupuesto. El mantenimiento mensual es opcional.',
          },
          OWNERSHIP_ES,
        ],
      },
      en: {
        meta: {
          title: 'Custom Web Development for Businesses | Franco Seiler',
          description:
            'What drives the cost of a custom website: screens, online payments, an admin panel and integrations. Fixed price before we start, and the site is owned by your company.',
        },
        name: 'Custom web development',
        h1: 'Custom web development for businesses',
        lead: 'The cost of a custom website comes down to four things: how many screens it has, whether it takes payments, whether your team needs an admin panel to manage content, and which systems it connects to. Once those are defined we set a fixed price before we start, and that number holds for the whole project.',
        cta: 'Get a quote',
        blocksTitle: 'What drives the price',
        blocks: [
          {
            title: 'Screens and content',
            text: 'A company website with five to eight sections is the starting point. Every section with its own design adds design and development time.',
          },
          {
            title: 'Online payments',
            text: 'Taking payments with Stripe or Mercado Pago adds a cart, checkout, confirmation emails and a record of every payment.',
          },
          {
            title: 'Admin panel',
            text: 'If your team will manage products, prices or news, the site gets its own panel with users and permissions.',
          },
          {
            title: 'Integrations and languages',
            text: 'Connecting the site to your ERP, a CRM or Google Calendar, or adding a second language, is quoted per integration.',
          },
          {
            title: '3D and motion',
            text: '3D scenes and scroll-driven animation need a custom-built model, as in the Tecnomar website.',
          },
        ],
        stepsTitle: 'How we work',
        steps: STEPS_EN,
        casesTitle: 'Custom websites we built',
        faqTitle: 'Frequently asked questions',
        faqSubtitle: 'Pricing, timelines and what you own.',
        faq: [
          {
            q: 'How much does a custom website cost?',
            a: 'It depends on the scope: number of screens, online payments, an admin panel and integrations. After an intro call we send a fixed quote with the final price and timeline in writing.',
          },
          {
            q: 'How long until it is live?',
            a: '1 to 3 weeks for a landing page, and 2 to 4 for a site with payments, an admin panel or integrations. Larger projects may require more time; the final timeline is set in the proposal.',
          },
          {
            q: 'Can my team update the content?',
            a: 'Yes, when the project includes an admin panel. Your team manages products, prices and news without touching code.',
          },
          {
            q: 'What are the monthly costs?',
            a: 'Hosting and domain are billed to your company and listed in the quote. Monthly maintenance is optional.',
          },
          OWNERSHIP_EN,
        ],
      },
    },
  },

  // ------------------------------------------------------------- IA
  {
    slug: 'ai-automation',
    cases: ['arventa', 'comply-dq', 'bgv-mayorista'],
    serviceType: 'Business process automation with AI',
    content: {
      es: {
        meta: {
          title: 'Automatización de Procesos con IA para Pymes y Empresas',
          description:
            'Automatizamos con inteligencia artificial las tareas repetitivas de tu empresa: cobranzas, lectura de documentos, atención de consultas y reportes. Empezamos por el proceso que más horas consume.',
        },
        name: 'Automatización con IA',
        h1: 'Automatización de procesos con IA para empresas',
        lead: 'Automatizar con IA es pasarle a un sistema las tareas repetitivas que hoy tu equipo hace a mano: responder consultas, sacar datos de documentos, hacer el seguimiento de cobranzas o armar reportes. Empezamos por el proceso que más horas consume, lo automatizamos y medimos cuánto tiempo libera.',
        cta: 'Contanos tu proceso',
        blocksTitle: 'Qué se puede automatizar',
        blocks: [
          {
            title: 'Cobranzas y seguimiento',
            text: 'Recordatorios de pago por mail y por llamada con agentes de voz, como en la plataforma de cobranzas que construimos para una fintech.',
          },
          {
            title: 'Lectura de documentos',
            text: 'Extraer datos de licencias, facturas o certificados y avisar antes de que venzan, como en ComplyDQ para flotas de transporte.',
          },
          {
            title: 'Atención y ventas',
            text: 'Un asistente que responde consultas, recomienda productos y toma pedidos a cualquier hora, como el de BGV Mayorista.',
          },
          {
            title: 'Carga de datos y reportes',
            text: 'Los datos pasan solos entre planillas, mails y tu sistema de gestión, y los reportes se arman sin copiar y pegar.',
          },
        ],
        stepsTitle: 'Cómo lo hacemos',
        steps: [
          {
            title: 'Diagnóstico',
            text: 'Revisamos con tu equipo los procesos del día a día y elegimos el que más horas consume.',
          },
          {
            title: 'Primera automatización',
            text: 'Automatizamos ese proceso y lo probás con casos reales de tu empresa.',
          },
          {
            title: 'Conexión con tus herramientas',
            text: 'Lo integramos con lo que ya usás: mail, WhatsApp, planillas, tu CRM o tu sistema de gestión.',
          },
          {
            title: 'Medición y ajustes',
            text: 'Medimos las horas que libera y sumamos el siguiente proceso cuando el primero funciona solo.',
          },
        ],
        casesTitle: 'Automatizaciones con IA que construimos',
        faqTitle: 'Preguntas frecuentes',
        faqSubtitle: 'Por dónde empezar, plazos y datos.',
        faq: [
          {
            q: '¿Qué procesos conviene automatizar primero?',
            a: 'Los que se repiten todos los días, siguen pasos conocidos y hoy dependen de copiar datos de un lugar a otro. Suelen ser cobranzas, carga de documentos, respuestas a consultas frecuentes y reportes.',
          },
          {
            q: '¿Tengo que cambiar los sistemas que uso?',
            a: 'La automatización se conecta con las herramientas que ya usa tu equipo: mail, WhatsApp, planillas, CRM o sistema de gestión.',
          },
          {
            q: '¿Cuánto tarda una automatización?',
            a: 'Una automatización puntual lleva entre 1 y 3 semanas. Una plataforma completa, entre 2 y 4. Los proyectos de mayor alcance pueden requerir más tiempo; el plazo final queda definido en la propuesta.',
          },
          {
            q: '¿Qué pasa con los datos de mi empresa?',
            a: 'Definimos con vos qué datos usa la IA y dónde se guardan. Las cuentas y las claves de los servicios quedan a nombre de tu empresa.',
          },
          OWNERSHIP_ES,
        ],
      },
      en: {
        meta: {
          title: 'AI Process Automation for Small and Mid-Size Businesses',
          description:
            'We automate repetitive work with AI: collections, document processing, customer inquiries and reporting. We start with the process that takes your team the most hours.',
        },
        name: 'AI automation',
        h1: 'AI process automation for businesses',
        lead: 'AI automation hands the repetitive work your team does by hand to a system: answering inquiries, pulling data out of documents, following up on payments or building reports. We start with the process that takes the most hours, automate it and measure how much time it frees up.',
        cta: 'Tell us about your process',
        blocksTitle: 'What can be automated',
        blocks: [
          {
            title: 'Collections and follow-up',
            text: 'Payment reminders by email and by phone with AI voice agents, as in the accounts receivable platform we built for a fintech.',
          },
          {
            title: 'Document processing',
            text: 'Pulling data from licenses, invoices or certificates and flagging them before they expire, as in ComplyDQ for trucking fleets.',
          },
          {
            title: 'Support and sales',
            text: 'An assistant that answers questions, recommends products and takes orders at any hour, like the one in BGV Mayorista.',
          },
          {
            title: 'Data entry and reporting',
            text: 'Data moves on its own between spreadsheets, email and your ERP, and reports build themselves.',
          },
        ],
        stepsTitle: 'How we do it',
        steps: [
          {
            title: 'Assessment',
            text: 'We review your team’s day-to-day processes and pick the one that takes the most hours.',
          },
          {
            title: 'First automation',
            text: 'We automate that process and you test it with real cases from your business.',
          },
          {
            title: 'Connected to your tools',
            text: 'We integrate it with what you already use: email, WhatsApp, spreadsheets, your CRM or ERP.',
          },
          {
            title: 'Measure and expand',
            text: 'We measure the hours it frees up and add the next process once the first one runs on its own.',
          },
        ],
        casesTitle: 'AI automations we built',
        faqTitle: 'Frequently asked questions',
        faqSubtitle: 'Where to start, timelines and data.',
        faq: [
          {
            q: 'Which processes should we automate first?',
            a: 'The ones that repeat every day, follow known steps and depend on copying data from one place to another. Usually collections, document intake, common customer questions and reporting.',
          },
          {
            q: 'Do we need to replace our current systems?',
            a: 'The automation connects to the tools your team already uses: email, WhatsApp, spreadsheets, CRM or ERP.',
          },
          {
            q: 'How long does an automation take?',
            a: 'A focused automation takes 1 to 3 weeks. A full platform, 2 to 4. Larger projects may require more time; the final timeline is set in the proposal.',
          },
          {
            q: 'What happens with our data?',
            a: 'We define with you which data the AI uses and where it is stored. Service accounts and API keys are in your company’s name.',
          },
          OWNERSHIP_EN,
        ],
      },
    },
  },

  // ------------------------------------------------------------- CRM
  // Búsquedas con demanda (2026-12-05): "custom crm development" (EN) y
  // "sistema de gestión a medida" / "software de gestión para empresas" (ES).
  {
    slug: 'custom-crm-development',
    cases: ['comply-dq', 'lexmax', 'home-trades-online'],
    serviceType: 'Custom CRM and management system development',
    content: {
      es: {
        meta: {
          title: 'Sistema de Gestión y CRM a Medida para Empresas | Franco Seiler',
          description:
            'Desarrollamos sistemas de gestión y CRM a medida: clientes, pedidos, stock, turnos y documentación en una sola plataforma, con roles, reportes e integraciones.',
        },
        name: 'Sistemas de gestión y CRM a medida',
        h1: 'Sistema de gestión y CRM a medida para empresas',
        lead: 'Desarrollamos sistemas de gestión y CRM a medida para empresas que ya no entran en planillas ni en un software genérico. Reunimos clientes, pedidos, stock, turnos o documentación en una sola plataforma web, con los permisos, reportes e integraciones que necesita tu equipo. Precio cerrado antes de empezar y el código queda a nombre de tu empresa.',
        cta: 'Contanos cómo trabaja tu equipo',
        blocksTitle: 'Qué puede incluir tu sistema',
        blocks: [
          {
            title: 'Clientes y ventas',
            text: 'Fichas de clientes, oportunidades, presupuestos e historial de cada contacto, con el embudo de venta que usa tu empresa.',
          },
          {
            title: 'Operación diaria',
            text: 'Pedidos, stock, turnos, expedientes o documentación, con estados, vencimientos y avisos automáticos.',
          },
          {
            title: 'Roles y permisos',
            text: 'Cada persona ve y edita lo que le corresponde. Varias sucursales o empresas pueden convivir en la misma plataforma.',
          },
          {
            title: 'Reportes y tableros',
            text: 'Indicadores en tiempo real y exportaciones a Excel o PDF para la dirección y el contador.',
          },
          {
            title: 'Integraciones',
            text: 'Mercado Pago, Stripe, Gmail, Telegram y los sistemas que ya usás.',
          },
        ],
        stepsTitle: 'Cómo trabajamos',
        steps: STEPS_ES,
        casesTitle: 'Sistemas que desarrollamos',
        faqTitle: 'Preguntas frecuentes',
        faqSubtitle: 'Plazos, migración de datos y qué queda a tu nombre.',
        faq: [
          {
            q: '¿Cuándo conviene un sistema a medida?',
            a: 'Cuando tu equipo resuelve el trabajo con varias planillas y herramientas sueltas, cuando un software genérico te obliga a cambiar cómo trabajás, o cuando pagás licencias por usuario que crecen con la empresa.',
          },
          {
            q: '¿Cuánto tarda en estar funcionando?',
            a: 'Una primera versión con las funciones principales suele estar lista en 2 a 4 semanas. Los proyectos de mayor alcance pueden requerir más tiempo; el plazo final queda definido en la propuesta. Después se suman módulos por etapas, con el sistema ya en uso.',
          },
          {
            q: '¿Pueden pasar los datos de nuestras planillas o del sistema actual?',
            a: 'Sí. Importamos clientes, productos e historial desde Excel, Google Sheets o la base de datos del sistema anterior.',
          },
          {
            q: '¿Se puede usar desde el celular?',
            a: 'Sí. Es una plataforma web que funciona en computadora, tablet y celular, sin instalar nada.',
          },
          OWNERSHIP_ES,
        ],
      },
      en: {
        meta: {
          title: 'Custom CRM Development for Businesses | Franco Seiler',
          description:
            'Custom CRM and business management systems: clients, orders, inventory, bookings and documents in one platform, with roles, reports and integrations.',
        },
        name: 'Custom CRM development',
        h1: 'Custom CRM development for businesses',
        lead: 'We build custom CRMs and business management systems for companies that have outgrown spreadsheets and off-the-shelf tools. Clients, orders, inventory, bookings or documents live in one web platform, with the permissions, reports and integrations your team needs. Fixed price before we start, and the code belongs to your company.',
        cta: 'Tell us how your team works',
        blocksTitle: 'What your system can include',
        blocks: [
          {
            title: 'Clients and sales',
            text: 'Client records, deals, quotes and the full history of every contact, following your own sales pipeline.',
          },
          {
            title: 'Daily operations',
            text: 'Orders, inventory, bookings, case files or documents, with statuses, expiry dates and automatic alerts.',
          },
          {
            title: 'Roles and permissions',
            text: 'Each person sees and edits what they should. Several branches or companies can share the same platform.',
          },
          {
            title: 'Reports and dashboards',
            text: 'Live metrics and Excel or PDF exports for management and accounting.',
          },
          {
            title: 'Integrations',
            text: 'Stripe, Gmail, Telegram and the tools you already use.',
          },
        ],
        stepsTitle: 'How we work',
        steps: STEPS_EN,
        casesTitle: 'Systems we built',
        faqTitle: 'Frequently asked questions',
        faqSubtitle: 'Timelines, data migration and what you own.',
        faq: [
          {
            q: 'When does a custom CRM make sense?',
            a: 'When your team runs the business across several spreadsheets and disconnected tools, when an off-the-shelf product forces you to change how you work, or when per-seat licenses keep growing with the company.',
          },
          {
            q: 'How long until it is running?',
            a: 'A first version with the core features is usually ready in 2 to 4 weeks. Larger projects may require more time; the final timeline is set in the proposal. More modules are added in stages while the system is already in use.',
          },
          {
            q: 'Can you migrate our current data?',
            a: 'Yes. We import clients, products and history from Excel, Google Sheets or your current system’s database.',
          },
          {
            q: 'Does it work on mobile?',
            a: 'Yes. It is a web platform that runs on desktop, tablet and phone with nothing to install.',
          },
          OWNERSHIP_EN,
        ],
      },
    },
  },

  // ------------------------------------------------------------- Córdoba
  {
    slug: 'software-development-cordoba',
    cases: ['acer0', 'grupo-el-triunfo', 'bgv-mayorista'],
    serviceType: 'Custom software development',
    content: {
      es: {
        meta: {
          title: 'Desarrollo de Software a Medida en Córdoba | Franco Seiler',
          description:
            'Estudio de desarrollo de software en Córdoba, Argentina. Webs a medida, tiendas online con Mercado Pago, sistemas de gestión y automatizaciones con IA para empresas.',
        },
        name: 'Desarrollo de software en Córdoba',
        h1: 'Desarrollo de software a medida en Córdoba',
        lead: 'Somos un estudio de desarrollo de software de Córdoba, Argentina. Construimos webs a medida, tiendas online, sistemas de gestión y automatizaciones con IA para empresas de Córdoba, del resto del país y del exterior. Trabajás directamente con quienes escriben el código, con un precio cerrado antes de empezar.',
        cta: 'Hablemos de tu proyecto',
        blocksTitle: 'Qué desarrollamos',
        blocks: [
          {
            title: 'Webs a medida',
            text: 'Sitios institucionales y webs con panel de administración, pensados para que tu empresa venda y se presente mejor.',
          },
          {
            title: 'Tiendas online con Mercado Pago',
            text: 'Catálogo, carrito, checkout y precios por tipo de cliente, como en Acer0 y BGV Mayorista.',
          },
          {
            title: 'Sistemas de gestión',
            text: 'Plataformas internas para stock, pedidos, turnos o clientes, hechas a la medida de cómo trabaja tu equipo.',
          },
          {
            title: 'Automatizaciones con IA',
            text: 'Asistentes que responden consultas y procesos que hoy se hacen a mano y pasan a hacerse solos.',
          },
        ],
        stepsTitle: 'Cómo trabajamos',
        steps: STEPS_ES,
        casesTitle: 'Proyectos para empresas argentinas',
        faqTitle: 'Preguntas frecuentes',
        faqSubtitle: 'Dónde estamos, cómo trabajamos y qué queda a tu nombre.',
        faq: [
          {
            q: '¿Dónde está el estudio?',
            a: 'En la provincia de Córdoba, Argentina. Las reuniones son por videollamada, así trabajamos igual con empresas de cualquier ciudad.',
          },
          {
            q: '¿Trabajan con empresas de otras provincias o del exterior?',
            a: 'Sí. Tenemos clientes en Argentina, Estados Unidos, Canadá y Europa.',
          },
          {
            q: '¿Cómo se cotiza un proyecto?',
            a: 'Después de una primera reunión enviamos un presupuesto cerrado según el alcance, con el precio final y los plazos por escrito.',
          },
          {
            q: '¿Pueden trabajar sobre un sistema que ya tenemos?',
            a: 'Sí. Mejoramos sistemas existentes, migramos tecnologías y sumamos funciones nuevas.',
          },
          OWNERSHIP_ES,
        ],
      },
      en: {
        meta: {
          title: 'Software Development Company in Córdoba, Argentina',
          description:
            'Software development studio in Córdoba, Argentina. Custom websites, online stores, management systems and AI automation for companies in Argentina and abroad.',
        },
        name: 'Software development in Córdoba',
        h1: 'Custom software development in Córdoba, Argentina',
        lead: 'We are a software development studio in Córdoba, Argentina. We build custom websites, online stores, management systems and AI automation for companies in Córdoba, across Argentina and abroad. You work directly with the people writing the code, with a fixed price before we start.',
        cta: 'Talk about your project',
        blocksTitle: 'What we build',
        blocks: [
          {
            title: 'Custom websites',
            text: 'Company websites and sites with an admin panel, built to help your business sell and present itself.',
          },
          {
            title: 'Online stores',
            text: 'Catalog, cart, checkout and per-customer pricing with Mercado Pago or Stripe, as in Acer0 and BGV Mayorista.',
          },
          {
            title: 'Management systems',
            text: 'Internal platforms for stock, orders, bookings or customers, built around how your team works.',
          },
          {
            title: 'AI automation',
            text: 'Assistants that answer inquiries and processes your team does by hand that start running on their own.',
          },
        ],
        stepsTitle: 'How we work',
        steps: STEPS_EN,
        casesTitle: 'Projects for Argentine companies',
        faqTitle: 'Frequently asked questions',
        faqSubtitle: 'Where we are, how we work and what you own.',
        faq: [
          {
            q: 'Where is the studio?',
            a: 'In the province of Córdoba, Argentina. Meetings are over video, so we work the same way with companies in any city.',
          },
          {
            q: 'Do you work with companies outside Córdoba?',
            a: 'Yes. We have clients in Argentina, the United States, Canada and Europe.',
          },
          {
            q: 'How do you price a project?',
            a: 'After an intro call we send a fixed quote based on the scope, with the final price and timeline in writing.',
          },
          {
            q: 'Can you work on a system we already have?',
            a: 'Yes. We improve existing systems, migrate technologies and add new features.',
          },
          OWNERSHIP_EN,
        ],
      },
    },
  },

  // ------------------------------------------------------------- Nearshore
  {
    slug: 'nearshore-software-development',
    cases: ['bellum', 'comply-dq', 'ateevo-wholesale'],
    serviceType: 'Nearshore software development',
    content: {
      en: {
        meta: {
          title: 'Nearshore Software Development from Argentina | Franco Seiler',
          description:
            'Nearshore software studio in Argentina building client portals, compliance platforms, B2B e-commerce and AI automation for companies and agencies in the US and Canada. Your hours, in English, fixed price.',
        },
        name: 'Nearshore software development',
        h1: 'Nearshore software development from Argentina',
        lead: 'We are a software studio in Córdoba, Argentina, building custom platforms, client portals and automations for companies and agencies in the US and Canada. Argentina is one to two hours ahead of US Eastern time, so we work during your business hours, in English, and you talk directly with the people writing the code.',
        cta: 'Book an intro call',
        blocksTitle: 'How the engagement works',
        blocks: [
          {
            title: 'Your business hours',
            text: 'Full overlap with Eastern and Central time, and a shared morning with the West Coast. Calls and replies happen the same day.',
          },
          {
            title: 'Fixed scope, fixed price',
            text: 'A written proposal with screens, features, timeline and price before we start. Invoiced in USD and paid in stages.',
          },
          {
            title: 'Direct communication in English',
            text: 'Weekly demos, written updates and documentation in English, with the developers building your product.',
          },
          {
            title: 'White-label for agencies',
            text: 'Agencies bring us in for the technical side of their client projects. We build under the agency’s brand and the agency keeps the client relationship.',
          },
        ],
        stepsTitle: 'From first call to launch',
        steps: STEPS_EN,
        casesTitle: 'Platforms we built for US and Canadian clients',
        faqTitle: 'Frequently asked questions',
        faqSubtitle: 'Time zones, communication, pricing and ownership.',
        faq: [
          {
            q: 'What is the time difference with the US?',
            a: 'Argentina is one to two hours ahead of US Eastern time and four to five hours ahead of Pacific time, depending on daylight saving. That gives a full shared workday with the East Coast and Central time.',
          },
          {
            q: 'Is all communication in English?',
            a: 'Yes. Calls, written updates, documentation and code comments are in English.',
          },
          {
            q: 'How do you price and invoice?',
            a: 'Fixed price per scope, agreed before we start, invoiced in USD and paid in stages.',
          },
          {
            q: 'Do you work white-label with agencies?',
            a: 'Yes. We build under the agency’s brand, join client calls when the agency wants us to, and the agency keeps the client relationship.',
          },
          OWNERSHIP_EN,
        ],
      },
      es: {
        meta: {
          title: 'Desarrollo de Software Nearshore desde Argentina',
          description:
            'Estudio de software en Argentina que desarrolla portales de clientes, plataformas de compliance, e-commerce B2B y automatizaciones con IA para empresas y agencias de Estados Unidos y Canadá.',
        },
        name: 'Desarrollo nearshore',
        h1: 'Desarrollo de software nearshore desde Argentina',
        lead: 'Somos un estudio de software de Córdoba, Argentina, que construye plataformas a medida, portales de clientes y automatizaciones para empresas y agencias de Estados Unidos y Canadá. Argentina está una o dos horas adelante del horario del este de EE.UU., así que trabajamos en el horario del cliente, en inglés, y el cliente habla directamente con quienes escriben el código.',
        cta: 'Agendá una llamada',
        blocksTitle: 'Cómo es el trabajo',
        blocks: [
          {
            title: 'Mismo horario',
            text: 'Jornada compartida completa con el este y el centro de EE.UU., y la mañana con la costa oeste.',
          },
          {
            title: 'Alcance y precio cerrados',
            text: 'Propuesta por escrito con pantallas, funciones, plazos y precio antes de empezar. Facturado en dólares y pagado por etapas.',
          },
          {
            title: 'Comunicación directa en inglés',
            text: 'Demos semanales, avances por escrito y documentación en inglés, con quienes desarrollan el producto.',
          },
          {
            title: 'White-label para agencias',
            text: 'Las agencias nos suman para la parte técnica de sus proyectos. Construimos con la marca de la agencia y la agencia mantiene la relación con su cliente.',
          },
        ],
        stepsTitle: 'De la primera llamada al lanzamiento',
        steps: STEPS_ES,
        casesTitle: 'Plataformas para clientes de EE.UU. y Canadá',
        faqTitle: 'Preguntas frecuentes',
        faqSubtitle: 'Horarios, idioma, precio y propiedad del código.',
        faq: [
          {
            q: '¿Qué diferencia horaria hay con Estados Unidos?',
            a: 'Argentina está una o dos horas adelante del horario del este de EE.UU. y cuatro o cinco del pacífico, según el horario de verano.',
          },
          {
            q: '¿La comunicación es en inglés?',
            a: 'Sí. Llamadas, avances, documentación y comentarios del código van en inglés.',
          },
          {
            q: '¿Cómo se cotiza y se factura?',
            a: 'Precio cerrado por alcance, acordado antes de empezar, facturado en dólares y pagado por etapas.',
          },
          {
            q: '¿Trabajan white-label con agencias?',
            a: 'Sí. Construimos con la marca de la agencia, participamos de las llamadas con su cliente si la agencia lo pide, y la relación con el cliente queda de su lado.',
          },
          OWNERSHIP_ES,
        ],
      },
    },
  },
];

export function getLanding(slug: string): Landing | undefined {
  return LANDINGS.find((landing) => landing.slug === slug);
}
