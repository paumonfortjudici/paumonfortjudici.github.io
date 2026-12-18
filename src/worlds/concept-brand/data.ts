// Gotet brand board: structure and geometry (no prose: the words live in copy.ts).
// Every number comes from the brand guide (brand-guide.md sections 2 to 9) and from public/works/concept-brand/art/board-hotspots.json
// (tools/check-hotspots in the harness compares the two). The art itself is fictional: Gotet is an invented vermuteria in Cardedeu.
import { asset } from '../../lib/asset'
import { t } from '../../lib/lang'

// ---- the board ------------------------------------------------------------------------------------------------------------
export const BOARD_W = 3000
export const BOARD_H = 4243
/** the panel (Blau) starts here; the scalloped awning of the top zone hangs 60 units below it */
export const PANEL_Y = 1500
export const SCALLOP_BOTTOM = 1560

export interface Rect {
  x: number
  y: number
  w: number
  h: number
}

export const art = (path: string): string => asset(`/works/concept-brand/art/${path}`)

export const IMG = {
  board: art('board.webp'), // 3000 x 4243, 1.1 MB (the whole finished board: the page uses the derived bottom copies below)
  boardSmall: art('board-small.webp'), // 1000 x 1414
  boardBottom: art('board-bottom.webp'), // 3000 x 2683: board.webp from y 1560 down, 815 KB (derived)
  boardBottomSmall: art('board-bottom-small.webp'), // 1000 x 894: the same rows of board-small.webp, 174 KB (derived): the fit view and the blur-up
  wordmark: art('brand/logo-wordmark.webp'), // 3012 x 1120 (2x of the 1506 x 560 viewBox)
  patternIcons: art('brand/pattern-icons.svg'), // <symbol id="p-olive"> ... sprite of the 12 icons (derived from the tile)
  wallTile: art('brand/pattern-wall.svg'), // the faint pattern on a Tinta ground (derived: Rosat 7 % on Tinta)
  cast: art('brand/cast.webp'),
  castSmall: art('brand/s/cast.webp'), // 1400 x 513
  patternSheetSmall: art('brand/s/pattern-icons-sheet.webp'), // 1200 x 900
} as const

export const mascotImg = (id: MascotId, pose: 'a' | 'b'): string => art(`brand/mascot-${id}-${pose}.webp`)
export const headImg = (id: MascotId, n: 1 | 2): string => art(`brand/mascot-${id}-head-${n}.webp`)
/** small copies (art/brand/s): heads 360 x 360, poses 480 x 528 */
export const headThumb = (id: MascotId, n: 1 | 2): string => art(`brand/s/head-${id}-${n}.webp`)
export const poseThumb = (id: MascotId, pose: 'a' | 'b'): string => art(`brand/s/pose-${id}-${pose}.webp`)

// ---- palette (guide section 2) ----------------------------------------------------------------------------------------------
export type ColourId = 'blau' | 'vermell' | 'oliva' | 'mantega' | 'rosat' | 'tinta'

export interface Colour {
  id: ColourId
  name: string
  hex: string
  rgb: string
  role: string
  /** share of the whole board, in percent (guide 2.2, brand-wide target) */
  ratio: number
  /** a text colour that passes 4.5:1 on it (null: only large text, see the contrast notes) */
  textOn: ColourId | null
}

export const COLOURS: Colour[] = [
  {
    id: 'blau',
    name: 'Blau Sifó',
    hex: '#2340C0',
    rgb: '35, 64, 192',
    role: t('Sifó’s body, the big panel, reverse grounds, text on Rosat and Mantega', 'El cuerpo de Sifó, el panel grande, los fondos en negativo, el texto sobre Rosat y Mantega'),
    ratio: 34,
    textOn: 'rosat',
  },
  {
    id: 'rosat',
    name: 'Rosat',
    hex: '#F8D2D0',
    rgb: '248, 210, 208',
    role: t('Paper, glass, eye whites and every “white”: the table', 'Papel, vidrio, el blanco de los ojos y todo lo “blanco”: la mesa'),
    ratio: 30,
    textOn: 'tinta',
  },
  {
    id: 'mantega',
    name: 'Mantega',
    hex: '#FFD34E',
    rgb: '255, 211, 78',
    role: t('Xip, the siphon’s brass, citrus, the sun, highlights', 'Xip, el latón del sifón, los cítricos, el sol, los brillos'),
    ratio: 12,
    textOn: 'tinta',
  },
  {
    id: 'vermell',
    name: 'Vermell Vermut',
    hex: '#D8283B',
    rgb: '216, 40, 59',
    role: t('Gotet’s liquid, the wordmark letters, pimento, prices', 'El líquido de Gotet, las letras del logotipo, el pimiento, los precios'),
    ratio: 10,
    textOn: null,
  },
  {
    id: 'oliva',
    name: 'Verd Oliva',
    hex: '#86A22F',
    rgb: '134, 162, 47',
    role: t('Oliva’s skin, the ring of the “o”, tiles', 'La piel de Oliva, el anillo de la “o”, los fondos'),
    ratio: 7,
    textOn: 'tinta',
  },
  {
    id: 'tinta',
    name: 'Tinta',
    hex: '#211736',
    rgb: '33, 23, 54',
    role: t('The pen: every outline, shoes, ground shadows and body text', 'El trazo: todos los contornos, las zapatillas, las sombras de suelo y el texto corrido'),
    ratio: 7,
    textOn: 'rosat',
  },
]

