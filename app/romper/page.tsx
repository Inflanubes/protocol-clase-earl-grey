import { SlideShell } from '@/components/deck/SlideShell';
import { slideByUrl } from '@/lib/slides';

export default function Page() {
  const slide = slideByUrl('/romper')!;
  return (
    <SlideShell framing={slide.framing}>
      <h1>Ejercicio 4 — Romper a propósito</h1>
      <p>[slide en construcción]</p>
    </SlideShell>
  );
}
