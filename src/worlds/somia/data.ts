// Somia world: every file name, size, caption and chapter marker in one place.
// Sources: public/works/somia/web/manifest.json (file, w, h, description) and notes/web-capture.md (copy, palette, translations).
// Nothing here is invented: captions describe what the captures show, hex values are the shop's own theme tokens
// (sage and concrete are sampled from the photography and say so).

import { asset } from '../../lib/asset'
import { IS_ES, t } from '../../lib/lang'

// The shop prints prices on its collection and product pages; this page shows none (ART_DIRECTION 12.1: no prices). The captures
// below were re-saved with every price covered by a light grey bar (public/works/somia/web/masked/, the originals stay in web/).
const MASKED = new Set([
  'home-desktop-fullpage.webp',
  'collection-vincles-desktop-01.webp',
  'collection-vincles-desktop-02.webp',
  'collection-vincles-mobile-01.webp',
  'collection-vincles-mobile-02.webp',
  'collection-vincles-mobile-03.webp',
  'collection-vincles-mobile-04.webp',
  'product-desktop-01.webp',
  'product-desktop-02.webp',
  'product-desktop-hero@2x.webp',
  'product-mobile-01.webp',
  'product-mobile-03.webp',
])

export const cap = (file: string): string => asset(`/works/somia/web/${MASKED.has(file) ? 'masked/' : ''}${file}`)

// ---- the scrolling showcase ------------------------------------------------------------------------------------------

export interface Slice {
  file: string
  /** natural size of the capture */
  w: number
  h: number
  alt: string
}

export interface Chapter {
  id: string
  label: string
  /** scroll offset in the page's own pixels (desktop: 1440 wide, phone: 390 wide) where the section starts */
  at: number
}

/**
 * What the section on show says. The shop's own words are Spanish, so:
 *  - English page: `text` is my English line, `es` the original where it is short and printed (set under it in italics)
 *  - Spanish page: there is nothing to translate. `text` is the shop's phrase itself (`original`, set in italics like every original on
 *    this page) or, where the section prints no phrase, my description of it. Never both: the same sentence is not printed twice.
 */
export interface Caption {
  text: string
  es?: string
  original?: boolean
}

/** a phrase the shop prints: my English translation and the Spanish original */
const quote = (en: string, es: string): Caption => (IS_ES ? { text: es, original: true } : { text: en, es })
/** my description of a section that prints no phrase */
const say = (en: string, es: string): Caption => ({ text: t(en, es) })

export interface Variant {
  slices: Slice[]
  chapters: Chapter[]
  /** the viewport of the page that was captured: what one screen of the mockup shows */
  view: { w: number; h: number }
}

export interface TourPage {
  id: 'home' | 'collection' | 'product'
  label: string
  /** original Spanish name of the page where the shop has one */
  es: string
  /** the real path on somia.store (shown as the address under the page switcher) */
  path: string
  /** the translation card, by chapter id (desktop and phone share the section names) */
  captions: Record<string, Caption>
  desktop: Variant
  mobile: Variant
}

const DESKTOP_VIEW = { w: 1440, h: 900 } as const
const PHONE_VIEW = { w: 390, h: 844 } as const

