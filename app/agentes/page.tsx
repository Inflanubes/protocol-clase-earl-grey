import { SlideShell } from '@/components/deck/SlideShell';
import { Staged } from '@/components/deck/Staged';
import { DBox } from '@/components/diagram/Diagram';
import { slideByUrl } from '@/lib/slides';
import slideStyles from '@/components/deck/slide.module.css';
import styles from './agentes.module.css';

export default function Page() {
  const slide = slideByUrl('/agentes')!;
  return (
    <SlideShell framing={slide.framing}>
      <Staged step={0}>
        <h1 className={slideStyles.title}>Darle manos. Y soltarla.</h1>
      </Staged>
      <div className={styles.blocks}>
        <Staged step={1}>
          <DBox variant="outline" label="NIVEL 6 · MCP">
            <p className={styles.blockText}>
              Hasta aquí, TÚ llamas a la IA. Con MCP, la IA llama a herramientas: es el USB-C
              que conecta cualquier IA con cualquier cosa. Conectaréis vuestra IA al 418.
            </p>
          </DBox>
        </Staged>
        <Staged step={2}>
          <DBox variant="accent" label="NIVEL 7 · AGENTE">
            <p className={styles.blockText}>
              Agente = IA + herramientas + bucle de decisión. Le das una misión y decide ella
              qué llamadas hacer. El jefe final del Lab.
            </p>
          </DBox>
        </Staged>
      </div>
      <Staged step={3}>
        <p className={slideStyles.note}>
          Nada de esto es magia nueva: son las piezas de hoy, en bucle.
        </p>
      </Staged>
    </SlideShell>
  );
}
