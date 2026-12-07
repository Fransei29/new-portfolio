'use client';

import React, { useEffect, useState } from 'react';
import styles from './HeroDashboard.module.scss';
import { useLanguage } from '../../contexts/LanguageContext';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * Casos reales que rota el dashboard del hero.
 *
 * Antes mostraba una tarea y métricas inventadas ("starton-rebuild", +27%
 * conversion). Ahora cada vuelta cuenta un proyecto entregado en dos tiempos:
 * el problema del cliente (una escena chica sobre la captura en gris) y lo que
 * se construyó (la captura real, nítida). Las banderas salen de las
 * `locations` de app/data/projects.ts; si cambia el país de un proyecto allá,
 * se cambia acá.
 *
 * Las escenas del "antes" son ilustrativas: muestran el tipo de problema
 * (mails, archivos sueltos, chats, planilla), no datos reales del cliente.
 */
export type Lang = 'en' | 'es';
type L = Record<Lang, string>;
type SceneRow = { a: L | string; b?: L | string; c?: string; d?: L | string; out?: boolean };

export type Case = {
  slug: string;
  name: string;
  img: string;
  flags: string;
  place: L;
  tag: L;
  sceneLabel: L;
  kind: 'inbox' | 'files' | 'chat' | 'sheet';
  head?: L[];
  rows: SceneRow[];
  problem: L;
  built: L;
};

