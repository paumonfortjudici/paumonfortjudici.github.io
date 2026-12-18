// Content of the Plana Digital world ("Brand Atlas"). Everything here comes from public/works/plana/manifest.json and the research notes
// (plana-facts.md): nothing is invented. Text inside the images is Spanish / Catalan; every caption below is mine, in English and in Spanish
// (t(en, es), docs/I18N.md). Where the English caption translates a line of the brand, the Spanish one quotes the original.
// Honesty: mockups carry placeholder contacts and sample numbers (planadigital.com, a bakery called Fleca Rosella, Instagram stats):
// they are always labelled "sample mockup". No prices anywhere.
import { asset } from '../../lib/asset'
import { t } from '../../lib/lang'

export const plana = (path: string): string => asset(`/works/plana/${path}`)

/* ---- the three days (the website's own "0 h to 72 h" story, retold in English and Spanish) ----------------------------------------------------- */

export interface DayStep {
  day: 1 | 2 | 3
  /** the hour the day starts at on the slider */
  hour: number
  /** how the website prints it */
  when: string
  title: string
  text: string
}

export const DAYS: DayStep[] = [
  {
    day: 1,
    hour: 0,
    when: '0 h',
    title: t('You tell us about your business', 'Nos cuentas tu negocio'),
    text: t('A call or a visit. You show us what you do and who you sell to, plus whatever you have at hand: logo, photos, texts. That is all we ask.', 'Una llamada o una visita. Nos enseñas qué haces y a quién vendes, y lo que tengas a mano: logo, fotos, textos. No pedimos más.'),
  },
  {
    day: 2,
    hour: 24,
    when: '24 h',
    title: t('We design and code', 'Diseñamos y programamos'),
    text: t('Design and code happen at the same time. Before anything goes live you get a link to look at, and you tell us what to change.', 'Diseño y código van a la vez. Antes de publicar nada recibes un enlace para verlo, y nos dices qué cambiar.'),
  },
  {
    day: 3,
    hour: 48,
    when: t('48 to 72 h', '48 a 72 h'),
    title: t('Your website, online', 'Tu web, online'),
    text: t('Last changes, then the domain is connected in your name and the site goes live. From that moment you can send the link to anyone.', 'Últimos cambios, se conecta el dominio a tu nombre y la web se publica. Desde ese momento puedes enviar el enlace a quien quieras.'),
  },
]

export const HOURS = 72

/** which day an hour belongs to (0 to 23 = day 1, 24 to 47 = day 2, 48 to 72 = day 3) */
export const dayOf = (hour: number): 0 | 1 | 2 => (hour >= 48 ? 2 : hour >= 24 ? 1 : 0)

/**
 * How far the sun sits below the horizon, in symbol units (the sun's radius is 27). The manual's three windows are the anchors:
 * day 1 = 16.7, day 2 = 7.6, day 3 = 0 (measured from the manual's vectors). Between them the sun glides; from 48 h on it stays up.
 */
export function sunOffset(hour: number): number {
  const h = Math.max(0, Math.min(HOURS, hour))
  if (h <= 24) return 16.7 + (7.6 - 16.7) * (h / 24)
  if (h <= 48) return 7.6 + (0 - 7.6) * ((h - 24) / 24)
  return 0
}

/** dots lit in the title bar: one per day, painted in sunrise colours */
export const dotsOf = (hour: number): 1 | 2 | 3 => (dayOf(hour) + 1) as 1 | 2 | 3

/* ---- plates -------------------------------------------------------------------------------------------------------------- */

export interface PlateInfo {
  n: number
  id: string
  title: string
  hint: string
}

