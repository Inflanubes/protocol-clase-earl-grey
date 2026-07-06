import { SlideShell } from '@/components/deck/SlideShell';
import { slideByUrl } from '@/lib/slides';

export default function Page() {
  const slide = slideByUrl('/clave')!;
  return (
    <SlideShell framing={slide.framing}>
      <h1>Ejercicio 0 — Tu clave</h1>
      <p>[slide en construcción]</p>
    </SlideShell>
  );
}
