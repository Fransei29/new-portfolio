// Enlaces del caso de estudio a las páginas de servicio que lo usan como
// ejemplo (cases en lib/landings.ts). Server component: viaja en el HTML.

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { LANDINGS } from '../../lib/landings';
import { localePath, type Locale } from '../../lib/i18n';
import styles from './ProjectServices.module.scss';

export default function ProjectServices({ slug, locale }: { slug: string; locale: Locale }) {
  const services = LANDINGS.filter((landing) => landing.cases.includes(slug));
  if (services.length === 0) return null;

  return (
    <nav className={styles.wrap} aria-labelledby="project-services">
      <h2 id="project-services" className={styles.title}>
        {locale === 'es' ? 'Servicios relacionados' : 'Related services'}
      </h2>
      <ul className={styles.list}>
        {services.map((service) => (
          <li key={service.slug}>
            <Link href={localePath(locale, `/services/${service.slug}`)} className={styles.link}>
              {service.content[locale].name}
              <ArrowRight size={14} aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