export const COLOUR: Record<ColourId, Colour> = Object.fromEntries(COLOURS.map((c) => [c.id, c])) as Record<ColourId, Colour>

const channel = (v: number): number => {
  const s = v / 255
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
}
const luminance = (hex: string): number => {
  const n = parseInt(hex.slice(1), 16)
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255)
}
/** WCAG contrast ratio between two colours of the palette */
export function contrast(a: ColourId, b: ColourId): number {
  const la = luminance(COLOUR[a].hex)
  const lb = luminance(COLOUR[b].hex)
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)
}

// ---- type (guide section 3) -------------------------------------------------------------------------------------------------
export const FONT_DISPLAY = "'Fraunces Variable', 'Fraunces Fallback', Georgia, serif"
export const FONT_UTILITY = "'Barlow Semi Condensed', 'Karla Variable', 'Karla Fallback', Arial, sans-serif"

// ---- groups (the chips) -----------------------------------------------------------------------------------------------------
export type GroupId = 'wordmark' | 'cast' | 'pattern' | 'shopfront' | 'takeaway' | 'print' | 'bottle' | 'wearables' | 'posters'
export type MascotId = 'gotet' | 'oliva' | 'sifo' | 'xip'

export const GROUP_ORDER: GroupId[] = ['wordmark', 'cast', 'pattern', 'shopfront', 'takeaway', 'print', 'bottle', 'wearables', 'posters']

export const GROUP_LABEL: Record<GroupId, string> = {
  wordmark: t('Wordmark', 'Logotipo'),
  cast: t('Cast', 'Reparto'),
  pattern: t('Pattern', 'Patrón'),
  shopfront: t('Shopfront and social', 'Fachada y redes'),
  takeaway: t('Takeaway', 'Para llevar'),
  print: t('Menu and print', 'Carta e impresos'),
  bottle: t('Bottle and siphon', 'Botella y sifón'),
  wearables: t('Wearables', 'Merch'),
  posters: t('Posters', 'Carteles'),
}

/** the paper colour of each chip (text is Tinta on all three, 5.8 to 12.2 : 1) */
export const GROUP_PAPER: Record<GroupId, ColourId> = {
  wordmark: 'mantega',
  cast: 'rosat',
  pattern: 'oliva',
  shopfront: 'mantega',
  takeaway: 'rosat',
  print: 'oliva',
  bottle: 'mantega',
  wearables: 'rosat',
  posters: 'oliva',
}

// ---- hotspots (24 in board-hotspots.json) -----------------------------------------------------------------------------------
export interface Hot {
  id: string
  kind: 'wordmark' | 'mockup' | 'poster'
  /** the short code printed in captions: M06, P1 */
  code: string
  title: string
  /** what it is, in a few words (aria labels and captions) */
  short: string
  group: GroupId
  rect: Rect
  tile: ColourId
  alt: string
  /** the 2x art laid over the board when you zoom in (mockup cells and poster art) */
  detail?: { src: string; w: number; h: number; rect: Rect }
}

const mockup = (
  n: number,
  file: string,
  title: string,
  short: string,
  group: GroupId,
  rect: Rect,
  tile: ColourId,
  alt: string,
): Hot => {
  const id = `m${String(n).padStart(2, '0')}`
  return {
    id,
    kind: 'mockup',
    code: id.toUpperCase(),
    title,
    short,
    group,
    rect,
    tile,
    alt,
    detail: { src: art(`mockups/${file}.webp`), w: rect.w * 2, h: rect.h * 2, rect },
  }
}

const poster = (n: 1 | 2 | 3, title: string, short: string, x: number, tile: ColourId, alt: string): Hot => ({
  id: `p${n}`,
  kind: 'poster',
  code: `P${n}`,
  title,
  short,
  group: 'posters',
  rect: { x, y: 2925, w: 868, h: 1218 },
  tile,
  alt,
  // the poster art sits inside a 14 px Rosat paper frame at 0.70 scale (guide 8.5 and 9.4)
  detail: { src: art(`posters/poster-${n}.webp`), w: 1200, h: 1700, rect: { x: x + 14, y: 2939, w: 840, h: 1190 } },
})

