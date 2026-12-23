// app/[lang]/services/[slug]/page.tsx
// Páginas de servicio por búsqueda (contenido en lib/landings.ts). Se generan
// en build, una por slug y por idioma, y llevan Service + FAQPage + Breadcrumbs
// en JSON-LD con el mismo texto que se ve en la página.

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ServiceLanding from '../../../../components/ServiceLanding/ServiceLanding';
import Breadcrumbs from '../../../../components/Seo/Breadcrumbs';
import { LANDINGS, getLanding } from '../../../../lib/landings';
import { getProjectCards } from '../../../../lib/projectCards';
import { LOCALES, isLocale, type Locale } from '../../../../lib/i18n';
import { SITE_URL } from '../../../../lib/site';
import { absoluteUrl, routeMetadata } from '../../../../lib/seo';

interface Props {
  params: Promise<{ lang: string; slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => LANDINGS.map((landing) => ({ lang, slug: landing.slug })));
}

const resolve = async (params: Props['params']) => {
  const { lang, slug } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'en';
  const landing = getLanding(slug);
  if (!landing) notFound();
  return { locale, landing };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, landing } = await resolve(params);
  return routeMetadata({
    locale,
    path: `/services/${landing.slug}`,
    ...landing.content[locale].meta,
  });
}

export default async function ServiceLandingPage({ params }: Props) {
  const { locale, landing } = await resolve(params);
  const content = landing.content[locale];
  const url = absoluteUrl(locale, `/services/${landing.slug}`);

  const cards = getProjectCards(locale);
  const cases = landing.cases
    .map((slug) => cards.find((card) => card.slug === slug))
    .filter((card): card is NonNullable<typeof card> => Boolean(card));

  const related = LANDINGS.filter((other) => other.slug !== landing.slug).map((other) => ({
    slug: other.slug,
    name: other.content[locale].name,
  }));

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: content.h1,
      description: content.lead,
      serviceType: landing.serviceType,
      url,
      provider: {
        '@type': 'ProfessionalService',
        name: 'Franco Seiler Software Studio',
        url: SITE_URL,
        address: { '@type': 'PostalAddress', addressRegion: 'Córdoba', addressCountry: 'AR' },
      },
      areaServed: ['AR', 'US', 'CA', 'GB', 'EU'],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: content.faq.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Breadcrumbs
        locale={locale}
        items={[
          { name: locale === 'es' ? 'Inicio' : 'Home', path: '' },
          { name: locale === 'es' ? 'Servicios' : 'Services', path: '/services' },
          { name: content.name, path: `/services/${landing.slug}` },
        ]}
      />
      <ServiceLanding
        slug={landing.slug}
        visual={landing.visual}
        content={content}
        cases={cases}
        related={related}
        relatedTitle={locale === 'es' ? 'También te puede servir' : 'You may also need'}
      />
    </>
  );
}
