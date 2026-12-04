'use client';

import styles from './ProjectsSection.module.scss';
import RecentProjects from '../RecentProjects/RecentProjects';
import RecentTutorials from '../RecentTutorials/RecentTutorials';
import { useLanguage } from '../../contexts/LanguageContext';

type ProjectsSectionProps = {
  variant?: 'projects' | 'tutorials';
};

const ProjectsSection = ({ variant = 'projects' }: ProjectsSectionProps) => {
  const { t } = useLanguage();

  const isTutorials = variant === 'tutorials';
  const titleKey = isTutorials ? 'projects.tutorials' : 'projects.projects';
  const subtitleKey = isTutorials ? 'projects.tutorialsSubtitle' : 'projects.projectsSubtitle';

  return (
    <section className={`${styles.projectsSectionContainer} ${isTutorials ? styles.tutorialsVariant : ''}`}>
      <div className={styles.projectsSection}>
        <p className={`highlight piece-l piece-delay-0`}>
          {t(titleKey)}
        </p>
        <p className={`${styles.subtitle} piece-r piece-delay-1`}>
          {/* El `|` del locale marca el corte de línea, solo en mobile. */}
          {(t(subtitleKey) ?? '').split('|').map((part, i, arr) => (
            <span key={i}>
              {part.trim()}
              {i < arr.length - 1 && (
                <>
                  <br className={styles.mobileBreak} />{' '}
                </>
              )}
            </span>
          ))}
        </p>
      </div>
      {/* El carrusel va FUERA de `.projectsSection`: ese div tiene
          `max-width: 1440px` y un full-bleed no puede escapar de un ancestro
          capado (a 1920px quedaba 236px adentro en vez de llegar a la pared).
          El título sigue adentro, capado como corresponde. */}
      <div className={styles.singleColumn}>
        <section className="piece-u piece-delay-2">
          {isTutorials ? <RecentTutorials /> : <RecentProjects />}
        </section>
      </div>
    </section>
  );
};

export default ProjectsSection;
