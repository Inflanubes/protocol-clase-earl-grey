import { SlideShell } from '@/components/deck/SlideShell';
import { slideByUrl } from '@/lib/slides';

export default function Page() {
  const slide = slideByUrl('/ia')!;
  return (
    <SlideShell framing={slide.framing}>
      <h1>La IA es un endpoint</h1>
      <p>[slide en construcción]</p>
    </SlideShell>
  );
}
