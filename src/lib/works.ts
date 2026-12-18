// The cabinet's registry: one entry per folder, in Pau's order. Copy here is final (see docs/ART_DIRECTION.md §12 for the honesty rules).
// Empty `years` / `tools` mean "not known": the UI hides those cells instead of inventing values.
// Two languages (docs/I18N.md): every text field is t(english, spanish); slugs, groups and categories are identifiers and never change.

import { IS_ES, t } from './lang'

export type Category = 'editorial' | 'branding' | 'web' | 'illustration' | 'print'
export type Group = 'Published work' | 'First steps' | 'Concept'

export interface WorkLink {
  label: string
  href: string
}

export interface WorkMeta {
  slug: string
  /** 1..10, Pau's order */
  n: number
  title: string
  kind: string
  /** '' when unknown */
  years: string
  group: Group
  /** first = primary (shown on the card tab) */
  categories: Category[]
  roles: string[]
  /** only what is verified or openly disclosed; [] when unknown */
  tools: string[]
  blurb: string
  /** folder colour + the text colour that sits on it (docs/ART_DIRECTION.md §2) */
  color: string
  ink: string
  accent?: string
  /** 4:5 card art and an optional transparent cut-out that pops out of the folder */
  thumb: string
  peek?: string
  links?: WorkLink[]
  /** adds the CONCEPT stamp and the concept line */
  concept?: boolean
  /** extra words the catalog search should match (synonyms, not claims) */
  keywords: string[]
}

export const CATEGORIES: Category[] = ['editorial', 'branding', 'web', 'illustration', 'print']

export const CATEGORY_LABEL: Record<Category, string> = {
  editorial: 'Editorial',
  branding: 'Branding',
  web: 'Web',
  illustration: t('Illustration', 'Ilustración'),
  print: t('Print', 'Impreso'),
}

/** `group` is an identifier (filters and search compare it): this is the word the visitor reads */
export const GROUP_LABEL: Record<Group, string> = {
  'Published work': t('Published work', 'Trabajo publicado'),
  'First steps': t('First steps', 'Primeros pasos'),
  Concept: t('Concept', 'Concepto'),
}

export const CONCEPT_LINE = t('Concept project, art-directed by Pau.', 'Proyecto conceptual, con dirección de arte de Pau.')

/** search synonyms: a Spanish visitor may type either language, an English one only needs English */
const kw = (en: string[], es: string[]): string[] => (IS_ES ? [...es, ...en] : en)

