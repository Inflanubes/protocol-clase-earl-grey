import { SlideShell } from '@/components/deck/SlideShell';
import { Staged } from '@/components/deck/Staged';
import { DBox } from '@/components/diagram/Diagram';
import { slideByUrl } from '@/lib/slides';
import slideStyles from '@/components/deck/slide.module.css';
import styles from './ia.module.css';

const TETERA_LINES = [
  'curl -X POST https://protocol418.com/api/lab/pedido',
  '-H "Content-Type: application/json"',
  `-d '{"te": "earl-grey"}'`,
];

const IA_LINES = [
  'curl -X POST https://api.anthropic.com/v1/messages',
  '-H "x-api-key: TU-KEY"',
  `-d '{"model": "...", "messages": [...]}'`,
];

export default function Page() {
  const slide = slideByUrl('/ia')!;
  return (
    <SlideShell framing={slide.framing}>
      <Staged step={0}>
        <h1 className={slideStyles.title}>La IA es un endpoint.</h1>
      </Staged>
      <Staged step={1}>
        <div className={slideStyles.grid2}>
          <DBox variant="outline" label="la tetera">
            <div className={styles.lines}>
              {TETERA_LINES.map((line) => (
                <p key={line} className={styles.line}>
                  {line}
                </p>
              ))}
            </div>
          </DBox>
          <DBox variant="accent" label="la IA">
            <div className={styles.lines}>
              {IA_LINES.map((line) => (
                <p key={line} className={styles.line}>
                  {line}
                </p>
              ))}
            </div>
          </DBox>
        </div>
      </Staged>
      <Staged step={2}>
        <p className={slideStyles.punch}>Gemelas. Cambia la dirección y poco más.</p>
      </Staged>
      <Staged step={3}>
        <p className={slideStyles.note}>
          Esa TU-KEY es una llave personal — eso es el Nivel 3 (auth), y sacarte la tuya gratis
          es el Nivel 5.
        </p>
      </Staged>
    </SlideShell>
  );
}
