'use client';

// Página de servicio por búsqueda (ver lib/landings.ts). Todo el contenido
// llega resuelto del servidor, así que el HTML ya trae la respuesta, los casos
// y las preguntas aunque el crawler no ejecute JavaScript.
//
// Orden de lectura: respuesta directa arriba → qué hay que saber para decidir →
// cómo trabajamos → casos reales → preguntas → otras páginas → contacto.

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ClientLayout from '../ClientLayout/ClientLayout';
import CallToAction from '../CallToAction/CallToAction';
import FaqSection from '../FaqSection/FaqSection';
import ProjectShopCard from '../ProjectShopCard/ProjectShopCard';
import { useLocalePath } from '../../contexts/LanguageContext';
import { useScrollAnimation } from '../../hooks/Scroll';
import type { LandingContent } from '../../lib/landings';
import type { ProjectCard } from '../../lib/projectCards';
import styles from './ServiceLanding.module.scss';
import '../../app/styles/utilities.scss';

interface Props {
  content: LandingContent;
  cases: ProjectCard[];
  /** Las otras páginas de servicio: enlaces internos entre ellas. */
  related: { slug: string; name: string }[];
  relatedTitle: string;
}

export default function ServiceLanding({ content, cases, related, relatedTitle }: Props) {
  const toLocale = useLocalePath();
  // La FAQ entra con las piezas .piece-l/.piece-r, que solo se muestran
  // dentro de un .assemble visible (mismo mecanismo que la home).
  const elementsRef = useScrollAnimation();

  return (
    <ClientLayout>
      <div className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.container}>
            <h1 className="highlight">{content.h1}</h1>
            <p className={styles.lead}>{content.lead}</p>
            <Link href={toLocale('/contact')} className={styles.cta}>
              {content.cta}
              <ArrowRight size={15} />
            </Link>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>{content.blocksTitle}</h2>
            <div className={styles.blocks}>
              {content.blocks.map((block) => (
                <article key={block.title} className={styles.block}>
                  <h3 className={styles.blockTitle}>{block.title}</h3>
                  <p className={styles.blockText}>{block.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>{content.stepsTitle}</h2>
            <ol className={styles.steps}>
              {content.steps.map((step, i) => (
                <li key={step.title} className={styles.step}>
                  <span className={styles.stepNumber}>{String(i + 1).padStart(2, '0')}</span>
                  <h3 className={styles.blockTitle}>{step.title}</h3>
                  <p className={styles.blockText}>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {cases.length > 0 && (
          <section className={styles.section}>
            <div className={styles.container}>
              <h2 className={styles.sectionTitle}>{content.casesTitle}</h2>
              <div className={styles.cases}>
                {cases.map((card) => (
                  <ProjectShopCard key={card.slug} project={card} />
                ))}
              </div>
            </div>
          </section>
        )}

        <div ref={(el) => { elementsRef.current[0] = el; }} className="assemble">
          <FaqSection
            items={content.faq}
            title={content.faqTitle}
            subtitle={content.faqSubtitle}
            showAllOnMobile
          />
        </div>

        <section className={styles.section}>
          <div className={styles.container}>
            <h2 className={styles.relatedTitle}>{relatedTitle}</h2>
            <ul className={styles.related}>
              {content.guide && (
                <li>
                  <Link href={toLocale(`/blog/${content.guide.slug}`)} className={styles.relatedLink}>
                    {content.guide.name}
                    <ArrowRight size={14} />
                  </Link>
                </li>
              )}
              {related.map((item) => (
                <li key={item.slug}>
                  <Link href={toLocale(`/services/${item.slug}`)} className={styles.relatedLink}>
                    {item.name}
                    <ArrowRight size={14} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="ctaWrap">
          <CallToAction />
        </div>
      </div>
    </ClientLayout>
  );
}
