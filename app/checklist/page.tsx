import { SlideShell } from '@/components/deck/SlideShell';
import { Staged } from '@/components/deck/Staged';
import { slideByUrl } from '@/lib/slides';
import slideStyles from '@/components/deck/slide.module.css';
import styles from './checklist.module.css';

const ROWS = [
  '1. alquilas el nombre  (dominio)................ [OK]',
  '2. alquilas el ordenador  (hosting)............. [OK]',
  '3. subes tu web al ordenador  (deploy).......... [OK]',
  '4. los conectas en la agenda  (DNS)............. [OK]',
  '5. el candado te lo regalan  (HTTPS)............ [OK]',
];

export default function Page() {
  const slide = slideByUrl('/checklist')!;
  return (
    <SlideShell framing={slide.framing}>
      <Staged step={0}>
        <h1 className={slideStyles.title}>Montar tu web, sin misterio.</h1>
      </Staged>
      <Staged step={1}>
        <div className={styles.term}>
          {ROWS.map((row) => (
            <p key={row} className={styles.row}>
              {row.slice(0, -4)}
              <span className={styles.ok}>{row.slice(-4)}</span>
            </p>
          ))}
        </div>
      </Staged>
      <Staged step={2}>
        <p className={slideStyles.note}>
          Dos alquileres, un botón de subir y una agenda. Lo que te confundía era que nadie
          te dibujaba las cajas.
        </p>
      </Staged>
    </SlideShell>
  );
}
