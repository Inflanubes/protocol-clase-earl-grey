'use client';

import { usePathname } from 'next/navigation';
import { slideByUrl } from '@/lib/slides';
import styles from './LivingBackground.module.css';

// VARIANTE C — la red: glow + constelación tenue de nodos conectados.
export function LivingBackground() {
  const pathname = usePathname();
  const slide = slideByUrl(pathname);
  const slideId = slide?.id ?? 'portada';

  return (
    <div className={styles.bg} aria-hidden="true">
      <div className={styles.glow} />
      <svg className={styles.net} viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice">
        <line x1="140" y1="130" x2="420" y2="240" />
        <line x1="420" y1="240" x2="700" y2="120" />
        <line x1="700" y1="120" x2="1050" y2="210" />
        <line x1="420" y1="240" x2="580" y2="520" />
        <line x1="1050" y1="210" x2="1180" y2="470" />
        <line x1="580" y1="520" x2="900" y2="640" />
        <line x1="160" y1="600" x2="580" y2="520" />
        <circle cx="140" cy="130" r="2.5" />
        <circle cx="420" cy="240" r="3" />
        <circle cx="700" cy="120" r="2" />
        <circle cx="1050" cy="210" r="2.5" />
        <circle cx="580" cy="520" r="3" />
        <circle cx="1180" cy="470" r="2" />
        <circle cx="160" cy="600" r="2" />
        <circle cx="900" cy="640" r="2.5" />
      </svg>
      <div className={styles.tint} data-slide={slideId} />
    </div>
  );
}