export const PLATES: PlateInfo[] = [
  { n: 1, id: 'sunrise', title: t('Sunrise', 'Amanecer'), hint: t('Drag the sun', 'Arrastra el sol') },
  { n: 2, id: 'lockups', title: t('Lockups', 'Versiones'), hint: t('Five forms', 'Cinco formas') },
  { n: 3, id: 'colour', title: t('Colour', 'Color'), hint: t('Click a chip to copy', 'Clic para copiar') },
  { n: 4, id: 'type', title: t('Type', 'Tipografía'), hint: t('Type your own words', 'Escribe algo') },
  { n: 5, id: 'mockups', title: 'Mockups', hint: t('Drag the rail', 'Arrastra la tira') },
  { n: 6, id: 'manual', title: 'Manual', hint: t('Fan it out', 'Ábrelo en abanico') },
  { n: 7, id: 'website', title: t('Website', 'Web'), hint: t('Watch the tour', 'Mira el recorrido') },
]

export const plateId = (id: string): string => `plana-plate-${id}`

/* ---- plate 2: lockups ---------------------------------------------------------------------------------------------------- */

export type Ground = 'paper' | 'wheat' | 'holm' | 'poppy' | 'night'

export interface Lockup {
  id: 'horizontal' | 'vertical' | 'symbol' | 'seal' | 'reversed'
  label: string
  file: string
  w: number
  h: number
  /** the background the manual approves for this form (plate 2 changes colour with it) */
  ground: Ground
  alt: string
  note: string
}

export const LOCKUPS: Lockup[] = [
  {
    id: 'horizontal',
    label: 'Horizontal',
    file: 'logo/plana-digital-horizontal.svg',
    w: 793,
    h: 155,
    ground: 'paper',
    alt: t('Plana Digital horizontal logo: the browser-window symbol next to the words plana digital', 'Logo horizontal de Plana Digital: el símbolo de la ventana de navegador junto a las palabras plana digital'),
    note: t('The main signature: web, signs, invoices and anywhere with room to spread out. Minimum 120 px on screen, 30 mm in print.', 'La firma principal: web, rótulos, facturas y cualquier sitio con espacio para estirarse. Mínimo 120 px en pantalla, 30 mm en impresión.'),
  },
  {
    id: 'vertical',
    label: 'Vertical',
    file: 'logo/plana-digital-vertical.svg',
    w: 265,
    h: 372,
    ground: 'wheat',
    alt: t('Plana Digital vertical logo: the symbol above the words plana and digital', 'Logo vertical de Plana Digital: el símbolo encima de las palabras plana y digital'),
    note: t('For square and tall formats: social posts, posters, T-shirts.', 'Para formatos cuadrados y verticales: publicaciones en redes, carteles, camisetas.'),
  },
  {
    id: 'symbol',
    label: t('Symbol', 'Símbolo'),
    file: 'logo/plana-digital-symbol-reversed.svg',
    w: 152,
    h: 140,
    ground: 'holm',
    alt: t('The Plana Digital symbol alone: a browser window with a rising sun and a cursor, with a paper edge', 'El símbolo de Plana Digital solo: una ventana de navegador con un sol naciente y un cursor, con un borde de papel'),
    note: t('Alone, without the name: avatar, app icon, stickers, animation. On dark it wears a paper edge.', 'Solo, sin el nombre: avatar, icono de app, pegatinas, animación. Sobre oscuro lleva un borde de papel.'),
  },
  {
    id: 'seal',
    label: t('Seal', 'Sello'),
    file: 'logo/plana-digital-seal-green.svg',
    w: 400,
    h: 400,
    ground: 'poppy',
    alt: t('Plana Digital round seal in holm-oak green with the ring text Plana Digital, Cardedeu, Webs llestes en 72 h', 'Sello redondo de Plana Digital en verde encina con el texto en anillo Plana Digital, Cardedeu, Webs llestes en 72 h'),
    note: t('The friendliest version: stamps, bags, fairs and the sign over the street.', 'La versión más simpática: sellos, bolsas, ferias y el rótulo de la calle.'),
  },
  {
    id: 'reversed',
    label: t('Reversed', 'Negativo'),
    file: 'logo/plana-digital-horizontal-reversed.svg',
    w: 792,
    h: 155,
    ground: 'night',
    alt: t('Plana Digital horizontal logo reversed for dark backgrounds, with a paper-coloured wordmark', 'Logo horizontal de Plana Digital en negativo para fondos oscuros, con el nombre en color papel'),
    note: t('For dark backgrounds: a paper-coloured wordmark and a sticker edge round the symbol.', 'Para fondos oscuros: el nombre en color papel y un borde de pegatina alrededor del símbolo.'),
  },
]

