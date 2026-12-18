// Every visible string of the Contract world ("Press Proof"), English and Spanish side by side (docs/I18N.md). First person where it is me talking.
// The magazine is Spanish: its headlines, section names and masthead words are the work and are never translated. The English page
// glosses a few of them ("Redacción, the editorial team"); the Spanish page prints the original once and drops the gloss.
// Honesty rules (docs/ART_DIRECTION.md 12.1): I am the editorial director of the publisher, I am in the masthead under
// Redacción, I wrote six Open Space features. Nothing here says or implies that I laid out the issue or any page: the captions
// describe what the layouts do, as observation. No third-party personal data.

import { t } from '../../lib/lang'

export const CREDIT_LINE = t(
  'Pages © Casual Magazines and the credited photographers, shown as a portfolio sample.',
  'Páginas © Casual Magazines y los fotógrafos acreditados, mostradas como muestra de portfolio.',
)

export const BOOK_LABEL = t(
  'Proyecto Contract, Hotel Design 18, with Proyecto Contract 223 bound in',
  'Proyecto Contract, Hotel Design 18, con Proyecto Contract 223 encuadernado dentro',
)

export const SLUG = {
  title: 'Proyecto Contract',
  issue: 'Hotel Design 18 + 223',
  year: '2026',
}

export const NOTES = {
  title: t('Press notes', 'Notas de prensa'),
  p1: t(
    'A Spanish magazine on interior design for commercial spaces, hospitality and offices, published by Casual Magazines. This issue is Hotel Design 18 with Proyecto Contract 223 bound inside: two magazines, 230 pages, 2026.',
    'Una revista española de interiorismo para espacios comerciales, hostelería y oficinas, editada por Casual Magazines. Este número es Hotel Design 18 con Proyecto Contract 223 encuadernado dentro: dos revistas, 230 páginas, 2026.',
  ),
  p2: t(
    'I was editorial director at Casual Magazines from May 2022 to November 2024. My name is in the masthead under Redacción, the editorial team, and I wrote six Open Space features: they’re the slips on the table.',
    'Fui director editorial de Casual Magazines de mayo de 2022 a noviembre de 2024. Mi nombre está en la mancheta, bajo Redacción, y escribí seis reportajes de Open Space: son los recortes que hay sobre la mesa.',
  ),
  p3: t(
    'You’re turning the issue as published: 30 of its 230 pages, with a note under the book on what each layout does.',
    'Estás hojeando el número tal como se publicó: 30 de sus 230 páginas, con una nota bajo el ejemplar sobre lo que hace cada maquetación.',
  ),
}

export const FIND = {
  label: t('Find my name', 'Busca mi nombre'),
  /** the same tab in the phone's deck, between Back and Next: one line of room */
  labelShort: t('Find my name', 'Búscame'),
  /** read out after the circle is drawn on page 4 */
  done: t(
    'Circled on page 4: Pau Monfort, first name under Redacción, the editorial team.',
    'Rodeado en la página 4: Pau Monfort, el primer nombre bajo Redacción.',
  ),
  /** handwritten beside the masthead crop */
  note: t('that’s me', 'ese soy yo'),
  noteAgain: t('me again', 'otra vez yo'),
}