export const HOTS: Hot[] = [
  {
    id: 'wordmark',
    kind: 'wordmark',
    code: 'Logo',
    title: t('Wordmark and cast', 'Logotipo y reparto'),
    short: t('The top zone: the wordmark and the four characters', 'La zona superior: el logotipo y los cuatro personajes'),
    group: 'wordmark',
    rect: { x: 0, y: 0, w: 3000, h: 1500 },
    tile: 'rosat',
    alt: t('The gotet wordmark: lowercase tube lettering in red with a blue shadow, and a green olive with a red pimento for the o.', 'El logotipo de gotet: letras de tubo en minúsculas, rojas con sombra azul, y una aceituna verde con pimiento rojo en el lugar de la o.'),
  },
  mockup(1, 'm01-shopfront', t('Shopfront', 'Fachada'), t('Shopfront, awning and sign', 'Fachada, toldo y rótulo'), 'shopfront', { x: 100, y: 1620, w: 1035, h: 392 }, 'mantega', t('A shopfront scene on a butter-yellow tile: a blue sign with the gotet wordmark, a blue and pink striped awning, a window with Gotet and Oliva on the sill, a green door, a round blade sign and a chalkboard that says Vermut del dia, 3,50 €.', 'Una fachada sobre un fondo amarillo mantequilla: un rótulo azul con el logotipo de gotet, un toldo de rayas azules y rosas, un escaparate con Gotet y Oliva en el alféizar, una puerta verde, un rótulo redondo en banderola y una pizarra que dice Vermut del dia, 3,50 €.')),
  mockup(2, 'm02-social-greeting', t('Social tile 1: greeting', 'Post 1: saludo'), t('Social post, 4:5', 'Post para redes, 4:5'), 'shopfront', { x: 1159, y: 1620, w: 329, h: 392 }, 'rosat', t('A pink social post: Bon dia, bon vermut in red with a blue shadow, the Sunday opening hours, and Gotet the glass with a speech bubble that says Un gotet?', 'Un post rosa: Bon dia, bon vermut en rojo con sombra azul, el horario del domingo y Gotet, el vaso, con un bocadillo que dice Un gotet?')),
  mockup(3, 'm03-social-xips', t('Social tile 2: crisps', 'Post 2: patatas'), t('Social post, 4:5', 'Post para redes, 4:5'), 'shopfront', { x: 1512, y: 1620, w: 329, h: 392 }, 'vermell', t('A red social post: a big yellow CREC!, Xips de la casa, 2,80 €, and Xip the crisp dancing.', 'Un post rojo: un gran CREC! amarillo, Xips de la casa, 2,80 €, y Xip, la patata chip, bailando.')),
  mockup(4, 'm04-social-raig', t('Social tile 3: splash', 'Post 3: chorro'), t('Social post, 4:5', 'Post para redes, 4:5'), 'shopfront', { x: 1865, y: 1620, w: 329, h: 392 }, 'oliva', t('A green social post: UN RAIG DE DIUMENGE, A splash of Sunday, and Sifó the siphon spraying into a glass.', 'Un post verde: UN RAIG DE DIUMENGE, A splash of Sunday, y Sifó, el sifón, disparando dentro de un vaso.')),
  mockup(5, 'm05-cups', t('Takeaway cups', 'Vasos para llevar'), t('Three takeaway cups', 'Tres vasos para llevar'), 'takeaway', { x: 2218, y: 1620, w: 682, h: 392 }, 'rosat', t('Three takeaway cups on a pink tile: a blue cup with the reverse wordmark, a red cup printed with a yellow pattern and a pink label, and a yellow cup with Oliva.', 'Tres vasos para llevar sobre un fondo rosa: uno azul con el logotipo en negativo, uno rojo con un patrón amarillo y una etiqueta rosa, y uno amarillo con Oliva.')),
  mockup(6, 'm06-menu', t('Menu card', 'Carta'), t('Menu card, A5', 'Carta, A5'), 'print', { x: 100, y: 2036, w: 682, h: 600 }, 'oliva', t('An A5 menu card lying on a green tile: the wordmark, three drinks and three snacks in Catalan and English with red prices, and Oliva waving in the corner.', 'Una carta A5 sobre un fondo verde: el logotipo, tres bebidas y tres cosas de picar en catalán y en inglés con los precios en rojo, y Oliva saludando en la esquina.')),
  mockup(7, 'm07-loyalty', t('Loyalty card', 'Tarjeta de sellos'), t('Loyalty card', 'Tarjeta de fidelidad'), 'print', { x: 100, y: 2660, w: 329, h: 184 }, 'mantega', t('A blue loyalty card called Targeta d’olives with eight stamp circles and a free ninth.', 'Una tarjeta de fidelidad azul llamada Targeta d’olives, con ocho círculos para sellar y un noveno gratis.')),
  mockup(8, 'm08-matchbooks', t('Matchbooks', 'Cerillas'), t('Two matchbooks', 'Dos carteritas de cerillas'), 'print', { x: 453, y: 2660, w: 329, h: 184 }, 'vermell', t('Two matchbooks on a red tile: a blue one with the reverse wordmark and a pink one that says Encén el diumenge.', 'Dos carteritas de cerillas sobre un fondo rojo: una azul con el logotipo en negativo y una rosa que dice Encén el diumenge.')),
  mockup(9, 'm09-bottle', t('House vermut bottle', 'Botella de vermut'), t('Bottle, 75 cl', 'Botella, 75 cl'), 'bottle', { x: 806, y: 2036, w: 329, h: 600 }, 'rosat', t('A dark bottle of house vermut on a pink tile, with a pink label carrying the wordmark and Gotet’s head.', 'Una botella oscura de vermut de la casa sobre un fondo rosa, con una etiqueta rosa que lleva el logotipo y la cabeza de Gotet.')),
  mockup(10, 'm10-tags', t('Price tags', 'Etiquetas'), t('Three price tags', 'Tres etiquetas de precio'), 'print', { x: 806, y: 2660, w: 329, h: 184 }, 'oliva', t('Three fanned price tags on a green tile: crisps at 2,80 €, house vermut at 12,00 € and olives at 4,50 €.', 'Tres etiquetas de precio en abanico sobre un fondo verde: patatas a 2,80 €, vermut de la casa a 12,00 € y aceitunas a 4,50 €.')),
  mockup(11, 'm11-siphon', t('House siphon', 'Sifón de la casa'), t('Siphon, 1 L', 'Sifón, 1 L'), 'bottle', { x: 1159, y: 2036, w: 329, h: 600 }, 'mantega', t('The house siphon on a yellow tile: a blue glass body, a matte dark head and a pink oval label with Sifó’s head.', 'El sifón de la casa sobre un fondo amarillo: cuerpo de vidrio azul, cabezal oscuro mate y una etiqueta ovalada rosa con la cabeza de Sifó.')),
  mockup(12, 'm12-caps', t('Crown caps', 'Chapas'), t('Four crown caps', 'Cuatro chapas'), 'bottle', { x: 1159, y: 2660, w: 329, h: 184 }, 'tinta', t('Four crown caps on a dark tile, in red, green, blue and yellow, each carrying one character’s head.', 'Cuatro chapas sobre un fondo oscuro, en rojo, verde, azul y amarillo, cada una con la cabeza de un personaje.')),
  mockup(13, 'm13-business-cards', t('Business cards', 'Tarjetas de visita'), t('Two business cards', 'Dos tarjetas de visita'), 'print', { x: 1512, y: 2036, w: 329, h: 392 }, 'rosat', t('Two business cards on a pink tile: a blue front with the wordmark and a yellow back with Ona and Jan’s details.', 'Dos tarjetas de visita sobre un fondo rosa: un anverso azul con el logotipo y un reverso amarillo con los datos de Ona y Jan.')),
  mockup(14, 'm14-coasters', t('Coasters', 'Posavasos'), t('Two coasters', 'Dos posavasos'), 'takeaway', { x: 1512, y: 2452, w: 329, h: 392 }, 'vermell', t('Two overlapping round coasters on a red tile: a yellow one with Gotet’s head and a blue one with the pattern and the ring text Vermuteria de barri.', 'Dos posavasos redondos solapados sobre un fondo rojo: uno amarillo con la cabeza de Gotet y uno azul con el patrón y el texto en anillo Vermuteria de barri.')),
  mockup(15, 'm15-glass', t('Vermut glass', 'Vaso de vermut'), t('Glass, 20 cl', 'Vaso, 20 cl'), 'takeaway', { x: 1865, y: 2036, w: 329, h: 392 }, 'tinta', t('A vermut glass on a dark tile: red vermut, ice, a citrus wheel, an olive on a yellow stick and a fill line that says Fins aquí.', 'Un vaso de vermut sobre un fondo oscuro: vermut rojo, hielo, una rodaja de cítrico, una aceituna en un palillo amarillo y una línea de llenado que dice Fins aquí.')),
  mockup(16, 'm16-napkin', t('Paper napkin', 'Servilleta'), t('Napkin, folded', 'Servilleta doblada'), 'print', { x: 1865, y: 2452, w: 329, h: 392 }, 'mantega', t('A folded paper napkin on a yellow tile, printed with the blue pattern and a thank-you note.', 'Una servilleta de papel doblada sobre un fondo amarillo, impresa con el patrón azul y una nota de agradecimiento.')),
  mockup(17, 'm17-tote', 'Tote bag', t('Tote bag', 'Bolsa de tela'), 'wearables', { x: 2218, y: 2036, w: 329, h: 392 }, 'oliva', t('A pink tote bag on a green tile with the wordmark, Gotet, and the line Carry a little Sunday.', 'Una tote rosa sobre un fondo verde con el logotipo, Gotet y la frase Carry a little Sunday.')),
  mockup(18, 'm18-apron', t('Apron', 'Delantal'), t('Bib apron', 'Delantal con peto'), 'wearables', { x: 2218, y: 2452, w: 329, h: 392 }, 'rosat', t('A blue bib apron on a pink tile with the reverse wordmark, a yellow pocket with an Oliva patch and a small name tag.', 'Un delantal azul con peto sobre un fondo rosa, con el logotipo en negativo, un bolsillo amarillo con un parche de Oliva y una pequeña chapa con el nombre.')),
  mockup(19, 'm19-flyer', 'Flyer', 'Flyer, A6', 'print', { x: 2571, y: 2036, w: 329, h: 392 }, 'mantega', t('A red A6 flyer on a yellow tile: Vermut i vinils, a vinyl record with Xip dancing on top, and the Sunday noon hours.', 'Un flyer A6 rojo sobre un fondo amarillo: Vermut i vinils, un disco de vinilo con Xip bailando encima y el horario del domingo a mediodía.')),
  mockup(20, 'm20-stickers', t('Sticker set', 'Pegatinas'), t('Sticker sheet, A6', 'Hoja de pegatinas, A6'), 'wearables', { x: 2571, y: 2452, w: 329, h: 392 }, 'tinta', t('Six die-cut stickers on a dark tile: four character heads and two sound words, Xin-xin! and Psssh!', 'Seis pegatinas troqueladas sobre un fondo oscuro: cuatro cabezas de personaje y dos onomatopeyas, Xin-xin! y Psssh!')),
  poster(1, t('Poster 1: Un raig de diumenge', 'Cartel 1: Un raig de diumenge'), t('Poster, 1200 × 1700 px', 'Cartel, 1200 × 1700 px'), 100, 'blau', t('A poster on a blue ground: UN RAIG DE DIUMENGE in pink, a big yellow sun, Sifó spraying an arc into Gotet’s jumping glass, and Oliva in front.', 'Un cartel de fondo azul: UN RAIG DE DIUMENGE en rosa, un gran sol amarillo, Sifó lanzando un arco al vaso de Gotet, que salta, y Oliva delante.')),
  poster(2, t('Poster 2: A les dotze, vermut', 'Cartel 2: A les dotze, vermut'), t('Poster, 1200 × 1700 px', 'Cartel, 1200 × 1700 px'), 1066, 'mantega', t('A poster on a yellow ground: A LES DOTZE, VERMUT. in blue above a giant olive-slice clock that shows twelve, with Gotet, Oliva and Sifó in front and Xip peeking out from behind.', 'Un cartel de fondo amarillo: A LES DOTZE, VERMUT. en azul sobre un reloj gigante de rodaja de aceituna que marca las doce, con Gotet, Oliva y Sifó delante y Xip asomando por detrás.')),
  poster(3, t('Poster 3: Fem-ne un?', 'Cartel 3: Fem-ne un?'), t('Poster, 1200 × 1700 px', 'Cartel, 1200 × 1700 px'), 2032, 'vermell', t('A poster on a red ground: FEM-NE UN? in pink, the cast clinking glasses behind a yellow counter, with bunting across the top.', 'Un cartel de fondo rojo: FEM-NE UN? en rosa, el reparto brindando detrás de una barra amarilla, con banderines por arriba.')),
]

