// What is inside each folder: three short lines per world, the template's "radio-like items" of the open chapter turned into a typed
// contents slip. They describe what the visitor can DO in the world (each line checked against the world's own note in docs/api/world-*.md),
// never claims about Pau or a client. The search reads them too, so "flashlight", "tape" or "gravity" finds a folder.
// Kept to about 25 characters a line: the slip is a small paper (a longer line simply wraps).

import { t } from '@/lib/lang'

const l = (en: readonly string[], es: readonly string[]): readonly string[] => t(en, es)

export const INSIDE: Readonly<Record<string, readonly string[]>> = {
  contract: l(['Turn the issue’s pages', 'Find my name', 'Six bylines, pinned up'], ['Pasa las páginas del número', 'Encuentra mi nombre', 'Seis firmas, en la pared']),
  plana: l(['Colour chips you can copy', 'A live type tester', 'The 17-page brand manual'], ['Colores que puedes copiar', 'Un probador de tipografía', 'El manual de marca, 17 páginas']),
  'fortyfour-lab': l(['Thirteen dated posts', 'A devil walking the thread', 'Carousels to flip through'], ['Trece publicaciones con fecha', 'Un diablo que recorre el hilo', 'Carruseles para ir pasando']),
  'spelled-guilty': l(['A flashlight in the dark', 'Sample pages of six cases', 'A board with red string'], ['Una linterna a oscuras', 'Páginas de muestra de seis casos', 'Un tablero con hilo rojo']),
  'space-monkey': l(['Two tilting posters', 'The dossier on their backs', 'My first project, at 13'], ['Dos carteles que se inclinan', 'El dosier, en el reverso', 'Mi primer proyecto, a los 13']),
  procreate: l(['A sketchbook to flip through', 'Twelve drawings, hand-noted', 'Open any page up close'], ['Un cuaderno para hojear', 'Doce dibujos, anotados a mano', 'Abre cualquier página de cerca']),
  somia: l(['Laptop and phone mockups', 'A tailor’s tape scrubber', 'Logo, palette and values'], ['Mockups de portátil y móvil', 'Una cinta métrica para avanzar', 'Logo, paleta y valores']),
  'concept-brand': l(['The whole board, zoomable', 'A tour in nine stops', 'Brand kit: palette, type'], ['El tablero entero, con zoom', 'Un recorrido en nueve paradas', 'Kit de marca: paleta, tipos']),
  'concept-portfolio': l(['Five slides to swipe', 'My design notes, pinned', 'Present it full screen'], ['Cinco diapositivas para deslizar', 'Mis notas de diseño, con chincheta', 'Preséntalo a pantalla completa']),
  illustration: l(['Peel and stick on a laptop', 'Tip the lid for gravity', 'Save the laptop as a PNG'], ['Despega y pega en un portátil', 'Inclina la tapa: hay gravedad', 'Guarda el portátil como PNG']),
}