/* ---- plate 3: colour ----------------------------------------------------------------------------------------------------- */

export interface Swatch {
  id: 'paper' | 'holm' | 'wheat' | 'poppy' | 'night'
  name: string
  /** the manual's own name (Spanish), printed under the English one; '' on the Spanish page, where `name` already is the manual's name */
  local: string
  hex: string
  rgb: string
  cmyk: string
  /** share of a typical page, measured from the manual's proportion bar */
  share: number
  role: string
}

// order = the order of the proportion bar in the manual (largest first)
export const SWATCHES: Swatch[] = [
  { id: 'paper', name: t('Paper', 'Papel'), local: t('Papel', ''), hex: '#F7F2E8', rgb: '247 242 232', cmyk: '0 2 6 3', share: 55, role: t('The main background: websites and documents.', 'El fondo principal: webs y documentos.') },
  { id: 'holm', name: t('Holm oak', 'Encina'), local: t('Encina', ''), hex: '#1E4634', rgb: '30 70 52', cmyk: '57 0 26 73', share: 18, role: t('The dark base: signs, cards, the van.', 'La base oscura: rótulos, tarjetas, la furgoneta.') },
  { id: 'wheat', name: t('Wheat', 'Trigo'), local: t('Trigo', ''), hex: '#F2CF6B', rgb: '242 207 107', cmyk: '0 14 56 5', share: 12, role: t('Warmth: backgrounds, stickers, details.', 'Calidez: fondos, pegatinas, detalles.') },
  { id: 'poppy', name: t('Poppy', 'Amapola'), local: t('Amapola', ''), hex: '#E5502F', rgb: '229 80 47', cmyk: '0 65 79 10', share: 10, role: t('The accent: buttons, the sun, whatever has to be seen.', 'El acento: botones, el sol, lo que tenga que verse.') },
  { id: 'night', name: t('Night', 'Noche'), local: t('Noche', ''), hex: '#18181B', rgb: '24 24 27', cmyk: '11 11 0 89', share: 5, role: t('Text, outlines and the volume of the logo.', 'Texto, contornos y el volumen del logo.') },
]

/** WCAG 2 contrast ratio between two #RRGGBB colours */
export function contrast(a: string, b: string): number {
  const lum = (hex: string) => {
    const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    const [r, g, bl] = channels.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl
  }
  const la = lum(a)
  const lb = lum(b)
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)
}

/* ---- plate 5: mockups ---------------------------------------------------------------------------------------------------- */

export interface Mockup {
  id: string
  title: string
  file: string
  w: number
  h: number
  alt: string
  caption: string
  /** what is made up inside the picture, when something is */
  placeholder?: string
}

