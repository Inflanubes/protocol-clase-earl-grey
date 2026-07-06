import { SlideShell } from '@/components/deck/SlideShell';
import { slideByUrl } from '@/lib/slides';

export default function Page() {
  const slide = slideByUrl('/get')!;
  return (
    <SlideShell framing={slide.framing}>
      <h1>Ejercicio 1 — GET</h1>
      <p>[slide en construcción]</p>
    </SlideShell>
  );
}