export const CASES: Case[] = [
  {
    slug: 'ateevo-wholesale',
    name: 'Ateevo',
    img: '/img/vitrina/ateevo-wholesale.webp',
    flags: '🇨🇦',
    place: { en: 'Canada', es: 'Canadá' },
    tag: { en: 'B2B wholesale platform', es: 'Plataforma mayorista B2B' },
    sceneLabel: { en: 'Inbox · 4 unread', es: 'Bandeja · 4 sin leer' },
    kind: 'inbox',
    rows: [
      { a: { en: 'PO 2231 — SS25 order (revised)', es: 'OC 2231 — pedido SS25 (corregido)' }, b: '09:12' },
      { a: 'Re: Re: catalog_v3_FINAL.pdf', b: '08:47' },
      { a: { en: 'Contract signed? Need it today', es: '¿Firmaste el contrato? Lo necesito hoy' }, b: { en: 'Mon', es: 'Lun' } },
      { a: { en: 'Prices in EUR please', es: 'Precios en EUR, por favor' }, b: { en: 'Mon', es: 'Lun' } },
    ],
    problem: {
      en: 'Orders by email, catalogs in PDF, contracts on paper.',
      es: 'Pedidos por mail, catálogos en PDF, contratos en papel.',
    },
    built: {
      en: 'Catalogs, retailer orders and contracts in one platform.',
      es: 'Catálogos, pedidos de retailers y contratos en una sola plataforma.',
    },
  },
  {
    slug: 'comply-dq',
    name: 'ComplyDQ',
    img: '/img/vitrina/comply-dq.webp',
    flags: '🇨🇦🇺🇸',
    place: { en: 'Canada · USA', es: 'Canadá · EE. UU.' },
    tag: { en: 'Compliance SaaS', es: 'SaaS de compliance' },
    sceneLabel: { en: 'Shared drive / drivers', es: 'Drive compartido / choferes' },
    kind: 'files',
    rows: [
      { a: 'driver_license_scan(2).jpg', b: { en: 'expired?', es: '¿vencida?' } },
      { a: 'MVR_2025_final.pdf', b: { en: 'missing', es: 'falta' } },
      { a: 'medical_card_photo.png', b: { en: 'unsigned', es: 'sin firma' } },
      { a: 'employment_history.docx', b: 'v4' },
    ],
    problem: {
      en: 'Driver files spread across folders and inboxes.',
      es: 'Legajos de choferes repartidos entre carpetas y mails.',
    },
    built: {
      en: 'Every driver file tracked and up to date in one place.',
      es: 'Cada legajo de chofer controlado y al día en un solo lugar.',
    },
  },
  {
    slug: 'acer0',
    name: 'Acer0',
    img: '/img/vitrina/acer0.webp',
    flags: '🇦🇷',
    place: { en: 'Argentina', es: 'Argentina' },
    tag: { en: 'Custom furniture e-commerce', es: 'E-commerce de muebles a medida' },
    sceneLabel: { en: 'WhatsApp · Customer', es: 'WhatsApp · Cliente' },
    kind: 'chat',
    rows: [
      { a: { en: 'Can you do the table at 180 cm?', es: '¿Me hacés la mesa de 180 cm?' } },
      { a: { en: 'Yes! Let me check the price', es: '¡Sí! Dejame ver el precio' }, out: true },
      { a: { en: 'And in black? With 4 chairs?', es: '¿Y en negro? ¿Con 4 sillas?' } },
      { a: { en: 'I will send you a quote tomorrow', es: 'Mañana te paso el presupuesto' }, out: true },
    ],
    problem: {
      en: 'Custom orders handled one chat at a time.',
      es: 'Pedidos a medida resueltos de a un chat por vez.',
    },
    built: {
      en: 'Customers configure, pay and order online.',
      es: 'Los clientes configuran, pagan y piden online.',
    },
  },
  {
    slug: 'arventa',
    name: 'Arventa',
    img: '/img/vitrina/arventa.webp',
    flags: '🇨🇦🇺🇸',
    place: { en: 'Canada · USA', es: 'Canadá · EE. UU.' },
    tag: { en: 'AI automation', es: 'Automatización con IA' },
    sceneLabel: { en: 'collections.xlsx', es: 'cobranzas.xlsx' },
    kind: 'sheet',
    head: [
      { en: 'Client', es: 'Cliente' },
      { en: 'Due', es: 'Debe' },
      { en: 'Called', es: 'Llamado' },
      { en: 'Status', es: 'Estado' },
    ],
    rows: [
      { a: 'Acme Co.', b: '$4,200', c: '3x', d: { en: 'no answer', es: 'no atiende' } },
      { a: 'Northline', b: '$1,150', c: '1x', d: { en: 'call back', es: 'volver a llamar' } },
      { a: 'Delta LLC', b: '$9,800', c: '—', d: { en: 'pending', es: 'pendiente' } },
      { a: 'Ridge Inc.', b: '$2,300', c: '2x', d: { en: 'promised', es: 'prometió' } },
    ],
    problem: {
      en: 'Chasing payments one call at a time.',
      es: 'Cobranzas persiguiendo clientes de a una llamada.',
    },
    built: {
      en: 'AI agents call, follow up and log every payment.',
      es: 'Agentes de IA llaman, hacen seguimiento y registran cada pago.',
    },
  },
  {
    slug: 'bellum',
    name: 'Bellum',
    img: '/img/vitrina/bellum.webp',
    flags: '🇺🇸',
    place: { en: 'United States', es: 'Estados Unidos' },
    tag: { en: 'HOA financial management', es: 'Gestión financiera de consorcios' },
    sceneLabel: { en: 'Inbox · 4 unread', es: 'Bandeja · 4 sin leer' },
    kind: 'inbox',
    rows: [
      { a: { en: 'Can we update the pricing page?', es: '¿Podemos cambiar la página de precios?' }, b: '10:03' },
      { a: { en: 'New FAQ for the board, urgent', es: 'FAQ nueva para el consejo, urgente' }, b: { en: 'Tue', es: 'Mar' } },
      { a: { en: 'Proposal form is broken again', es: 'El formulario de propuestas falla otra vez' }, b: { en: 'Tue', es: 'Mar' } },
      { a: { en: 'Swap the hero photo please', es: 'Cambiá la foto de portada, porfa' }, b: { en: 'Fri', es: 'Vie' } },
    ],
    problem: {
      en: 'Every change on the site waiting on a developer.',
      es: 'Cada cambio en la web esperando a un desarrollador.',
    },
    built: {
      en: 'The team updates the whole site on its own.',
      es: 'El equipo actualiza toda la web por su cuenta.',
    },
  },
  {
    slug: 'tecnomar',
    name: 'Tecnomar',
    img: '/img/vitrina/tecnomar.webp',
    flags: '🇦🇷',
    place: { en: 'Buenos Aires', es: 'Buenos Aires' },
    tag: { en: 'Industrial pumps · 3D site', es: 'Bombas industriales · web 3D' },
    sceneLabel: { en: 'WhatsApp · Customer', es: 'WhatsApp · Cliente' },
    kind: 'chat',
    rows: [
      { a: { en: 'Our pump is leaking, can you fix it?', es: 'La bomba pierde, ¿la pueden arreglar?' } },
      { a: { en: 'Which model is it? Send photos', es: '¿Qué modelo es? Mandame fotos' }, out: true },
      { a: { en: 'What does the repair include?', es: '¿Qué incluye la reparación?' } },
      { a: { en: 'Better if you come by the shop', es: 'Mejor pasá por el taller' }, out: true },
    ],
    problem: {
      en: 'Pump repairs that are hard to explain over the phone.',
      es: 'Reparaciones de bombas difíciles de explicar por teléfono.',
    },
    built: {
      en: 'A 3D pump shows each service, with quotes requested online.',
      es: 'Una bomba en 3D muestra cada servicio y el presupuesto se pide online.',
    },
  },
];

