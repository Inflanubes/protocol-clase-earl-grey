import { SlideShell } from '@/components/deck/SlideShell';
import { Staged } from '@/components/deck/Staged';
import { ActoLabel } from '@/components/deck/ActoLabel';
import { DRow, DStack, DBox, DArrow } from '@/components/diagram/Diagram';
import { slideByUrl } from '@/lib/slides';
import slideStyles from '@/components/deck/slide.module.css';

export default function Page() {
  const slide = slideByUrl('/viaje')!;
  return (
    <SlideShell framing={slide.framing}>
      <ActoLabel>ACTO II · HTTP: EL IDIOMA</ActoLabel>
      <Staged step={0}>
        <h1 className={slideStyles.title}>El viaje de una petición.</h1>
      </Staged>
      <Staged step={1}>
        <DStack>
          <DRow>
            <DBox variant="outline">cliente (tu navegador)</DBox>
            <DArrow label="① petición" />
            <DBox variant="solid">DNS</DBox>
            <DArrow />
            <DBox variant="accent">servidor</DBox>
          </DRow>
          <DRow>
            <DBox variant="accent">servidor</DBox>
            <DArrow label="② respuesta" />
            <DBox variant="outline">cliente (tu navegador)</DBox>
          </DRow>
        </DStack>
      </Staged>
      <Staged step={2}>
        <p className={slideStyles.lead}>
          Escribes una URL y pulsas Enter: tu navegador pregunta la dirección al DNS, llama
          al servidor, y el servidor contesta. Una página dispara decenas de estos viajes.
        </p>
      </Staged>
    </SlideShell>
  );
}
