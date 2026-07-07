import { SlideShell } from '@/components/deck/SlideShell';
import { Staged } from '@/components/deck/Staged';
import { ActoLabel } from '@/components/deck/ActoLabel';
import { slideByUrl } from '@/lib/slides';
import slideStyles from '@/components/deck/slide.module.css';
import styles from './url.module.css';

const SEGMENTS = [
  {
    text: 'https://',
    label: 'PROTOCOLO',
    desc: 'el idioma (y el candado)',
    seg: styles.segProtocolo,
  },
  {
    text: 'protocol418.com',
    label: 'DOMINIO',
    desc: 'el nombre que alquilaste',
    seg: styles.segDominio,
  },
  {
    text: '/api/lab/te',
    label: 'RUTA',
    desc: 'qué le pides',
    seg: styles.segRuta,
  },
  {
    text: '?clave=tetera-042&tipo=earl-grey',
    label: 'QUERY',
    desc: 'datos que viajan a la vista',
    seg: styles.segQuery,
  },
];

export default function Page() {
  const slide = slideByUrl('/url')!;
  return (
    <SlideShell framing={slide.framing}>
      <ActoLabel>ACTO II · HTTP: EL IDIOMA</ActoLabel>
      <Staged step={0}>
        <h1 className={slideStyles.title}>La URL, por dentro.</h1>
      </Staged>
      <Staged step={1}>
        <p className={styles.urlLine}>
          {SEGMENTS.map((s) => (
            <span key={s.label} className={`${styles.seg} ${s.seg}`}>
              {s.text}
            </span>
          ))}
        </p>
      </Staged>
      <Staged step={2}>
        <div className={styles.labels}>
          {SEGMENTS.map((s) => (
            <p key={s.label} className={styles.labelItem}>
              <span className={`${styles.labelTag} ${s.seg}`}>{s.label}</span>
              {` — ${s.desc}`}
            </p>
          ))}
        </div>
      </Staged>
      <Staged step={3}>
        <p className={slideStyles.note}>
          En el Ejercicio 2 vais a jugar exactamente con esa última pieza.
        </p>
      </Staged>
    </SlideShell>
  );
}