// Tiempos de cada mitad: el problema se lee rápido, el resultado queda más.
export const PROBLEM_MS = 3000;
export const BUILT_MS = 4500;

const t = (v: L | string | undefined, lang: Lang) =>
  v === undefined ? '' : typeof v === 'string' ? v : v[lang];

export const Scene = ({ c, lang }: { c: Case; lang: Lang }) => (
  <div className={styles.scene}>
    {c.kind === 'sheet' && c.head && (
      <div className={`${styles.sceneSheetRow} ${styles.sceneSheetHead}`}>
        {c.head.map((h) => (
          <span key={h.en}>{h[lang]}</span>
        ))}
      </div>
    )}
    {c.rows.map((r, i) => {
      const key = `${c.slug}-${i}`;
      if (c.kind === 'chat') {
        return (
          <div key={key} className={`${styles.sceneBubble} ${r.out ? styles.sceneBubbleOut : ''}`}>
            {t(r.a, lang)}
          </div>
        );
      }
      if (c.kind === 'sheet') {
        return (
          <div key={key} className={styles.sceneSheetRow}>
            <span>{t(r.a, lang)}</span>
            <span>{t(r.b, lang)}</span>
            <span>{r.c}</span>
            <span className={styles.sceneWarn}>{t(r.d, lang)}</span>
          </div>
        );
      }
      return (
        <div key={key} className={styles.sceneItem}>
          {c.kind === 'inbox' ? (
            <span className={styles.sceneUnread} />
          ) : (
            <svg className={styles.sceneFileIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
              <path d="M14 3H6v18h12V7z" />
              <path d="M14 3v4h4" />
            </svg>
          )}
          <span className={`${styles.sceneText} ${c.kind === 'files' ? styles.sceneMono : ''}`}>{t(r.a, lang)}</span>
          <span className={c.kind === 'files' ? styles.sceneWarn : styles.sceneTime}>{t(r.b, lang)}</span>
        </div>
      );
    })}
  </div>
);

type HeroDashboardProps = {
  /**
   * Sólo la ventana, sin el panda 2D ni márgenes de columna: la usa el hero 3D
   * como pantalla real (HTML) de su dashboard.
   */
  bare?: boolean;
};

const HeroDashboard = ({ bare = false }: HeroDashboardProps) => {
  const { language } = useLanguage();
  const lang: Lang = language === 'es' ? 'es' : 'en';

  // Un solo contador: los pares son "el problema", los impares "lo que
  // construimos". Arranca en 1 para que lo primero que se vea sea el proyecto
  // terminado y no una escena de desorden.
  const [step, setStep] = useState(1);

  useEffect(() => {
    // Sin movimiento: queda el primer proyecto, ya resuelto.
    if (prefersReducedMotion()) return;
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
    <div className={`${styles.wrapper} ${bare ? styles.bare : ''}`} data-explode-root>
      {/* El dashboard es decorativo; lo que importa se dice una vez en texto. */}
      <p className={styles.srOnly}>
        {lang === 'es'
          ? 'Proyectos entregados: Ateevo, ComplyDQ, Acer0, Arventa, Bellum y Tecnomar.'
          : 'Delivered projects: Ateevo, ComplyDQ, Acer0, Arventa, Bellum and Tecnomar.'}
      </p>
      <div className={styles.inner} aria-hidden>
        {!bare && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element -- SVG: next/image no lo optimiza */}
            <img
              className={`${styles.peekPanda} ${styles.peekPandaLight}`}
              src="/NewBrand/SVG (Curvas_Canva)/Isotipo-Programando-Oscuro.svg"
              alt=""
              aria-hidden
              loading="lazy"
            />
            {/* eslint-disable-next-line @next/next/no-img-element -- SVG: next/image no lo optimiza */}
            <img
              className={`${styles.peekPanda} ${styles.peekPandaDark}`}
              src="/isotipo-panda-contorno.svg"
              alt=""
              aria-hidden
              loading="lazy"
            />
          </>
        )}

        <div className={styles.browser} data-explode-piece="browser">
          <div className={styles.browserChrome} data-explode-piece="browser-chrome">
            <div className={styles.browserDots} data-explode-piece="browser-dots">
              <span />
              <span />
              <span />
            </div>
            <div className={styles.urlBar} data-explode-piece="url-bar">
              <span className={styles.urlAccent}>francoseiler.com</span>
              <span className={styles.urlLight}>/projects/{c.slug}</span>
            </div>
          </div>

          <div className={styles.caseBody}>
            <div className={styles.topRow}>
              <div className={styles.projectMeta}>
                <span className={styles.caseName}>{c.name}</span>
                <span className={styles.caseTag}>{c.tag[lang]}</span>
              </div>
              <div className={styles.topRowRight}>
                <span className={styles.casePlace}>
                  <span className={styles.caseFlags}>{c.flags}</span>
                  {c.place[lang]}
                </span>
                <div className={`${styles.liveBadge} ${before ? styles.liveBadgeOff : ''}`} data-explode-piece="live-badge">
                  <span className={styles.liveDot} />
                  LIVE
                </div>
              </div>
            </div>

            <div className={styles.steps}>
              <div className={`${styles.step} ${before ? styles.stepActive : styles.stepDone}`}>
                <span className={`${styles.stepLabel}`}>
                  <span className={`${styles.stepNum} ${styles.stepNumProblem}`}>{before ? '1' : '✓'}</span>
                  {lang === 'es' ? 'El problema' : 'The problem'}
                </span>
                <span className={styles.stepTrack}>
                  <span key={`p-${step}`} className={`${styles.stepFill} ${styles.stepFillProblem}`} />
                </span>
              </div>
              <div className={`${styles.step} ${before ? '' : styles.stepActive}`}>
                <span className={styles.stepLabel}>
                  <span className={`${styles.stepNum} ${styles.stepNumBuilt}`}>2</span>
                  {lang === 'es' ? 'Lo que construimos' : 'What we built'}
                </span>
                <span className={styles.stepTrack}>
                  {!before && <span key={`b-${step}`} className={`${styles.stepFill} ${styles.stepFillBuilt}`} />}
                </span>
              </div>
            </div>

            <p key={`cap-${step}`} className={`${styles.caption} ${before ? styles.captionProblem : styles.captionBuilt}`}>
              <span className={styles.captionDot} />
              {before ? c.problem[lang] : c.built[lang]}
            </p>

            <div className={styles.shot}>
              {/* Todas las capturas montadas y apiladas: al rotar no hay espera
                  de red ni parpadeo, sólo cambia cuál se ve. Son seis webp
                  livianos (8–40 KB). */}
              {CASES.map((k) => (
                // eslint-disable-next-line @next/next/no-img-element -- capturas decorativas que rotan
                <img
                  key={k.slug}
                  className={`${styles.shotImg} ${k === c ? styles.shotImgOn : ''} ${k === c && before ? styles.shotImgDim : ''}`}
                  src={k.img}
                  // 480 px para pantallas comunes; las retina siguen usando la de 960.
                  srcSet={`${k.img.replace('/vitrina/', '/vitrina/480/')} 480w, ${k.img} 960w`}
                  sizes="(max-width: 768px) 90vw, 480px"
                  alt=""
                  width={960}
                  height={461}
                  decoding="async"
                  // Solo la primera va en el primer pintado; las otras rotan
                  // después y no deben competir con el CSS (React precargaba las 6).
                  loading={k === CASES[0] ? undefined : 'lazy'}
                  fetchPriority={k === CASES[0] ? undefined : 'low'}
                />
              ))}
              {before && (
                <div className={styles.sceneCard}>
                  <div className={styles.sceneHeader}>
                    <span className={styles.sceneUnread} />
                    {c.sceneLabel[lang]}
                  </div>
                  <Scene c={c} lang={lang} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroDashboard;
