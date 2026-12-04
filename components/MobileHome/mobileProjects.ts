// Los 4 proyectos que muestra la home en el celu, en carrusel.
// Las capturas salen de los carruseles de Instagram (instagram/carrusel-*/media),
// reducidas a 600px de ancho en public/home-mobile/.
// Yellow no tiene case study en el sitio: lleva a la web en vivo.

export type MobileProject = {
  key: string;
  title: string;
  img: string;
  href: string;
  external?: boolean;
  es: string;
  en: string;
};

export const MOBILE_PROJECTS: MobileProject[] = [
  // 2026-12-04: orden por impacto en el negocio del cliente y, debajo del
  // nombre, el resultado (no el rubro). Tecnomar y Bellum quedan en /projects.
  {
    key: 'arventa',
    title: 'Arventa',
    img: '/home-mobile/arventa.webp',
    href: '/projects/arventa',
    es: 'Cada cliente atrasado recibe su llamada y seguimiento, sin intervención de tu equipo.',
    en: 'Every overdue customer gets a call and a follow-up, with no work from your team.',
  },
  {
    key: 'yellow',
    title: 'Yellow',
    img: '/home-mobile/yellow.webp',
    href: 'https://yellowcleaningcompany.sg',
    external: true,
    es: 'Los clientes eligen el servicio, lo pagan y lo agendan online.',
    en: 'Customers choose the service, pay for it and book it online.',
  },
  {
    key: 'acer0',
    title: 'Acer0',
    img: '/home-mobile/acer0.webp',
    href: '/projects/acer0',
    es: 'Tus clientes configuran su mueble a medida y lo compran online.',
    en: 'Your customers configure their custom furniture and buy it online.',
  },
  {
    key: 'comply',
    title: 'ComplyDQ',
    img: '/home-mobile/comply-dq.webp',
    href: '/projects/comply-dq',
    es: 'Toda la documentación de tus choferes, organizada y al día en un solo lugar.',
    en: "All your drivers' paperwork, organized and up to date in one place.",
  },
];