export const HOT: Record<string, Hot> = Object.fromEntries(HOTS.map((h) => [h.id, h]))

export const GROUP_HOTS: Record<GroupId, string[]> = {
  wordmark: ['wordmark'],
  cast: [],
  pattern: [],
  shopfront: ['m01', 'm02', 'm03', 'm04'],
  takeaway: ['m05', 'm14', 'm15'],
  print: ['m06', 'm07', 'm08', 'm10', 'm13', 'm16', 'm19'],
  bottle: ['m09', 'm11', 'm12'],
  wearables: ['m17', 'm18', 'm20'],
  posters: ['p1', 'p2', 'p3'],
}

// ---- the top zone (guide 9.2) -------------------------------------------------------------------------------------------------
export const TOP = {
  /** the wordmark image, full colour: x 550, y 60, 1900 wide */
  wordmark: { x: 550, y: 60, w: 1900, h: 706.4 } as Rect,
  /** ink bounds of the wordmark (measured: x 25 to 1482 and y 84 to 595 of the 1506 x 560 viewBox) */
  wordmarkInk: { x: 580, y: 90, w: 1838, h: 645 } as Rect,
  /** the cast at scale 0.95, feet on y 1350: x = cx - 475, y = 362, 950 x 1045 */
  castScale: 0.95,
  castY: 362,
  castW: 950,
  castH: 1045,
  scallops: 25,
  scallopR: 60,
  labelY: 1450,
}

