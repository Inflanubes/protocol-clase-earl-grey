import { SlideShell } from '@/components/deck/SlideShell';
import { slideByUrl } from '@/lib/slides';

export default function Page() {
  const slide = slideByUrl('/cables')!;
  return (
    <SlideShell framing={slide.framing}>
      <h1>Internet es física</h1>
      <p>[slide en construcción]</p>
    </SlideShell>
  );
}