export const MOCKUPS: Mockup[] = [
  {
    id: 'apparel',
    title: t('Apparel', 'Ropa'),
    file: 'board/mockup-apparel.webp',
    w: 1200,
    h: 752,
    alt: t('A white T-shirt, a green T-shirt with the big red seal and a cotton tote that reads Fet a Cardedeu.', 'Una camiseta blanca, una camiseta verde con el sello rojo grande y una bolsa de algodón que dice Fet a Cardedeu.'),
    caption: t('A small logo on a white tee, the big seal on a green one and a tote that says “Fet a Cardedeu” (made in Cardedeu).', 'Un logo pequeño en una camiseta blanca, el sello grande en una verde y una bolsa que dice “Fet a Cardedeu”.'),
  },
  {
    id: 'signage',
    title: t('Signage', 'Rótulos'),
    file: 'board/mockup-signage.webp',
    w: 1200,
    h: 749,
    alt: t('A shop front with a green fascia sign, window vinyl, an Obert (open) door sign and a round hanging seal.', 'Una fachada con un rótulo verde, vinilo en el escaparate, un cartel de Obert (abierto) en la puerta y un sello redondo colgante.'),
    caption: t('The shop front: a holm-oak fascia, window vinyl, an “Obert” (open) door sign and a round seal hanging over the pavement.', 'La fachada: un rótulo verde encina, vinilo en el escaparate, un cartel de “Obert” (abierto) en la puerta y un sello redondo colgado sobre la acera.'),
    placeholder: t('The opening hours on the door are made up.', 'El horario de la puerta es inventado.'),
  },
  {
    id: 'social',
    title: t('Social', 'Redes'),
    file: 'board/mockup-social.webp',
    w: 1200,
    h: 752,
    alt: t('An Instagram profile on a phone plus three post templates.', 'Un perfil de Instagram en un móvil y tres plantillas de publicación.'),
    caption: t('Instagram templates that alternate the brand colours: the “72 h” process card, a plain-words card and a before and after.', 'Plantillas de Instagram que alternan los colores de la marca: la tarjeta del proceso “72 h”, una de frases claras y un antes y después.'),
    placeholder: t('The follower numbers and the bakery are made up.', 'Las cifras de seguidores y la panadería son inventadas.'),
  },
  {
    id: 'stationery',
    title: t('Stationery', 'Papelería'),
    file: 'board/mockup-stationery.webp',
    w: 1200,
    h: 751,
    alt: t('Business cards, a proposal letter and two stickers on wheat yellow.', 'Tarjetas de visita, una carta de propuesta y dos pegatinas sobre amarillo trigo.'),
    caption: t('Two-sided cards in paper and holm oak, a proposal letter and die-cut stickers on wheat yellow.', 'Tarjetas a dos caras en papel y encina, una carta de propuesta y pegatinas troqueladas sobre amarillo trigo.'),
    placeholder: t('Names, phone, e-mail and the bakery in the letter are placeholders.', 'Los nombres, el teléfono, el correo y la panadería de la carta son de muestra.'),
  },
  {
    id: 'van',
    title: t('Van', 'Furgoneta'),
    file: 'board/mockup-van.webp',
    w: 1200,
    h: 753,
    alt: t('A white van with green livery and a big red sun against green hills.', 'Una furgoneta blanca rotulada en verde y un gran sol rojo ante unas colinas verdes.'),
    caption: t('Partial vinyl on any white van: the sun rises from the green stripe, exactly like in the symbol.', 'Vinilo parcial para cualquier furgoneta blanca: el sol sale de la franja verde, igual que en el símbolo.'),
    placeholder: t('The phone number and web address on the van are placeholders.', 'El teléfono y la dirección web de la furgoneta son de muestra.'),
  },
  {
    id: 'website',
    title: t('Website', 'Web'),
    file: 'board/mockup-website.webp',
    w: 1200,
    h: 750,
    alt: t('A laptop and a phone showing the Plana Digital website, with Catalan copy, on green and sand.', 'Un portátil y un móvil con la web de Plana Digital, con textos en catalán, sobre verde y arena.'),
    caption: t('The site layout on a laptop and a phone. The real thing, scrolling, is plate 7.', 'La maquetación de la web en un portátil y un móvil. La de verdad, con scroll, es la lámina 7.'),
  },
]

/* ---- plate 6: the manual -------------------------------------------------------------------------------------------------- */

export interface ManualPage {
  n: number
  file: string
  /** dominant colour of the page (placeholder while the picture loads) */
  bg: string
  title: string
  alt: string
  /** caption shown in the viewer */
  caption: string
  /** true when the page carries placeholder contacts or sample numbers */
  sample?: boolean
}

