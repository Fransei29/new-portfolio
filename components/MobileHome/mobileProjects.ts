// Los 4 proyectos que muestra la home en el celu (2026-12-03): el teléfono del
// hero los rota y la vitrina de case studies los muestra en carrusel.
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
  {
    key: 'yellow',
    title: 'Yellow',
    img: '/home-mobile/yellow.webp',
    href: 'https://yellowcleaningcompany.sg',
    external: true,
    es: 'Servicios para entregar propiedades · Singapur',
    en: 'Property handover services · Singapore',
  },
  {
    key: 'acer0',
    title: 'Acer0',
    img: '/home-mobile/acer0.webp',
    href: '/projects/acer0',
    es: 'E-commerce de muebles a medida',
    en: 'Custom furniture e-commerce',
  },
  {
    key: 'tecnomar',
    title: 'TecnoMar',
    img: '/home-mobile/tecnomar.webp',
    href: '/projects/tecnomar',
    es: 'Sitio 3D para bombas industriales',
    en: '3D website for industrial pumps',
  },
  {
    key: 'bellum',
    title: 'Bellum',
    img: '/home-mobile/bellum.webp',
    href: '/projects/bellum',
    es: 'Plataforma de gestión financiera para consorcios',
    en: 'Financial management platform for HOAs',
  },
];
