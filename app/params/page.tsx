import { SlideShell } from '@/components/deck/SlideShell';
import { slideByUrl } from '@/lib/slides';

export default function Page() {
  const slide = slideByUrl('/params')!;
  return (
    <SlideShell framing={slide.framing}>
      <h1>Ejercicio 2 — Query params</h1>
      <p>[slide en construcción]</p>
    </SlideShell>
  );
}