export interface Mascot {
  id: MascotId
  name: string
  /** centre x of the pose canvas on the board */
  cx: number
  colour: ColourId
  /** hit area inside the 1000 x 1100 pose canvas (alpha bounds from guide 5.6) */
  hit: Rect
  /** where the speech bubble points: x in percent of the pose canvas, y in canvas units */
  tip: { x: number; y: number }
  /** bob: seconds and a negative delay so the four never move together */
  bob: { dur: number; delay: number }
}

export const MASCOTS: Mascot[] = [
  { id: 'gotet', name: 'Gotet', cx: 496, colour: 'vermell', hit: { x: 271, y: 373, w: 459, h: 696 }, tip: { x: 47, y: 380 }, bob: { dur: 3.4, delay: -0.4 } },
  { id: 'oliva', name: 'Oliva', cx: 1046, colour: 'oliva', hit: { x: 117, y: 285, w: 766, h: 784 }, tip: { x: 50, y: 300 }, bob: { dur: 3.9, delay: -1.7 } },
  { id: 'sifo', name: 'Sifó', cx: 1726, colour: 'blau', hit: { x: 158, y: 108, w: 685, h: 961 }, tip: { x: 46, y: 130 }, bob: { dur: 3.1, delay: -2.3 } },
  { id: 'xip', name: 'Xip', cx: 2386, colour: 'mantega', hit: { x: 137, y: 405, w: 727, h: 664 }, tip: { x: 52, y: 415 }, bob: { dur: 3.7, delay: -0.9 } },
]

