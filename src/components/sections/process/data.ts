// Process section data. The steps and the tool names come from src/lib/copy.ts (PROCESS); everything marked "added" is new
// copy that is not in docs/COPY.md (kept here so the section is self-contained; it can move into copy.ts later).
import { PROCESS } from '../../../lib/copy'
import { t } from '../../../lib/lang'

export type ToolId = 'adobe' | 'pencil' | 'procreate' | 'nomad' | 'ai' | 'pinterest' | 'vscode'

export interface StepStyle {
  /** the frame's own flat colour (a folder colour) and the ink that sits on it (always ink on these four) */
  tone: 'marigold' | 'bubblegum' | 'tomato' | 'lagoon'
  /** short names of the scene's objects, written on label-maker strips in the picture (decoration, aria-hidden) */
  scene: string
  /** accessible description of the drawing */
  alt: string
}

/** index = step (0 COLLECT, 1 SKETCH, 2 MAKE, 3 DELIVER) */
export const STEP_STYLE: readonly StepStyle[] = [
  {
    tone: 'marigold',
    scene: 'collect',
    alt: t(
      'A reference wall: cards pinned to a board and joined by red string, a magnifying glass over a strip of colour swatches, and a pink sticky note with one line drawn on it.',
      'Una pared de referencias: tarjetas clavadas en un tablero y unidas con hilo rojo, una lupa sobre una tira de muestras de color y un pósit rosa con una sola línea dibujada.',
    ),
  },
  {
    tone: 'bubblegum',
    scene: 'sketch',
    alt: t(
      'A notepad full of tiny thumbnail sketches of a little devil, two crossed out and one circled, a pencil with its shavings, and a tablet with a stylus where the chosen sketch becomes a finished character.',
      'Un bloc lleno de bocetos diminutos de un diablillo, dos tachados y uno rodeado con un círculo, un lápiz con sus virutas y una tableta con su lápiz digital donde el boceto elegido se convierte en un personaje acabado.',
    ),
  },
  {
    tone: 'tomato',
    scene: 'make',
    alt: t(
      'A desk with a vector curve with handles, a magazine page layout with columns, a retouched photo, a clay head being sculpted and a grid of four variations with one picked.',
      'Un escritorio con una curva vectorial con sus manejadores, la maqueta de una página de revista con columnas, una foto retocada, una cabeza de arcilla a medio modelar y una cuadrícula de cuatro variantes con una elegida.',
    ),
  },
  {
    tone: 'lagoon',
    scene: 'deliver',
    alt: t(
      'A stack of deliverables: a brand manual, a print-ready sheet with crop marks and colour bars, a website shown in desktop, tablet and phone windows, and a key on a tag.',
      'Una pila de entregables: un manual de marca, una hoja lista para imprenta con marcas de corte y barras de color, una web en ventanas de ordenador, tableta y móvil, y una llave con su etiqueta.',
    ),
  },
]

export interface SceneLabel {
  text: string
  /** top-left corner, in the scene's 560 x 600 units */
  x: number
  y: number
  /** tilt in degrees */
  r: number
  /** 'r': x is the right edge (the label grows leftwards, so it never leaves the picture on a narrow frame) */
  a?: 'r'
}

/** label-maker strips that name the objects of each scene (decoration, aria-hidden; the paragraph carries the meaning) */
export const SCENE_LABELS: readonly (readonly SceneLabel[])[] = [
  [],
  [
    { text: t('Thumbnails', 'Miniaturas'), x: 52, y: 398, r: -2 },
    { text: 'Procreate', x: 352, y: 566, r: 2 },
  ],
  [
    { text: t('Vectors', 'Vectores'), x: 36, y: 248, r: -2 },
    { text: t('Layouts', 'Maquetas'), x: 320, y: 270, r: 3 },
    { text: t('Retouch', 'Retoque'), x: 232, y: 468, r: -2 },
    { text: t('Variants', 'Variantes'), x: 546, y: 486, r: 2, a: 'r' },
    { text: t('Sculpt', 'Modelado'), x: 44, y: 566, r: -1 },
  ],
  [
    { text: t('Print-ready', 'Para imprenta'), x: 30, y: 66, r: -5 },
    { text: t('Brand manual', 'Manual de marca'), x: 262, y: 28, r: 3 },
    { text: t('Responsive', 'Responsive'), x: 246, y: 564, r: -2 },
  ],
]

/** a hand-lettered margin note per frame: it only says what the paragraph already says, in my voice */
export const STEP_NOTES: readonly string[] = [
  t('until one line is left', 'hasta que queda una sola frase'),
  t('dozens, then one', 'decenas, y al final uno'),
  t('AI explores, I decide', 'la IA explora, yo decido'),
  t('done when you don’t need me', 'listo cuando ya no me necesitas'),
]

export interface Tool {
  id: ToolId
  /** the name as written in copy.ts (PROCESS.shelf.items) */
  name: string
  /** one honest line about what it is for (added; every claim comes from the step copy or from Pau's brief) */
  use: string
  /** steps (0-based) where it is used */
  steps: readonly number[]
}

const names = PROCESS.shelf.items
const nameAt = (i: number, fallback: string): string => names[i] ?? fallback