export const WORKS: WorkMeta[] = [
  {
    slug: 'contract',
    n: 1,
    title: 'Proyecto Contract',
    kind: t('Trade magazine', 'Revista profesional'),
    years: '2022–2024',
    group: 'Published work',
    categories: ['editorial', 'print'],
    roles: t(['Editorial director', 'Editorial team', 'Texts'], ['Director editorial', 'Redacción', 'Textos']),
    tools: [],
    blurb: t(
      'A trade magazine on commercial interiors, hotels and offices. I was editorial director at its publisher; my name is in the masthead and my byline is on six features.',
      'Una revista profesional sobre interiorismo comercial, hoteles y oficinas. Fui director editorial en la empresa que la publica; mi nombre sale en la mancheta y firmo seis reportajes.',
    ),
    color: '#FF4B2B',
    ink: '#17101B',
    thumb: '/works/contract/thumb.webp',
    peek: '/works/contract/peek.webp',
    links: [{ label: 'proyectocontract.es', href: 'https://www.proyectocontract.es/' }],
    keywords: kw(['magazine', 'print', 'editorial', 'interiors', 'hotel', 'issue', 'masthead', 'casual magazines'], ['revista', 'impreso', 'interiorismo', 'número', 'mancheta', 'reportaje']),
  },
  {
    slug: 'plana',
    n: 2,
    title: 'Plana Digital',
    kind: t('Brand identity & website', 'Identidad de marca y web'),
    years: '2026',
    group: 'Published work',
    categories: ['branding', 'web'],
    roles: t(['Brand identity', 'Logo', 'Brand manual', 'Web design'], ['Identidad de marca', 'Logo', 'Manual de marca', 'Diseño web']),
    tools: [],
    blurb: t(
      'My new web studio in Cardedeu: a sunrise-over-a-browser identity, a full brand manual and the website that promises sites ready in 72 hours.',
      'Mi nuevo estudio web en Cardedeu: una identidad con un amanecer sobre un navegador, un manual de marca completo y la web que promete sitios listos en 72 horas.',
    ),
    color: '#1F5C46',
    ink: '#FFF2DA',
    thumb: '/works/plana/thumb.webp',
    peek: '/works/plana/peek.webp',
    links: [{ label: 'planadigital.cat', href: 'https://planadigital.cat/' }],
    keywords: kw(['logo', 'brand manual', 'website', 'web design', 'identity', 'studio', 'sunrise', 'cardedeu'], ['manual de marca', 'página web', 'diseño web', 'identidad', 'marca', 'estudio', 'amanecer']),
  },
  {
    slug: 'fortyfour-lab',
    n: 3,
    title: '44 Lab',
    kind: t('Custom rugs & a hand-drawn devil', 'Alfombras a medida y un diablo dibujado a mano'),
    years: '2023',
    group: 'Published work',
    categories: ['branding', 'illustration'],
    roles: t(['Logo & mascot', 'Custom rugs'], ['Logo y mascota', 'Alfombras a medida']),
    tools: t(['Hand-drawn'], ['Dibujo a mano']),
    blurb: t(
      'Custom handtufted rugs made to order, with a mischievous devil I drew by hand as the logo. Thirteen posts from spring 2023.',
      'Alfombras a medida hechas a mano con tufting, con un diablillo travieso que dibujé a mano como logo. Trece publicaciones de la primavera de 2023.',
    ),
    color: '#FFB81C',
    ink: '#17101B',
    thumb: '/works/fortyfour-lab/thumb.webp',
    peek: '/works/fortyfour-lab/peek.webp',
    links: [{ label: '@fortyfour.lab', href: 'https://www.instagram.com/fortyfour.lab/' }],
    keywords: kw(['rug', 'rugs', 'tufting', 'logo', 'mascot', 'devil', 'instagram', 'handmade', 'custom'], ['alfombra', 'alfombras', 'mascota', 'diablo', 'hecho a mano', 'a medida']),
  },
  {
    slug: 'spelled-guilty',
    n: 4,
    title: 'Spelled Guilty',
    kind: t('Book: 80 word-search whodunits', 'Libro: 80 misterios en sopa de letras'),
    years: '2026',
    group: 'Published work',
    categories: ['editorial', 'illustration'],
    roles: t(['Author', 'Art direction', 'Publishing'], ['Autor', 'Dirección de arte', 'Publicación']),
    tools: t(['Custom book engine'], ['Motor de libros propio']),
    blurb: t(
      'A murder-mystery word-search book: written, art-directed and published by me. 80 cases, 214 pages, on Amazon.',
      'Un libro de sopas de letras con asesinatos por resolver. Lo escribí, dirigí el arte y lo publiqué yo. 80 casos, 214 páginas, en Amazon.',
    ),
    color: '#8A1B3D',
    ink: '#FFF2DA',
    thumb: '/works/spelled-guilty/thumb.webp',
    peek: '/works/spelled-guilty/peek.webp',
    links: [{ label: t('Spelled Guilty on Amazon', 'Spelled Guilty en Amazon'), href: 'https://www.amazon.com/dp/B0HNKTP74L' }],
    keywords: kw(['book', 'cover', 'mystery', 'whodunit', 'puzzle', 'word search', 'amazon', 'publishing', 'kdp'], ['libro', 'portada', 'misterio', 'sopa de letras', 'pasatiempos', 'publicación']),
  },
  {
    slug: 'space-monkey',
    n: 5,
    title: 'Space Monkey',
    kind: t('Escape-room posters', 'Carteles para un escape room'),
    years: '2013',
    group: 'First steps',
    categories: ['illustration', 'print'],
    roles: t(['Poster design', 'Illustration'], ['Diseño de carteles', 'Ilustración']),
    tools: ['Photoshop'],
    blurb: t(
      'Two character posters, Tyler and Smith, for an escape room in Granollers. My very first project, at 13.',
      'Dos carteles de personaje, Tyler y Smith, para un escape room de Granollers. Mi primer proyecto, a los 13 años.',
    ),
    color: '#5B3DF5',
    ink: '#FFF2DA',
    thumb: '/works/space-monkey/thumb.webp',
    peek: '/works/space-monkey/peek.webp',
    links: [],
    keywords: kw(['poster', 'posters', 'escape room', 'granollers', 'first project', 'space', 'astronaut', 'character'], ['cartel', 'carteles', 'primer proyecto', 'espacio', 'astronauta', 'personaje']),
  },
  {
    slug: 'procreate',
    n: 6,
    title: t('Procreate Sketchbook', 'Cuaderno de Procreate'),
    kind: t('Drawings for fun, no brief', 'Dibujos por gusto, sin encargo'),
    years: '',
    group: 'First steps',
    categories: ['illustration'],
    roles: t(['Drawing'], ['Dibujo']),
    tools: ['Procreate'],
    blurb: t(
      'A small sketchbook of drawings I made in Procreate for the love of it: places, faces, colour and lots of tiny hatched lines. No brief, no client.',
      'Un pequeño cuaderno de dibujos que hice en Procreate por puro gusto: lugares, caras, color y un montón de rayitas diminutas. Sin encargo y sin cliente.',
    ),
    color: '#FF8FC1',
    ink: '#17101B',
    thumb: '/works/procreate/thumb.webp',
    peek: '/works/procreate/peek.webp',
    links: [],
    keywords: kw(['portrait', 'faces', 'drawing', 'sketchbook', 'hatching', 'landscape', 'houses', 'ipad', 'for fun', 'hobby'], ['retrato', 'caras', 'dibujo', 'dibujos', 'cuaderno', 'bocetos', 'paisaje', 'casas', 'por gusto', 'afición']),
  },
  {
    slug: 'somia',
    n: 7,
    title: 'Somia',
    kind: t('Brand identity & online store', 'Identidad de marca y tienda online'),
    years: '',
    group: 'Published work',
    categories: ['branding', 'web'],
    roles: t(['Brand identity', 'Logo', 'Web layout'], ['Identidad de marca', 'Logo', 'Maquetación web']),
    tools: [],
    blurb: t('Brand identity, logo and web layout for a sustainable-fashion online store.', 'Identidad de marca, logo y maquetación web para una tienda online de moda sostenible.'),
    color: '#0F9AA8',
    ink: '#17101B',
    thumb: '/works/somia/thumb.webp',
    peek: '/works/somia/peek.webp',
    links: [{ label: 'somia.store', href: 'https://somia.store/' }],
    keywords: kw(['shop', 'store', 'fashion', 'ecommerce', 'logo', 'website', 'web design', 'shopify', 'sustainable'], ['tienda', 'moda', 'sostenible', 'página web', 'diseño web', 'marca']),
  },
  {
    slug: 'concept-brand',
    n: 8,
    title: 'Gotet',
    kind: t('Concept: a vermuteria identity', 'Concepto: la identidad de una vermutería'),
    years: '2026',
    group: 'Concept',
    categories: ['branding', 'illustration'],
    roles: t(['Art direction', 'Logo & lettering', 'Mascots', 'Packaging & posters'], ['Dirección de arte', 'Logo y lettering', 'Mascotas', 'Packaging y carteles']),
    tools: [],
    blurb: t(
      'A fictional neighbourhood vermuteria in Cardedeu: hand-lettered logo, four mascots, pattern, mockups and posters on one brand board.',
      'Una vermutería de barrio ficticia en Cardedeu: logo rotulado a mano, cuatro mascotas, patrón, mockups y carteles en un solo tablero de marca.',
    ),
    color: '#86A22F',
    ink: '#17101B',
    thumb: '/works/concept-brand/thumb.webp',
    peek: '/works/concept-brand/peek.webp',
    links: [],
    concept: true,
    keywords: kw(['logo', 'brand board', 'mascot', 'packaging', 'poster', 'pattern', 'bar', 'vermouth', 'vermut', 'concept'], ['tablero de marca', 'mascota', 'cartel', 'patrón', 'vermutería', 'vermú', 'concepto', 'marca']),
  },
  {
    slug: 'concept-portfolio',
    n: 9,
    title: t('A Portfolio for a Client', 'Un portfolio para una clienta'),
    kind: t('Concept: a portfolio deck', 'Concepto: una presentación de portfolio'),
    years: '2026',
    group: 'Concept',
    categories: ['editorial', 'illustration'],
    roles: t(['Art direction', 'Presentation design', 'Illustration'], ['Dirección de arte', 'Diseño de presentación', 'Ilustración']),
    tools: [],
    blurb: t(
      'A fictional client’s portfolio deck in five slides: hand-drawn, warm and easy to say yes to.',
      'El portfolio de una clienta ficticia en cinco diapositivas: dibujado a mano, cálido y de los que cuesta decir que no.',
    ),
    color: '#FBE79A',
    ink: '#17101B',
    thumb: '/works/concept-portfolio/thumb.webp',
    peek: '/works/concept-portfolio/peek.webp',
    links: [],
    concept: true,
    keywords: kw(['portfolio', 'presentation', 'slides', 'deck', 'client', 'pitch', 'concept'], ['presentación', 'diapositivas', 'clienta', 'cliente', 'concepto']),
  },
  {
    slug: 'illustration',
    n: 10,
    title: t('Sticker Sheet', 'Hoja de pegatinas'),
    kind: t('Concept: an illustration showcase', 'Concepto: una muestra de ilustración'),
    years: '2026',
    group: 'Concept',
    categories: ['illustration'],
    roles: t(['Illustration', 'Character design'], ['Ilustración', 'Diseño de personajes']),
    tools: [],
    blurb: t('Nine doodle characters on one sticker sheet: a showcase of my illustration style.', 'Nueve personajes garabateados en una hoja de pegatinas: una muestra de mi estilo de ilustración.'),
    color: '#B79CFF',
    ink: '#17101B',
    thumb: '/works/illustration/thumb.webp',
    peek: '/works/illustration/peek.webp',
    links: [],
    concept: true,
    keywords: kw(['stickers', 'doodle', 'characters', 'illustration', 'style', 'concept'], ['pegatinas', 'garabatos', 'personajes', 'ilustración', 'estilo', 'concepto']),
  },
]

export const workBySlug = (slug: string): WorkMeta | undefined => WORKS.find((w) => w.slug === slug)

export const byCategory = (cat: Category | 'all'): WorkMeta[] =>
  cat === 'all' ? WORKS : WORKS.filter((w) => w.categories.includes(cat))

const indexOf = (slug: string) => Math.max(0, WORKS.findIndex((w) => w.slug === slug))

export const nextOf = (slug: string): WorkMeta => WORKS[(indexOf(slug) + 1) % WORKS.length]

export const prevOf = (slug: string): WorkMeta => WORKS[(indexOf(slug) - 1 + WORKS.length) % WORKS.length]

export const categoryCounts = (): Record<Category | 'all', number> => ({
  all: WORKS.length,
  editorial: byCategory('editorial').length,
  branding: byCategory('branding').length,
  web: byCategory('web').length,
  illustration: byCategory('illustration').length,
  print: byCategory('print').length,
})
