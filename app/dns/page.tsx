import { SlideShell } from '@/components/deck/SlideShell';
import { Staged } from '@/components/deck/Staged';
import { DRow, DBox, DArrow } from '@/components/diagram/Diagram';
import { slideByUrl } from '@/lib/slides';
import slideStyles from '@/components/deck/slide.module.css';

export default function Page() {
  const slide = slideByUrl('/dns')!;
  return (
    <SlideShell framing={slide.framing}>
      <Staged step={0}>
        <h1 className={slideStyles.title}>DNS: la agenda.</h1>
      </Staged>
      <Staged step={1}>
        <DRow>
          <DBox variant="outline">protocol418.com</DBox>
          <DArrow label="DNS" />
          <DBox variant="accent">76.76.21.21</DBox>
          <DArrow />
          <DBox variant="solid">conexión</DBox>
        </DRow>
      </Staged>
      <Staged step={2}>
        <p className={slideStyles.lead}>
          Nadie marca números: escribes el nombre y el DNS —la agenda de internet— lo
          traduce a la IP. Pasa antes de cada visita, en milisegundos.
        </p>
      </Staged>
    </SlideShell>
  );
}
