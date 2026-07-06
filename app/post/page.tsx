import { SlideShell } from '@/components/deck/SlideShell';
import { slideByUrl } from '@/lib/slides';

export default function Page() {
  const slide = slideByUrl('/post')!;
  return (
    <SlideShell framing={slide.framing}>
      <h1>POST: el giro</h1>
      <p>[slide en construcción]</p>
    </SlideShell>
  );
}
