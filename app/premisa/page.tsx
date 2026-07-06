import { SlideShell } from '@/components/deck/SlideShell';
import { slideByUrl } from '@/lib/slides';

export default function Page() {
  const slide = slideByUrl('/premisa')!;
  return (
    <SlideShell framing={slide.framing}>
      <h1>La premisa</h1>
      <p>[slide en construcción]</p>
    </SlideShell>
  );
}
