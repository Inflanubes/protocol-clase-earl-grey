import { SlideShell } from '@/components/deck/SlideShell';
import { Staged } from '@/components/deck/Staged';
import { DRow, DBox } from '@/components/diagram/Diagram';
import { slideByUrl } from '@/lib/slides';
import slideStyles from '@/components/deck/slide.module.css';
import styles from './hosting.module.css';

export default function Page() {
  const slide = slideByUrl('/hosting')!;
  return (
    <SlideShell framing={slide.framing}>
      <Staged step={0}>
        <h1 className={slideStyles.title}>«¿Por qué pago dos cosas?»</h1>
      </Staged>
      <Staged step={1}>
        <p className={slideStyles.lead}>
          Porque son tres piezas distintas. Con el caso real de esta comunidad:
        </p>
      </Staged>
      <Staged step={2}>
        <DRow>
          <DBox variant="outline">
            <div className={styles.boxInner}>
              <p className={styles.main}>dominio</p>
              <p className={styles.sub}>
                protocol418.com · alquilado en Hostinger · se paga al año
              </p>
              <p className={styles.whisper}>el NOMBRE</p>
            </div>
          </DBox>
          <DBox variant="outline">
            <div className={styles.boxInner}>
              <p className={styles.main}>hosting</p>
              <p className={styles.sub}>Vercel · el ordenador donde vive la web</p>
              <p className={styles.whisper}>la CASA</p>
            </div>
          </DBox>
          <DBox variant="accent">
            <div className={styles.boxInner}>
              <p className={styles.main}>DNS</p>
              <p className={styles.sub}>apunta el nombre a la casa</p>
              <p className={styles.whisper}>la AGENDA</p>
            </div>
          </DBox>
        </DRow>
      </Staged>
    </SlideShell>
  );
}
