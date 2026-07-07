import { SlideShell } from '@/components/deck/SlideShell';
import { Staged } from '@/components/deck/Staged';
import { ActoLabel } from '@/components/deck/ActoLabel';
import { DBox, DArrow } from '@/components/diagram/Diagram';
import { slideByUrl } from '@/lib/slides';
import slideStyles from '@/components/deck/slide.module.css';
import styles from './reveal.module.css';

export default function Page() {
  const slide = slideByUrl('/reveal')!;
  return (
    <SlideShell framing={slide.framing}>
      <ActoLabel>ACTO IV · EL CAMINO</ActoLabel>
      <Staged step={0}>
        <h1 className={slideStyles.title}>¿Quién os está puntuando?</h1>
      </Staged>
      <Staged step={1}>
        <div className={styles.diagram}>
          <div className={styles.top}>
            <DBox variant="accent">webhook</DBox>
            <DArrow />
            <DBox variant="solid">router</DBox>
          </div>
          <div className={styles.branch}>
            <DArrow dir="down" />
            <DArrow dir="down" />
          </div>
          <div className={styles.leaves}>
            <DBox variant="outline">Sheets · registro</DBox>
            <DBox variant="outline">Sheets · alumnos</DBox>
          </div>
        </div>
      </Staged>
      <Staged step={2}>
        <p className={slideStyles.lead}>
          Cada código que validáis, la web hace un POST — el MISMO POST que acabáis de aprender
          — contra esta máquina. El ranking está construido con lo que ya sabéis hacer.
        </p>
      </Staged>
      <Staged step={3}>
        <p className={`${slideStyles.note} ${styles.accent}`}>
          Esto es el Nivel 4. Lo montaréis vosotros.
        </p>
      </Staged>
    </SlideShell>
  );
}
