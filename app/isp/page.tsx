import { SlideShell } from '@/components/deck/SlideShell';
import { Staged } from '@/components/deck/Staged';
import { DRow, DBox, DArrow, DChip } from '@/components/diagram/Diagram';
import { slideByUrl } from '@/lib/slides';
import slideStyles from '@/components/deck/slide.module.css';
import styles from './isp.module.css';

export default function Page() {
  const slide = slideByUrl('/isp')!;
  return (
    <SlideShell framing={slide.framing}>
      <Staged step={0}>
        <h1 className={slideStyles.title}>El ISP: quién te enchufa.</h1>
      </Staged>
      <Staged step={1}>
        <DRow>
          <DBox variant="outline">tu casa</DBox>
          <DArrow label="la puerta" />
          <DBox variant="accent">ISP</DBox>
          <DArrow />
          <DBox variant="solid">internet</DBox>
        </DRow>
      </Staged>
      <Staged step={2}>
        <p className={slideStyles.lead}>
          Tu casa no está «en internet»: tu ISP (Movistar, Digi, quien sea) te alquila la
          puerta de entrada.
        </p>
      </Staged>
      <Staged step={3}>
        <div className={styles.chipGroup}>
          <div className={styles.chips}>
            <DChip tone="muted">ADSL</DChip>
            <DChip tone="muted">cable</DChip>
            <DChip tone="muted">fibra</DChip>
            <DChip tone="muted">4G/5G</DChip>
            <DChip tone="muted">satélite</DChip>
          </div>
          <p className={slideStyles.note}>
            Solo son tipos de cable hasta esa puerta. La red de detrás es la misma.
          </p>
        </div>
      </Staged>
    </SlideShell>
  );
}
