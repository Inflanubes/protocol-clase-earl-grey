import type { ReactNode } from 'react';
import styles from './Diagram.module.css';

type BoxVariant = 'solid' | 'outline' | 'accent';

interface DBoxProps {
  label?: string;
  variant?: BoxVariant;
  children?: ReactNode;
}

export function DBox({ label, variant = 'solid', children }: DBoxProps) {
  return (
    <div className={`${styles.box} ${styles[`box_${variant}`]}`}>
      {label ? <span className={styles.boxLabel}>{label}</span> : null}
      <div className={styles.boxContent}>{children}</div>
    </div>
  );
}

type ArrowDir = 'right' | 'down';

interface DArrowProps {
  label?: string;
  dir?: ArrowDir;
}

export function DArrow({ label, dir = 'right' }: DArrowProps) {
  return (
    <span className={styles.arrow}>
      {label ? <span className={styles.arrowLabel}>{label}</span> : null}
      <span className={styles.arrowGlyph} aria-hidden>
        {dir === 'down' ? '↓' : '→'}
      </span>
    </span>
  );
}

type ChipTone = 'accent' | 'muted';

interface DChipProps {
  tone?: ChipTone;
  children?: ReactNode;
}

export function DChip({ tone = 'muted', children }: DChipProps) {
  return <span className={`${styles.chip} ${styles[`chip_${tone}`]}`}>{children}</span>;
}

interface DFlexProps {
  children?: ReactNode;
}

export function DRow({ children }: DFlexProps) {
  return <div className={styles.row}>{children}</div>;
}

export function DStack({ children }: DFlexProps) {
  return <div className={styles.stack}>{children}</div>;
}