export const MASCOT: Record<MascotId, Mascot> = Object.fromEntries(MASCOTS.map((m) => [m.id, m])) as Record<MascotId, Mascot>

/** the hit area of a mascot, in board units (what the highlight outlines and the camera frames) */
export function mascotRect(m: Mascot): Rect {
  const s = TOP.castScale
  const x0 = m.cx - 475
  return { x: x0 + m.hit.x * s, y: TOP.castY + m.hit.y * s, w: m.hit.w * s, h: m.hit.h * s }
}

// ---- pattern colourways (guide 6.3) -------------------------------------------------------------------------------------------
export type ColourwayId = 'faint' | 'blau' | 'rosat' | 'mantega'

export interface Colourway {
  id: ColourwayId
  name: string
  ground: ColourId
  line: string
  lineName: string
  file: string
  /** where the guide uses it */
  usedFor: string
  /** the wordmark variant allowed on that ground (guide 4.4) */
  wordmark: 'full' | 'reverse'
  /** the colour of the two captions in the top zone, readable on that ground (guide 2.5) */
  label: ColourId
}

export const COLOURWAYS: Colourway[] = [
  { id: 'faint', name: t('Faint Vermell on Rosat', 'Vermell tenue sobre Rosat'), ground: 'rosat', line: '#F4BCBD', lineName: t('a flat tone of Vermell', 'un tono plano de Vermell'), file: 'pattern-faint-vermell-on-rosat.svg', usedFor: t('The top zone, the napkin and the tiles', 'La zona superior, la servilleta y los fondos'), wordmark: 'full', label: 'vermell' },
  { id: 'blau', name: t('Blau on Rosat', 'Blau sobre Rosat'), ground: 'rosat', line: '#2340C0', lineName: 'Blau', file: 'pattern-blau-on-rosat.svg', usedFor: t('The napkin, the tote lining, wrapping paper', 'La servilleta, el forro de la tote, el papel de regalo'), wordmark: 'full', label: 'blau' },
  { id: 'rosat', name: t('Rosat on Blau', 'Rosat sobre Blau'), ground: 'blau', line: '#F8D2D0', lineName: 'Rosat', file: 'pattern-rosat-on-blau.svg', usedFor: t('Coaster B, the cup band, panel details', 'El posavasos B, la banda del vaso, detalles del panel'), wordmark: 'reverse', label: 'rosat' },
  { id: 'mantega', name: t('Mantega on Vermell', 'Mantega sobre Vermell'), ground: 'vermell', line: '#FFD34E', lineName: 'Mantega', file: 'pattern-mantega-on-vermell.svg', usedFor: t('Cup 2, the flyer back, sticker backing', 'El vaso 2, el dorso del flyer, el soporte de las pegatinas'), wordmark: 'reverse', label: 'mantega' },
]

export const COLOURWAY: Record<ColourwayId, Colourway> = Object.fromEntries(COLOURWAYS.map((c) => [c.id, c])) as Record<ColourwayId, Colourway>
export const patternFile = (id: ColourwayId): string => art(`brand/${COLOURWAY[id].file}`)

export const PATTERN_ICONS: { id: string; name: string }[] = [
  { id: 'olive', name: t('Olive', 'Aceituna') },
  { id: 'glass', name: t('Glass', 'Vaso') },
  { id: 'chip', name: t('Crisp', 'Patata') },
  { id: 'siphon', name: t('Siphon', 'Sifón') },
  { id: 'citrus', name: t('Citrus wheel', 'Rodaja de cítrico') },
  { id: 'bubbles', name: t('Bubbles', 'Burbujas') },
  { id: 'cap', name: t('Crown cap', 'Chapa') },
  { id: 'ice', name: t('Ice cubes', 'Hielo') },
  { id: 'banderilla', name: 'Banderilla' },
  { id: 'sparkle', name: t('Sparkle', 'Destello') },
  { id: 'sun', name: t('Sun', 'Sol') },
  { id: 'tin', name: t('Olive tin', 'Lata de aceitunas') },
]

