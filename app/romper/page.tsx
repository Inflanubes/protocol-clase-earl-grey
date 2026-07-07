import { SlideShell } from '@/components/deck/SlideShell';
import { Staged } from '@/components/deck/Staged';
import { TerminalMock } from '@/components/effects/TerminalMock';
import { DChip } from '@/components/diagram/Diagram';
import { slideByUrl } from '@/lib/slides';
import slideStyles from '@/components/deck/slide.module.css';
import styles from './romper.module.css';

const RESPONSE = `{
  "status": 405,
  "error": "Los pedidos no se consultan con GET: se envían con POST.",
  "pista": "GET pide, POST envía. Repite la petición con método POST...",
  "coleccionable": { "reto": "err-405", "codigo": "418-XXXXXX" }
}`;

export default function Page() {
  const slide = slideByUrl('/romper')!;
  return (
    <SlideShell framing={slide.framing}>
      <Staged step={0}>
        <h1 className={slideStyles.title}>Ejercicio 4 — Romper a propósito.</h1>
      </Staged>
      <Staged step={1}>
        <p className={slideStyles.lead}>
          Intenta consultar un pedido con GET (pega la ruta del pedido en el navegador, con tu
          clave). Llévate el 405 y LÉELO: te dice qué hiciste mal y qué verbo tocaba.
        </p>
      </Staged>
      <Staged step={2}>
        <TerminalMock
          title="terminal — romper"
          command={'curl "https://protocol418.com/api/lab/pedido?clave=tetera-042"'}
          highlight={'"coleccionable"'}
          response={RESPONSE}
        />
      </Staged>
      <Staged step={3}>
        <div className={styles.tail}>
          <p className={styles.punchSmall}>4xx = culpa tuya. Y aquí la culpa da puntos.</p>
          <DChip tone="muted">Colección completa: 400 · 404 · 405 · 418</DChip>
        </div>
      </Staged>
    </SlideShell>
  );
}
