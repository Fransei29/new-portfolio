'use client';

// Hero del celu (2026-12-03): el mismo dashboard del hero (los mismos casos,
// "El problema" → "Lo que construimos", la captura y la escena del antes),
// pero armado para un teléfono: todo apilado y con letra que se lee. Reemplaza
// al dashboard 3D solo hasta 768px; en desktop sigue el SystemHero tal cual.
import { useEffect, useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { CASES, PROBLEM_MS, BUILT_MS, Scene, type Lang } from '../HeroDashboard/HeroDashboard';
import Phone from './Phone';
import styles from './HeroPhone.module.scss';

export default function HeroPhone() {
  const { language } = useLanguage();
  const lang: Lang = language === 'es' ? 'es' : 'en';
  // Mismo contador que el dashboard: pares = problema, impares = lo construido.
  const [step, setStep] = useState(1);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(max-width: 768px)').matches) return;
    let timer: ReturnType<typeof setTimeout>;
    const schedule = (s: number) => {
      timer = setTimeout(() => {
        setStep(s + 1);
        schedule(s + 1);
      }, s % 2 === 0 ? PROBLEM_MS : BUILT_MS);
    };
    schedule(1);
    return () => clearTimeout(timer);
  }, []);

  const c = CASES[Math.floor(step / 2) % CASES.length];
  const before = step % 2 === 0;

  return (
    <div className={styles.wrap} aria-hidden>
      <div className={styles.glow} />
      <div className={styles.stage}>
        {/* eslint-disable-next-line @next/next/no-img-element -- SVG: next/image no lo optimiza */}
        <img className={styles.panda} src="/isotipo-panda.svg" alt="" />
        <Phone className={styles.phone}>
          <div className={styles.app}>
            <div className={styles.url}>
              francoseiler.com<span>/projects/{c.slug}</span>
            </div>

            <div key={`h-${c.slug}`} className={styles.head}>
              <div className={styles.nameRow}>
                <span className={styles.name}>{c.name}</span>
                <span className={`${styles.live} ${before ? styles.liveOff : ''}`}>
                  <i />
                  LIVE
                </span>
              </div>
              <span className={styles.tag}>{c.tag[lang]}</span>
              <span className={styles.place}>
                {c.flags} {c.place[lang]}
              </span>
            </div>

            <div className={styles.steps}>
              <div className={`${styles.step} ${before ? styles.problemOn : styles.done}`}>
                <span>
                  <b>{before ? '1' : '✓'}</b>
                  {lang === 'es' ? 'El problema' : 'The problem'}
                </span>
                <em>
                  <i key={`p-${step}`} className={styles.fillProblem} />
                </em>
              </div>
              <div className={`${styles.step} ${before ? '' : styles.builtOn}`}>
                <span>
                  <b>2</b>
                  {lang === 'es' ? 'Lo que construimos' : 'What we built'}
                </span>
                <em>{!before && <i key={`b-${step}`} className={styles.fillBuilt} />}</em>
              </div>
            </div>

            <p key={`cap-${step}`} className={`${styles.caption} ${before ? styles.capProblem : styles.capBuilt}`}>
              {before ? c.problem[lang] : c.built[lang]}
            </p>

            <div className={styles.shot}>
              {/* La captura (de desktop) dentro de una ventanita de navegador. */}
              <div className={styles.browser}>
                <div className={styles.browserBar}>
                  <i />
                  <i />
                  <i />
                </div>
                <div className={styles.browserScreen}>
                  {CASES.map((k) => (
                    // eslint-disable-next-line @next/next/no-img-element -- capturas decorativas que rotan
                    <img
                      key={k.slug}
                      className={`${styles.shotImg} ${k === c ? styles.shotOn : ''} ${k === c && before ? styles.shotDim : ''}`}
                      src={k.img}
                      // 480 px para pantallas comunes; las retina siguen usando la de 960.
                      srcSet={`${k.img.replace('/vitrina/', '/vitrina/480/')} 480w, ${k.img} 960w`}
                      sizes="(max-width: 768px) 90vw, 480px"
                      alt=""
                      decoding="async"
                      loading={k === CASES[0] ? undefined : 'lazy'}
                      fetchPriority={k === CASES[0] ? undefined : 'low'}
                    />
                  ))}
                </div>
              </div>
              {before && (
                <div className={styles.sceneCard}>
                  <div className={styles.sceneHeader}>{c.sceneLabel[lang]}</div>
                  <Scene c={c} lang={lang} />
                </div>
              )}
            </div>
          </div>
        </Phone>
      </div>
    </div>
  );
}
