import { SlideShell } from '@/components/deck/SlideShell';
import { Staged } from '@/components/deck/Staged';
import { slideByUrl } from '@/lib/slides';
import slideStyles from '@/components/deck/slide.module.css';
import styles from './ip.module.css';

const HOPS: Array<{ role: string; ip: string; x: number }> = [
  { role: 'TU CASA', ip: '192.168.1.1', x: 60 },
  { role: 'ISP', ip: '81.46.x.x', x: 270 },
  { role: 'RED', ip: '62.14.x.x', x: 480 },
  { role: 'RED', ip: '142.250.x.x', x: 690 },
  { role: 'SERVIDOR', ip: '76.76.21.21', x: 900 },
];

export default function Page() {
  const slide = slideByUrl('/ip')!;
  const last = HOPS.length - 1;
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
        <div className={styles.tracePanel}>
          <svg
            className={styles.trace}
            viewBox="0 0 960 150"
            role="img"
            aria-label="Traceroute esquemático: tu petición salta de tu casa al ISP, dos redes intermedias y el servidor final, cada salto con su propia IP"
          >
            {HOPS.slice(0, last).map((h, i) => (
              <line
                key={`line-${i}`}
                className={styles.hopLine}
                x1={h.x}
                y1={75}
                x2={HOPS[i + 1]!.x}
                y2={75}
              />
            ))}
            {HOPS.map((h, i) => (
              <g key={h.role + i}>
                <circle
                  className={`${styles.node} ${i === last ? styles.nodeAccent : ''}`}
                  cx={h.x}
                  cy={75}
                  r={9}
                />
                <text className={styles.nodeLabel} x={h.x} y={38} textAnchor="middle">
                  {h.role}
                </text>
                <text
                  className={`${styles.nodeIp} ${i === last ? styles.nodeIpAccent : ''}`}
                  x={h.x}
                  y={112}
                  textAnchor="middle"
                >
                  {h.ip}
                </text>
              </g>
            ))}
            <circle className={styles.traveler} cx={0} cy={0} r={5} />
          </svg>
        </div>
      </Staged>
      <Staged step={3}>
        <p className={slideStyles.note}>▶ Demo en directo: «¿cuál es mi IP?»</p>
      </Staged>
    </SlideShell>
  );
}
