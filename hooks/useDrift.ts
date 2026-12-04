'use client';

import { useCallback, useEffect, useRef, type RefObject } from 'react';

/**
 * Cinta horizontal que se desliza sola, continua y lenta (celu, 2026-12-03).
 *
 * Se mueve con transform (no con scrollLeft: en iPhone el scroll va de a
 * píxeles enteros y a esta velocidad se veía a saltitos). El arrastre con el
 * dedo lo maneja el hook: mientras arrastrás, la cinta sigue tu dedo; al
 * soltar conserva un poco de impulso y vuelve a avanzar sola, sin pausa.
 *
 * `viewport` recorta (overflow hidden, touch-action: pan-y) y `track` es la
 * fila que se mueve, con la lista DOS veces: al pasar una mitad se corre
 * exactamente una mitad y el loop no se nota.
 */
export function useDrift(
  viewport: RefObject<HTMLElement | null>,
  track: RefObject<HTMLElement | null>,
  { enabled = true, speed = 22, onMove }: { enabled?: boolean; speed?: number; onMove?: (offset: number) => void } = {},
) {
  const offsetRef = useRef(0);
  const targetRef = useRef<number | null>(null);
  const onMoveRef = useRef(onMove);
  onMoveRef.current = onMove;

  useEffect(() => {
    const vp = viewport.current;
    const tr = track.current;
    if (!vp || !tr || !enabled) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let raf = 0;
    let last = performance.now();
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let startOffset = 0;
    let lastX = 0;
    let lastT = 0;
    let velocity = 0; // px/s que deja el dedo al soltar
    let axis: 'x' | 'y' | null = null;
    let visible = true;

    const half = () => tr.scrollWidth / 2;
    const wrap = (v: number) => {
      const h = half();
      if (!h) return v;
      return ((v % h) + h) % h;
    };
    const paint = () => {
      tr.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
      onMoveRef.current?.(offsetRef.current);
    };

    const tick = (now: number) => {
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      if (!dragging && visible && !document.hidden) {
        if (targetRef.current != null) {
          // Ir a una tarjeta (los puntitos): acercamiento suave.
          const d = targetRef.current - offsetRef.current;
          offsetRef.current += d * Math.min(1, dt * 6);
          if (Math.abs(d) < 0.5) targetRef.current = null;
        } else {
          // Impulso del dedo que se apaga, más el avance propio.
          velocity *= Math.pow(0.04, dt);
          if (Math.abs(velocity) < 2) velocity = 0;
          offsetRef.current += (velocity + (still ? 0 : speed)) * dt;
        }
        offsetRef.current = wrap(offsetRef.current);
        paint();
      }
      raf = requestAnimationFrame(tick);
    };

    const down = (e: PointerEvent) => {
      dragging = true;
      axis = null;
      targetRef.current = null;
      startX = lastX = e.clientX;
      startY = e.clientY;
      lastT = performance.now();
      startOffset = offsetRef.current;
      velocity = 0;
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (!axis && Math.hypot(dx, dy) > 6) axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      if (axis !== 'x') return;
      const now = performance.now();
      const dtm = Math.max(1, now - lastT);
      velocity = (-(e.clientX - lastX) / dtm) * 1000;
      lastX = e.clientX;
      lastT = now;
      offsetRef.current = wrap(startOffset - dx);
      paint();
    };
    const up = () => {
      if (!dragging) return;
      dragging = false;
      if (axis !== 'x') velocity = 0;
      velocity = Math.max(-1500, Math.min(1500, velocity));
      last = performance.now();
    };
    // Un arrastre no tiene que abrir la tarjeta que quedó bajo el dedo.
    const click = (e: MouseEvent) => {
      if (axis === 'x') {
        e.preventDefault();
        e.stopPropagation();
        axis = null;
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(vp);

    vp.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    vp.addEventListener('click', click, true);
    paint();
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      vp.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      vp.removeEventListener('click', click, true);
      tr.style.transform = '';
    };
  }, [viewport, track, enabled, speed]);

  /** Lleva la cinta hasta `px` (por ejemplo, el inicio de una tarjeta). */
  const goTo = useCallback((px: number) => {
    targetRef.current = px;
  }, []);

  return { goTo, offsetRef };
}
