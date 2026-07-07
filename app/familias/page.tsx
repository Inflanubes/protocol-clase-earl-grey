import { SlideShell } from '@/components/deck/SlideShell';
import { Staged } from '@/components/deck/Staged';
import { slideByUrl } from '@/lib/slides';
import slideStyles from '@/components/deck/slide.module.css';
import styles from './familias.module.css';

export default function Page() {
  const slide = slideByUrl('/familias')!;
  return (
    <SlideShell framing={slide.framing}>
      <Staged step={0}>
        <h1 className={slideStyles.title}>La primera cifra dice de quién es la culpa.</h1>
      </Staged>
      <Staged step={1}>
        <div className={styles.term}>
          <p className={styles.row}>
            <span className={styles.code}>1xx</span>
            <span>te estoy informando</span>
          </p>
          <p className={styles.row}>
            <span className={styles.code}>2xx</span>
            <span>todo bien</span>
          </p>
          <p className={styles.row}>
            <span className={styles.code}>3xx</span>
            <span>me he mudado</span>
          </p>
          <p className={styles.row}>
            <span className={styles.code}>4xx</span>
            <span>
              el error es <span className={styles.accent}>TUYO</span>
            </span>
          </p>
          <p className={styles.row}>
            <span className={styles.code}>5xx</span>
            <span>
              el error es <span className={styles.accent}>MÍO</span> (del servidor)
            </span>
          </p>
        </div>
      </Staged>
      <Staged step={2}>
        <p className={slideStyles.note}>Con esto ya lees cualquier error de internet. En serio.</p>
      </Staged>
    </SlideShell>
  );
}
