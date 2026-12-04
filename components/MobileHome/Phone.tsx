// Marco de teléfono en CSS para mostrar capturas de celu (solo se usa en mobile).
import type { ReactNode } from 'react';
import styles from './Phone.module.scss';

export default function Phone({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={`${styles.phone} ${className ?? ''}`}>
      <div className={styles.screen}>
        {children}
        <span className={styles.island} aria-hidden />
      </div>
    </div>
  );
}