export const EVIDENCE = {
  title: t('Where I’m in the issue', 'Dónde aparezco en el número'),
  masthead: t('Masthead, page 4', 'Mancheta, página 4'),
  mastheadAlt: t(
    'Detail of the masthead on page 4: the heading Redacción and, under it, the first name, Pau Monfort, followed by three colleagues.',
    'Detalle de la mancheta de la página 4: el encabezado Redacción y, debajo, el primer nombre, Pau Monfort, seguido de tres compañeros.',
  ),
  slipsTitle: t('My byline, six times', 'Mi firma, seis veces'),
  /** the English line glosses the Spanish word; the Spanish one has nothing to explain */
  slipsHint: t('Textos means “words by”. Pick one.', 'Tal como se imprimieron. Elige una.'),
  notInBook: t('Not in the 30 pages of this book', 'No está entre las 30 páginas de este ejemplar'),
  inBook: t('Turns the book to this spread', 'Lleva el ejemplar a esta doble página'),
  here: t('On show in the book now', 'A la vista ahora en el ejemplar'),
  /** under the enlarged credit line of a feature whose page is one of the 30 */
  inBookShort: t('In the book', 'En el ejemplar'),
  /** alt of the enlarged credit line */
  bylineAlt: (page: number): string =>
    t(`Credit line on page ${page}, ending “Textos: Pau Monfort.”`, `Línea de créditos de la página ${page}, que termina en “Textos: Pau Monfort.”`),
  /** caption of the print: "Page 72, Waldorf Astoria Seychelles" */
  bylineCap: (page: number, feature: string): string => t(`Page ${page}, ${feature}`, `Página ${page}, ${feature}`),
  /** read out once the pen has marked a byline on its page */
  marked: (page: number): string =>
    t(`Marked on page ${page}: my byline, Textos: Pau Monfort.`, `Marcada en la página ${page}: mi firma, Textos: Pau Monfort.`),
  /** read out for a feature whose page is not one of the 30 */
  outside: (page: number): string =>
    t(
      `Page ${page} is not in the book. Its credit line, Textos: Pau Monfort, is enlarged beside it.`,
      `La página ${page} no está en el ejemplar. Su línea de créditos, Textos: Pau Monfort, aparece ampliada al lado.`,
    ),
}

export const RAIL = {
  label: t('Contact sheet: every spread in the book', 'Hoja de contactos: todas las dobles páginas del ejemplar'),
  /** read out with a ticked frame */
  mine: t('my name is on this spread', 'mi nombre está en esta doble página'),
  /** the key printed under the film */
  key: t('my name is on these spreads', 'mi nombre está en estas páginas'),
  /** accessible names of the frames */
  front: t('Front cover', 'Portada'),
  back: t('Back cover', 'Contraportada'),
  pages: (a: number, b: number): string => t(`Pages ${a} and ${b}`, `Páginas ${a} y ${b}`),
  /** printed under the first and the last frame */
  frameFront: t('Cover', 'Portada'),
  frameBack: t('Back', 'Contra'),
}

/** The rule under the book: 1 cm on it is 1 cm of the printed page. */
export const RULER = { unit: 'cm' }

/** The slug line over the book ("Proof 04–05"), the deck under it and the words the live label uses for the two covers. */
export const STAGE = {
  proof: (label: string): string => t(`Proof ${label}`, `Prueba ${label}`),
  cover: t('Cover', 'Portada'),
  backCover: t('Back cover', 'Contraportada'),
  back: t('Back', 'Atrás'),
  previous: t('Previous', 'Anterior'),
  next: t('Next', 'Siguiente'),
  goToPage: t('Go to page', 'Ir a la página'),
  goToSpread: t('Go to spread', 'Ir a la doble página'),
  /** alt of a page picture: "Magazine page 4. <what the page shows>" */
  pageAlt: (n: number, note: string): string => t(`Magazine page ${n}. ${note}`, `Página ${n} de la revista. ${note}`),
}

