'use client';

import Image from 'next/image';
import Link from 'next/link';
import { HiArrowRight } from 'react-icons/hi';
import { useLanguage, useLocalePath } from '../../contexts/LanguageContext';

// Banderas de EE. UU., Canadá, Europa y Latinoamérica (ISO 3166), mezcladas
// y armadas como emoji.
const FLAGS = 'US CA AR ES BR DE MX FR CL IT CO GB UY PT PE NL PY BE US CA BO IE EC CH VE AT CR SE PA NO DO DK CU FI GT PL US CA HN CZ SV GR NI HU PR RO HR SI SK BG US CA EE LV LT LU MT CY IS'
  .split(' ')
  .map((c) => String.fromCodePoint(0x1f1e6 + c.charCodeAt(0) - 65, 0x1f1e6 + c.charCodeAt(1) - 65));
import styles from './BehindStudio.module.scss';

// Reemplaza a la grilla de tecnologías: a quien compra le importa con quién va
// a trabajar, no el stack (que sigue completo en /about). La cita va dentro de
// su propia tarjeta y firmada, para que no se confunda con el título; los datos
// van al costado, junto al link a /about.
const NUMBERS = ['years', 'projects'] as const;

export default function BehindStudio() {
  const { t } = useLanguage();
  const toLocale = useLocalePath();

  return (
    <section className={styles.behindStudio}>
      <div className={styles.inner}>
        <h2 className="highlight piece-l piece-delay-0">
          {t('behindStudio.title').split('|').map((part, i, arr) => (
            <span key={i}>
              {part.trim()}
              {i < arr.length - 1 && (
                <>
                  <br className="br-mobile" />{' '}
                </>
              )}
            </span>
          ))}
        </h2>

        {/* Celu (2026-12-04, prueba): un solo bloque azul con la cita, los
            números y el alcance; debajo la academia y el botón. La grilla de
            siempre queda para desktop. */}
        <div className={styles.mobile}>
          <div className={`${styles.mBlock} piece-u piece-delay-1`}>
            <span className={styles.mQuoteMark} aria-hidden>“</span>
            <p className={styles.mQuote}>{t('behindStudio.quote')}</p>
            <div className={styles.mAuthor}>
              <Image className={styles.mAvatar} src="/franco-avatar-fundador.jpg" alt="" width={88} height={88} sizes="40px" />
              <span>
                <span className={styles.mName}>{t('behindStudio.name')}</span>
                <span className={styles.mRole}>{t('behindStudio.role')}</span>
              </span>
            </div>
            <dl className={styles.mNumbers}>
              {NUMBERS.map((key) => (
                <div key={key}>
                  <dd>{t(`behindStudio.${key}Value`)}</dd>
                  <dt>{t(`behindStudio.${key}Label`)}</dt>
                </div>
              ))}
            </dl>
            <div className={styles.mReach}>
              <div className={styles.flagReel} aria-hidden>
                <div className={styles.flagTrack}>
                  {[...FLAGS, ...FLAGS].map((f, i) => (
                    <span key={i}>{f}</span>
                  ))}
                </div>
              </div>
              <span className={styles.reachKicker}>{t('behindStudio.reachKicker')}</span>
              <span className={styles.mRegions}>
                {(t('behindStudio.reachValue') ?? '').split(' · ').map((r, i, arr) => (
                  <span key={r} className={styles.region}>
                    {r}
                    {i < arr.length - 1 && (i % 2 === 1 ? <br /> : <span> · </span>)}
                  </span>
                ))}
              </span>
            </div>
          </div>


          <Link href={toLocale('/about')} className={`${styles.button} ${styles.mButton} piece-u piece-delay-3`}>
            {t('behindStudio.button')}
            <HiArrowRight className={styles.arrow} />
          </Link>
        </div>

        <div className={styles.grid}>
          <figure className={`${styles.quoteCard} piece-l piece-delay-1`}>
            <span className={styles.quoteMark} aria-hidden>“</span>
            <blockquote className={styles.quote}>{t('behindStudio.quote')}</blockquote>
            <figcaption className={styles.author}>
              <Image
                className={styles.avatar}
                src="/franco-avatar-fundador.jpg"
                alt=""
                width={112}
                height={112}
                sizes="56px"
              />
              <span>
                <span className={styles.name}>{t('behindStudio.name')}</span>
                <span className={styles.role}>{t('behindStudio.role')}</span>
              </span>
            </figcaption>
          </figure>

          <div className={`${styles.side} piece-r piece-delay-2`}>
            <dl className={styles.stats}>
              {NUMBERS.map((key) => (
                <div key={key} className={styles.stat}>
                  <dt>{t(`behindStudio.${key}Label`)}</dt>
                  <dd>{t(`behindStudio.${key}Value`)}</dd>
                </div>
              ))}
              {/* El alcance no es un número: etiqueta arriba y las regiones. */}
              <div className={`${styles.stat} ${styles.statReach}`}>
                {/* Celu: una columna de banderas de todos los países que baja
                    sola, recortada a la altura del bloque (2026-12-03). */}
                <div className={styles.flagReel} aria-hidden>
                  <div className={styles.flagTrack}>
                    {[...FLAGS, ...FLAGS].map((f, i) => (
                      <span key={i}>{f}</span>
                    ))}
                  </div>
                </div>
                <dt className={styles.reachKicker}>{t('behindStudio.reachKicker')}</dt>
                {/* En el celu van de a dos regiones por línea (2026-12-03). */}
                <dd>
                  {(t('behindStudio.reachValue') ?? '').split(' · ').map((r, i, arr) => (
                    <span key={r} className={styles.region}>
                      {r}
                      {i < arr.length - 1 && (i % 2 === 1 ? <br className={styles.regionBreak} /> : null)}
                      {i < arr.length - 1 && <span className={i % 2 === 1 ? styles.regionDotWide : undefined}> · </span>}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>


            <Link href={toLocale('/about')} className={styles.button}>
              {t('behindStudio.button')}
              <HiArrowRight className={styles.arrow} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
