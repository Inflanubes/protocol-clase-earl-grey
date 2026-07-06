import { SlideShell } from '@/components/deck/SlideShell';
import { TerminalMock } from '@/components/effects/TerminalMock';
import { CopyBlock } from '@/components/effects/CopyBlock';
import { slideByUrl } from '@/lib/slides';

export default function Page() {
  const slide = slideByUrl('/get')!;
  return (
    <SlideShell framing={slide.framing}>
      <h1>Ejercicio 1 — GET</h1>
      <p>[slide en construcción — demo temporal de primitivas, Task 5 la reemplaza]</p>
      <TerminalMock
        command="curl -i https://protocol418.com"
        response={'HTTP/2 200 \ncontent-type: text/html; charset=utf-8'}
        highlight="200"
        title="terminal — GET"
      />
      <CopyBlock text="curl -i https://protocol418.com" label="cópialo y pruébalo" />
    </SlideShell>
  );
}
