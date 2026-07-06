'use client';

import { useState } from 'react';
import styles from './CopyBlock.module.css';

export function CopyBlock({ text, label }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard bloqueado: el alumno copia a mano */
    }
  }

  return (
    <div className={styles.wrap}>
      {label ? <p className={styles.label}>{label}</p> : null}
      <div className={styles.row}>
        <code className={styles.code}>{text}</code>
        <button type="button" className={styles.btn} onClick={copy}>
          {copied ? '[copiado ✓]' : 'copiar'}
        </button>
      </div>
    </div>
  );
}
