'use client';

// components/Analytics/ContactTracking.tsx
// Escucha global de contactos, para no tener que instrumentar cada link de
// email/WhatsApp repartido por header, footer, home y chat.

import { useEffect } from 'react';
import { trackContactIntent, trackLead } from '../../lib/analytics';

function methodFromHref(href: string) {
  if (href.startsWith('mailto:')) return 'email' as const;
  if (href.startsWith('tel:')) return 'phone' as const;
  if (/wa\.me|whatsapp\.com/i.test(href)) return 'whatsapp' as const;
  return null;
}

export default function ContactTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href]');
      if (!link) return;
      const method = methodFromHref(link.getAttribute('href') ?? '');
      if (method) trackContactIntent(method);
    };

    // El widget de Calendly avisa por postMessage cuando se confirma la reunión.
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== 'https://calendly.com') return;
      if (e.data?.event === 'calendly.event_scheduled') trackLead('calendly');
    };

    document.addEventListener('click', onClick, { capture: true });
    window.addEventListener('message', onMessage);
    return () => {
      document.removeEventListener('click', onClick, { capture: true });
      window.removeEventListener('message', onMessage);
    };
  }, []);

  return null;
}