export const MANUAL: ManualPage[] = [
  {
    n: 1,
    file: 'manual/m-01.webp',
    bg: '#1C4434',
    title: t('Cover', 'Portada'),
    alt: t('Brand manual cover on holm-oak green: the plana digital horizontal logo, the line Webs llestes en 72 hores in wheat yellow and a large browser-window symbol with a sunrise and a cursor, cropped at the bottom-right.', 'Portada del manual de marca sobre verde encina: el logo horizontal de plana digital, la frase Webs llestes en 72 hores en amarillo trigo y un gran símbolo de ventana de navegador con un amanecer y un cursor, recortado abajo a la derecha.'),
    caption: t('Holm-oak green, the horizontal logo, the promise in wheat yellow and the symbol cropped off the corner.', 'Verde encina, el logo horizontal, la promesa en amarillo trigo y el símbolo recortado por la esquina.'),
  },
  {
    n: 2,
    file: 'manual/m-02.webp',
    bg: '#F4ECE4',
    title: t('The name', 'El nombre'),
    alt: t('Manual page El nombre: the words plana digital set huge in Sora, with four numbered readings of the name, the slogan and the four personality words.', 'Página El nombre del manual: las palabras plana digital enormes en Sora, con cuatro lecturas numeradas del nombre, el eslogan y las cuatro palabras de personalidad.'),
    caption: t('Four readings of “plana digital”: a web page in Catalan, the plain of the Vallès, plain and simple, and the surname that says what we do.', 'Cuatro lecturas de “plana digital”: una página web en catalán, la llanura del Vallès, lo llano y sencillo, y el apellido que dice lo que hacemos.'),
  },
  {
    n: 3,
    file: 'manual/m-03.webp',
    bg: '#ECCC64',
    title: t('The symbol', 'El símbolo'),
    alt: t('Manual page El símbolo on wheat yellow: the headline Un amanecer dentro del navegador beside the large symbol, and three small windows for Day 1, Day 2 and Day 3 in which the sun rises and the title-bar dots light up one by one.', 'Página El símbolo del manual sobre amarillo trigo: el titular Un amanecer dentro del navegador junto al símbolo en grande, y tres ventanitas para el Día 1, el Día 2 y el Día 3 en las que el sol sale y los puntos de la barra de título se encienden uno a uno.'),
    caption: t('“A sunrise inside the browser.” The three dots are the three days: 72 hours, three sunrises. This page is the script for plate 1.', '“Un amanecer dentro del navegador.” Los tres puntos son los tres días: 72 horas, tres amaneceres. Esta página es el guion de la lámina 1.'),
  },
  {
    n: 4,
    file: 'manual/m-04.webp',
    bg: '#F4ECE4',
    title: t('Construction', 'Construcción'),
    alt: t('Technical drawing of the symbol on a 124 by 100 unit grid with annotated frame stroke 7.5, corner radius 18, bar at 24, horizon at 74, sun radius 27 and a solid volume offset of 8 and 9, plus the two support colours.', 'Dibujo técnico del símbolo sobre una retícula de 124 por 100 unidades con sus cotas: trazo del marco 7,5, radio de esquina 18, barra a 24, horizonte a 74, radio del sol 27 y un volumen sólido desplazado 8 y 9, más los dos colores de apoyo.'),
    caption: t('The symbol on a 124 × 100 grid: frame 7.5, corner radius 18, sun radius 27 and a solid shadow pushed 8 right and 9 down.', 'El símbolo sobre una retícula de 124 × 100: marco de 7,5, radio de esquina 18, radio del sol 27 y una sombra sólida desplazada 8 a la derecha y 9 hacia abajo.'),
  },
  {
    n: 5,
    file: 'manual/m-05.webp',
    bg: '#F4ECE4',
    title: t('Logotype', 'Logotipo'),
    alt: t('Manual page Logotipo principal showing the horizontal logo with baseline, x-height, ascender and descender guides and the clear-space box equal to the height of the letter a.', 'Página Logotipo principal del manual: el logo horizontal con las guías de línea base, altura de la x, ascendente y descendente, y la caja de área de respeto, igual a la altura de la letra a.'),
    caption: t('Sora ExtraBold plus Sora Regular, all lowercase. Clear space equals the height of the letter “a”.', 'Sora ExtraBold más Sora Regular, todo en minúsculas. El área de respeto equivale a la altura de la letra “a”.'),
  },
  {
    n: 6,
    file: 'manual/m-06.webp',
    bg: '#DC4C2C',
    title: t('Logo versions', 'Versiones del logo'),
    alt: t('Four full-height colour columns showing the logo versions: horizontal on paper, vertical on wheat yellow, symbol alone on holm-oak green and the round seal on poppy red.', 'Cuatro columnas de color a toda altura con las versiones del logo: horizontal sobre papel, vertical sobre amarillo trigo, el símbolo solo sobre verde encina y el sello redondo sobre rojo amapola.'),
    caption: t('Four forms on four brand colours: horizontal, vertical, symbol and seal.', 'Cuatro formas sobre cuatro colores de la marca: horizontal, vertical, símbolo y sello.'),
  },
  {
    n: 7,
    file: 'manual/m-07.webp',
    bg: '#F4ECE4',
    title: t('Colour use', 'Uso del color'),
    alt: t('Six logo-on-colour tiles (paper, holm-oak, poppy, wheat, night, one ink on white) and four crossed-out misuse examples: do not distort, do not change the colours, do not change the order, do not use on competing backgrounds.', 'Seis muestras del logo sobre color (papel, encina, amapola, trigo, noche, una tinta sobre blanco) y cuatro ejemplos tachados de mal uso: no deformar, no cambiar los colores, no cambiar el orden, no usar sobre fondos que compitan.'),
    caption: t('Approved backgrounds, and four ways not to use the logo: stretched, recoloured, reordered or on a competing background.', 'Los fondos aprobados, y cuatro maneras de no usar el logo: estirado, con otros colores, desordenado o sobre un fondo que compite.'),
  },
  {
    n: 8,
    file: 'manual/m-08.webp',
    bg: '#F4ECE4',
    title: t('Palette', 'Paleta'),
    alt: t('Manual page Los colores del Vallès en junio with five large swatches, Poppy E5502F, Wheat F2CF6B, Holm oak 1E4634, Paper F7F2E8 and Night 18181B, each with RGB, CMYK and a usage note, and a bar showing the approximate proportion of use.', 'Página Los colores del Vallès en junio del manual, con cinco grandes muestras, Amapola E5502F, Trigo F2CF6B, Encina 1E4634, Papel F7F2E8 y Noche 18181B, cada una con RGB, CMYK y una nota de uso, y una barra con la proporción aproximada de uso.'),
    caption: t('“The colours of the Vallès in June”: five swatches with RGB and CMYK, and a bar for how much of each to use. Plate 3 rebuilds it.', '“Los colores del Vallès en junio”: cinco muestras con RGB y CMYK, y una barra que dice cuánto usar de cada uno. La lámina 3 la reconstruye.'),
  },
  {
    n: 9,
    file: 'manual/m-09.webp',
    bg: '#1C4434',
    title: t('Typography', 'Tipografía'),
    alt: t('Holm-oak green page with three giant Aa specimens: Sora ExtraBold for headlines and the logotype, Figtree Regular to Bold for text, DM Mono Medium for labels and data.', 'Página en verde encina con tres muestras Aa gigantes: Sora ExtraBold para titulares y el logotipo, Figtree de Regular a Bold para texto, DM Mono Medium para etiquetas y datos.'),
    caption: t('Sora for the voice, Figtree for the reader, DM Mono for the programmer. All three are free Google fonts.', 'Sora para la voz, Figtree para el lector, DM Mono para el programador. Las tres son fuentes gratuitas de Google.'),
  },
  {
    n: 10,
    file: 'manual/m-10.webp',
    bg: '#F4ECE4',
    title: t('Elements and voice', 'Elementos y voz'),
    alt: t('Left: a poppy 72 h sticker, the round seal, the three-window sequence and the app icon. Right: the voice rule Como en el mostrador, no como en un folleto with three yes and no phrase pairs.', 'A la izquierda: una pegatina 72 h en amapola, el sello redondo, la secuencia de tres ventanas y el icono de app. A la derecha: la regla de voz Como en el mostrador, no como en un folleto, con tres pares de frases de sí y no.'),
    caption: t('The “72 h” sticker, the seal and the app icon, all with a thick outline and a solid shadow. On the right, the voice: “like at the counter, not like in a brochure”.', 'La pegatina “72 h”, el sello y el icono de app, todos con contorno grueso y sombra sólida. A la derecha, la voz: “como en el mostrador, no como en un folleto”.'),
  },
  {
    n: 11,
    file: 'manual/m-11.webp',
    bg: '#F4ECE4',
    title: t('Website', 'Web'),
    alt: t('A laptop and a phone on a holm-oak green and sand backdrop showing the Plana Digital website: Catalan headline La web del teu negoci, llesta en 72 hores, a green three-days card and a fixed-price footer strip.', 'Un portátil y un móvil sobre un fondo verde encina y arena con la web de Plana Digital: el titular en catalán La web del teu negoci, llesta en 72 hores, una tarjeta verde de los tres días y una franja de precio cerrado al pie.'),
    caption: t('The website on a laptop and a phone: the headline, the three-days card and a strip of plain commitments.', 'La web en un portátil y un móvil: el titular, la tarjeta de los tres días y una franja de compromisos claros.'),
    sample: true,
  },
  {
    n: 12,
    file: 'manual/m-12.webp',
    bg: '#F4ECE4',
    title: t('Apparel', 'Ropa'),
    alt: t('A white T-shirt with a small logo, a green T-shirt with the large red seal, and a cotton tote bag reading Fet a Cardedeu with the symbol.', 'Una camiseta blanca con un logo pequeño, una camiseta verde con el sello rojo grande y una bolsa de algodón que dice Fet a Cardedeu con el símbolo.'),
    caption: t('A small logo on the chest for every day, the big seal for fairs and events, and a tote.', 'Un logo pequeño en el pecho para el día a día, el sello grande para ferias y eventos, y una bolsa.'),
    sample: true,
  },
  {
    n: 13,
    file: 'manual/m-13.webp',
    bg: '#F4ECE4',
    title: t('Street sign', 'Rótulo de calle'),
    alt: t('Flat illustration of a shop front: green fascia sign with the logo, window vinyl with Estudi web, an Obert door sign and a round hanging seal sign.', 'Ilustración plana de una fachada: rótulo verde con el logo, vinilo en el escaparate con Estudi web, un cartel de Obert en la puerta y un sello redondo colgante.'),
    caption: t('A holm-oak fascia, vinyl on the window and a round hanging seal that can be read from the pavement. The opening hours are made up.', 'Un rótulo verde encina, vinilo en el escaparate y un sello redondo colgante que se lee desde la acera. El horario es inventado.'),
    sample: true,
  },
  {
    n: 14,
    file: 'manual/m-14.webp',
    bg: '#F4ECE4',
    title: t('Cards and letter', 'Tarjetas y carta'),
    alt: t('Business cards in paper and holm-oak green, a proposal letter, a round seal sticker and a red 72 h sticker on a wheat-yellow surface.', 'Tarjetas de visita en papel y verde encina, una carta de propuesta, una pegatina redonda del sello y una pegatina roja 72 h sobre una superficie amarillo trigo.'),
    caption: t('Two-sided cards, a proposal letter, die-cut stickers and a seal to close envelopes. Names, phone, e-mail and the bakery are placeholders.', 'Tarjetas a dos caras, una carta de propuesta, pegatinas troqueladas y un sello para cerrar sobres. Los nombres, el teléfono, el correo y la panadería son de muestra.'),
    sample: true,
  },
  {
    n: 15,
    file: 'manual/m-15.webp',
    bg: '#F4ECE4',
    title: t('Van', 'Furgoneta'),
    alt: t('A white van with a green lower band and a large poppy sun rising from it in front of hills; side text Webs llestes en 72 hores and the logo.', 'Una furgoneta blanca con una banda verde inferior y un gran sol amapola que sale de ella ante unas colinas; en el lateral, Webs llestes en 72 hores y el logo.'),
    caption: t('Side lettering where the sun rises from the green stripe, as in the symbol. The phone and web address are placeholders.', 'Rotulación lateral en la que el sol sale de la franja verde, como en el símbolo. El teléfono y la dirección web son de muestra.'),
    sample: true,
  },
  {
    n: 16,
    file: 'manual/m-16.webp',
    bg: '#F4ECE4',
    title: t('Social', 'Redes'),
    alt: t('An Instagram profile on a phone and three square post templates: a 72 h process card, Diem web. No solució digital 360º, and a before and after card for an example bakery.', 'Un perfil de Instagram en un móvil y tres plantillas cuadradas: una tarjeta del proceso 72 h, Diem web. No solució digital 360º, y una tarjeta de antes y después para una panadería de ejemplo.'),
    caption: t('Instagram templates that alternate the colours: process, phrases, before and after, brand pieces. The follower numbers and the bakery are made up.', 'Plantillas de Instagram que alternan los colores: proceso, frases, antes y después, piezas de marca. Las cifras de seguidores y la panadería son inventadas.'),
    sample: true,
  },
  {
    n: 17,
    file: 'manual/m-17.webp',
    bg: '#DC4C2C',
    title: t('Closing', 'Cierre'),
    alt: t('Poppy-red closing page with the round seal and the line Ens veiem a la Plana above the web, email and town line.', 'Página de cierre en rojo amapola con el sello redondo y la frase Ens veiem a la Plana sobre la línea de web, correo y pueblo.'),
    caption: t('“Ens veiem a la Plana”: see you in la Plana. The web address and e-mail on this page are placeholders.', '“Ens veiem a la Plana”: nos vemos en la Plana. La dirección web y el correo de esta página son de muestra.'),
    sample: true,
  },
]

