// lib/analytics.ts
// Eventos de conversión. Van a GA4 (donde se marcan como eventos clave) y a
// Vercel Analytics. Sin NEXT_PUBLIC_GA_ID no hay gtag y GA4 se saltea solo,
// así que en local y en previews no se ensucian las métricas.

import { track } from '@vercel/analytics';

type ContactMethod = 'form' | 'calendly' | 'email' | 'whatsapp' | 'phone' | 'chat';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function send(name: string, params: Record<string, string>) {
  window.gtag?.('event', name, params);
  track(name, params);
}

/**
 * Lead concreto: formulario enviado o reunión agendada. Es el evento que se
 * marca como clave en GA4 (nombre recomendado por Google).
 */
export function trackLead(method: ContactMethod) {
  send('generate_lead', { method, page: window.location.pathname });
}

/** Intención de contacto: clic en email/WhatsApp o primer mensaje al chat. */
export function trackContactIntent(method: ContactMethod) {
  send('contact_click', { method, page: window.location.pathname });
}