export const TOUR: TourPage[] = [
  {
    id: 'home',
    label: t('Home', 'Inicio'),
    es: 'Inicio',
    path: '',
    captions: {
      hero: quote('Join sustainable fashion', 'únete a la moda ecológica'),
      tiles: say('Jackets, waistcoats, shirts and blouses, jumpers', 'Chaquetas, chalecos, camisas y blusas, jerséis'),
      film: quote('Discover sustainable clothes', 'descubre las prendas sostenibles'),
      look: quote('Buy your sustainable look', 'compra tu look sostenible'),
      story: quote('Sustainability and elegance in every garment', 'sostenibilidad y elegancia en cada prenda'),
      values: say('Sustainability, quality, proximity, solidarity', 'Sostenibilidad, calidad, proximidad, solidaridad'),
      footer: say('Newsletter, links and payment logos', 'Newsletter, enlaces y logos de pago'),
    },
    desktop: {
      view: DESKTOP_VIEW,
      slices: [
        {
          file: 'home-desktop-fullpage.webp',
          w: 1440,
          h: 8496,
          alt: t('The whole Somia home page as one long screenshot: a hero film with the motto painted on a wall, category tiles, a film of a knitting machine, a shoppable look, the brand story in three steps, four values, questions, the newsletter block with the ring stamp and the footer.', 'La página de inicio de Somia entera, en una sola captura larga: un vídeo de cabecera con el lema pintado en una pared, las categorías, un vídeo de una máquina de tejer, un look que se puede comprar, la historia de la marca en tres pasos, cuatro valores, preguntas, el bloque de newsletter con el sello circular y el pie.'),
        },
      ],
      chapters: [
        { id: 'hero', label: t('Hero', 'Cabecera'), at: 0 },
        { id: 'tiles', label: t('Tiles', 'Categorías'), at: 900 },
        { id: 'film', label: t('Film', 'Vídeo'), at: 2058 },
        { id: 'look', label: 'Look', at: 2832 },
        { id: 'story', label: t('Story', 'Historia'), at: 3868 },
        { id: 'values', label: t('Values', 'Valores'), at: 5868 },
        { id: 'footer', label: t('Footer', 'Pie'), at: 7596 },
      ],
    },
    mobile: {
      view: PHONE_VIEW,
      slices: [
        { file: 'home-mobile-01.webp', w: 780, h: 1688, alt: t('Somia home on a phone: the header, the hero film with the headline "tienda de ropa de mujer sostenible" and an outlined button.', 'La página de inicio de Somia en un móvil: la cabecera, el vídeo principal con el titular "tienda de ropa de mujer sostenible" y un botón con contorno.') },
        { file: 'home-mobile-02.webp', w: 780, h: 1604, alt: t('Home on a phone: two category tiles, jackets and shirts.', 'Inicio en un móvil: dos categorías, chaquetas y camisas.') },
        { file: 'home-mobile-03.webp', w: 780, h: 1596, alt: t('Home on a phone: two category tiles, waistcoats and jumpers.', 'Inicio en un móvil: dos categorías, chalecos y jerséis.') },
        { file: 'home-mobile-04.webp', w: 780, h: 1562, alt: t('Home on a phone: a film of the knitting machine with a link to the sustainable garments.', 'Inicio en un móvil: un vídeo de la máquina de tejer con un enlace a las prendas sostenibles.') },
        { file: 'home-mobile-05.webp', w: 780, h: 1482, alt: t('Home on a phone: "compra tu look sostenible", a shoppable look with hotspots and a black button.', 'Inicio en un móvil: "compra tu look sostenible", un look con puntos de compra y un botón negro.') },
        { file: 'home-mobile-06.webp', w: 780, h: 1960, alt: t('Home on a phone: the story carousel and the first of four value icons.', 'Inicio en un móvil: el carrusel de la historia y el primero de los cuatro iconos de valores.') },
        { file: 'home-mobile-07.webp', w: 780, h: 1974, alt: t('Home on a phone: frequently asked questions, the Instagram handle and the motto running as a marquee.', 'Inicio en un móvil: las preguntas frecuentes, la cuenta de Instagram y el lema pasando en una marquesina.') },
        { file: 'home-mobile-08.webp', w: 780, h: 1978, alt: t('Home on a phone: the newsletter block with the ring stamp, the wordmark and the first footer links.', 'Inicio en un móvil: el bloque de newsletter con el sello circular, el logotipo y los primeros enlaces del pie.') },
        { file: 'home-mobile-09.webp', w: 780, h: 1218, alt: t('Home on a phone: the footer links and the payment logos.', 'Inicio en un móvil: los enlaces del pie y los logos de pago.') },
      ],
      chapters: [
        { id: 'hero', label: t('Hero', 'Cabecera'), at: 0 },
        { id: 'tiles', label: t('Tiles', 'Categorías'), at: 844 },
        { id: 'film', label: t('Film', 'Vídeo'), at: 2444 },
        { id: 'look', label: 'Look', at: 3225 },
        { id: 'story', label: t('Story', 'Historia'), at: 3966 },
        { id: 'values', label: t('Values', 'Valores'), at: 4640 },
        { id: 'footer', label: t('Footer', 'Pie'), at: 5933 },
      ],
    },
  },
  {
    id: 'collection',
    label: t('Collection', 'Colección'),
    es: 'Vincles',
    path: '/collections/vincles',
    captions: {
      grid: say('The Vincles collection, four to a row', 'La colección Vincles, de cuatro en cuatro'),
      more: say('More rows of bags and accessories', 'Más filas de bolsos y accesorios'),
    },
    desktop: {
      view: DESKTOP_VIEW,
      slices: [
        { file: 'collection-vincles-desktop-01.webp', w: 1440, h: 1555, alt: t('The Vincles collection page: breadcrumb, serif title, filter bar and a four-column grid of product cards with NEW badges and colour dots.', 'La página de la colección Vincles: migas de pan, título en serif, barra de filtros y una parrilla de cuatro columnas de tarjetas de producto con etiquetas NEW y puntos de color.') },
        { file: 'collection-vincles-desktop-02.webp', w: 1440, h: 1727, alt: t('The Vincles collection page, further rows of bags and accessories.', 'La página de la colección Vincles, más filas de bolsos y accesorios.') },
      ],
      chapters: [
        { id: 'grid', label: t('Grid', 'Productos'), at: 0 },
        { id: 'more', label: t('More rows', 'Más filas'), at: 1555 },
      ],
    },
    mobile: {
      view: PHONE_VIEW,
      slices: [
        { file: 'collection-vincles-mobile-01.webp', w: 780, h: 1994, alt: t('The Vincles collection on a phone: header, title, filter and the first product cards in two columns.', 'La colección Vincles en un móvil: cabecera, título, filtro y las primeras tarjetas de producto en dos columnas.') },
        { file: 'collection-vincles-mobile-02.webp', w: 780, h: 1590, alt: t('The Vincles collection on a phone: second block of the product grid.', 'La colección Vincles en un móvil: segundo bloque de la parrilla de productos.') },
        { file: 'collection-vincles-mobile-03.webp', w: 780, h: 1492, alt: t('The Vincles collection on a phone: third block of the product grid.', 'La colección Vincles en un móvil: tercer bloque de la parrilla de productos.') },
        { file: 'collection-vincles-mobile-04.webp', w: 780, h: 746, alt: t('The Vincles collection on a phone: fourth block of the product grid.', 'La colección Vincles en un móvil: cuarto bloque de la parrilla de productos.') },
      ],
      chapters: [
        { id: 'grid', label: t('Grid', 'Productos'), at: 0 },
        { id: 'more', label: t('More rows', 'Más filas'), at: 997 },
      ],
    },
  },
  {
    id: 'product',
    label: t('Product', 'Producto'),
    es: 'Producto',
    path: '/products/chaqueta-xivitona-gris',
    captions: {
      gallery: quote('Add to basket', 'añadir a la cesta'),
      related: quote('Related products', 'productos relacionados'),
      reviews: quote('What do our customers think?', '¿qué opinan nuestras clientas?'),
      footer: say('Newsletter and footer', 'Newsletter y pie de página'),
    },
    desktop: {
      view: DESKTOP_VIEW,
      slices: [
        { file: 'product-desktop-01.webp', w: 1440, h: 1970, alt: t('A Somia product page: breadcrumb, a two-column photo gallery, title, a grey bar where the price is printed, description, size and colour pickers, a black add-to-basket button and an accordion.', 'Una página de producto de Somia: migas de pan, una galería de fotos a dos columnas, el título, una barra gris donde va impreso el precio, la descripción, los selectores de talla y color, un botón negro de añadir a la cesta y un acordeón.') },
        { file: 'product-desktop-02.webp', w: 1440, h: 1782, alt: t('The product page continued: the last gallery photo, a carousel of related products and the reviews block.', 'La página de producto, más abajo: la última foto de la galería, un carrusel de productos relacionados y el bloque de opiniones.') },
        { file: 'product-desktop-03.webp', w: 1440, h: 1084, alt: t('The product page continued: the newsletter block with the ring stamp and the footer.', 'La página de producto, más abajo: el bloque de newsletter con el sello circular y el pie.') },
      ],
      chapters: [
        { id: 'gallery', label: t('Gallery', 'Galería'), at: 0 },
        { id: 'related', label: t('Related', 'Relacionados'), at: 2480 },
        { id: 'reviews', label: t('Reviews', 'Opiniones'), at: 3300 },
        { id: 'footer', label: t('Footer', 'Pie'), at: 3936 },
      ],
    },
    mobile: {
      view: PHONE_VIEW,
      slices: [
        { file: 'product-mobile-01.webp', w: 780, h: 1904, alt: t('A product page on a phone: breadcrumb, a swipe gallery with dots and a sticky add-to-basket bar.', 'Una página de producto en un móvil: migas de pan, una galería deslizable con puntos y una barra fija de añadir a la cesta.') },
        { file: 'product-mobile-02.webp', w: 780, h: 1752, alt: t('The product page on a phone: title, description, size and colour pickers, quantity and accordions.', 'La página de producto en un móvil: título, descripción, selectores de talla y color, cantidad y acordeones.') },
        { file: 'product-mobile-03.webp', w: 780, h: 1404, alt: t('The product page on a phone: the last accordion rows and a horizontal carousel of related products.', 'La página de producto en un móvil: las últimas filas del acordeón y un carrusel horizontal de productos relacionados.') },
        { file: 'product-mobile-04.webp', w: 780, h: 1858, alt: t('The product page on a phone: the reviews block, the newsletter block and the start of the footer.', 'La página de producto en un móvil: el bloque de opiniones, el bloque de newsletter y el arranque del pie.') },
        { file: 'product-mobile-05.webp', w: 780, h: 1984, alt: t('The product page on a phone: the footer links and the payment logos.', 'La página de producto en un móvil: los enlaces del pie y los logos de pago.') },
      ],
      chapters: [
        { id: 'gallery', label: t('Gallery', 'Galería'), at: 0 },
        { id: 'related', label: t('Related', 'Relacionados'), at: 1828 },
        { id: 'reviews', label: t('Reviews', 'Opiniones'), at: 2530 },
        { id: 'footer', label: t('Footer', 'Pie'), at: 3607 },
      ],
    },
  },
]