export const TOOLS: readonly Tool[] = [
  { id: 'adobe', name: nameAt(0, 'The whole Adobe suite'), use: t('Illustrator, InDesign, Photoshop and the rest: vectors, layouts and retouching.', 'Illustrator, InDesign, Photoshop y el resto: vectores, maquetación y retoque.'), steps: [2, 3] },
  { id: 'pencil', name: nameAt(1, 'Pencil & paper'), use: t('Every idea starts as a rough thumbnail on paper, dozens of them, before anything goes on a screen.', 'Cada idea empieza como un boceto rápido en papel, decenas de ellos, antes de que nada llegue a una pantalla.'), steps: [1] },
  { id: 'procreate', name: nameAt(2, 'Procreate'), use: t('Where the chosen thumbnail grows into a finished character, and where the lettering gets drawn.', 'Donde el boceto elegido crece hasta ser un personaje acabado, y donde dibujo el lettering.'), steps: [1] },
  { id: 'nomad', name: nameAt(3, 'Nomad Sculpt'), use: t('A quick 3D sculpt when a flat reference is not enough to understand a shape.', 'Un modelado 3D rápido cuando una referencia plana no basta para entender una forma.'), steps: [2] },
  { id: 'ai', name: nameAt(4, 'AI tools'), use: t('Explore variations faster, always art-directed and finished by hand.', 'Para explorar variantes más rápido, siempre con dirección de arte y acabado a mano.'), steps: [2] },
  { id: 'pinterest', name: nameAt(5, 'Pinterest'), use: t('Boards of ideas and references, pinned up before the first sketch is drawn.', 'Tableros de ideas y referencias, colgados antes de dibujar el primer boceto.'), steps: [0] },
  { id: 'vscode', name: nameAt(6, 'VS Code'), use: t('Where the finished design becomes a working React website, built to match the drawing.', 'Donde el diseño acabado se convierte en una web en React que funciona, fiel al dibujo.'), steps: [3] },
]

export const toolsForStep = (step: number): ToolId[] => TOOLS.filter((t) => t.steps.includes(step)).map((t) => t.id)

/** added UI strings */
export const PROCESS_UI = {
  region: t('How I work, step by step', 'Cómo trabajo, paso a paso'),
  tablist: t('Process steps', 'Pasos del proceso'),
  step: (n: number, total: number, title: string): string => t(`Step ${n} of ${total}: ${title}`, `Paso ${n} de ${total}: ${title}`),
  inThisStep: t('In this step', 'En este paso'),
  back: PROCESS.back,
  backLabel: t('Back to the previous step', 'Volver al paso anterior'),
  next: t('Next step', 'Siguiente paso'),
  nextLabel: t('Next step', 'Siguiente paso'),
  shelfTitle: PROCESS.shelf.label,
  shelfLead: t('What I reach for, and where it shows up.', 'Lo que tengo a mano, y en qué paso aparece.'),
  /** read by assistive tech instead of the two number chips */
  usedIn: (steps: readonly number[], goes: boolean): string =>
    t(
      `Used in step${steps.length > 1 ? 's' : ''} ${steps.map((s) => s + 1).join(' and ')}.${goes ? ' Press to go to the frame.' : ''}`,
      `Se usa en ${steps.length > 1 ? 'los pasos' : 'el paso'} ${steps.map((s) => s + 1).join(' y ')}.${goes ? ' Pulsa para ir al fotograma.' : ''}`,
    ),
  /** margin notes (hand font) */
  noteDrag: t('drag the film', 'arrastra la película'),
  noteSwipe: t('swipe the film', 'desliza la película'),
  /** phones: the film is a vertical stack there, so it is scrolled, not swiped */
  noteScroll: t('scroll to develop it', 'baja para revelarla'),
  noteShelfHover: t('hover a tool and its frames light up', 'pasa el ratón y sus fotogramas se iluminan'),
  /** touch + the strip (tablets): a tap sends the film to the next frame that uses the tool */
  noteShelfTap: t('tap a tool and it finds its frame', 'toca una y encuentra su fotograma'),
  /** phones (the film is a vertical stack, far above the shelf): a tap only plays the tool */
  noteShelfPhone: t('tap a tool and watch it move', 'toca una y mira cómo se mueve'),
  filmStart: t('Process', 'Proceso'),
  filmEnd: t('Delivered', 'Entregado'),
  /** edge print and stamp on the leader and the tail of the roll (decoration, aria-hidden) */
  codeHead: t('PM 05 · 35 MM · HEAD', 'PM 05 · 35 MM · INICIO'),
  codeTail: t('PM 05 · 35 MM · TAIL', 'PM 05 · 35 MM · FINAL'),
  stamp: t('Approved', 'Aprobado'),
  binNote: t('the bin: dozens, then one', 'la papelera: decenas, y al final uno'),
} as const

const BODY_FIX: Record<number, (s: string) => string> = {
  // the doc keeps two em dashes in the step copy; the page budget is two for everything, so the section says the same with a colon / comma
  1: (s) => s.replace(' — a reference wall', ': a reference wall'),
  3: (s) => s.replace(' — always art-directed', ', always art-directed'),
}
export const stepBody = (n: number, body: string): string => (BODY_FIX[n] ? BODY_FIX[n](body) : body)
