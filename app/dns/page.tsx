import { SlideShell } from '@/components/deck/SlideShell';
import { slideByUrl } from '@/lib/slides';

export default function Page() {
  const slide = slideByUrl('/dns')!;
  return (
    <SlideShell framing={slide.framing}>
      <h1>DNS: la agenda</h1>
      <p>[slide en construcción]</p>
    </SlideShell>
  );
}
