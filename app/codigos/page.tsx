import { SlideShell } from '@/components/deck/SlideShell';
import { slideByUrl } from '@/lib/slides';

export default function Page() {
  const slide = slideByUrl('/codigos')!;
  return (
    <SlideShell framing={slide.framing}>
      <h1>Los códigos famosos</h1>
      <p>[slide en construcción]</p>
    </SlideShell>
  );
}
