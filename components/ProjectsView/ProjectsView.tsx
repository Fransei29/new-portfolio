'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import ProjectShopCard from '../../components/ProjectShopCard/ProjectShopCard';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/Scroll';
import styles from '../../app/[lang]/projects/projects.module.scss';
import ClientLayout from '../../components/ClientLayout/ClientLayout';
import { useLanguage } from '../../contexts/LanguageContext';
import '../../app/styles/utilities.scss'; 

import type { ProjectCard as ProjectCardData } from '../../lib/projectCards';

type TabKey = 'featured' | 'all' | 'product' | 'platform' | 'landing';

interface Props {
  /** Lista renderizada en el servidor. Es lo que ven los crawlers sin JS. */
  initialProjects: ProjectCardData[];
}

const Projects = ({ initialProjects }: Props) => {
  const [projects, setProjects] = useState<ProjectCardData[]>(initialProjects);
  // Arranca en 'featured': lo primero que se ve es lo mejor del estudio.
  const [activeTab, setActiveTab] = useState<TabKey>('featured');
  const restoredRef = useRef(false);
  const elementsRef = useScrollAnimation();
  const { t } = useLanguage();

  /* El servidor manda la lista ya en el idioma de la URL (/es/projects o
     /projects). Cambiar de idioma es navegar, y la navegación trae una lista
     nueva: alcanza con sincronizarla. */
  useEffect(() => {
    setProjects(initialProjects);
  }, [initialProjects]);

  /* Volver desde un case study tiene que dejarte donde estabas: mismo filtro y
     mismo scroll. El tab se guarda en sessionStorage al cambiarlo y el scroll
     al tocar una tarjeta; al montar se restauran los dos (layout effect para
     que el filtro cambie antes de pintar y no se vea el salto). */
  useLayoutEffect(() => {
    const saved = sessionStorage.getItem('projects:tab') as TabKey | null;
    if (saved && ['featured', 'all', 'platform', 'landing'].includes(saved)) setActiveTab(saved);
  }, []);

  useEffect(() => {
    if (!restoredRef.current) {
      restoredRef.current = true;
      const y = Number(sessionStorage.getItem('projects:scroll'));
      sessionStorage.removeItem('projects:scroll');
      if (y > 0) {
        // Dos intentos: el router puede mandar arriba después del primer frame.
        requestAnimationFrame(() => window.scrollTo(0, y));
        setTimeout(() => window.scrollTo(0, y), 120);
      }
      return;
    }
    sessionStorage.setItem('projects:tab', activeTab);
  }, [activeTab]);

  const rememberScroll = () => {
    sessionStorage.setItem('projects:tab', activeTab);
    sessionStorage.setItem('projects:scroll', String(window.scrollY));
  };

  const tabs: { key: TabKey; labelKey: string }[] = [
    // El tab por defecto va a la izquierda: si no, se lee como que algo se saltó.
    { key: 'featured', labelKey: 'projects.tabs.featured' },
    { key: 'all', labelKey: 'projects.tabs.all' },
    { key: 'platform', labelKey: 'projects.badges.platform' },
    { key: 'landing', labelKey: 'projects.badges.landing' },
  ];

  const getTabCount = (key: TabKey) => {
    if (key === 'featured') return projects.filter((p) => p.featured).length;
    if (key === 'all') return projects.length;
    return projects.filter((p) => p.category === key).length;
  };

  const filteredProjects =
    activeTab === 'featured'
      ? projects.filter((p) => p.featured)
      : activeTab === 'all'
      ? projects
      : projects.filter((p) => p.category === activeTab);

  return (
    <ClientLayout>
      <section className={styles.containerProjects}>
        <div className={styles.projectsContent}>
          <div ref={(el) => { elementsRef.current[0] = el; }} className="assemble">
            <h1 className="highlight piece-l piece-delay-0">
              {t('pages.projects.title')}
            </h1>
            <p className={`${styles.projectsSubtitle} piece-r piece-delay-1`}>
              {t('pages.projects.subtitle')}
            </p>

            <div className={styles.tabsBarWrap}>
              {/* Isotipo panda que se asoma por encima de la línea, a la derecha
                  (mismo guiño que el panda del dashboard del hero). El clip lo
                  recorta justo en la línea: solo asoma la mitad superior. */}
              <div className={styles.peekPandaClip} aria-hidden>
                {/* eslint-disable-next-line @next/next/no-img-element -- SVG: next/image no lo optimiza */}
                <img
                  className={styles.peekPanda}
                  src="/isotipo-panda.svg"
                  alt=""
                  aria-hidden
                  loading="lazy"
                />
              </div>
              <div className={styles.tabsBar} role="tablist">
                {tabs.map((tab) => (
                  <button
                    key={tab.key}
                    role="tab"
                    aria-selected={activeTab === tab.key}
                    className={`${styles.tab} ${activeTab === tab.key ? styles.tabActive : ''}`}
                    onClick={() => setActiveTab(tab.key)}
                  >
                    <span className={styles.tabLabel}>{t(tab.labelKey)}</span>
                    <span className={styles.tabCount}>{getTabCount(tab.key)}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.projectsGrid} onClickCapture={rememberScroll}>
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={`${activeTab}-${project.title}-${index}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  style={{
                    willChange: 'opacity, transform',
                    minHeight: 'inherit',
                  }}
                >
                  <ProjectShopCard project={project} priority={index < 3} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </ClientLayout>
  );
};

export default Projects;
