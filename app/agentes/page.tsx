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
            <div className={styles.loopWrap}>
              <svg
                className={styles.loopSvg}
                viewBox="0 0 280 210"
                role="img"
                aria-label="Bucle del agente: la IA decide, llama a una herramienta vía MCP, recibe un resultado y vuelve a decidir, en bucle"
              >
                <defs>
                  <marker
                    id="agentesArrow"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="7"
                    markerHeight="7"
                    orient="auto-start-reverse"
                  >
                    <path className={styles.loopArrowHead} d="M0,0 L10,5 L0,10 Z" />
                  </marker>
                </defs>
                <line
                  className={styles.loopEdge}
                  x1="152.6"
                  y1="64.8"
                  x2="217.4"
                  y2="151.2"
                  markerEnd="url(#agentesArrow)"
                />
                <line
                  className={styles.loopEdge}
                  x1="209"
                  y1="168"
                  x2="71"
                  y2="168"
                  markerEnd="url(#agentesArrow)"
                />
                <line
                  className={styles.loopEdge}
                  x1="62.6"
                  y1="151.2"
                  x2="127.4"
                  y2="64.8"
                  markerEnd="url(#agentesArrow)"
                />
                <circle className={`${styles.loopNode} ${styles.loopNodeAccent}`} cx="140" cy="48" r="18" />
                <text className={`${styles.loopLabel} ${styles.loopLabelAccent}`} x="140" y="22" textAnchor="middle">
                  IA
                </text>
                <circle className={styles.loopNode} cx="230" cy="168" r="18" />
                <text className={styles.loopLabel} x="230" y="198" textAnchor="middle">
                  HERRAMIENTA
                </text>
                <circle className={styles.loopNode} cx="50" cy="168" r="18" />
                <text className={styles.loopLabel} x="50" y="198" textAnchor="middle">
                  RESULTADO
                </text>
                <rect className={styles.loopChip} x="179.8" y="83.4" width="52" height="18" rx="3" />
                <text className={styles.loopChipText} x="205.8" y="95.4" textAnchor="middle">
                  MCP
                </text>
              </svg>
            </div>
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
