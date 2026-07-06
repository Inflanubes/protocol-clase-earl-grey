import { SlideShell } from '@/components/deck/SlideShell';
import { slideByUrl } from '@/lib/slides';

export default function Page() {
  const slide = slideByUrl('/viaje')!;
  return (
    <SlideShell framing={slide.framing}>
      <h1>El viaje de una petición</h1>
      <p>[slide en construcción]</p>
    </SlideShell>
  );
}
