// Strings of the Catalog sheet that are not in src/lib/copy.ts (those come from CATALOG there). English and Spanish side by side
// (t(), docs/I18N.md), typographic quotes.
// Kept in one place so the lead can fold them into copy.ts later. Nothing here is a claim about Pau that docs/ART_DIRECTION.md
// does not already support: the hand-written captions only name what the project's own thumbnail shows.

import { t } from '@/lib/lang'
import type { Group } from '@/lib/works'

export type GroupFilter = 'all' | Group

/** the three groups, in the order of their tabs (identifiers: the labels are GROUP_LABEL in src/lib/works.ts) */
export const GROUPS: readonly Group[] = ['Published work', 'First steps', 'Concept']

export const CAT_UI = {
  /** typed under the filter tabs and spoken by the polite live region */
  count: (n: number, total: number): string => t(`${n} of ${total} folders`, `${n} de ${total} carpetas`),
  /** accessible name of the group filter */
  filterLabel: t('Filter the catalog by group', 'Filtrar el catálogo por grupo'),
  all: t('All', 'Todo'),
  clear: t('Clear', 'Borrar'),
  clearLabel: t('Clear the search and the filter', 'Borrar la búsqueda y el filtro'),
  /** the word before the three example searches on the index card */
  try: t('Try', 'Prueba'),
  examples: t<readonly string[]>(['poster', 'magazine', 'logo'], ['cartel', 'libro', 'logo']),
  exampleLabel: (word: string): string => t(`Search for ${word}`, `Buscar ${word}`),
  /** the drawer index of ten colour spines above the stack */
  spinesLabel: t('Jump to a folder', 'Ir a una carpeta'),
  spineLabel: (n: number, title: string): string => `${t('Folder', 'Carpeta')} ${String(n).padStart(2, '0')}, ${title}`,
  /** the flag on the index card's writing box */
  typeHere: t('type here', 'escribe aquí'),
  /** hand-written note on the arrow that points at the first folder */
  note: t('ten folders, ten typefaces', 'cada carpeta, su tipografía'),
  /** slate cell labels in the open band */
  slate: { role: t('Role', 'Rol'), tools: t('Tools', 'Herramientas'), group: t('Group', 'Grupo') },
  /** typed in the open band: the label of the categories, and of the contents slip */
  filedUnder: t('Filed under', 'Archivado en'),
  inside: t('Inside the folder', 'Dentro de la carpeta'),
  /** the hint a closed band prints when the search matched something its face does not show, by field */
  found: {
    keywords: t('Found in keywords:', 'Está en las palabras clave:'),
    categories: t('Found in categories:', 'Está en las categorías:'),
    roles: t('Found in roles:', 'Está en los roles:'),
    tools: t('Found in tools:', 'Está en las herramientas:'),
    blurb: t('Found in the notes:', 'Está en las notas:'),
    inside: t('Found inside:', 'Está dentro:'),
  },
  /** live region, after the visitor stops typing */
  announce: (n: number, total: number, query: string): string =>
    query
      ? t(`${n} of ${total} folders match “${query}”.`, `${n} de ${total} carpetas coinciden con “${query}”.`)
      : t(`${n} of ${total} folders.`, `${n} de ${total} carpetas.`),
  /** read after a thin band's title: it is still a folder you can open, it just does not match */
  noMatch: t('No match for this search', 'No coincide con esta búsqueda'),
  /** between the two years of a range when it is read aloud: “2022 to 2024” */
  yearsTo: t('to', 'a'),
} as const

/** What each thumbnail shows, in the hand font under the taped print (taken from the registry blurbs and docs/api/card-art.md). */
export const PRINT_CAPTION: Record<string, string> = {
  contract: t('the issue', 'el número'),
  plana: t('the sunrise', 'el amanecer'),
  'fortyfour-lab': t('the devil', 'el diablo'),
  'spelled-guilty': t('case 01', 'caso 01'),
  'space-monkey': 'tyler & smith',
  procreate: t('the sketchbook', 'el cuaderno'),
  somia: t('bag and tag', 'bolso y etiqueta'),
  'concept-brand': t('the cast', 'el reparto'),
  'concept-portfolio': t('the deck', 'la presentación'),
  illustration: t('a few of the nine', 'unas cuantas de las nueve'),
}

/** alt text of the thumbnails (descriptive; each one says what the shipped thumb.webp really shows) */
export const PRINT_ALT: Record<string, string> = {
  contract: t(
    'Opening page of a feature in Proyecto Contract: a blue flagship store under the headline Retail hipnótico, beside a rust OPEN SPACE tab.',
    'Página de apertura de un reportaje de Proyecto Contract: una tienda insignia azul bajo el titular Retail hipnótico, junto a una pestaña OPEN SPACE de color óxido.',
  ),
  plana: t(
    'Plana Digital identity: the sunrise-over-a-browser symbol, the round 72 h seal and a sample social post.',
    'Identidad de Plana Digital: el símbolo del amanecer sobre un navegador, el sello redondo de 72 h y una publicación de ejemplo para redes.',
  ),
  'fortyfour-lab': t(
    'Close-up of a hand-tufted rug in pink, lilac and mint, with the 44 Lab logo and its hand-drawn devil.',
    'Primer plano de una alfombra hecha a mano con tufting en rosa, lila y menta, con el logo de 44 Lab y su diablo dibujado a mano.',
  ),
  'spelled-guilty': t(
    'The Spelled Guilty paperback on a kraft table beside an open case file and word search.',
    'El libro Spelled Guilty, en tapa blanda, sobre una mesa de papel kraft junto a un expediente abierto y una sopa de letras.',
  ),
  'space-monkey': t(
    'The TYLER and SMITH escape-room posters pinned side by side, with the monkey-astronaut patch.',
    'Los carteles TYLER y SMITH del escape room clavados uno al lado del otro, con el parche del mono astronauta.',
  ),
  procreate: t(
    'A page of a battered sketchbook with a hills drawing glued in, on a green cutting mat with a pencil and an eraser.',
    'Una página de un cuaderno de bocetos gastado con un dibujo de colinas pegado, sobre una base de corte verde con un lápiz y una goma.',
  ),
  somia: t(
    'A red and blue woollen handbag carrying the Somia tag, under the Somia wordmark.',
    'Un bolso de lana rojo y azul con la etiqueta de Somia, bajo el logotipo de Somia.',
  ),
  'concept-brand': t(
    'Part of the Gotet logo, a red g and an olive o, above three mascots (a glass, an olive in a red cap and a blue soda siphon) on a pink pattern.',
    'Parte del logo de Gotet, una g roja y una o verde oliva, sobre tres mascotas (un vaso, una aceituna con gorra roja y un sifón azul) encima de un patrón rosa.',
  ),
  'concept-portfolio': t(
    'Three slides of a fictional portfolio deck, fanned out: the FOLEY PORTFOLIO cover with a furry boom microphone, a project page and an About page.',
    'Tres diapositivas de un portfolio ficticio, abiertas en abanico: la portada FOLEY PORTFOLIO con un micrófono de pértiga peludo, una página de proyecto y una página About.',
  ),
  illustration: t(
    'Four die-cut doodle stickers: a film-crew character with a camera, a figure with a boombox, a clapperboard operator and someone carrying a big plant.',
    'Cuatro pegatinas troqueladas de garabatos: un personaje de rodaje con una cámara, una figura con un radiocasete, alguien con una claqueta y otro que carga una planta enorme.',
  ),
}
