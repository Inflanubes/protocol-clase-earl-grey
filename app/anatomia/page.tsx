import { SlideShell } from '@/components/deck/SlideShell';
import { slideByUrl } from '@/lib/slides';

export default function Page() {
  const slide = slideByUrl('/anatomia')!;
  return (
    <SlideShell framing={slide.framing}>
      <h1>Anatomía</h1>
      <p>[slide en construcción]</p>
    </SlideShell>
  );
}
