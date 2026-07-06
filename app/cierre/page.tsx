import { SlideShell } from '@/components/deck/SlideShell';
import { slideByUrl } from '@/lib/slides';

export default function Page() {
  const slide = slideByUrl('/cierre')!;
  return (
    <SlideShell framing={slide.framing}>
      <h1>Cierre</h1>
      <p>[slide en construcción]</p>
    </SlideShell>
  );
}
