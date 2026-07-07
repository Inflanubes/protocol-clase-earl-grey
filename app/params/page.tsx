import { SlideShell } from '@/components/deck/SlideShell';
import { Staged } from '@/components/deck/Staged';
import { CopyBlock } from '@/components/effects/CopyBlock';
import { slideByUrl } from '@/lib/slides';
import slideStyles from '@/components/deck/slide.module.css';
import styles from './params.module.css';

export default function Page() {
  const slide = slideByUrl('/params')!;
  return (
    <SlideShell framing={slide.framing}>
      <Staged step={0}>
        <h1 className={slideStyles.title}>Ejercicio 2 — Query params.</h1>
      </Staged>
      <Staged step={1}>
        <div className={styles.stack}>
          <CopyBlock label="La carta:" text="https://protocol418.com/api/lab/te?clave=TU-CLAVE" />
          <CopyBlock
            label="Un té concreto:"
            text="https://protocol418.com/api/lab/te?clave=TU-CLAVE&tipo=earl-grey"
          />
        </div>
      </Staged>
      <Staged step={2}>
        <p className={slideStyles.lead}>
          Misma ruta, distinto parámetro, distinta respuesta. Así viajan los datos en un GET: a
          la vista, en la URL. (¿Te suena ?utm_source=…? Llevan años haciéndote esto.)
        </p>
      </Staged>
      <Staged step={3}>
        <p className={`${slideStyles.note} ${styles.accent}`}>
          Y ahora… pídele a la tetera lo único que jamás te preparará. El error, coleccionadlo.
        </p>
      </Staged>
    </SlideShell>
  );
}
