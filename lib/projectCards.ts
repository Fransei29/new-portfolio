// lib/projectCards.ts
// Fuente única de las tarjetas de case study.
//
// Antes esta lista vivía hardcodeada dentro de app/api/projects/route.ts y la
// página /projects la pedía por fetch dentro de un useEffect. El efecto lateral
// era que el HTML servido no contenía ni un solo case study: los crawlers que no
// ejecutan JavaScript (la mayoría de los de IA) veían la página vacía.
//
// Ahora la lista se arma en el servidor y la página la recibe ya renderizada.
// La API sigue existiendo con la misma respuesta para no romper a quien la
// consuma, pero ambos leen de acá.

export interface ProjectCard {
  slug: string;
  title: string;
  isTutorial: boolean;
  description: string;
  link2?: string | null;
  link3?: string | null;
  previewImage?: string;
  /** Línea corta ("Plataforma de E-Commerce a Medida"): la usa la vitrina
      mobile de la home, donde la descripción completa no entra. */
  subtitle?: string;
  /** Rubro en una o dos palabras ("Fintech", "Transporte"): la tarjeta tipo
      vitrina de /projects. No es el `industry` largo del detalle. */
  sector?: string;
  /** Tres cosas concretas que incluye el proyecto, para entenderlo sin leer
      la descripción. */
  tags?: string[];
  /** Captura sin el marco de la plantilla (public/img/vitrina/<slug>.webp,
      recortada de previewImage): va dentro de la compu de la vitrina. */
  shopImage?: string;
  technologies?: string[];
  category?: 'product' | 'platform' | 'landing';
  status?: 'latest';
  featured?: boolean;
}

export type CardLanguage = 'en' | 'es';

function loadTranslations(lang: CardLanguage) {
  try {
    return require(`../locales/${lang}/projects.json`);
  } catch {
    return require(`../locales/en/projects.json`);
  }
}

