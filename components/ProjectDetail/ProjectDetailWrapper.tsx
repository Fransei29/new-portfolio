'use client';

import { useEffect, useLayoutEffect } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import ProjectDetailComponent from './ProjectDetailComponent';
import ScrollProgress from '../ScrollProgress/ScrollProgress';
import { projects } from '../../app/data/projects';
import type { CaseStudyDeepDive } from '../../app/data/caseStudy';

// useLayoutEffect runs synchronously before paint (client-only); falls back to useEffect on SSR
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface ProjectDetailWrapperProps {
  slug: string;
}

export default function ProjectDetailWrapper({ slug }: ProjectDetailWrapperProps) {
  const { t } = useLanguage();

  // scroll-snap-type en html/body rompe position:sticky; aplicar ANTES del primer paint
  useIsomorphicLayoutEffect(() => {
    document.documentElement.classList.add('project-detail-page');
    return () => document.documentElement.classList.remove('project-detail-page');
  }, []);
  
  const project = projects.find((proj) => proj.slug === slug);
  
  if (!project) {
    return null;
  }

  // Get translated content - if translation doesn't exist, fall back to original
  const getTranslatedField = (
    field: 'title' | 'subtitle' | 'summary' | 'whatIs' | 'problemSolved' | 'role' | 'engagement' | 'credit' | 'industry' | 'duration' | 'client' | 'location'
  ): string => {
    const key = `projects.items.${slug}.${field}`;
    const translated = t(key);
    // If translation exists and is different from the key (meaning it was found), use it
    // Check that it doesn't start with 'projects.items.' which means it wasn't found
    if (translated && translated !== key && !translated.startsWith('projects.items.') && translated.length > 0) {
      return translated;
    }
    // Otherwise, return the original English value from the project data
    return (project as any)[field] || '';
  };

  const translatedSubtitle = getTranslatedField('subtitle');
  const translatedWhatIs = getTranslatedField('whatIs');
  const translatedProblemSolved = getTranslatedField('problemSolved');

  // Etiquetas de "lo que incluye" (las mismas de la vitrina), del locale.
  let tagsToShow: string[] | undefined;
  const tagsRaw = t(`projects.items.${slug}.tags`);
  if (tagsRaw && !tagsRaw.startsWith('projects.items.')) {
    try {
      const parsed = JSON.parse(tagsRaw);
      if (Array.isArray(parsed)) tagsToShow = parsed;
    } catch {
      // sin etiquetas
    }
  }

  // Use translated learnings array when available (locale has projects.items.<slug>.learnings)
  let learningsToShow: string[] | undefined = (project as { learnings?: string[] }).learnings;
  const learningsKey = `projects.items.${slug}.learnings`;
  const learningsTranslated = t(learningsKey);
  if (learningsTranslated && learningsTranslated !== learningsKey && !learningsTranslated.startsWith('projects.items.')) {
    try {
      const parsed = JSON.parse(learningsTranslated);
      if (Array.isArray(parsed) && parsed.length > 0) learningsToShow = parsed;
    } catch {
      // keep learningsToShow from project
    }
  }

  // Las pestañas técnicas siguen el mismo patrón que learnings: si el locale
  // trae projects.items.<slug>.<pestaña> como objeto, t() lo devuelve
  // serializado y reemplaza al inglés del archivo de datos.
  const getTranslatedDive = (
    field: 'architecture' | 'payments' | 'infra' | 'deliverables'
  ): CaseStudyDeepDive | undefined => {
    const original = project[field];
    if (!original) return undefined;
    const key = `projects.items.${slug}.${field}`;
    const translated = t(key);
    if (translated && translated !== key && !translated.startsWith('projects.items.')) {
      try {
        const parsed = JSON.parse(translated);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) return parsed;
      } catch {
        // queda el original
      }
    }
    return original;
  };

  // Los nombres de lugar se traducen por etiqueta (projects.locationLabels.<label>);
  // sin entrada en el locale, queda el texto del archivo de datos.
  const translateLocation = (label: string): string => {
    const key = `projects.locationLabels.${label}`;
    const translated = t(key);
    return translated && translated !== key && !translated.startsWith('projects.') ? translated : label;
  };

  return (
    <>
    <ScrollProgress />
    <ProjectDetailComponent
      title={getTranslatedField('title') || project.title}
      subtitle={translatedSubtitle || project.subtitle}
      summary={getTranslatedField('summary')}
      tags={tagsToShow}
      whatIs={translatedWhatIs || project.whatIs}
      problemSolved={translatedProblemSolved || project.problemSolved}
      techStack={project.techStack}
      learnings={learningsToShow}
      screenshots={project.screenshots}
      videoUrl={project.videoUrl}
      githubLink={project.githubLink}
      liveDemoLink={project.liveDemoLink}
      // Campos de case study. Los proyectos que todavía no los tienen pasan
      // undefined y el bloque no se renderiza.
      // role e industry se traducen igual que el resto del contenido: la clave
      // projects.items.<slug>.<campo> en locales/, con fallback al valor inglés
      // del archivo de datos.
      role={getTranslatedField('role') || project.role}
      engagement={getTranslatedField('engagement') || project.engagement}
      credit={getTranslatedField('credit') || project.credit}
      duration={getTranslatedField('duration') || project.duration}
      client={getTranslatedField('client') || project.client}
      industry={getTranslatedField('industry') || project.industry}
      year={project.year}
      location={getTranslatedField('location') || project.location}
      locationFlag={project.locationFlag}
      locations={project.locations?.map((loc) => ({ ...loc, label: translateLocation(loc.label) }))}
      outcomes={project.outcomes}
      testimonial={project.testimonial}
      // Profundidad técnica: inglés desde el archivo de datos, español desde
      // locales/es cuando existe la clave.
      architecture={getTranslatedDive('architecture')}
      payments={getTranslatedDive('payments')}
      infra={getTranslatedDive('infra')}
      deliverables={getTranslatedDive('deliverables')}
    />
    </>
  );
}

