import { SlideShell } from '@/components/deck/SlideShell';
import { slideByUrl } from '@/lib/slides';

export default function Page() {
  const slide = slideByUrl('/hosting')!;
  return (
    <SlideShell framing={slide.framing}>
      <h1>Hosting vs dominio vs DNS</h1>
      <p>[slide en construcción]</p>
    </SlideShell>
  );
}