// ---- brand strip ---------------------------------------------------------------------------------------------------------

export interface Swatch {
  id: string
  name: string
  hex: string
  role: string
  /** sampled from the photographs rather than read from the theme's CSS */
  sampled?: boolean
}

export const PALETTE: Swatch[] = [
  { id: 'ink', name: t('Ink', 'Tinta'), hex: '#1C1C1C', role: t('Text and the main button', 'Texto y el botón principal') },
  { id: 'black', name: t('Black', 'Negro'), hex: '#040404', role: t('The wordmark', 'El logotipo') },
  { id: 'paper', name: t('Paper', 'Papel'), hex: '#F5F4F1', role: t('Announcement bar and story band', 'Barra de avisos y banda de la historia') },
  { id: 'grey', name: t('Light grey', 'Gris claro'), hex: '#EFEFEF', role: t('Review and placeholder blocks', 'Bloques de opiniones y de relleno') },
  { id: 'white', name: t('White', 'Blanco'), hex: '#FFFFFF', role: t('Header and pages', 'Cabecera y páginas') },
  { id: 'peri', name: t('Periwinkle', 'Azul lavanda'), hex: '#BFD2E8', role: t('The NEW badge', 'La etiqueta NEW') },
  { id: 'sage', name: t('Sage', 'Salvia'), hex: '#A9AA98', role: t('The painted wall', 'La pared pintada'), sampled: true },
  { id: 'concrete', name: t('Concrete', 'Hormigón'), hex: '#8D8780', role: t('The plaster wall', 'La pared enlucida'), sampled: true },
]