// ---- logo family (guide 4.4 to 4.6) -------------------------------------------------------------------------------------------
export interface LogoVariant {
  id: string
  name: string
  file: string
  w: number
  h: number
  ground: ColourId
  useOn: string
  note: string
}

export const LOGOS: LogoVariant[] = [
  { id: 'full', name: t('Full colour', 'A todo color'), file: 'logo-wordmark', w: 3012, h: 1120, ground: 'rosat', useOn: t('Rosat and Mantega', 'Rosat y Mantega'), note: t('The default. Red letters, green olive, a hard Blau shadow.', 'La versión por defecto. Letras rojas, aceituna verde y una sombra dura Blau.') },
  { id: 'reverse', name: t('Reverse', 'Negativo'), file: 'logo-wordmark-reverse', w: 3012, h: 1120, ground: 'blau', useOn: t('Blau, Tinta, Vermell and Oliva', 'Blau, Tinta, Vermell y Oliva'), note: t('Rosat letters with a Mantega shadow. On Blau it is the hero pairing.', 'Letras Rosat con sombra Mantega. Sobre Blau es la pareja estrella.') },
  { id: 'ink', name: 'Mono Tinta', file: 'logo-wordmark-mono-ink', w: 3012, h: 1120, ground: 'mantega', useOn: t('One-colour print on Rosat and Mantega', 'Impresión a una tinta sobre Rosat y Mantega'), note: t('The olive becomes a ring with a solid dot. No outline, no shadow.', 'La aceituna pasa a ser un anillo con un punto macizo. Sin contorno ni sombra.') },
  { id: 'rosat', name: 'Mono Rosat', file: 'logo-wordmark-mono-rosat', w: 3012, h: 1120, ground: 'tinta', useOn: t('One-colour on Blau, Vermell and Tinta', 'A una tinta sobre Blau, Vermell y Tinta'), note: t('Same construction, one colour.', 'La misma construcción, un solo color.') },
  { id: 'blau', name: 'Mono Blau', file: 'logo-wordmark-mono-blau', w: 3012, h: 1120, ground: 'rosat', useOn: t('One-colour print on Rosat and Mantega', 'Impresión a una tinta sobre Rosat y Mantega'), note: t('The cheapest way to print it.', 'La forma más barata de imprimirlo.') },
  { id: 'primary', name: t('Primary lockup', 'Composición principal'), file: 'logo-primary', w: 3012, h: 1400, ground: 'rosat', useOn: t('Signs, letterheads, anywhere with room', 'Rótulos, papelería, donde haya sitio'), note: t('The wordmark with VERMUTERIA DE BARRI under it.', 'El logotipo con VERMUTERIA DE BARRI debajo.') },
  { id: 'stacked', name: t('Stacked lockup', 'Composición apilada'), file: 'logo-stacked', w: 2400, h: 2020, ground: 'mantega', useOn: t('Square spaces', 'Espacios cuadrados'), note: t('The glass icon over the wordmark and the descriptor.', 'El icono del vaso sobre el logotipo y el descriptor.') },
  { id: 'badge', name: t('Round badge', 'Sello redondo'), file: 'logo-badge', w: 2000, h: 2000, ground: 'tinta', useOn: t('Stamps, stickers, caps', 'Sellos, pegatinas, chapas'), note: t('Ring text: GOTET PETIT · DIUMENGE GRAN · VERMUTERIA DE BARRI · CARDEDEU.', 'Texto en anillo: GOTET PETIT · DIUMENGE GRAN · VERMUTERIA DE BARRI · CARDEDEU.') },
  { id: 'glass', name: t('Glass icon', 'Icono del vaso'), file: 'logo-icon', w: 2000, h: 2000, ground: 'mantega', useOn: t('Anywhere the name is already known', 'Donde el nombre ya se conoce'), note: t('Gotet without a face or limbs.', 'Gotet sin cara ni extremidades.') },
  { id: 'olive', name: t('Olive icon', 'Icono de la aceituna'), file: 'logo-icon-olive', w: 2000, h: 2000, ground: 'rosat', useOn: t('Tiny sizes and stamps', 'Tamaños mínimos y sellos'), note: t('The “o” of the wordmark, enlarged 2.75 times.', 'La “o” del logotipo, ampliada 2,75 veces.') },
  { id: 'app', name: t('App icon', 'Icono de app'), file: 'logo-icon-app', w: 2000, h: 2000, ground: 'tinta', useOn: t('Favicon and avatar', 'Favicon y avatar'), note: t('The glass on a Blau rounded square.', 'El vaso sobre un cuadrado redondeado Blau.') },
]

