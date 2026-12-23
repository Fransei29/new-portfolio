'use client';

// Página de servicio por búsqueda (ver lib/landings.ts). Todo el contenido
// llega resuelto del servidor, así que el HTML ya trae la respuesta, los casos
// y las preguntas aunque el crawler no ejecute JavaScript.
//
// Orden de lectura: respuesta directa arriba → qué hay que saber para decidir →
// cómo trabajamos → casos reales → preguntas → otras páginas → contacto.

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight, BarChart3, Bot, Boxes, Building2, CalendarClock, Clock, CreditCard, Database,
  FileSearch, FileText, Globe, Languages, LayoutDashboard, MessageCircle, MessagesSquare,
  MonitorSmartphone, PenTool, PhoneCall, Plug, Receipt, Rocket, Server, ShieldCheck,
  ShoppingCart, Sparkles, Tag, Target, TrendingUp, Users, type LucideIcon,
} from 'lucide-react';
import ClientLayout from '../ClientLayout/ClientLayout';
import CallToAction from '../CallToAction/CallToAction';
import FaqSection from '../FaqSection/FaqSection';
import ProjectShopCard from '../ProjectShopCard/ProjectShopCard';
import { useLocalePath } from '../../contexts/LanguageContext';
import { useScrollAnimation } from '../../hooks/Scroll';
import type { Landing, LandingContent } from '../../lib/landings';
import type { ProjectCard } from '../../lib/projectCards';
import styles from './ServiceLanding.module.scss';
import '../../app/styles/utilities.scss';

// Un ícono por tarjeta, en el mismo orden que `blocks` en lib/landings.ts
// (es igual en los dos idiomas).
const BLOCK_ICONS: Record<string, LucideIcon[]> = {
  'custom-web-development': [MonitorSmartphone, ShoppingCart, LayoutDashboard, Languages, Boxes],
  'custom-software-development': [Database, Users, Building2, LayoutDashboard, Plug],
  'custom-ai-solutions': [Bot, Sparkles, PhoneCall, FileSearch],
  'mvp-development': [Target, PenTool, Rocket, CreditCard, TrendingUp],
  'saas-development': [Building2, Users, Receipt, LayoutDashboard, Server],
  'ai-automation': [PhoneCall, FileText, MessagesSquare, BarChart3],
  'custom-crm-development': [Users, CalendarClock, ShieldCheck, BarChart3, Plug],
  'software-development-cordoba': [Globe, ShoppingCart, LayoutDashboard, Bot],
  'nearshore-software-development': [Clock, FileText, MessageCircle, Tag],
};

interface Props {
  slug: string;
  visual: Landing['visual'];
  content: LandingContent;
  cases: ProjectCard[];
  /** Las otras páginas de servicio: enlaces internos entre ellas. */
  related: { slug: string; name: string }[];
  relatedTitle: string;
}

export default function ServiceLanding({ slug, visual, content, cases, related, relatedTitle }: Props) {
  const toLocale = useLocalePath();
  // La FAQ entra con las piezas .piece-l/.piece-r, que solo se muestran
  // dentro de un .assemble visible (mismo mecanismo que la home).
  const elementsRef = useScrollAnimation();
  const pageRef = useRef<HTMLDivElement>(null);

  // Entrada al scrollear. El HTML llega visible (sirve sin JavaScript) y solo se
  // esconde lo que todavía está debajo de la pantalla.
  useEffect(() => {
    const root = pageRef.current;
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const groups = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]')).filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        (entry.target as HTMLElement).dataset.reveal = 'in';
        observer.unobserve(entry.target);
      }),
      { rootMargin: '0px 0px -12% 0px' },
    );
    groups.forEach((el) => { el.dataset.reveal = 'wait'; observer.observe(el); });
    return () => {
      observer.disconnect();
      groups.forEach((el) => { el.dataset.reveal = ''; });
    };
  }, [slug]);

  return (
    <ClientLayout>
      <div className={styles.page} ref={pageRef}>
        <section className={styles.hero}>
          <div className={`${styles.container} ${styles.heroGrid}`}>
            <div>
              <h1 className="highlight">{content.h1}</h1>
              <p className={styles.lead}>{content.lead}</p>
              <Link href={toLocale('/contact')} className={styles.cta}>
                {content.cta}
                <ArrowRight size={15} />
              </Link>
            </div>
            <div className={`${styles.stage} ${visual.phoneLeft ? styles.stageFlip : ''}`} aria-hidden>
              <div className={styles.laptop}>
                <div className={styles.screen}>
                  <Image src={visual.screen} alt="" fill priority sizes="(max-width: 1024px) 85vw, 600px" />
                </div>
                <div className={styles.base} />
              </div>
              <div className={styles.phone}>
                <Image src={visual.phone} alt="" fill sizes="160px" />
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>{content.blocksTitle}</h2>
            <div className={`${styles.blocks} ${content.blocks.length === 5 ? styles.blocksFive : ''}`} data-reveal="">
              {content.blocks.map((block, i) => {
                const Icon = BLOCK_ICONS[slug]?.[i] ?? Sparkles;
                return (
                  <article key={block.title} className={styles.block}>
                    <span className={styles.blockIcon} aria-hidden><Icon size={22} strokeWidth={1.8} /></span>
                    <h3 className={styles.blockTitle}>{block.title}</h3>
                    <p className={styles.blockText}>{block.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.stepsPanel}>
              <h2 className={styles.sectionTitle}>{content.stepsTitle}</h2>
              <ol className={styles.steps} data-reveal="">
                {content.steps.map((step, i) => (
                  <li key={step.title} className={styles.step}>
                    <span className={styles.stepNumber}>{i + 1}</span>
                    <h3 className={styles.blockTitle}>{step.title}</h3>
                    <p className={styles.blockText}>{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {cases.length > 0 && (
          <section className={`${styles.section} ${styles.casesSection}`}>
            <div className={styles.container}>
              <h2 className={styles.sectionTitle}>{content.casesTitle}</h2>
              <div className={styles.cases} data-reveal="">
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
