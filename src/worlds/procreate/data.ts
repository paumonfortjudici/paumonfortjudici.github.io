// Content of the Procreate world, "Sketchbook": one small book of Pau's Procreate drawings, printed, glued in and annotated by hand.
// The pages are pictures (public/works/procreate/book/*.webp, built by art-src/sketchbook); the words printed in them and the words
// shown on the screen come from the same file, ./book.json, so they cannot drift apart. Nothing here is a claim: no dates, no briefs,
// no clients, no names (Pau's statement of 2026-10-30: drawings made in Procreate for the love of it, not jobs).
// Spanish: ./book.es.json has the same shape and ids (docs/I18N.md).
import { asset } from '../../lib/asset'
import { IS_ES, t } from '../../lib/lang'
import bookEn from './book.json'
import bookEs from './book.es.json'

const book = IS_ES ? bookEs : bookEn

export interface BookPage {
  id: string
  kind: 'cover' | 'page' | 'back'
  /** printed page number (the cover and the back have none) */
  n?: number
  /** drawing number, 1 to 12 (only the pages that carry a drawing) */
  no?: number
  /** two words for a tab */
  short?: string
  title?: string
  line?: string
  alt: string
}

export interface Drawing extends BookPage {
  n: number
  no: number
  short: string
  title: string
  line: string
}

/** faces of the book in reading order: cover, pages 2 to 17, back */
export const PAGES: BookPage[] = (book.pages as Partial<BookPage>[]).map((p) => ({ kind: 'page', ...p }) as BookPage)
export const DRAWINGS: Drawing[] = PAGES.filter((p): p is Drawing => p.no !== undefined)

/** every page picture is 1200 x 1600 (3:4) */
export const PAGE_W = 1200
export const PAGE_H = 1600
// the Spanish page has its own printed pages, with the handwriting in Spanish (art-src/sketchbook, SKETCH_LANG=es)
export const pageSrc = (id: string): string => asset(`/works/procreate/${IS_ES ? 'book-es' : 'book'}/${id}.webp`)

/** the printed total the live region says: "Pages 4 and 5 of 17" */
export const TOTAL_PAGES = 17

/** spread that shows a printed page: [2,3] is spread 1, [4,5] spread 2, ... [16,17] spread 8 (0 is the closed cover, 9 the closed back) */
export const spreadOfPage = (n: number): number => Math.floor(n / 2)
/** index in PAGES of the first page of a spread (the viewer walks PAGES one face at a time) */
export const firstFaceOfSpread = (spread: number): number => (spread <= 0 ? 0 : spread >= 9 ? PAGES.length - 1 : spread * 2 - 1)
/** the spread that holds a face of PAGES */
export const spreadOfFace = (face: number): number => (face <= 0 ? 0 : face >= PAGES.length - 1 ? 9 : Math.floor((face + 1) / 2))

export const COPY = {
  title: t('Just for', 'Por amor al'),
  titleAccent: t('fun', 'arte'),
  lede: t(
    'Pages from my Procreate sketchbook. No brief, no client: I drew all of these for the love of it.',
    'Páginas de mi cuaderno de Procreate. Sin encargo y sin cliente: todo esto lo dibujé por gusto.',
  ),
  hintMouse: t('Drag a corner of a page to turn it, or use the arrow keys.', 'Arrastra la esquina de una página para pasarla, o usa las flechas del teclado.'),
  hintTouch: t('Swipe a page to turn it.', 'Desliza una página para pasarla.'),
  boardLabel: t('The sketchbook, open on my desk', 'El cuaderno, abierto sobre mi mesa'),
  bookLabel: t('Procreate sketchbook, seventeen pages', 'Cuaderno de Procreate, diecisiete páginas'),
  stamp: t('Not for work', 'No es trabajo'),
  contentsTitle: t('What is inside', 'Qué hay dentro'),
  contentsIntro: t('Twelve drawings, one to a page. Jump to one, or just keep turning.', 'Doce dibujos, uno por página. Salta a uno, o sigue pasando páginas.'),
  /** aria-label of a contents tab: "Open at page 4: Hills & a tiny house" */
  goTo: (n: number, title: string) => t(`Open at page ${n}: ${title}`, `Abrir por la página ${n}: ${title}`),
  closer: t('Look closer', 'Míralo de cerca'),
  closerHelp: t('Look closer: open this page big, on its own', 'Míralo de cerca: abre esta página en grande, ella sola'),
  closed: t('The sketchbook is closed. Turn the cover.', 'El cuaderno está cerrado. Abre la tapa.'),
  openIt: t('Open the sketchbook', 'Abrir el cuaderno'),
  facts: t('Drawn in Procreate for the love of it. Not work, not a brief.', 'Dibujado en Procreate por amor al arte. Ni trabajo ni encargo.'),
  card: {
    closed: t('Closed', 'Cerrado'),
    end: t('The end', 'Fin'),
    endLine: t('That was the whole book. Turn it back over to start again.', 'Ese era todo el cuaderno. Dale la vuelta para volver a empezar.'),
    pages: (a: number, b: number) => t(`Pages ${a}–${b}`, `Páginas ${a}–${b}`),
    first: t('Whose book this is, and what is in it.', 'De quién es este cuaderno y qué hay dentro.'),
    last: t('Colour tests and the last page.', 'Pruebas de color y la última página.'),
  },
  viewer: {
    label: t('Close-up of a page', 'Una página de cerca'),
    prev: t('Previous page', 'Página anterior'),
    next: t('Next page', 'Página siguiente'),
    back: t('Back to the book', 'Volver al cuaderno'),
    counter: (i: number, n: number) => t(`${i} of ${n}`, `${i} de ${n}`),
    cover: t('The cover', 'La tapa'),
    backCover: t('The back cover', 'La contratapa'),
    page: (n: number) => t(`Page ${n}`, `Página ${n}`),
    pageLine: (n: number) => t(`Page ${n} of the sketchbook.`, `Página ${n} del cuaderno.`),
    bookLine: t('The sketchbook.', 'El cuaderno.'),
  },
}
