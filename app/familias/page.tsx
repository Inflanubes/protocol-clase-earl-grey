import { SlideShell } from '@/components/deck/SlideShell';
import { slideByUrl } from '@/lib/slides';

export default function Page() {
  const slide = slideByUrl('/familias')!;
  return (
    <SlideShell framing={slide.framing}>
      <h1>Las familias de códigos</h1>
      <p>[slide en construcción]</p>
    </SlideShell>
  );
}
