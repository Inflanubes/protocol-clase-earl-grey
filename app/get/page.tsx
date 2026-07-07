import { SlideShell } from '@/components/deck/SlideShell';
import { Staged } from '@/components/deck/Staged';
import { TerminalMock } from '@/components/effects/TerminalMock';
import { CopyBlock } from '@/components/effects/CopyBlock';
import { slideByUrl } from '@/lib/slides';
import slideStyles from '@/components/deck/slide.module.css';
import styles from './get.module.css';

const RESPONSE = `{
  "status": 200,
  "mensaje": "Hola, tetera-042. Acabas de hacer una petición HTTP de verdad...",
  "desbloqueo": {
    "reto": "n0-hola",
    "codigo": "418-5A6290",
    "siguiente": "Pega este código en protocol418.com/lab"
  }
}`;

export default function Page() {
  const slide = slideByUrl('/get')!;
  return (
    <SlideShell framing={slide.framing}>
      <Staged step={0}>
        <h1 className={slideStyles.title}>Ejercicio 1 — GET: pedir cosas.</h1>
      </Staged>
      <Staged step={1}>
        <p className={slideStyles.lead}>
          La barra del navegador es una máquina de GETs. Llevas años haciendo peticiones sin
          saberlo.
        </p>
      </Staged>
      <Staged step={2}>
        <div className={styles.stack}>
          <CopyBlock
            label="Pega esto con TU clave:"
            text="https://protocol418.com/api/lab/saludo?clave=TU-CLAVE"
          />
          <TerminalMock
            title="terminal — GET"
            command={'curl "https://protocol418.com/api/lab/saludo?clave=tetera-042"'}
            highlight={'"codigo": "418-5A6290"'}
            response={RESPONSE}
          />
          <p className={slideStyles.note}>
            El código que os salga es VUESTRO: firmado con vuestra clave. El del vecino no vale.
          </p>
        </div>
      </Staged>
    </SlideShell>
  );
}
