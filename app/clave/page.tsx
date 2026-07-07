import { SlideShell } from '@/components/deck/SlideShell';
import { Staged } from '@/components/deck/Staged';
import { ActoLabel } from '@/components/deck/ActoLabel';
import { DChip } from '@/components/diagram/Diagram';
import { slideByUrl } from '@/lib/slides';
import slideStyles from '@/components/deck/slide.module.css';
import styles from './clave.module.css';

export default function Page() {
  const slide = slideByUrl('/clave')!;
  return (
    <SlideShell framing={slide.framing}>
      <ActoLabel>ACTO III · MANOS</ActoLabel>
      <Staged step={0}>
        <h1 className={slideStyles.title}>Ejercicio 0 — Tu clave.</h1>
      </Staged>
      <Staged step={1}>
        <div className={styles.urlRow}>
          <p className={styles.url}>protocol418.com/lab</p>
          {/* eslint-disable-next-line @next/next/no-img-element -- SVG generado, no necesita next/image */}
          <img className={styles.qr} src="/qr-lab.svg" alt="QR a protocol418.com/lab" width={150} height={150} />
        </div>
      </Staged>
      <Staged step={2}>
        <div className={styles.steps}>
          <p>1. Entra y elige tu clave de alumno (minúsculas, números, guiones).</p>
          <p>2. Apúntala en papel. Es tu identidad en el ranking.</p>
          <p>3. Nombre y teléfono: opcionales — solo para avisarte si ganas.</p>
        </div>
      </Staged>
      <Staged step={3}>
        <DChip tone="accent">PREMIO · Breachling 3D a casa</DChip>
      </Staged>
    </SlideShell>
  );
}
