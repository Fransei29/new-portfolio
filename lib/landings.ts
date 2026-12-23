// lib/landings.ts
// Páginas de servicio pensadas para una búsqueda concreta (plan SEO 2026-12-05).
//
// Una URL = una intención: cada página responde una búsqueda de alguien que
// quiere contratar ("desarrollo de software Córdoba", "nearshore software
// development"...). La respuesta va arriba (answer-first, para Google y para
// los motores de IA), después lo que hace falta para decidir, casos reales y
// preguntas frecuentes, que también viajan como FAQPage en JSON-LD.
//
// Búsquedas y volúmenes: docs/PLAN_SEO_GLOBAL.md y docs/seo-data/.
// Plazo único en todo el sitio: 1 a 3 semanas una landing o automatización
// puntual, 2 a 3 una primera versión acotada, y lo más grande en la propuesta. Sin precios publicados: decisión de Franco, cada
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
  /** Artículo del blog que profundiza la búsqueda, solo si existe en ese idioma. */
  guide?: { slug: string; name: string };
}

export interface Landing {
  slug: string;
  /** Case studies que se muestran, por slug de app/data/projects.ts. */
  cases: string[];
  serviceType: string;
  /** Producto real del encabezado: captura en la compu y otra en el celu. */
  visual: { screen: string; phone: string; phoneLeft?: boolean };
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
    visual: { screen: '/sinmarco/img/img/Acero-web/acero-03.webp', phone: '/home-mobile/tecnomar.webp' },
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
            a: 'Entre 1 y 3 semanas para una landing, y entre 2 y 3 para una primera versión con pagos, panel o integraciones y alcance acotado. En proyectos más grandes, el plazo se define en la propuesta.',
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
            a: '1 to 3 weeks for a landing page, and 2 to 3 for a first version with payments, an admin panel or integrations and a focused scope. For larger projects, the timeline is set in the proposal.',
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

