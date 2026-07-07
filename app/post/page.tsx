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
        <div className={styles.wireGroup}>
          <div className={styles.wireCol}>
            <p className={styles.wireLabel}>GET — pides</p>
            <svg
              className={styles.wire}
              viewBox="0 0 200 70"
              role="img"
              aria-label="GET: una flecha vacía viaja hacia el servidor, sin ningún paquete de datos"
            >
              <rect className={styles.wireBox} x="4" y="20" width="42" height="30" rx="4" />
              <line className={styles.wireArrowLine} x1="50" y1="35" x2="144" y2="35" />
              <polygon className={styles.wireArrowHead} points="144,27 158,35 144,43" />
              <rect className={styles.wireBox} x="150" y="20" width="42" height="30" rx="4" />
            </svg>
          </div>
          <div className={styles.wireCol}>
            <p className={`${styles.wireLabel} ${styles.wireLabelAccent}`}>POST — envías</p>
            <svg
              className={styles.wire}
              viewBox="0 0 200 70"
              role="img"
              aria-label="POST: un paquete con datos JSON viaja dentro de la petición hacia el servidor"
            >
              <rect className={styles.wireBox} x="4" y="20" width="42" height="30" rx="4" />
              <line className={styles.wireArrowLineAccent} x1="50" y1="35" x2="144" y2="35" />
              <polygon className={styles.wireArrowHeadAccent} points="144,27 158,35 144,43" />
              <rect className={styles.packet} x="76" y="17" width="36" height="27" rx="3" />
              <line className={styles.packetFlap} x1="76" y1="17" x2="94" y2="30" />
              <line className={styles.packetFlap} x1="112" y1="17" x2="94" y2="30" />
              <text className={styles.packetGlyph} x="94" y="38" textAnchor="middle">
                {'{ }'}
              </text>
              <rect className={styles.wireBox} x="150" y="20" width="42" height="30" rx="4" />
            </svg>
          </div>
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
