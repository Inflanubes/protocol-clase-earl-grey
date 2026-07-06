import { SlideShell } from '@/components/deck/SlideShell';
import { slideByUrl } from '@/lib/slides';

export default function Page() {
  const slide = slideByUrl('/ip')!;
  return (
    <SlideShell framing={slide.framing}>
      <h1>IP: la dirección</h1>
      <p>[slide en construcción]</p>
    </SlideShell>
  );
}