  // ------------------------------------------------------------- Software a medida
  // URL principal de "software a medida" (AR: 140/mes) y de "custom software
  // development company" (EE.UU.: 2.400/mes, largo plazo). La página de Córdoba
  // queda solo para las búsquedas que nombran la ciudad.
  {
    slug: 'custom-software-development',
    cases: ['bellum', 'comply-dq', 'ateevo-wholesale'],
    visual: { screen: '/sinmarco/atevo/622shots_so.webp', phone: '/home-mobile/comply-dq.webp' },
    serviceType: 'Custom software development',
    content: {
      es: {
        meta: {
          title: 'Software a Medida para Empresas en Argentina | Franco Seiler',
          description:
            'Desarrollo de software a medida para empresas: sistemas internos, portales de clientes y plataformas web. Alcance y precio cerrados antes de empezar, y el código a nombre de tu empresa.',
        },
        name: 'Software a medida',
        h1: 'Software a medida para empresas',
        lead: 'Desarrollamos software a medida que se adapta a cómo trabaja tu empresa. Reunimos pedidos, clientes, stock y documentación en un solo sistema, con precio cerrado antes de empezar y el código a tu nombre.',
        cta: 'Hablemos de tu proyecto',
        blocksTitle: 'Soluciones para el día a día de tu empresa',
        blocks: [
          {
            title: 'Sistemas internos',
            text: 'Centralizá pedidos, stock, clientes y documentación en un solo lugar, con permisos para cada persona del equipo.',
          },
          {
            title: 'Portales de clientes',
            text: 'Dale a cada cliente un acceso propio para hacer pedidos, firmar contratos y seguir sus envíos, como en Ateevo Wholesale.',
          },
          {
            title: 'Plataformas para varias empresas',
            text: 'Gestioná distintas organizaciones desde un mismo sistema, cada una con sus usuarios y sus datos, como en Comply DQ para flotas de transporte.',
          },
          {
            title: 'Paneles de administración',
            text: 'Actualizá servicios, precios y contenido desde tu propio panel, cuando lo necesites, como en la plataforma de Bellum.',
          },
          {
            title: 'Integraciones',
            text: 'Conectá Mercado Pago, Stripe, el correo y los programas que ya usás, para que la información pase sola de uno a otro.',
          },
        ],
        stepsTitle: 'Etapas del desarrollo',
        steps: STEPS_ES,
        casesTitle: 'Software a medida que desarrollamos',
        faqTitle: 'Preguntas frecuentes',
        faqSubtitle: 'Costo, plazos y qué queda a tu nombre.',
        faq: [
          {
            q: '¿Qué es un software a medida?',
            a: 'Es un sistema diseñado para la forma en que trabaja una empresa: sus procesos, sus roles y las herramientas que ya usa.',
          },
          {
            q: '¿Cuánto cuesta un software a medida?',
            a: 'Cada proyecto tiene su costo según las funciones, los tipos de usuario, las integraciones y los datos que haya que migrar. Primero conocemos lo que necesitás y después recibís una propuesta por escrito con el alcance, el plazo y el precio cerrado.',
          },
          {
            q: '¿Cuánto tarda el desarrollo?',
            a: 'Una primera versión con alcance acotado lleva entre 2 y 3 semanas. En proyectos más grandes, el plazo se define en la propuesta y se entrega por etapas.',
          },
          {
            q: '¿Cuándo conviene un software a medida?',
            a: 'Cuando un proceso importante de la empresa depende de planillas y carga manual, cuando varias personas necesitan trabajar sobre los mismos datos o cuando el programa actual cubre solo una parte de la operación.',
          },
          {
            q: '¿Pueden mejorar un sistema que ya tenemos?',
            a: 'Sí. Revisamos el código y la base de datos, y te proponemos qué conservar, qué corregir y qué sumar.',
          },
          {
            q: '¿Qué pasa si más adelante necesito agregar funciones?',
            a: 'El sistema queda preparado para crecer. Sumamos funciones por etapas, y cada etapa tiene su alcance y su precio por escrito antes de empezar.',
          },
          OWNERSHIP_ES,
        ],
        guide: { slug: 'custom-software-development-cost', name: 'Guía: cuánto cuesta un software a medida' },
      },
      en: {
        meta: {
          title: 'Custom Software Development Company | Franco Seiler',
          description:
            'Custom software development for businesses: internal systems, customer portals and multi-company platforms. Fixed scope and price before we start, and your company owns the code.',
        },
        name: 'Custom software development',
        h1: 'Custom software development company for growing businesses',
        lead: 'We build custom software that fits the way your company works. Orders, customers, inventory and documents come together in one system, with a fixed price before we start and code your company owns.',
        cta: 'Let’s talk about your project',
        blocksTitle: 'Custom software for your day-to-day operations',
        blocks: [
          {
            title: 'Internal systems',
            text: 'Bring orders, inventory, customers and documents into one place, with permissions for each person on the team.',
          },
          {
            title: 'Customer portals',
            text: 'Give each customer a private space to place orders, sign contracts and track shipments, as in Ateevo Wholesale.',
          },
          {
            title: 'Multi-company platforms',
            text: 'Run many organizations from one system, each with its own users and data, as in Comply DQ for motor carriers.',
          },
          {
            title: 'Admin panels',
            text: 'Update services, pricing and content from your own dashboard, whenever you need to, as in the Bellum platform.',
          },
          {
            title: 'Integrations',
            text: 'Connect Stripe, email and the software you already use, so information moves between them on its own.',
          },
        ],
        stepsTitle: 'How a project runs',
        steps: STEPS_EN,
        casesTitle: 'Custom software we have worked on',
        faqTitle: 'Frequently asked questions',
        faqSubtitle: 'Cost, timelines and ownership.',
        faq: [
          {
            q: 'What is custom software?',
            a: 'It is a system built around how one company works: its processes, its roles and the tools it already uses.',
          },
          {
            q: 'How much does it cost to develop custom software?',
            a: 'Every project has its own cost, based on the features, user types, integrations and data to migrate. First we learn what you need, then you get a written proposal with the scope, timeline and fixed price.',
          },
          {
            q: 'How long does custom software take to build?',
            a: 'A first version with a focused scope takes 2 to 3 weeks. For larger projects, the timeline is set in the proposal and the work ships in stages.',
          },
          {
            q: 'What does a custom software development company do?',
            a: 'It turns a business process into working software: it defines the scope, designs the screens, builds and tests the system, launches it and supports it afterwards.',
          },
          {
            q: 'Can you improve a system we already have?',
            a: 'Yes. We review the code and the database and recommend what to keep, what to fix and what to add.',
          },
          {
            q: 'What if I need more features later?',
            a: 'The system is ready to grow. We add features in stages, and each stage has its scope and price in writing before we start.',
          },
          OWNERSHIP_EN,
        ],
        guide: { slug: 'custom-software-development-cost', name: 'Guide: custom software development cost' },
      },
    },
  },