export interface ValueTag {
  id: string
  es: string
  /** my English word for it; '' on the Spanish page (the shop's own word is already there) */
  en: string
  icon: string
  alt: string
  /** the line the shop prints under each icon: my English reading of it, or (Spanish page) the shop's own sentence */
  note: string
}

export const VALUES: ValueTag[] = [
  {
    id: 'sostenibilidad',
    es: 'Sostenibilidad',
    en: t('Sustainability', ''),
    icon: 'brand/icon-sostenibilidad.png',
    alt: t('Line icon of a hanger with recycling arrows', 'Icono de línea de una percha con flechas de reciclaje'),
    note: t('Designed for you with the planet in mind: local production and responsible fashion.', 'Diseñamos para ti, pensando en el planeta: producción local y moda responsable.'),
  },
  {
    id: 'calidad',
    es: 'Calidad',
    en: t('Quality', ''),
    icon: 'brand/icon-calidad.png',
    alt: t('Line icon of three buttons', 'Icono de línea de tres botones'),
    note: t('Every garment is made to last, with first-rate materials and careful finishes.', 'Cada prenda está diseñada para durar, con materiales de primera y acabados que garantizan estilo en tu día a día.'),
  },
  {
    id: 'proximidad',
    es: 'Proximidad',
    en: t('Proximity', ''),
    icon: 'brand/icon-proximidad.png',
    alt: t('Line icon of a needle, a thread and a leaf', 'Icono de línea de una aguja, un hilo y una hoja'),
    note: t('Everything is made in nearby workshops and factories.', 'Todos nuestros artículos están elaborados en talleres y fábricas de proximidad.'),
  },
  {
    id: 'solidaridad',
    es: 'Solidaridad',
    en: t('Solidarity', ''),
    icon: 'brand/icon-solidaridad.png',
    alt: t('Line icon of two hands', 'Icono de línea de dos manos'),
    note: t('Much of the collection is made in social-inclusion workshops.', 'Gran parte de nuestra colección está elaborada en talleres de inserción social.'),
  },
]

