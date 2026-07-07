import { SlideShell } from '@/components/deck/SlideShell';
import { Staged } from '@/components/deck/Staged';
import { DBox } from '@/components/diagram/Diagram';
import { slideByUrl } from '@/lib/slides';
import slideStyles from '@/components/deck/slide.module.css';
import styles from './anatomia.module.css';

export default function Page() {
  const slide = slideByUrl('/anatomia')!;
  return (
    <SlideShell framing={slide.framing}>
      <Staged step={0}>
        <h1 className={slideStyles.title}>Anatomía.</h1>
      </Staged>
      <Staged step={1}>
        <div className={slideStyles.grid2}>
          <DBox variant="outline" label="petición">
            <div className={styles.card}>
              <p className={styles.row}>
                <span className={styles.field}>MÉTODO</span> · GET / POST / PUT / DELETE
              </p>
              <p className={styles.row}>
                <span className={styles.field}>RUTA</span> · /api/lab/saludo
              </p>
              <p className={styles.row}>
                <span className={styles.field}>HEADERS</span> · quién soy, qué formato
              </p>
              <p className={styles.row}>
                <span className={styles.field}>BODY</span> · los datos (si envío)
              </p>
            </div>
          </DBox>
          <DBox variant="accent" label="respuesta">
            <div className={styles.card}>
              <p className={styles.row}>
                <span className={styles.field}>CÓDIGO</span> · 200 / 404 / 418…
              </p>
              <p className={styles.row}>
                <span className={styles.field}>HEADERS</span>
              </p>
              <p className={styles.row}>
                <span className={styles.field}>BODY</span> · lo que pediste (JSON, HTML…)
              </p>
            </div>
          </DBox>
        </div>
      </Staged>
      <Staged step={2}>
        <p className={slideStyles.note}>Cinco piezas. Todo internet son estas cinco piezas.</p>
      </Staged>
    </SlideShell>
  );
}
