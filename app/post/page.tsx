import { SlideShell } from '@/components/deck/SlideShell';
import { Staged } from '@/components/deck/Staged';
import { slideByUrl } from '@/lib/slides';
import slideStyles from '@/components/deck/slide.module.css';
import styles from './post.module.css';

export default function Page() {
  const slide = slideByUrl('/post')!;
  return (
    <SlideShell framing={slide.framing}>
      <Staged step={0}>
        <h1 className={slideStyles.title}>POST: el giro.</h1>
      </Staged>
      <Staged step={1}>
        <div className={styles.punchStack}>
          <p className={slideStyles.punch}>Hasta ahora PEDÍAS.</p>
          <p className={`${slideStyles.punch} ${styles.punchAccent}`}>Ahora ENVÍAS.</p>
        </div>
      </Staged>
      <Staged step={2}>
        <p className={slideStyles.lead}>
          La barra del navegador solo sabe GET. Para el resto hace falta tu primera herramienta
          de verdad: la terminal. Esa ventana negra tiene nombre — y curl es tu primera CLI.
        </p>
      </Staged>
      <Staged step={3}>
        <p className={styles.alertChip}>
          WINDOWS: en PowerShell escribe curl.exe — con el .exe. El curl «a secas» de PowerShell
          es un impostor.
        </p>
      </Staged>
    </SlideShell>
  );
}
