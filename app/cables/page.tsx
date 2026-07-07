import type { CSSProperties } from 'react';
import { SlideShell } from '@/components/deck/SlideShell';
import { Staged } from '@/components/deck/Staged';
import { ActoLabel } from '@/components/deck/ActoLabel';
import { DChip } from '@/components/diagram/Diagram';
import { slideByUrl } from '@/lib/slides';
import slideStyles from '@/components/deck/slide.module.css';
import styles from './cables.module.css';

interface DotStyle extends CSSProperties {
  '--delay'?: string;
}

interface LineStyle extends CSSProperties {
  '--len'?: number;
  '--delay'?: string;
}

const DOTS: Array<{ x: number; y: number; delay: string }> = [
  { x: 70, y: 70, delay: '0ms' },
  { x: 200, y: 160, delay: '120ms' },
  { x: 340, y: 80, delay: '240ms' },
  { x: 460, y: 190, delay: '360ms' },
  { x: 560, y: 100, delay: '480ms' },
  { x: 150, y: 230, delay: '600ms' },
];

const LINES: Array<{ x1: number; y1: number; x2: number; y2: number; len: number; delay: string }> = [
  { x1: 70, y1: 70, x2: 200, y2: 160, len: 159, delay: '150ms' },
  { x1: 200, y1: 160, x2: 340, y2: 80, len: 162, delay: '300ms' },
  { x1: 340, y1: 80, x2: 460, y2: 190, len: 163, delay: '450ms' },
  { x1: 460, y1: 190, x2: 560, y2: 100, len: 135, delay: '600ms' },
  { x1: 200, y1: 160, x2: 150, y2: 230, len: 87, delay: '750ms' },
];

export default function Page() {
  const slide = slideByUrl('/cables')!;
  return (
    <SlideShell framing={slide.framing}>
      <ActoLabel>ACTO I · INTERNET POR DEBAJO</ActoLabel>
      <Staged step={0}>
        <h1 className={slideStyles.title}>Internet es física.</h1>
      </Staged>
      <Staged step={1}>
        <p className={slideStyles.lead}>
          El 99% del tráfico entre continentes viaja por cables bajo el mar. La nube es un
          edificio lleno de servidores con la puerta cerrada.
        </p>
      </Staged>
      <Staged step={2}>
        <div className={styles.panel}>
          <svg
            className={styles.map}
            viewBox="0 0 640 280"
            role="img"
            aria-label="Mapa esquemático de cables submarinos conectando ciudades"
          >
            {LINES.map((l, i) => (
              <line
                key={i}
                className={styles.line}
                x1={l.x1}
                y1={l.y1}
                x2={l.x2}
                y2={l.y2}
                style={{ '--len': l.len, '--delay': l.delay } as LineStyle}
              />
            ))}
            {DOTS.map((d, i) => (
              <circle
                key={i}
                className={styles.dot}
                cx={d.x}
                cy={d.y}
                r={7}
                style={{ '--delay': d.delay } as DotStyle}
              />
            ))}
          </svg>
        </div>
      </Staged>
      <Staged step={3}>
        <div className={styles.chips}>
          <DChip tone="accent">⚠ BREACH 002 — esto ya lo rompimos</DChip>
          <DChip tone="muted">protocol418.com/breach</DChip>
        </div>
      </Staged>
    </SlideShell>
  );
}