export const BRAND = {
  wordmarkDark: cap('brand/logo-somia-dark.png'),
  wordmarkWhite: cap('brand/logo-somia-white.png'),
  ring: cap('brand/letra-somia.png'),
  ribbon: cap('brand/sello-somia.png'),
  favicon: cap('brand/favicon-somia.png'),
} as const

// ---- framed pictures -------------------------------------------------------------------------------------------------------

export interface Framed {
  id: string
  file: string
  w: number
  h: number
  /** short title under the frame (mine) */
  title: string
  /** the Spanish original visible in the picture, when there is one */
  es?: string
  /** its English translation (not for place names or collection names); undefined on the Spanish page */
  tr?: string
  /** one line for the lightbox (mine) */
  note: string
  alt: string
  frame: 'black' | 'white' | 'sage'
  /** the part of the capture the wall shows, as fractions of the source (the lightbox always shows the whole picture); ratio = the picture box, width / height */
  crop: { x: number; y: number; w: number; h: number; ratio: number }
}

export const FRAMED: Framed[] = [
  {
    id: 'hero',
    file: 'home-desktop-hero@2x.webp',
    w: 2880,
    h: 1800,
    title: t('Home, first screen', 'Inicio, primera pantalla'),
    es: 'tienda de ropa de mujer sostenible',
    tr: IS_ES ? undefined : 'sustainable women’s clothing shop',
    note: t('A campaign film behind a centred headline and an outlined button, with the motto painted on the wall.', 'Un vídeo de campaña detrás de un titular centrado y un botón con contorno, con el lema pintado en la pared.'),
    alt: t('The Somia home page, first screen: two women leaning on a concrete and a sage wall, the headline "tienda de ropa de mujer sostenible", an outlined button and the motto "visto como pienso" lettered in chalk.', 'La página de inicio de Somia, primera pantalla: dos mujeres apoyadas en una pared de hormigón y otra color salvia, el titular "tienda de ropa de mujer sostenible", un botón con contorno y el lema "visto como pienso" rotulado con tiza.'),
    frame: 'black',
    crop: { x: 0, y: 0, w: 1, h: 1, ratio: 1.6 },
  },
  {
    id: 'product',
    file: 'product-desktop-hero@2x.webp',
    w: 2880,
    h: 1800,
    title: t('Product page', 'Producto'),
    note: t('A two-column photo gallery on the left; title, size and colour pickers and a black button on the right.', 'Una galería de fotos a dos columnas a la izquierda; título, selectores de talla y color y un botón negro a la derecha.'),
    alt: t('A Somia product page: a two-column gallery of photographs on the left, and on the right the title, a grey bar over the price, size and colour pickers and a black add-to-basket button.', 'Una página de producto de Somia: a la izquierda, una galería de fotografías a dos columnas; a la derecha, el título, una barra gris sobre el precio, los selectores de talla y color y un botón negro de añadir a la cesta.'),
    frame: 'white',
    crop: { x: 0.598, y: 0.17, w: 0.3735, h: 0.83, ratio: 0.72 },
  },
  {
    id: 'menu',
    file: 'menu-mujer-desktop.webp',
    w: 1440,
    h: 900,
    title: t('Mega menu', 'Megamenú'),
    es: 'Mujer',
    tr: IS_ES ? undefined : 'Women',
    note: t('Hover the navigation and a white panel opens with the sub-categories and two campaign photographs.', 'Pasa el ratón por la navegación y se abre un panel blanco con las subcategorías y dos fotos de campaña.'),
    alt: t('The Mujer mega menu open over the home hero: a white panel with a list of sub-categories and two campaign photographs.', 'El megamenú Mujer abierto sobre la cabecera de inicio: un panel blanco con una lista de subcategorías y dos fotografías de campaña.'),
    frame: 'sage',
    crop: { x: 0.15, y: 0.12, w: 0.55, h: 0.6, ratio: 1.5 },
  },
  {
    id: 'collection',
    file: 'collection-vincles-desktop-hero@2x.webp',
    w: 2880,
    h: 1800,
    title: t('Collection page', 'Colección'),
    es: 'Vincles',
    note: t('Breadcrumb, a serif title, a filter bar and a four-column grid with NEW badges and colour dots.', 'Migas de pan, un título en serif, una barra de filtros y una parrilla de cuatro columnas con etiquetas NEW y puntos de color.'),
    alt: t('The Vincles collection page: breadcrumb, a serif title, a filter bar and the start of a four-column product grid with NEW badges.', 'La página de la colección Vincles: migas de pan, un título en serif, una barra de filtros y el arranque de una parrilla de productos de cuatro columnas con etiquetas NEW.'),
    frame: 'black',
    crop: { x: 0.02, y: 0.42, w: 0.56, h: 0.58, ratio: 1.5 },
  },
  {
    id: 'materials',
    file: 'materials-desktop-02.webp',
    w: 1440,
    h: 900,
    title: t('Materials', 'Materiales'),
    es: 'Algodón 100%',
    tr: IS_ES ? undefined : '100% cotton',
    note: t('A scroll story: a round fabric swatch and a single line about each of ten materials.', 'Una historia que avanza con el scroll: una muestra redonda de tejido y una sola línea sobre cada uno de los diez materiales.'),
    alt: t('The Materiales page: a round photograph of a twisted brown fabric on white, next to the title "Algodón 100%" and a short description.', 'La página Materiales: una fotografía redonda de un tejido marrón retorcido sobre blanco, junto al título "Algodón 100%" y una descripción breve.'),
    frame: 'white',
    crop: { x: 0.1, y: 0.1, w: 0.74, h: 0.789, ratio: 1.5 },
  },
  {
    id: 'editorial',
    file: 'editorial-cap-de-creus-desktop-hero@2x.webp',
    w: 2880,
    h: 1800,
    title: t('Editorial lookbook', 'Lookbook editorial'),
    es: 'Cap de Creus 2026',
    note: t('A full-bleed photograph on the Catalan coast with a small white title card.', 'Una fotografía a sangre en la costa catalana con una pequeña tarjeta blanca de título.'),
    alt: t('The Cap de Creus 2026 editorial: a woman in a cream suit sitting by the sea under a blue sky, with a small white title card.', 'El editorial Cap de Creus 2026: una mujer con un traje color crema sentada junto al mar bajo un cielo azul, con una pequeña tarjeta blanca de título.'),
    frame: 'black',
    crop: { x: 0, y: 0.04, w: 1, h: 0.92, ratio: 1.6 },
  },
  {
    id: 'story',
    file: 'home-desktop-05.webp',
    w: 1440,
    h: 900,
    title: t('Story scene', 'Escena de la historia'),
    es: 'ropa sostenible y ecológica para vivir con estilo y consciencia',
    tr: IS_ES ? undefined : 'sustainable, ecological clothes to live with style and awareness',
    note: t('A sticky scroll story: workshop photographs collaged next to the text, with the ring stamp on top.', 'Una historia fija que avanza con el scroll: fotos del taller en collage junto al texto, con el sello circular encima.'),
    alt: t('A scene of the home page story: the headline "ropa sostenible y ecológica para vivir con estilo y consciencia", a black button and a collage of workshop photographs with the ring stamp.', 'Una escena de la historia de la página de inicio: el titular "ropa sostenible y ecológica para vivir con estilo y consciencia", un botón negro y un collage de fotografías del taller con el sello circular.'),
    frame: 'sage',
    crop: { x: 0.5, y: 0.05, w: 0.38, h: 0.895, ratio: 0.68 },
  },
  {
    id: 'cart',
    file: 'cart-desktop-01.webp',
    w: 1440,
    h: 900,
    title: t('The empty basket', 'La cesta vacía'),
    es: 'Tu compra apoya la inserción laboral de mujeres en Barcelona.',
    tr: IS_ES ? undefined : 'Your purchase supports the job placement of women in Barcelona.',
    note: t('The basket drawer slides over the page: an empty basket, a few short reassurances and the motto at the bottom.', 'El cajón de la cesta se desliza sobre la página: una cesta vacía, unas pocas frases de confianza y el lema al final.'),
    alt: t('The empty basket drawer sliding over a dimmed page, with a line of trust messages and a green line about supporting the job placement of women in Barcelona.', 'El cajón de la cesta vacía deslizándose sobre una página oscurecida, con una línea de mensajes de confianza y una línea en verde sobre el apoyo a la inserción laboral de mujeres en Barcelona.'),
    frame: 'white',
    crop: { x: 0.73, y: 0.02, w: 0.27, h: 0.635, ratio: 0.68 },
  },
]

// ---- the chalk lettering -------------------------------------------------------------------------------------------------

export const MOTTO = {
  es: 'visto como pienso',
  en: 'dressed as I think',
} as const
