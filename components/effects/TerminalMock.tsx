'use client';

import { useCallback, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { Typewriter } from './Typewriter';
import styles from './TerminalMock.module.css';

type Props = { command: string; response: string; highlight?: string; title?: string };

export function TerminalMock({ command, response, highlight, title = 'terminal' }: Props) {
  const [run, setRun] = useState(0);
  const [done, setDone] = useState(false);

  const marked = highlight ? response.split(highlight) : null;

  // Estable entre renders: evita que el efecto de Typewriter se re-dispare
  // (y retipee el comando) cuando `done` cambia y este componente re-renderiza.
  const handleDone = useCallback(() => setDone(true), []);

  function replay() {
    setDone(false);
    setRun((r) => r + 1);
  }

  return (
    <div className={styles.frame}>
      <div className={styles.bar}>
        <span className={styles.dots} aria-hidden>
          ● ● ●
        </span>
        <span className={styles.title}>{title}</span>
        <button type="button" className={styles.replay} onClick={replay} aria-label="Repetir animación">
          <RotateCcw size={14} strokeWidth={1.75} />
        </button>
      </div>
      <div className={styles.body}>
        <div className={styles.cmd}>
          <span className={styles.prompt}>$ </span>
          <Typewriter key={run} text={command} onComplete={handleDone} />
        </div>
        {done ? (
          <pre className={styles.response}>
            {marked ? (
              <>
                {marked[0]}
                <mark className={styles.mark}>{highlight}</mark>
                {marked.slice(1).join(highlight!)}
              </>
            ) : (
              response
            )}
          </pre>
        ) : null}
      </div>
    </div>
  );
}
