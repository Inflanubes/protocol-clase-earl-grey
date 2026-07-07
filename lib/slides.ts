export type SlideId =
  | 'portada' | 'premisa' | 'cables' | 'isp' | 'ip' | 'dns' | 'hosting' | 'checklist'
  | 'viaje' | 'anatomia' | 'url' | 'familias' | 'codigos'
  | 'clave' | 'get' | 'params' | 'post' | 'curl' | 'romper'
  | 'reveal' | 'ia' | 'agentes' | 'cierre';

export interface Slide {
  id: SlideId;
  url: string;
  position: number;
  title: string;
  framing: string;
}

export const SLIDES: readonly Slide[] = [
  { id: 'portada',   url: '/',           position: 1,  title: 'Earl Grey — Habla HTTP',           framing: '' },
  { id: 'premisa',   url: '/premisa',    position: 2,  title: 'La premisa',                        framing: 'Por qué estamos aquí.' },
  { id: 'cables',    url: '/cables',     position: 3,  title: 'Internet es física',                framing: 'La nube no existe. Ya lo rompimos.' },
  { id: 'isp',       url: '/isp',        position: 4,  title: 'El ISP',                            framing: 'Quién te enchufa a la red.' },
  { id: 'ip',        url: '/ip',         position: 5,  title: 'IP: la dirección',                  framing: 'Todo ordenador tiene un número.' },
  { id: 'dns',       url: '/dns',        position: 6,  title: 'DNS: la agenda',                    framing: 'Nadie marca números de memoria.' },
  { id: 'hosting',   url: '/hosting',    position: 7,  title: 'Hosting vs dominio vs DNS',         framing: 'Tres piezas, no una.' },
  { id: 'checklist', url: '/checklist',  position: 8,  title: 'Montar tu web',                     framing: 'Tres alquileres, una agenda.' },
  { id: 'viaje',     url: '/viaje',      position: 9,  title: 'El viaje de una petición',          framing: 'Lo que pasa al pulsar Enter.' },
  { id: 'anatomia',  url: '/anatomia',   position: 10, title: 'Anatomía',                          framing: 'Petición y respuesta, por dentro.' },
  { id: 'url',       url: '/url',        position: 11, title: 'La URL, por dentro',                framing: 'La barra de direcciones, despiezada.' },
  { id: 'familias',  url: '/familias',   position: 12, title: 'Las familias de códigos',           framing: 'La primera cifra dice de quién es la culpa.' },
  { id: 'codigos',   url: '/codigos',    position: 13, title: 'Los códigos famosos',               framing: 'Y uno que es una tetera.' },
  { id: 'clave',     url: '/clave',      position: 14, title: 'Ejercicio 0 — Tu clave',            framing: 'Tu identidad en El Lab.' },
  { id: 'get',       url: '/get',        position: 15, title: 'Ejercicio 1 — GET',                 framing: 'Tu primera petición consciente.' },
  { id: 'params',    url: '/params',     position: 16, title: 'Ejercicio 2 — Query params',        framing: 'Pasar datos por la URL.' },
  { id: 'post',      url: '/post',       position: 17, title: 'POST: el giro',                     framing: 'Hasta ahora pedías. Ahora envías.' },
  { id: 'curl',      url: '/curl',       position: 18, title: 'Ejercicio 3 — Anatomía del curl',   framing: 'Tu primera CLI, pieza a pieza.' },
  { id: 'romper',    url: '/romper',     position: 19, title: 'Ejercicio 4 — Romper a propósito',  framing: 'Aquí los errores puntúan.' },
  { id: 'reveal',    url: '/reveal',     position: 20, title: 'El reveal',                         framing: 'Lo que os está puntuando ahora mismo.' },
  { id: 'ia',        url: '/ia',         position: 21, title: 'La IA es un endpoint',              framing: 'La magia, desmontada.' },
  { id: 'agentes',   url: '/agentes',    position: 22, title: 'MCP + Agente',                      framing: 'El jefe final.' },
  { id: 'cierre',    url: '/cierre',     position: 23, title: 'Cierre',                            framing: '' },
] as const;

export const TOTAL_SLIDES = SLIDES.length;

export function slideByUrl(pathname: string): Slide | undefined {
  return SLIDES.find((s) => s.url === pathname);
}

export function nextSlide(currentUrl: string): Slide | undefined {
  const current = slideByUrl(currentUrl);
  if (!current) return SLIDES[0];
  return SLIDES[current.position];
}

export function prevSlide(currentUrl: string): Slide | undefined {
  const current = slideByUrl(currentUrl);
  if (!current) return undefined;
  return SLIDES[current.position - 2];
}
