import { SlideShell } from '@/components/deck/SlideShell';
import { Staged } from '@/components/deck/Staged';
import { DBox } from '@/components/diagram/Diagram';
import { slideByUrl } from '@/lib/slides';
import slideStyles from '@/components/deck/slide.module.css';
import styles from './codigos.module.css';

const CODES = [
  { code: '200 OK', desc: 'todo bien' },
  { code: '201 Created', desc: 'he creado lo que enviaste' },
  { code: '301', desc: 'me mudé, apunta la nueva' },
  { code: '403', desc: 'te conozco, pero no puedes' },
  { code: '404', desc: 'aquí no hay nada' },
  { code: '405', desc: 'así no: verbo equivocado' },
  { code: '500', desc: 'el servidor la ha liado' },
];

export default function Page() {
  const slide = slideByUrl('/codigos')!;
  return (
    <SlideShell framing={slide.framing}>
      <Staged step={0}>
        <h1 className={slideStyles.title}>Los famosos.</h1>
      </Staged>
      <Staged step={1}>
        <div className={styles.grid}>
          {CODES.map((c) => (
            <DBox key={c.code} variant="outline">
              <p className={styles.code}>{c.code}</p>
              <p className={styles.desc}>{c.desc}</p>
            </DBox>
          ))}
        </div>
      </Staged>
      <Staged step={2}>
        <div className={styles.teapot}>
          <p className={styles.teapotCode}>{"418 — I'm a teapot"}</p>
          <p className={styles.teapotDesc}>
            «Soy una tetera.» Real. RFC 2324, año 1998: una broma de ingenieros que se quedó
            en el estándar para siempre.
          </p>
          <p className={styles.teapotWhisper}>De ahí viene todo esto.</p>
        </div>
      </Staged>
    </SlideShell>
  );
}