export const logoSrc = (v: LogoVariant): string => art(`brand/${v.file}.webp`)
/** 900 px wide copies for the panel, the kit and the index (art/brand/s): the board keeps the full files */
export const logoThumb = (v: LogoVariant): string => art(`brand/s/${v.file}.webp`)
export const logoThumbSize = (v: LogoVariant): { w: number; h: number } => ({ w: 900, h: Math.round((900 * v.h) / v.w) })
export const logoRatio = (v: LogoVariant): number => v.w / v.h

/** the four faces of the face grammar (guide 5.3): code, name, and which head shows it */
export const EXPRESSIONS: { code: string; name: string; who: MascotId; head: 1 | 2; what: string }[] = [
  { code: 'E1', name: 'Hola', who: 'sifo', head: 1, what: t('Two open eyes and a half-moon mouth', 'Dos ojos abiertos y una boca de media luna') },
  { code: 'E2', name: 'Xin-xin', who: 'gotet', head: 2, what: t('Two happy arcs and a big laugh', 'Dos arcos felices y una gran carcajada') },
  { code: 'E3', name: 'Psst', who: 'xip', head: 1, what: t('One open eye, one wink, a raised brow, a smirk', 'Un ojo abierto, un guiño, una ceja levantada, una media sonrisa') },
  { code: 'E4', name: 'Mmm', who: 'oliva', head: 2, what: t('Two calm arcs and a small smile', 'Dos arcos tranquilos y una sonrisa pequeña') },
]

export const MIN_SIZES: { name: string; px: string; mm: string }[] = [
  { name: t('Wordmark', 'Logotipo'), px: '100 px', mm: '22 mm' },
  { name: t('Primary lockup', 'Composición principal'), px: '140 px', mm: '30 mm' },
  { name: t('Round badge', 'Sello redondo'), px: '200 px', mm: '20 mm' },
  { name: t('Glass icon', 'Icono del vaso'), px: '24 px', mm: '6 mm' },
  { name: t('App icon', 'Icono de app'), px: '32 px', mm: '' },
]

// ---- tour ----------------------------------------------------------------------------------------------------------------------
/** the nine stops of the Sunday service: null group = the whole board */
export const TOUR_GROUPS: (GroupId | null)[] = ['wordmark', 'cast', 'pattern', 'shopfront', 'takeaway', 'print', 'bottle', 'posters', null]

// ---- selection ------------------------------------------------------------------------------------------------------------------
export interface Selection {
  group: GroupId | null
  /** a hotspot id (wordmark, m01, p2), a mascot id (gotet) or null for the whole group */
  item: string | null
}

export const NONE: Selection = { group: null, item: null }

export const isMascotId = (id: string | null): id is MascotId => id === 'gotet' || id === 'oliva' || id === 'sifo' || id === 'xip'

export function groupOfItem(id: string): GroupId | null {
  if (isMascotId(id)) return 'cast'
  return HOT[id]?.group ?? null
}

/** rectangles to outline for a selection (board units) */
export function selectionRects(sel: Selection): Rect[] {
  if (sel.item) {
    if (isMascotId(sel.item)) return [mascotRect(MASCOT[sel.item])]
    const hot = HOT[sel.item]
    if (!hot) return []
    return [sel.item === 'wordmark' ? TOP.wordmarkInk : hot.rect]
  }
  switch (sel.group) {
    case 'wordmark':
      return [TOP.wordmarkInk]
    case 'cast':
      return [union(MASCOTS.map(mascotRect))]
    case 'pattern':
      // the whole top zone, the ground the pattern is printed on (the marker pads outward, so the rect is inset to stay on the board)
      return [{ x: 60, y: 60, w: BOARD_W - 120, h: PANEL_Y - 120 }]
    case null:
      return []
    default:
      return GROUP_HOTS[sel.group].map((id) => HOT[id].rect)
  }
}

export function union(rects: Rect[]): Rect {
  if (!rects.length) return { x: 0, y: 0, w: BOARD_W, h: BOARD_H }
  const x0 = Math.min(...rects.map((r) => r.x))
  const y0 = Math.min(...rects.map((r) => r.y))
  const x1 = Math.max(...rects.map((r) => r.x + r.w))
  const y1 = Math.max(...rects.map((r) => r.y + r.h))
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }
}

/** what the camera frames for a selection (differs from the outline for the pattern and the whole board) */
export function selectionView(sel: Selection): Rect {
  if (!sel.item && sel.group === 'pattern') return { x: 0, y: 0, w: BOARD_W, h: PANEL_Y }
  if (!sel.item && sel.group === null) return { x: 0, y: 0, w: BOARD_W, h: BOARD_H }
  if (sel.item === 'wordmark' || (!sel.item && sel.group === 'wordmark')) return TOP.wordmark
  return union(selectionRects(sel))
}
