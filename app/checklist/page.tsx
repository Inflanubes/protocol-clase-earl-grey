import { SlideShell } from '@/components/deck/SlideShell';
import { slideByUrl } from '@/lib/slides';

export default function Page() {
  const slide = slideByUrl('/checklist')!;
  return (
    <SlideShell framing={slide.framing}>
      <h1>Montar tu web</h1>
      <p>[slide en construcción]</p>
    </SlideShell>
  );
}