/* ---- plate 7: the website tour --------------------------------------------------------------------------------------------- */

export interface TourStop {
  id: 'hero' | 'services' | 'process' | 'closing'
  label: string
  caption: string
}

export const TOUR_STOPS: TourStop[] = [
  {
    id: 'hero',
    label: t('Hero', 'Inicio'),
    caption: t('The first screen: the symbol, the promise in plain words (“The website for your business, ready in 72 hours”) and four commitments.', 'La primera pantalla: el símbolo, la promesa sin rodeos (“La web del teu negoci, llesta en 72 hores”) y cuatro compromisos.'),
  },
  {
    id: 'services',
    label: t('Services', 'Servicios'),
    caption: t('“We say ‘website’. Not ‘360° digital solution’.” Services as a typographic list, no icons.', '“Diem «web». No «solució digital 360°».” Los servicios, en una lista tipográfica, sin iconos.'),
  },
  {
    id: 'process',
    label: t('0 to 72 h', '0 a 72 h'),
    caption: t('Scroll-driven: the counter runs from 0 h to 72 h while a sample bakery site builds itself, step by step.', 'Guiado por el scroll: el contador va de 0 h a 72 h mientras la web de una panadería de muestra se construye sola, paso a paso.'),
  },
  {
    id: 'closing',
    label: t('Closing', 'Cierre'),
    caption: t('The orange footer with the round seal: “See you in la Plana.”', 'El pie naranja con el sello redondo: “Ens veiem a la Plana.”'),
  },
]