  // ------------------------------------------------------------- IA a medida
  // IA dentro de un producto o de la atención. Los procesos internos van en
  // ai-automation, para que las dos páginas no compitan.
  {
    slug: 'custom-ai-solutions',
    cases: ['home-trades-online', 'bgv-mayorista', 'arventa'],
    visual: { screen: '/sinmarco/img/img/bgv-web/bgv-12.webp', phone: '/home-mobile/arventa.webp', phoneLeft: true },
    serviceType: 'Custom AI solutions and AI integration',
    content: {
      es: {
        meta: {
          title: 'Soluciones de IA a Medida y Chatbots para Empresas',
          description:
            'Soluciones de inteligencia artificial a medida: chatbots con la información de tu empresa, agentes de voz y funciones de IA dentro de tu producto. Precio cerrado antes de empezar.',
        },
        name: 'Soluciones de IA y chatbots',
        h1: 'Soluciones de IA a medida para empresas',
        lead: 'Sumamos inteligencia artificial a tus procesos y productos: asistentes que conocen tu negocio, agentes de voz que hacen llamadas y herramientas que leen tus documentos. Con precio cerrado antes de empezar.',
        cta: 'Hablemos de tu proyecto',
        blocksTitle: 'Aplicaciones de IA para tu negocio',
        blocks: [
          {
            title: 'Chatbots y asistentes',
            text: 'Respondé consultas sobre tus productos a cualquier hora y guardá los datos de cada interesado, como en BGV Mayorista.',
          },
          {
            title: 'IA dentro de tu producto',
            text: 'Convertí texto en resultados listos para usar. En Home Trades Online, una descripción del trabajo se transforma en una propuesta con ítems y precios.',
          },
          {
            title: 'Agentes de voz',
            text: 'Automatizá llamadas con conversación natural, transcripción y derivación a una persona, como en Arventa, donde trabajamos dentro del equipo de ingeniería.',
          },
          {
            title: 'Búsqueda en tus documentos',
            text: 'Tu equipo pregunta con sus palabras y recibe la respuesta junto con el documento de donde salió.',
          },
        ],
        stepsTitle: 'Cómo lo hacemos',
        steps: [
          {
            title: 'Caso de uso',
            text: 'Definimos qué tiene que resolver la IA, con qué datos y cómo se mide un buen resultado.',
          },
          {
            title: 'Primera versión',
            text: 'Construimos una versión acotada y la probamos con preguntas y casos reales de tu empresa.',
          },
          {
            title: 'Integración',
            text: 'La conectamos con tu web, tu producto o tu sistema de gestión, con límites claros sobre lo que puede hacer.',
          },
          {
            title: 'Control y mejoras',
            text: 'Tu equipo revisa las conversaciones y el costo de uso, y ajustamos las respuestas con esa información.',
          },
        ],
        casesTitle: 'Productos con IA en los que trabajamos',
        faqTitle: 'Preguntas frecuentes',
        faqSubtitle: 'Costo, plazos, datos y control.',
        faq: [
          {
            q: '¿Qué es una solución de IA a medida?',
            a: 'Es una función de inteligencia artificial construida con los datos y las reglas de tu empresa, conectada a los sistemas que ya usás.',
          },
          {
            q: '¿Cuánto cuesta una solución de IA a medida?',
            a: 'Hay dos costos: el desarrollo, que cotizamos con precio cerrado según el alcance, y el uso mensual del modelo de IA, que depende de la cantidad de consultas. Los dos figuran en la propuesta.',
          },
          {
            q: '¿Cuánto tarda en estar funcionando?',
            a: 'Una primera versión con alcance acotado lleva entre 2 y 3 semanas. En proyectos más grandes, el plazo se define en la propuesta.',
          },
          {
            q: '¿Cómo se controla lo que responde la IA?',
            a: 'Le damos información aprobada por tu empresa, limitamos los temas y las acciones, y la probamos con casos reales antes de publicarla. Los modelos pueden equivocarse, así que las decisiones sensibles pasan por una persona.',
          },
          {
            q: '¿Qué modelos de IA usan?',
            a: 'Trabajamos con modelos de Anthropic y OpenAI. Elegimos según la calidad de las respuestas en tu caso, la velocidad y el costo por consulta.',
          },
          OWNERSHIP_ES,
        ],
      },
      en: {
        meta: {
          title: 'Custom AI Solutions and Chatbot Development | Franco Seiler',
          description:
            'Custom AI solutions for businesses: chatbots that know your business, voice agents and AI features inside your product. Fixed price before we start, and you own the code.',
        },
        name: 'Custom AI solutions',
        h1: 'Custom AI solutions for businesses',
        lead: 'We bring custom AI solutions into your processes and products: assistants that know your business, voice agents that place calls and tools that read your documents. With a fixed price before we start.',
        cta: 'Let’s talk about your project',
        blocksTitle: 'AI applications for your business',
        blocks: [
          {
            title: 'AI chatbots and assistants',
            text: 'Answer questions about your products at any hour and save the details of each lead, as in BGV Mayorista.',
          },
          {
            title: 'AI inside your product',
            text: 'Turn plain text into finished work. In Home Trades Online, a job description becomes a proposal with line items and pricing.',
          },
          {
            title: 'Voice agents',
            text: 'Automate phone calls with natural conversation, transcripts and handoff to a person, as in Arventa, where we worked as part of the engineering team.',
          },
          {
            title: 'Search across your documents',
            text: 'Your team asks in plain language and gets the answer along with the document it came from.',
          },
        ],
        stepsTitle: 'How we do it',
        steps: [
          {
            title: 'Use case',
            text: 'We define what the AI has to solve, which data it uses and how a good result is measured.',
          },
          {
            title: 'First version',
            text: 'We build a focused version and test it with real questions and cases from your business.',
          },
          {
            title: 'AI integration',
            text: 'We connect it to your website, product or internal system, with clear limits on what it can do.',
          },
          {
            title: 'Review and improve',
            text: 'Your team reviews conversations and usage cost, and we tune the answers with that information.',
          },
        ],
        casesTitle: 'AI products we have worked on',
        faqTitle: 'Frequently asked questions',
        faqSubtitle: 'Cost, timelines, data and control.',
        faq: [
          {
            q: 'What is a custom AI solution?',
            a: 'It is an AI feature built around your company’s data and rules, connected to the systems you already use.',
          },
          {
            q: 'How much does a custom AI solution cost?',
            a: 'There are two costs: development, quoted at a fixed price based on scope, and the monthly usage of the AI model, which depends on volume. Both are listed in the proposal.',
          },
          {
            q: 'How long does it take to launch?',
            a: 'A first version with a focused scope takes 2 to 3 weeks. For larger projects, the timeline is set in the proposal.',
          },
          {
            q: 'How do you control what the AI says?',
            a: 'We give it information your company has approved, limit its topics and actions, and test it with real cases before launch. AI models can make mistakes, so sensitive decisions go through a person.',
          },
          {
            q: 'Which AI models do you use?',
            a: 'We work with models from Anthropic and OpenAI. We choose based on answer quality for your use case, speed and cost per request.',
          },
          OWNERSHIP_EN,
        ],
      },
    },
  },

