import type { CSSProperties } from 'react';
import { SlideShell } from '@/components/deck/SlideShell';
import { Staged } from '@/components/deck/Staged';
import { CopyBlock } from '@/components/effects/CopyBlock';
import { slideByUrl } from '@/lib/slides';
import slideStyles from '@/components/deck/slide.module.css';
import styles from './curl.module.css';

interface RowStyle extends CSSProperties {
  '--i'?: number;
}

const PIECES: Array<{ code: string; explain: string }> = [
  { code: 'curl -X POST', explain: 'el método: envío, no pido' },
  { code: '  "https://protocol418.com/api/lab/pedido"', explain: 'la ruta' },
  {
    code: '  -H "Content-Type: application/json"',
    explain: 'header: qué formato lleva el paquete',
  },
  {
    code: '  -d "{\\"clave\\": \\"TU-CLAVE\\", \\"te\\": \\"earl-grey\\"}"',
    explain: 'body: los datos, DENTRO',
  },
];

const CURL_ONE_LINER =
  'curl -X POST "https://protocol418.com/api/lab/pedido" -H "Content-Type: application/json" -d "{\\"clave\\": \\"TU-CLAVE\\", \\"te\\": \\"earl-grey\\"}"';

export default function Page() {
  const slide = slideByUrl('/curl')!;
  return (
    <SlideShell framing={slide.framing}>
      <Staged step={0}>
        <h1 className={slideStyles.title}>Ejercicio 3 — El comando, pieza a pieza.</h1>
      </Staged>
      <Staged step={1}>
        <div className={styles.pieces}>
          {PIECES.map((p, i) => (
            <div key={p.code} className={styles.row} style={{ '--i': i } as RowStyle}>
              <span className={styles.code}>{p.code}</span>
              <span className={styles.explain}>{`→ ${p.explain}`}</span>
            </div>
          ))}
        </div>
      </Staged>
      <Staged step={2}>
        <CopyBlock text={CURL_ONE_LINER} />
      </Staged>
      <Staged step={3}>
        <p className={slideStyles.note}>
          Si responde 201 Created, no te ha dado datos: has CREADO algo en un servidor.
        </p>
      </Staged>
    </SlideShell>
  );
}
