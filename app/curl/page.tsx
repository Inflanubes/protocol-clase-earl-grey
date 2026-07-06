import { SlideShell } from '@/components/deck/SlideShell';
import { slideByUrl } from '@/lib/slides';

export default function Page() {
  const slide = slideByUrl('/curl')!;
  return (
    <SlideShell framing={slide.framing}>
      <h1>Ejercicio 3 — Anatomía del curl</h1>
      <p>[slide en construcción]</p>
    </SlideShell>
  );
}