  // ------------------------------------------------------------- MVP
  {
    slug: 'mvp-development',
    cases: ['home-trades-online', 'comply-dq', 'ateevo-wholesale'],
    visual: { screen: '/sinmarco/img/img/HomePlatform-web/Screenshot from 2026-05-12 19-30-07.webp', phone: '/home-mobile/comply-dq.webp' },
    serviceType: 'MVP development for startups',
    content: {
      es: {
        meta: {
          title: 'Desarrollo de MVP para Startups | Franco Seiler',
          description:
            'Desarrollo de MVP para startups: definimos la función principal, la construimos y la ponemos en manos de tus primeros usuarios. Primera versión en 2 a 3 semanas, con alcance acotado.',
        },
        name: 'Desarrollo de MVP',
        h1: 'Desarrollo de MVP para startups',
        lead: 'Convertimos tu idea en un producto que tus primeros usuarios pueden probar. Definimos las funciones esenciales, lo diseñamos y lo publicamos: una primera versión acotada, en 2 a 3 semanas.',
        cta: 'Hablemos de tu idea',
        blocksTitle: 'Todo lo necesario para lanzar tu primera versión',
        blocks: [
          {
            title: 'Alcance definido',
            text: 'Elegimos con vos las funciones que ponen a prueba tu idea con los primeros usuarios.',
          },
          {
            title: 'Diseño del producto',
            text: 'Diseñamos las pantallas y el recorrido principal, para computadora y celular.',
          },
          {
            title: 'Producto funcionando',
            text: 'Registro de usuarios, base de datos y la función principal, publicados en tu dominio.',
          },
          {
            title: 'Pagos, cuando hacen falta',
            text: 'Sumamos Stripe o Mercado Pago para que puedas validar quién paga y empezar a cobrar.',
          },
          {
            title: 'Base para crecer',
            text: 'Recibís el código ordenado y documentado, en tu repositorio, listo para sumar funciones o tu propio equipo.',
          },
        ],
        stepsTitle: 'De la idea a los primeros usuarios',
        steps: STEPS_ES,
        casesTitle: 'Productos digitales en los que trabajamos',
        faqTitle: 'Preguntas frecuentes',
        faqSubtitle: 'Costo, plazos y qué pasa después del lanzamiento.',
        faq: [
          {
            q: '¿Qué es un MVP?',
            a: 'Es la primera versión de un producto, con lo necesario para que usuarios reales lo prueben.',
          },
          {
            q: '¿Cuánto cuesta desarrollar un MVP?',
            a: 'Depende de cuántas funciones tenga la primera versión, los tipos de usuario y las integraciones. Con el alcance definido recibís un precio cerrado, por escrito, antes de empezar.',
          },
          {
            q: '¿Cuánto tarda un MVP?',
            a: 'Entre 2 y 3 semanas para una primera versión con alcance acotado. Si el producto necesita más desde el inicio, el plazo se define en la propuesta.',
          },
          {
            q: '¿Qué funciones conviene dejar para después?',
            a: 'Las que tus primeros usuarios pueden resolver a mano o pedir más adelante: reportes avanzados, configuraciones poco usadas y automatizaciones de tareas que todavía tienen poco volumen.',
          },
          {
            q: '¿Necesito un equipo técnico propio?',
            a: 'Podemos encargarnos de todo el desarrollo. Si más adelante sumás equipo, le entregamos el código y la documentación.',
          },
          {
            q: '¿Qué pasa si más adelante necesito agregar funciones?',
            a: 'El sistema queda preparado para crecer. Sumamos funciones por etapas, y cada etapa tiene su alcance y su precio por escrito antes de empezar.',
          },
          OWNERSHIP_ES,
        ],
      },
      en: {
        meta: {
          title: 'MVP Development Company for Startups | Franco Seiler',
          description:
            'MVP development services for startups: we define the core feature, build it and get it to your first users. First version in 2 to 3 weeks with a focused scope and a fixed price.',
        },
        name: 'MVP development',
        h1: 'MVP development company for startups',
        lead: 'We turn your idea into a product your first users can try. As an MVP development company, we define the essential features, design it and launch it: a focused first version in 2 to 3 weeks.',
        cta: 'Let’s talk about your idea',
        blocksTitle: 'What our MVP development services include',
        blocks: [
          {
            title: 'A defined scope',
            text: 'We choose with you the features that put your idea to the test with your first users.',
          },
          {
            title: 'Product design',
            text: 'We design the screens and the main user path, for desktop and mobile.',
          },
          {
            title: 'A working product',
            text: 'User accounts, database and the core feature, live on your domain.',
          },
          {
            title: 'Payments when they matter',
            text: 'We add Stripe subscriptions or one-time payments so you can learn who pays and start charging.',
          },
          {
            title: 'A base to grow on',
            text: 'You get organized, documented code in your repository, ready for new features or your own team.',
          },
        ],
        stepsTitle: 'From idea to first users',
        steps: STEPS_EN,
        casesTitle: 'Digital products we have worked on',
        faqTitle: 'Frequently asked questions',
        faqSubtitle: 'Cost, timelines and what happens after launch.',
        faq: [
          {
            q: 'What is an MVP?',
            a: 'It is the first version of a product, with what real users need to try it.',
          },
          {
            q: 'How much does MVP development cost?',
            a: 'It depends on how many features the first version has, the user roles and the integrations. Once the scope is defined, you get a fixed price in writing before we start.',
          },
          {
            q: 'How long should an MVP take to build?',
            a: '2 to 3 weeks for a first version with a focused scope. If the product needs more from the start, the timeline is set in the proposal.',
          },
          {
            q: 'Which features should wait until later?',
            a: 'The ones your first users can handle by hand or ask for later: advanced reports, rarely used settings and automation for tasks that still have low volume.',
          },
          {
            q: 'Do I need my own technical team?',
            a: 'We can handle the whole build. If you hire a team later, we hand over the code and the documentation.',
          },
          {
            q: 'What if I need more features later?',
            a: 'The system is ready to grow. We add features in stages, and each stage has its scope and price in writing before we start.',
          },
          OWNERSHIP_EN,
        ],
        guide: { slug: 'mvp-development-cost', name: 'Guide: MVP development cost' },
      },
    },
  },

