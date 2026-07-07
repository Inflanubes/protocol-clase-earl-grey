import { SlideShell } from '@/components/deck/SlideShell';
import { Staged } from '@/components/deck/Staged';
import { slideByUrl } from '@/lib/slides';
import slideStyles from '@/components/deck/slide.module.css';
import styles from './premisa.module.css';

export default function Page() {
  const slide = slideByUrl('/premisa')!;
  return (
    <SlideShell framing={slide.framing}>
      <div className={slideStyles.center}>
        <div className={styles.stack}>
          <Staged step={0}>
            <p className={slideStyles.punch}>Todo lo que usas</p>
          </Staged>
          <Staged step={1}>
            <p className={slideStyles.punch}>habla el mismo idioma por debajo.</p>
          </Staged>
          <Staged step={2}>
            <p className={`${slideStyles.punch} ${styles.accent}`}>Hoy lo hablas tú.</p>
          </Staged>
          <Staged step={3}>
            <p className={slideStyles.note}>
              Webs, apps, automatizaciones, IA: el mismo idioma. Uno.
            </p>
          </Staged>
        </div>
      </div>
    </SlideShell>
  );
}