/** One caption per position of the book, in spread order: what the layout does (observation, not authorship). */
export const CAPTIONS: string[] = [
  t(
    'The front cover: an Interstate masthead over one lobby photograph, and a blue band for the second magazine bound inside.',
    'La portada: una cabecera en Interstate sobre una sola fotografía de lobby y una franja azul para la segunda revista, encuadernada dentro.',
  ),
  t(
    'The contents page: a rust tab, big numerals over photo thumbnails and seven sections in one tight list. Facing it, an advertisement.',
    'El sumario: una pestaña color óxido, grandes numerales sobre miniaturas de fotos y siete secciones en una lista apretada. Enfrente, un anuncio.',
  ),
  t(
    'The masthead sits under the HALL editorial, and I’m listed under Redacción, the editorial team. Facing page: an advertisement.',
    'La mancheta va debajo del editorial HALL, y yo figuro bajo Redacción. En la página de enfrente, un anuncio.',
  ),
  t(
    'Sala de Visitas opens on a rust panel with one big pull-quote in a heavy slab, facing the portrait it belongs to.',
    'Sala de Visitas abre con un panel óxido y una gran cita destacada en una slab pesada, frente al retrato al que pertenece.',
  ),
  t(
    'Interview pages: a wide photo with the quote laid over it, two columns of questions and answers, project captions boxed in rust.',
    'Páginas de entrevista: una foto ancha con la cita encima, dos columnas de preguntas y respuestas, y las fichas de proyecto en recuadros de color óxido.',
  ),
  t(
    'Open Space opens with a full-bleed lobby photograph across both pages. The rust tab, the title and the standfirst sit right on top of it.',
    'Open Space abre con una fotografía de lobby a sangre que ocupa las dos páginas. La pestaña óxido, el título y la entradilla van justo encima.',
  ),
  t(
    'Gran Hotel Barcino: a tall crop above a centred headline on the left, a full-height courtyard photograph on the right.',
    'Gran Hotel Barcino: a la izquierda, un recorte vertical sobre un titular centrado; a la derecha, una fotografía del patio a toda altura.',
  ),
  t(
    'Waldorf Astoria Seychelles: a chandelier across both pages under a translucent title box. My byline is on the left page.',
    'Waldorf Astoria Seychelles: una lámpara de araña a doble página bajo una caja de título translúcida. Mi firma está en la página izquierda.',
  ),
  t(
    'Les Clarisses lets one panoramic photograph carry both pages, with small white caption columns tucked underneath.',
    'Les Clarisses deja que una sola fotografía panorámica llene las dos páginas, con pequeñas columnas de pie de foto en blanco debajo.',
  ),
  t(
    'Catalonia Plaza España: a full-bleed reception photo with the title set right over the counter. My byline is at the foot of the right page.',
    'Catalonia Plaza España: una foto de la recepción a sangre con el título colocado justo sobre el mostrador. Mi firma está al pie de la página derecha.',
  ),
  t(
    'A news page with its rust tab, facing the cover of the second magazine bound into this one.',
    'Una página de noticias con su pestaña óxido, frente a la portada de la segunda revista encuadernada en esta.',
  ),
  t(
    'Lounge Collection runs on a strict grid: six mini-features, photos alternating sides, hairline rules between them.',
    'Lounge Collection sigue una retícula estricta: seis minirreportajes, fotos que alternan de lado y filetes finos entre ellos.',
  ),
  t(
    'Lady Pipa: the Open Space tab and a white serif title over a blue-graded interior.',
    'Lady Pipa: la pestaña de Open Space y un título blanco con serifa sobre un interior virado a azul.',
  ),
  t(
    'Nude Project: a portrait photo over a centred headline, then the speaker-wall arch. My byline is on the left page.',
    'Nude Project: una foto vertical sobre un titular centrado y, al lado, el arco de la pared de altavoces. Mi firma está en la página izquierda.',
  ),
  t(
    'Archivo moves to an olive field: the rust tab, an illustration, and a title stacked in two weights of Interstate.',
    'Archivo pasa a un fondo oliva: la pestaña óxido, una ilustración y un título apilado en dos pesos de Interstate.',
  ),
  t(
    'The back cover is an advertisement for taps. The issue ends on a tap.',
    'La contraportada es un anuncio de grifería. El número termina con un grifo.',
  ),
]

/** Short names of the six features for the slips, in page order. */
export const FEATURE_SHORT: Record<number, string> = {
  72: 'Waldorf Astoria Seychelles',
  91: 'Palacio de Córdoba',
  111: 'Catalonia Plaza España',
  186: 'Nude Project',
  195: 'L’Arc',
  213: 'Clínica ID',
}

/** The colophon card: this world is set in Bitter and Overpass, free stand-ins for the faces the issue embeds. */
export const TYPE = {
  /** a headline from page 42, set in the stand-in */
  slab: 'Madrid entre molduras',
  slabNote: t('Bitter 800, standing in for the Caecilia Heavy of the issue’s headlines.', 'Bitter 800, en lugar de la Caecilia Heavy de los titulares del número.'),
  /** the masthead of the cover, set in the stand-in */
  sans: 'Proyecto Contract',
  sansNote: t('Overpass 800, standing in for the Interstate of its cover.', 'Overpass 800, en lugar de la Interstate de su portada.'),
}

