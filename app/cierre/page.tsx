import { SlideShell } from '@/components/deck/SlideShell';
import { Staged } from '@/components/deck/Staged';
import { slideByUrl } from '@/lib/slides';
import slideStyles from '@/components/deck/slide.module.css';
import styles from './cierre.module.css';

const ROWS: Array<{ line: string; ok: boolean }> = [
  { line: '[MÓDULO 00 · HTTP]    ........ [OK]', ok: true },
  { line: '[MÓDULO 01 · GET]     ........ [OK]', ok: true },
  { line: '[MÓDULO 02 · VERBOS]  ........ [OK]', ok: true },
  { line: '[MÓDULO 03 · AUTH]    ........ [EN CAMINO]', ok: false },
  { line: '[MÓDULO 04 · AUTO]    ........ [EN CAMINO]', ok: false },
  { line: '[MÓDULO 05 · IA]      ........ [EN CAMINO]', ok: false },
  { line: '[MÓDULO 06 · MCP]     ........ [EN CAMINO]', ok: false },
  { line: '[MÓDULO 07 · AGENTE]  ........ [EN CAMINO]', ok: false },
];

export default function Page() {
  const slide = slideByUrl('/cierre')!;
  return (
    <SlideShell framing={slide.framing}>
      <Staged step={0}>
        <p className={slideStyles.note}>
          Los módulos nuevos se anuncian en el canal Brew. El Breachling se decide con el track
          completo: hay tiempo de remontar.
        </p>
      </Staged>
      <Staged step={1}>
        <div className={styles.board}>
          {ROWS.map((r) => {
            const state = r.ok ? '[OK]' : '[EN CAMINO]';
            const prefix = r.line.slice(0, r.line.length - state.length);
            return (
              <p key={r.line} className={styles.row}>
                {prefix}
                <span className={r.ok ? styles.ok : styles.camino}>{state}</span>
              </p>
            );
          })}
        </div>
      </Staged>
      <Staged step={2}>
        <div className={styles.finalPunch}>
          <p className={slideStyles.punch}>Ya no usáis internet.</p>
          <p className={`${slideStyles.punch} ${styles.accent}`}>Ya habláis con él.</p>
        </div>
      </Staged>
    </SlideShell>
  );
}