  // ------------------------------------------------------------- SaaS
  {
    slug: 'saas-development',
    cases: ['comply-dq', 'home-trades-online', 'ateevo-wholesale'],
    visual: { screen: '/sinmarco/img/img/cdq-web/cdq-02.webp', phone: '/home-mobile/comply-dq.webp' },
    serviceType: 'SaaS development',
    content: {
      es: {
        meta: {
          title: 'Desarrollo de Plataformas SaaS a Medida | Franco Seiler',
          description:
            'Desarrollo de plataformas SaaS: cuentas por empresa, roles, suscripciones y panel de administración. Construimos la primera versión y la hacemos crecer por etapas.',
        },
        name: 'Desarrollo SaaS',
        h1: 'Desarrollo de plataformas SaaS',
        lead: 'Diseñamos y desarrollamos tu plataforma SaaS completa: cuentas por empresa, usuarios, suscripciones y panel de administración. Empezás con una primera versión y la hacemos crecer por etapas.',
        cta: 'Hablemos de tu producto',
        blocksTitle: 'Todo lo que tu SaaS necesita para funcionar',
        blocks: [
          {
            title: 'Datos separados por empresa',
            text: 'Cada cliente tiene su propio espacio y ve únicamente su información, como en Comply DQ y en Ateevo Wholesale.',
          },
          {
            title: 'Usuarios y permisos',
            text: 'Cada empresa invita a su equipo y decide qué puede ver y editar cada persona.',
          },
          {
            title: 'Suscripciones y pagos',
            text: 'Cobrá planes todos los meses con Stripe, conectados a los permisos de cada cuenta.',
          },
          {
            title: 'Panel de administración',
            text: 'Seguí clientes, planes y actividad desde un solo lugar, para dar soporte y operar el negocio.',
          },
          {
            title: 'Infraestructura confiable',
            text: 'Pruebas automáticas, despliegues controlados, copias de seguridad y registro de errores.',
          },
        ],
        stepsTitle: 'Cómo trabajamos',
        steps: STEPS_ES,
        casesTitle: 'Plataformas SaaS en las que trabajamos',
        faqTitle: 'Preguntas frecuentes',
        faqSubtitle: 'Costo, plazos y crecimiento.',
        faq: [
          {
            q: '¿Qué es una plataforma SaaS?',
            a: 'Es un software que muchas empresas usan desde el navegador y pagan por suscripción.',
          },
          {
            q: '¿Cuánto cuesta desarrollar un SaaS?',
            a: 'Lo definen las funciones de la primera versión, los tipos de usuario, el esquema de suscripción y las integraciones. Recibís un precio cerrado por etapa, por escrito, antes de empezar cada una.',
          },
          {
            q: '¿Cuánto tarda la primera versión?',
            a: 'Con alcance acotado, entre 2 y 3 semanas. Una plataforma más completa se divide en etapas, con el plazo de cada una en la propuesta.',
          },
          {
            q: '¿Pueden continuar un SaaS que ya existe?',
            a: 'Sí. Empezamos con una revisión del código, la base de datos y los despliegues, y armamos un plan con prioridades.',
          },
          {
            q: '¿Qué tecnologías usan?',
            a: 'Trabajamos principalmente con Next.js, React, TypeScript, Node.js y PostgreSQL. También desarrollamos con Django, como en Home Trades Online.',
          },
          {
            q: '¿Qué pasa si más adelante necesito agregar funciones?',
            a: 'El sistema queda preparado para crecer. Sumamos funciones por etapas, y cada etapa tiene su alcance y su precio por escrito antes de empezar.',
          },
          OWNERSHIP_ES,
        ],
      },
      en: {
        meta: {
          title: 'SaaS Development Company | Franco Seiler Software Studio',
          description:
            'SaaS development services: company accounts, roles, subscriptions and an admin panel. We build the first version of your SaaS product and grow it in stages, at a fixed price.',
        },
        name: 'SaaS development',
        h1: 'SaaS development company',
        lead: 'SaaS development from first version to full platform: company accounts, users, subscriptions and an admin panel. You start with a focused first version and we grow it in stages.',
        cta: 'Let’s talk about your product',
        blocksTitle: 'Everything your SaaS needs to run',
        blocks: [
          {
            title: 'Separate data for each company',
            text: 'Every customer has its own space and sees only its own information, as in Comply DQ and Ateevo Wholesale.',
          },
          {
            title: 'Users and permissions',
            text: 'Each company invites its team and decides what every person can see and edit.',
          },
          {
            title: 'Subscriptions and payments',
            text: 'Charge for plans every month with Stripe, tied to the permissions of each account.',
          },
          {
            title: 'Admin panel',
            text: 'Follow customers, plans and activity from one place, so you can give support and run the business.',
          },
          {
            title: 'Reliable infrastructure',
            text: 'Automated tests, controlled releases, backups and error tracking.',
          },
        ],
        stepsTitle: 'How we work',
        steps: STEPS_EN,
        casesTitle: 'SaaS platforms we have worked on',
        faqTitle: 'Frequently asked questions',
        faqSubtitle: 'Cost, timelines and growth.',
        faq: [
          {
            q: 'What is a SaaS platform?',
            a: 'It is software that many companies use in the browser and pay for by subscription.',
          },
          {
            q: 'How much does SaaS development cost?',
            a: 'The features in the first version, the user roles, the subscription model and the integrations set the cost. You get a fixed price for each stage, in writing, before it starts.',
          },
          {
            q: 'How long does the first version take?',
            a: 'With a focused scope, 2 to 3 weeks. A more complete platform is split into stages, with the timeline for each one in the proposal.',
          },
          {
            q: 'Can you take over an existing SaaS?',
            a: 'Yes. We start with a review of the code, the database and the release process, and put together a prioritized plan.',
          },
          {
            q: 'Which technologies do you use?',
            a: 'We mainly work with Next.js, React, TypeScript, Node.js and PostgreSQL. We also build with Django, as in Home Trades Online.',
          },
          {
            q: 'What if I need more features later?',
            a: 'The system is ready to grow. We add features in stages, and each stage has its scope and price in writing before we start.',
          },
          OWNERSHIP_EN,
        ],
        guide: { slug: 'mvp-development-cost', name: 'Guide: MVP development cost' },
      },
    },
  },