/** The colours of the issue: the first six are sampled from the cover photograph, the last three are exact vector fills from the pages. */
export const SWATCHES_UI = {
  title: t('The colours of the issue', 'Los colores del número'),
  note: t('Sampled from the cover and the tabs.', 'Tomados de la portada y de las pestañas.'),
}

export const SWATCHES: { name: string; hex: string }[] = [
  { name: t('Copper', 'Cobre'), hex: '#BF7944' },
  { name: t('Sand', 'Arena'), hex: '#D29666' },
  { name: t('Walnut', 'Nogal'), hex: '#825B48' },
  { name: t('Blush', 'Rosa empolvado'), hex: '#D6AF9B' },
  { name: t('Espresso', 'Espresso'), hex: '#412318' },
  { name: t('Paper', 'Papel'), hex: '#F0E9E5' },
  { name: t('Section rust', 'Óxido de las secciones'), hex: '#B96027' },
  { name: t('Cover band', 'Franja de la portada'), hex: '#5098D0' },
  { name: t('Archivo olive', 'Oliva de Archivo'), hex: '#8B7959' },
]

/** The house directory (section 4 of the issue's contents pages): the sections are named like the rooms of a hotel. */
export const DIRECTORY = {
  title: t('Directory', 'Directorio'),
  sub: t(
    'The sections of the issue are named like the rooms of a hotel. Pick one and the book turns to it.',
    'Las secciones del número se llaman como las estancias de un hotel. Elige una y el ejemplar se abre por ella.',
  ),
  /** visually hidden, before the page number of a room */
  page: t('page ', 'página '),
}

/**
 * Rooms of the building, in page order. `page` is the first page of the room that is one of the 30 in the book; `spans` are the
 * page ranges of the room in the two magazines (from their contents pages), used to mark the room the book is in.
 * `name` is the magazine's own word and never changes; `es` marks the Spanish ones. `gloss` says what the room holds.
 */
export const ROOMS: { id: string; name: string; es?: boolean; gloss: string; page: number; spans: [number, number][] }[] = [
  { id: 'sumario', name: 'Sumario', es: true, gloss: t('contents', 'el índice del número'), page: 3, spans: [[3, 3]] },
  { id: 'hall', name: 'Hall', gloss: t('editorial and masthead', 'editorial y mancheta'), page: 4, spans: [[4, 5]] },
  { id: 'sala', name: 'Sala de Visitas', es: true, gloss: t('the interview', 'la entrevista'), page: 32, spans: [[32, 41]] },
  { id: 'open', name: 'Open Space', gloss: t('the features', 'los reportajes'), page: 42, spans: [[42, 122], [152, 212]] },
  { id: 'vip', name: 'Zona VIP', es: true, gloss: t('news', 'noticias'), page: 130, spans: [[130, 130]] },
  { id: 'lounge', name: 'Lounge', gloss: t('six mini-features', 'seis minirreportajes'), page: 150, spans: [[140, 151]] },
  { id: 'archivo', name: 'Archivo', es: true, gloss: t('technical materials', 'materiales técnicos'), page: 220, spans: [[220, 227]] },
]

/** "Read closer": the spread bigger, then at the size it was printed at. */
export const READER = {
  title: t('Read closer', 'Leer de cerca'),
  /** tooltip of the icon tab */
  tab: t('Read closer', 'Leer de cerca'),
  /** tooltip */
  tabLabel: t('Read this spread bigger', 'Ver esta doble página más grande'),
  hintFit: t('Click a page for full size. Left and right turn it.', 'Haz clic en una página para verla al 100 %. Izquierda y derecha pasan la página.'),
  hintFull: t('Drag to look around. Click a page to fit it.', 'Arrastra para moverte. Haz clic en una página para ajustarla.'),
  prev: t('Previous spread', 'Doble página anterior'),
  next: t('Next spread', 'Doble página siguiente'),
  full: t('Full size', '100 %'),
  close: t('Back to the table', 'Volver a la mesa'),
  closeShort: t('Back', 'Volver'),
  /** accessible name of the scrolling region, after the spread's own text */
  regionFull: t('full size. Scroll to look around.', 'al 100 %. Desplázate para moverte.'),
  regionFit: t('fitted to the screen.', 'ajustada a la pantalla.'),
}
