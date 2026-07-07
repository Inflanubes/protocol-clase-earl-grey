import { SlideShell } from '@/components/deck/SlideShell';
import { Staged } from '@/components/deck/Staged';
import { slideByUrl } from '@/lib/slides';
import slideStyles from '@/components/deck/slide.module.css';
import styles from './ip.module.css';

export default function Page() {
  const slide = slideByUrl('/ip')!;
  return (
    <SlideShell framing={slide.framing}>
      <Staged step={0}>
        <h1 className={slideStyles.title}>IP: la dirección.</h1>
      </Staged>
      <Staged step={1}>
        <div className={styles.numberGroup}>
          <p className={styles.number}>76.76.21.21</p>
          <p className={styles.caption}>(IP ilustrativa)</p>
        </div>
      </Staged>
      <Staged step={2}>
        <p className={slideStyles.lead}>
          Todo ordenador conectado tiene un número que lo localiza. El tuyo tiene uno ahora
          mismo. Y el servidor de cada web, también.
        </p>
      </Staged>
      <Staged step={3}>
        <p className={slideStyles.note}>▶ Demo en directo: «¿cuál es mi IP?»</p>
      </Staged>
    </SlideShell>
  );
}