  // ------------------------------------------------------------- IA
  {
    slug: 'ai-automation',
    cases: ['arventa', 'comply-dq', 'bgv-mayorista'],
    visual: { screen: '/sinmarco/img/img/arventa-web/arventa-10.webp', phone: '/home-mobile/arventa.webp' },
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
            text: 'Recordatorios de pago por mail y por llamada con agentes de voz, como en Arventa, la plataforma de cobranzas donde trabajamos dentro del equipo de ingeniería.',
          },
          {
            title: 'Lectura de documentos',
            text: 'Extraer datos de licencias, facturas o certificados y avisar antes de que venzan, como en ComplyDQ para flotas de transporte.',
          },
          {
            title: 'Atención y ventas',
            text: 'Un asistente que responde consultas sobre el catálogo y guarda los datos de cada interesado a cualquier hora, como el de BGV Mayorista.',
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
        casesTitle: 'Automatizaciones con IA en las que trabajamos',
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
            a: 'Una automatización puntual lleva entre 1 y 3 semanas. La primera versión de una plataforma con alcance acotado, entre 2 y 3. En proyectos más grandes, el plazo se define en la propuesta.',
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
          title: 'Business Process Automation Services with AI | Franco Seiler',
          description:
            'Business process automation services with AI: collections, document processing, customer inquiries and reporting. We start with the process that takes your team the most hours.',
        },
        name: 'Business process automation',
        h1: 'Business process automation services with AI',
        lead: 'Business process automation services move the repetitive work your team does by hand into a system: answering inquiries, pulling data out of documents, following up on payments or building reports. We start with the process that takes the most hours, automate the workflow with AI where it helps, and measure how much time it frees up.',
        cta: 'Tell us about your process',
        blocksTitle: 'What can be automated',
        blocks: [
          {
            title: 'Collections and follow-up',
            text: 'Payment reminders by email and by phone with AI voice agents, as in Arventa, the accounts receivable platform where we worked as part of the engineering team.',
          },
          {
            title: 'Document processing',
            text: 'Pulling data from licenses, invoices or certificates and flagging them before they expire, as in ComplyDQ for trucking fleets.',
          },
          {
            title: 'Support and sales',
            text: 'An assistant that answers catalog questions and saves each lead at any hour, like the one in BGV Mayorista.',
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
        casesTitle: 'AI automations we have worked on',
        faqTitle: 'Frequently asked questions',
        faqSubtitle: 'Where to start, timelines and data.',
        faq: [
          {
            q: 'Which processes should we automate first?',
            a: 'The ones that repeat every day, follow known steps and depend on copying data from one place to another. Usually collections, document intake, common customer questions and reporting.',
          },
          {
            q: 'What does business process automation do?',
            a: 'It connects the steps of a process so they run on their own: data moves between your tools, documents get read, messages go out on time and your team steps in when a decision is needed.',
          },
          {
            q: 'Do we need to replace our current systems?',
            a: 'The automation connects to the tools your team already uses: email, WhatsApp, spreadsheets, CRM or ERP.',
          },
          {
            q: 'How long does an automation take?',
            a: 'A focused automation takes 1 to 3 weeks. The first version of a platform with a focused scope, 2 to 3. For larger projects, the timeline is set in the proposal.',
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
    visual: { screen: '/sinmarco/atevo/697shots_so.webp', phone: '/home-mobile/comply-dq.webp' },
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
            a: 'Una primera versión con alcance acotado lleva entre 2 y 3 semanas. En proyectos más grandes, el plazo se define en la propuesta. Después se suman módulos por etapas, con el sistema ya en uso.',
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
            a: 'A first version with a focused scope takes 2 to 3 weeks. For larger projects, the timeline is set in the proposal. More modules are added in stages while the system is already in use.',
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
    visual: { screen: '/sinmarco/img/img/bgv-web/bgv-07.webp', phone: '/home-mobile/acer0.webp' },
    serviceType: 'Custom software development',
    content: {
      es: {
        meta: {
          title: 'Empresa de Desarrollo de Software en Córdoba | Franco Seiler',
          description:
            'Estudio de desarrollo de software en Córdoba, Argentina. Webs a medida, tiendas online con Mercado Pago, sistemas de gestión y automatizaciones con IA para empresas.',
        },
        name: 'Desarrollo de software en Córdoba',
        h1: 'Empresa de desarrollo de software en Córdoba',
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
        h1: 'Software development company in Córdoba, Argentina',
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
    visual: { screen: '/img/vitrina/bellum.webp', phone: '/home-mobile/bellum.webp' },
    serviceType: 'Nearshore software development',
    content: {
      en: {
        meta: {
          title: 'Nearshore Software Development Company in Argentina',
          description:
            'Nearshore software studio in Argentina building client portals, compliance platforms, B2B e-commerce and AI automation for companies and agencies in the US and Canada. Your hours, in English, fixed price.',
        },
        name: 'Nearshore software development',
        h1: 'Nearshore software development company in Argentina',
        lead: 'We are a nearshore software development company in Córdoba, Argentina, building custom platforms, client portals and automations for companies and agencies in the US and Canada. Argentina is one to two hours ahead of US Eastern time, so we work during your business hours, in English, and you talk directly with the people writing the code.',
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
            q: 'What is nearshore software development?',
            a: 'It is software development outsourcing to a team in a nearby time zone. For a US company, that means working with a studio in Latin America that is online during the same business hours.',
          },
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
        guide: { slug: 'nearshore-vs-offshore', name: 'Guide: nearshore vs offshore' },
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