/** Devuelve las tarjetas ya traducidas al idioma pedido. */
export function getProjectCards(lang: CardLanguage = 'en'): ProjectCard[] {
  const translations = loadTranslations(lang);
  const t = (key: string): string => {
    let value: any = translations;
    for (const k of key.split('.')) value = value?.[k];
    return typeof value === 'string' && value.length > 0 ? value : key;
  };

  // Sin el fallback a la clave que tiene `t`: si un proyecto no tiene
  // subtítulo, queda vacío en vez de mostrar "projects.items.x.subtitle".
  const subtitleOf = (slug: string): string => {
    const value = translations?.projects?.items?.[slug]?.subtitle;
    return typeof value === 'string' ? value : '';
  };

  const itemOf = (slug: string) => translations?.projects?.items?.[slug] ?? {};

  return [
  {
    slug: 'yellow',
    title: t('projects.items.yellow.title'),
    isTutorial: false,
    description: t('projects.items.yellow.description'),
    link2: null,
    link3: 'https://yellowcleaningcompany.sg',
    previewImage: '/img/img/yellow-web/yellow-01.webp',
    technologies: ['Next.js 15', 'React 19', 'TypeScript', 'three.js', 'Tailwind CSS', 'Zod', 'Postmark', 'Custom i18n (4 locales)', 'JSON-LD', 'WhatsApp webhook', 'Docker', 'nginx', 'Bitbucket Pipelines'],
    category: 'landing',
    status: 'latest',
    featured: true,
  },
  {
    slug: 'globaly',
    title: t('projects.items.globaly.title'),
    isTutorial: false,
    description: t('projects.items.globaly.description'),
    link2: null,
    link3: 'https://getglobaly.com',
    previewImage: '/img/img/globaly-web/globaly-3d.webp',
    technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Three.js', 'Blender', 'GSAP', 'Web Audio', 'Tailwind CSS v4', 'next-intl', 'Strapi', 'Zod', 'Postmark', 'JSON-LD', 'Docker', 'Bitbucket Pipelines', 'Cloudflare'],
    category: 'landing',
    status: 'latest',
    featured: true,
  },
  {
    slug: 'acer0',
    title: t('projects.items.acer0.title'),
    isTutorial: false,
    description: t('projects.items.acer0.description'),
    link2: null,
    link3: 'https://www.acer0.com.ar/',
    previewImage: '/img/img/Acero-web/acero-01.webp',
    technologies: ['Next.js', 'React', 'TypeScript', 'SCSS Modules', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Mercado Pago SDK', 'Google OAuth', 'JWT', 'Docker', 'PM2'],
    category: 'product',
    status: 'latest',
    featured: true,
  },
  {
    slug: 'bgv-mayorista',
    title: t('projects.items.bgv-mayorista.title'),
    isTutorial: false,
    description: t('projects.items.bgv-mayorista.description'),
    link2: null,
    link3: 'https://www.bgvmayorista.com.ar',
    previewImage: '/img/img/bgv-web/bgv-13.webp',
    technologies: ['Next.js 15', 'React 19', 'TypeScript', 'SCSS Modules', 'Node.js', 'Express', 'PostgreSQL 16', 'Prisma', 'Mercado Pago', 'OpenAI API', 'Anthropic Claude', 'Google Sign-In', 'JWT', 'Nginx', 'PM2'],
    category: 'platform',
    status: 'latest',
    featured: true,
  },
  {
    slug: 'tecnomar',
    title: t('projects.items.tecnomar.title'),
    isTutorial: false,
    description: t('projects.items.tecnomar.description'),
    link2: null,
    link3: 'https://www.tecno-mar.com.ar/',
    previewImage: '/img/img/Tecnomar/tecnomar-3d.webp',
    technologies: ['Next.js', 'React', 'TypeScript', 'Three.js', 'Blender', 'GSAP', 'Web Audio', 'SCSS Modules', 'CSS Variables', 'Next/Image'],
    category: 'landing',
    status: 'latest',
    featured: true,
  },
  {
    slug: 'arventa',
    title: t('projects.items.arventa.title'),
    isTutorial: false,
    description: t('projects.items.arventa.description'),
    link2: null,
    link3: null,
    previewImage: '/img/img/arventa-web/arventa-13.webp',
    technologies: ['React 19', 'TypeScript', 'Vite', 'TanStack Query', 'Tailwind CSS 4', 'React Flow', 'Node.js', 'Fastify', 'pg-boss', 'Supabase', 'PostgreSQL 17', 'Twilio', 'ElevenLabs', 'Anthropic Claude', 'Resend', 'Xero'],
    category: 'platform',
    status: 'latest',
    featured: true,
  },
  {
    slug: 'comply-dq',
    title: t('projects.items.comply-dq.title'),
    isTutorial: false,
    description: t('projects.items.comply-dq.description'),
    link2: null,
    link3: 'https://my.complydq.com/',
    previewImage: '/img/img/cdq-web/cdq-01.webp',
    technologies: ['Next.js', 'React', 'TypeScript', 'Redux Toolkit', 'NestJS', 'Prisma', 'PostgreSQL', 'Keycloak', 'JWT', 'Stripe', 'AWS S3', 'Ant Design', 'MUI'],
    category: 'platform',
    status: 'latest',
    featured: true,
  },
  {
    slug: 'digital-whale',
    title: t('projects.items.digital-whale.title'),
    isTutorial: false,
    description: t('projects.items.digital-whale.description'),
    link2: null,
    link3: 'https://digitalwhale.io',
    previewImage: '/img/img/digital-whale-web/digital-whale-01.webp',
    technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Design tokens', 'OpenAI API', 'Postmark', 'JSON-LD', 'Cloudflare', 'Playwright', 'axe-core', 'Docker', 'Bitbucket Pipelines', 'nginx'],
    category: 'landing',
    featured: true,
  },
  {
    slug: 'burnaby-windies',
    title: t('projects.items.burnaby-windies.title'),
    isTutorial: false,
    description: t('projects.items.burnaby-windies.description'),
    link2: null,
    link3: 'https://www.burnabywindies.com',
    previewImage: '/img/img/burnaby-windies-web/burnaby-windies-01.webp',
    technologies: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Zod', 'ISR', 'sharp', 'Shopify Storefront API', 'Open-Meteo', 'Docker', 'Bitbucket Pipelines', 'Linode'],
    category: 'landing',
    featured: true,
  },
  {
    slug: 'sophie-callander',
    title: t('projects.items.sophie-callander.title'),
    isTutorial: false,
    description: t('projects.items.sophie-callander.description'),
    link2: null,
    link3: 'https://dev.sophiecallander.com',
    previewImage: '/img/img/sophie-web-v2/sophie-01.webp',
    technologies: ['Next.js 16', 'React 19', 'TypeScript', 'SCSS Modules', 'Custom i18n (7 locales)', 'JSON-LD', 'AI chat widget', 'Docker', 'nginx', 'Linode'],
    category: 'landing',
    featured: true,
  },
  {
    slug: 'bellum',
    title: t('projects.items.bellum.title'),
    isTutorial: false,
    description: t('projects.items.bellum.description'),
    link2: null,
    link3: 'https://bellumhoafinance.com/',
    previewImage: '/img/img/bellum-web/bellum-portada-01.webp',
    technologies: ['Next.js', 'React', 'TypeScript', 'SCSS', 'GSAP', 'Three.js', 'React Three Fiber', 'Resend', 'GitHub Contents API', 'Vitest'],
    category: 'landing',
    status: 'latest',
    featured: true,
  },
  {
    slug: 'chris-clarke',
    title: t('projects.items.chris-clarke.title'),
    isTutorial: false,
    description: t('projects.items.chris-clarke.description'),
    link2: null,
    link3: 'https://www.chrisclarkepm.com',
    previewImage: '/img/img/chris-clarke-web/chris-clarke-01.webp',
    technologies: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'Strapi 5', 'Postmark', 'Google Places API', 'Playwright', 'Docker', 'Cloudflare'],
    category: 'landing',
    featured: true,
  },
  {
    slug: 'washme',
    title: t('projects.items.washme.title'),
    isTutorial: false,
    description: t('projects.items.washme.description'),
    link2: null,
    link3: 'https://washmeproperty.ca',
    previewImage: '/img/img/washme-web/washme-01.webp',
    technologies: ['Next.js 15', 'React 19', 'TypeScript', 'Three.js', 'sharp', 'Google Places API', 'JSON-LD', 'Docker', 'Bitbucket Pipelines', 'Cloudflare'],
    category: 'landing',
    featured: true,
  },
  {
    slug: 'bellum-property-management',
    title: t('projects.items.bellum-property-management.title'),
    isTutorial: false,
    description: t('projects.items.bellum-property-management.description'),
    link2: null,
    link3: 'https://bellumpm.com',
    previewImage: '/img/img/bellumpm-web/bellumpm-01.webp',
    technologies: ['React 18', 'React Router', 'Vite', 'JavaScript', 'CSS Modules', 'Formspree', 'JSON-LD', 'Render', 'Cloudflare'],
    category: 'landing',
    status: 'latest',
    featured: true,
  },
  {
    slug: 'red-lizard-studioz',
    title: t('projects.items.red-lizard-studioz.title'),
    isTutorial: false,
    description: t('projects.items.red-lizard-studioz.description'),
    link2: null,
    link3: null,
    previewImage: '/img/img/redlizard-web/redlizard-01.webp',
    technologies: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'TanStack Query', 'Strapi 5', 'Node.js', 'PostgreSQL 17', 'pgvector', 'OpenAI SDK', 'AG-UI (SSE)', 'Google OAuth', 'JWT', 'Postmark', 'Docker', 'Linode', 'Cloudflare'],
    category: 'platform',
    status: 'latest',
    featured: true,
  },
  {
    slug: 'comply-dq-site',
    title: t('projects.items.comply-dq-site.title'),
    isTutorial: false,
    description: t('projects.items.comply-dq-site.description'),
    link2: null,
    link3: 'https://www.complydq.com',
    previewImage: '/img/img/cdq-site-web/cdqsite-01.webp',
    technologies: ['Next.js 16', 'React 19', 'TypeScript', 'CSS Modules', 'Strapi 5', 'DOMPurify', 'Docker', 'nginx', 'Cloudflare', 'Bitbucket Pipelines'],
    category: 'landing',
    status: 'latest',
    featured: true,
  },
  {
    slug: 'royal-parking-services',
    title: t('projects.items.royal-parking-services.title'),
    isTutorial: false,
    description: t('projects.items.royal-parking-services.description'),
    link2: null,
    link3: 'https://devwebsite.royalparking.ca/',
    previewImage: '/img/img/royalparking-web/royalparking-01.webp',
    technologies: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'daisyUI', 'Redux Toolkit', 'react-hook-form', 'Stripe', 'Strapi', 'Leaflet', 'JWT', 'PM2', 'nginx'],
    category: 'platform',
    featured: true,
  },
  {
    slug: 'grupo-el-triunfo',
    title: t('projects.items.grupo-el-triunfo.title'),
    isTutorial: false,
    description: t('projects.items.grupo-el-triunfo.description'),
    link2: null,
    link3: 'https://el-triunfo.vercel.app/',
    previewImage: '/img/img/eltriunfo-web/eltriunfo-01.webp',
    technologies: ['Next.js', 'React', 'TypeScript', 'SCSS Modules', 'GSAP', 'ScrollTrigger', 'Radix UI', 'Lucide React', 'Open-Meteo API'],
    category: 'landing',
    featured: true,
  },
  {
    slug: 'home-trades-online',
    title: t('projects.items.home-trades-online.title'),
    isTutorial: false,
    description: t('projects.items.home-trades-online.description'),
    link2: null,
    link3: null,
    previewImage: '/img/img/HomePlatform-web/Screenshot from 2026-05-12 19-28-21.webp',
    technologies: ['Django', 'PostgreSQL', 'HTMX', 'Alpine.js', 'Tailwind CSS', 'Docker', 'Gunicorn', 'Nginx', 'Playwright', 'GitHub Actions', 'Google Cloud Platform'],
    category: 'platform',
    featured: true,
  },
  {
    slug: 'salesforpro',
    title: t('projects.items.salesforpro.title'),
    isTutorial: false,
    description: t('projects.items.salesforpro.description'),
    link2: null,
    link3: null,
    previewImage: '/img/img/HomeWeb-web/Screenshot from 2026-05-12 19-26-22.webp',
    technologies: ['Django Templates', 'Tailwind CSS', 'GSAP', 'ScrollTrigger', 'Alpine.js', 'SVG', 'Django i18n'],
    category: 'landing',
  },
  {
    slug: 'starton',
    title: t('projects.items.starton.title'),
    isTutorial: false,
    description: t('projects.items.starton.description'),
    link2: 'https://github.com/Fransei29/starton',
    link3: 'https://www.starton.it.com/',
    previewImage: '/img/img/StartOn/StartA.webp',
    technologies: ['Next.js', 'React', 'TypeScript', 'SCSS', 'Supabase', 'Google OAuth'],
    category: 'platform',
    featured: true,
  },
  {
    slug: 'mi-agenda',
    title: t('projects.items.mi-agenda.title'),
    isTutorial: false,
    description: t('projects.items.mi-agenda.description'),
    link2: null,
    link3: 'https://miagenda.site/',
    previewImage: '/img/img/Miagenda/A.webp',
    technologies: ['Next.js', 'React', 'TypeScript', 'Redux Toolkit', 'SCSS', 'Tailwind CSS', 'MUI', 'NestJS', 'Prisma', 'MySQL', 'Redis', 'MercadoPago', 'Google Calendar API', 'Socket.io', 'Docker'],
    category: 'product',
  },
  {
    slug: 'augusto-fit-program',
    title: t('projects.items.augusto-fit-program.title'),
    isTutorial: false,
    description: t('projects.items.augusto-fit-program.description'),
    link2: null,
    link3: 'https://www.augustoluque.com/',
    previewImage: '/img/img/Augusto/A.webp',
    technologies: ['Next.js', 'React', 'TypeScript', 'SCSS Modules', 'GSAP', 'next/font (Google Fonts)', 'EmailJS', 'Vercel'],
    category: 'landing',
  },
  {
    slug: 'ateevo-wholesale',
    title: 'Ateevo Wholesale',
    isTutorial: false,
    description: t('projects.items.ateevo-wholesale.description'),
    link2: null,
    link3: null,
    previewImage: '/atevo/A.webp',
    technologies: ['React', 'TypeScript', 'Vite', 'SCSS Modules', 'Tailwind CSS', 'shadcn/ui', 'React Router', 'Node.js', 'Express', 'TypeORM', 'PostgreSQL', 'JWT', 'bcrypt', 'Google Cloud Storage', 'jsPDF', 'Resend', 'React Email'],
    category: 'platform',
    featured: true,
  },
  {
    slug: 'lexmax',
    title: t('projects.items.lexmax.title'),
    isTutorial: false,
    description: t('projects.items.lexmax.description'),
    link2: null,
    link3: null,
    previewImage: '/img/img/Lex/LexA.webp',
    technologies: ['React', 'Vite', 'SCSS', 'React Router', 'Axios', 'Node.js', 'Express', 'JWT', 'Google OAuth', 'Telegram API'],
    category: 'platform',
  },
  {
    slug: 'property-recommender',
    title: t('projects.items.property-recommender.title'),
    isTutorial: false,
    description: t('projects.items.property-recommender.description'),
    link2: 'https://github.com/Fransei29/property-recommenderv2',
    link3: 'https://property-recommenderv2.vercel.app/',
    previewImage: '/img/img/Habita/habitaA.webp',
    technologies: ['Next.js', 'React', 'TypeScript', 'SCSS'],
    category: 'product',
  },
  {
    slug: 'event-scheduler',
    title: t('projects.items.event-scheduler.title'),
    isTutorial: false,
    description: t('projects.items.event-scheduler.description'),
    link2: null,
    link3: null,
    previewImage: '/img/img/Event/eventA.webp',
    technologies: ['Next.js', 'React', 'TypeScript', 'SCSS', 'Node.js', 'Express', 'PostgreSQL', 'TypeORM', 'Framer Motion', 'Leaflet', 'Google Cloud Storage', 'Stripe', 'Jest', 'React Testing Library', 'Playwright', 'Vercel'],
    category: 'platform',
    featured: true,
  },
  {
    slug: 'the-club-northfield',
    title: t('projects.items.the-club-northfield.title'),
    isTutorial: false,
    description: t('projects.items.the-club-northfield.description'),
    link2: null,
    link3: 'https://www.theclubatnorthfield.com/',
    previewImage: '/img/img/Club/GymA.webp',
    technologies: ['Next.js', 'React', 'TypeScript', 'SCSS', 'Tailwind CSS', 'Strapi CMS', 'Vercel'],
    category: 'landing',
  },
  {
    slug: 'lexmax-landing',
    title: t('projects.items.lexmax-landing.title'),
    isTutorial: false,
    description: t('projects.items.lexmax-landing.description'),
    link2: null,
    link3: 'https://lexmaxsoluciones.com/',
    previewImage: '/img/img/WebLex/WebA.webp',
    technologies: ['Next.js', 'React', 'SCSS', 'Tailwind CSS', 'React Icons'],
    category: 'landing',
  },
  {
    slug: 'ecommerce',
    title: t('projects.items.ecommerce.title'),
    isTutorial: false,
    description: t('projects.items.ecommerce.description'),
    link2: 'https://github.com/Fransei29/sport-ecommerce/blob/main/README.md',
    link3: 'https://sport-ecommerce-58pi.vercel.app/',
    previewImage: '/img/img/ecommerce/ecoA.webp',
    technologies: ['React', 'Next.js', 'TypeScript', 'Prisma', 'Docker', 'Sass'],
    category: 'product',
  },
  {
    slug: 'healthcare-crm',
    title: t('projects.items.healthcare-crm.title'),
    isTutorial: false,
    description: t('projects.items.healthcare-crm.description'),
    link2: 'https://github.com/fransei29/interview-challenge',
    link3: 'https://interview-challenge-ecru.vercel.app',
    previewImage: '/img/img/Medicare/mediA.webp',
    technologies: ['Next.js', 'React', 'NestJS', 'TypeScript', 'Tailwind CSS', 'Turso', 'TypeORM'],
    category: 'product',
  },
  {
    slug: 'taskmanager',
    title: t('projects.items.taskmanager.title'),
    isTutorial: false,
    description: t('projects.items.taskmanager.description'),
    link2: 'https://github.com/Fransei29/task-manager-b',
    link3: 'https://task-manager-b-git-main-francos-projects-94304a5e.vercel.app/',
    previewImage: '/img/img/Task/taskA.webp',
    technologies: ['React', 'Next.js', 'Axios', 'PostgreSQL', 'Sequelize', 'Sass'],
    category: 'product',
  },
  {
    slug: 'flipper',
    title: t('projects.items.flipper.title'),
    isTutorial: false,
    description: t('projects.items.flipper.description'),
    link2: 'https://github.com/Fransei29/clonetwitter.git',
    link3: 'https://clonetwitter-zy47-git-main-francos-projects-94304a5e.vercel.app/',
    previewImage: '/img/img/Flipper/flipperA.webp',
    technologies: ['Node.js', 'Express', 'Redis', 'Tailwind CSS'],
    category: 'product',
  },
].map((card) => ({
    ...card,
    subtitle: subtitleOf(card.slug),
    sector: typeof itemOf(card.slug).sector === 'string' ? itemOf(card.slug).sector : '',
    tags: Array.isArray(itemOf(card.slug).tags) ? itemOf(card.slug).tags : [],
    shopImage: `/img/vitrina/${card.slug}.webp`,
  })) as ProjectCard[];
}
