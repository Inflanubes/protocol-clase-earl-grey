import { SlideShell } from '@/components/deck/SlideShell';
import { slideByUrl } from '@/lib/slides';

export default function Page() {
  const slide = slideByUrl('/isp')!;
  return (
    <SlideShell framing={slide.framing}>
      <h1>El ISP</h1>
      <p>[slide en construcción]</p>
    </SlideShell>
  );
}
