'use client';

// Case studies en el celu (2026-12-03): 4 proyectos, cada uno en un teléfono
// sobre un fondo suave de su color, en una cinta que avanza sola (useDrift) y
// se arrastra con el dedo. Solo hasta 768px.
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { HiArrowRight } from 'react-icons/hi';
import { useLanguage, useLocalePath } from '../../contexts/LanguageContext';
import Phone from './Phone';
import { useDrift } from '../../hooks/useDrift';
import { MOBILE_PROJECTS } from './mobileProjects';
import styles from './PhoneCarousel.module.scss';

export default function PhoneCarousel() {
  const { language, t } = useLanguage();
  const lang = language === 'es' ? 'es' : 'en';
  const toLocale = useLocalePath();
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    setMobile(window.matchMedia('(max-width: 768px)').matches);
  }, []);
  // Paso entre tarjetas, para saber cuál está adelante y para los puntitos.
  const step = () => {
    const c = trackRef.current?.children;
    return c && c.length > 1 ? (c[1] as HTMLElement).offsetLeft - (c[0] as HTMLElement).offsetLeft : 1;
  };
  // Se desliza sola, lenta y sin detenerse; con el dedo la movés vos.
  const { goTo, offsetRef } = useDrift(viewportRef, trackRef, {
    enabled: mobile,
    onMove: (offset) => {
      const i = Math.round(offset / step()) % MOBILE_PROJECTS.length;
      setActive((prev) => (prev === i ? prev : i));
    },
  });

  // Al punto pedido, por el camino corto hacia adelante.
  const go = (i: number) => {
    const s = step();
    const cur = offsetRef.current;
    const round = s * MOBILE_PROJECTS.length;
    let target = i * s;
    while (target < cur - s / 2) target += round;
    goTo(target);
  };

  return (
    <div className={styles.carousel}>
      <div ref={viewportRef} className={styles.viewport}>
      <ul ref={trackRef} className={styles.track}>
        {/* Dos veces: la cinta da la vuelta sin salto (ver useDrift). */}
        {[...MOBILE_PROJECTS, ...MOBILE_PROJECTS].map((p, i) => {
          const href = p.external ? p.href : toLocale(p.href);
          const ext = p.external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
          return (
            <li
              key={`${p.key}-${i}`}
              data-i={i}
              aria-hidden={i >= MOBILE_PROJECTS.length}
              className={`${styles.card} ${styles[p.key] ?? ''}`}
            >
              <Link href={href} className={styles.media} tabIndex={-1} aria-hidden {...ext}>
                <Phone className={styles.phone}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- capturas ya reducidas */}
                  <img src={p.img} alt="" loading="lazy" />
                </Phone>
              </Link>
              <div className={styles.info}>
                <div>
                  <h3 className={styles.title}>{p.title}</h3>
                  <p className={styles.subtitle}>{p[lang]}</p>
                </div>
                <Link href={href} className={styles.go} aria-label={`${t('projects.viewProject')}: ${p.title}`} {...ext}>
                  <HiArrowRight aria-hidden />
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
      </div>
      <div className={styles.controls}>
        <span className={styles.dots}>
          {MOBILE_PROJECTS.map((p, i) => (
            <button
              key={p.key}
              type="button"
              className={i === active ? styles.dotOn : ''}
              onClick={() => go(i)}
              aria-label={p.title}
            />
          ))}
        </span>
      </div>
    </div>
  );
}
