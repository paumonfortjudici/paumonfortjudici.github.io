// Built from public/works/fortyfour-lab/posts/manifest.json (exact files, sizes and date strings), plus my own short copy and titles.
// A caption that names a real person or a brand is reduced to the kind of rug ("Cut-out portrait rug", "Sneaker rugs").
// The raw manifest is not bundled on purpose: its captions carry 2023 prices and the Etsy shop, which this world never shows.
// Dates stay strings ('2023-03-08'): nothing here converts a time zone.
// The Spanish titles, notes and alt texts live in ES at the bottom of the file, keyed by post id, and are laid over the English list.

import { IS_ES } from '../../lib/lang'

export interface Slide {
  n: number
  kind: 'image' | 'video'
  /** the image (or the poster of a video slide), relative to /works/fortyfour-lab/posts/ */
  image: string
  w: number
  h: number
  /** only for kind 'video' */
  video?: { file: string; w: number; h: number; seconds: number }
  alt: string
}

export interface Post {
  id: string
  type: 'carousel' | 'reel'
  /** YYYY-MM-DD, exactly as published (never converted) */
  date: string
  title: string
  note: string
  /** width / height of the first picture: every slide of the tag is cropped to it */
  ratio: number
  slides: Slide[]
  /** a reel whose video is not shown here (copyright-flagged audio): its first frame is a still */
  still: boolean
}

export const POSTS_DIR = '/works/fortyfour-lab/posts/'

const POSTS_EN: Post[] = [
  {
    id: "CpiPiE6I2on",
    type: "carousel",
    date: "2023-03-08",
    title: "Smiley rug",
    note: "60 × 60 cm. A melting smiley in pink, lilac and mint. The earliest of the thirteen.",
    ratio: 0.8,
    still: false,
    slides: [
      { n: 1, kind: "image", image: "2023-03-08-CpiPiE6I2on-01.webp", w: 720, h: 900, alt: "A pink, lilac and mint melting-smiley rug on a sunny terrace floor." },
      { n: 2, kind: "image", image: "2023-03-08-CpiPiE6I2on-02.webp", w: 644, h: 800, alt: "The smiley rug on cream tiles, seen from above." },
      { n: 3, kind: "image", image: "2023-03-08-CpiPiE6I2on-03.webp", w: 640, h: 800, alt: "A wide view: the small smiley rug on the terrace with a railing behind." },
      { n: 4, kind: "image", image: "2023-03-08-CpiPiE6I2on-04.webp", w: 640, h: 800, alt: "Macro of the rug’s tufted pile in pink, lilac, mint and black." },
      { n: 5, kind: "image", image: "2023-03-08-CpiPiE6I2on-05.webp", w: 640, h: 800, alt: "A hand folds back one corner to show the rug’s grey backing." },
    ],
  },
  {
    id: "CpiQD8Vow8m",
    type: "carousel",
    date: "2023-03-08",
    title: "Cut-out rug",
    note: "70 × 60 cm, cut to the outline of the figure, white edge and all.",
    ratio: 1.001,
    still: false,
    slides: [
      { n: 1, kind: "image", image: "2023-03-08-CpiQD8Vow8m-01.webp", w: 900, h: 899, alt: "A portrait rug cut to the outline of a man in headphones with a microphone, on terrace tiles." },
      { n: 2, kind: "image", image: "2023-03-08-CpiQD8Vow8m-02.webp", w: 800, h: 800, alt: "A closer look at the portrait rug and its tufted shading." },
      { n: 3, kind: "image", image: "2023-03-08-CpiQD8Vow8m-03.webp", w: 800, h: 800, alt: "The portrait rug on cream tiles, seen from above." },
      { n: 4, kind: "image", image: "2023-03-08-CpiQD8Vow8m-04.webp", w: 800, h: 800, alt: "A wide view of the portrait rug on the terrace floor." },
      { n: 5, kind: "image", image: "2023-03-08-CpiQD8Vow8m-05.webp", w: 800, h: 800, alt: "A hand folds back a corner to show the grey backing." },
    ],
  },
  {
    id: "Cpmv0UNoKww",
    type: "carousel",
    date: "2023-03-10",
    title: "Faceted portrait rug",
    note: "90 × 140 cm, built from loud flat facets. It was a showpiece and was not for sale.",
    ratio: 0.8,
    still: false,
    slides: [
      { n: 1, kind: "image", image: "2023-03-10-Cpmv0UNoKww-01.webp", w: 720, h: 900, alt: "A multicoloured, faceted portrait rug lying on a tiled floor." },
      { n: 2, kind: "image", image: "2023-03-10-Cpmv0UNoKww-02.webp", w: 640, h: 800, alt: "The same portrait rug seen from straight above on cream tiles." },
      { n: 3, kind: "image", image: "2023-03-10-Cpmv0UNoKww-03.webp", w: 640, h: 800, alt: "A low-angle view of the portrait rug beside a chair." },
      { n: 4, kind: "image", image: "2023-03-10-Cpmv0UNoKww-04.webp", w: 640, h: 800, alt: "Detail of the rug’s pile, striped with sunlight and shadow." },
      { n: 5, kind: "video", image: "2023-03-10-Cpmv0UNoKww-05.webp", w: 640, h: 800, video: { file: "2023-03-10-Cpmv0UNoKww-05.mp4", w: 480, h: 600, seconds: 13.9 }, alt: "Video: a hand hangs the rug on a wall, then the camera moves across its coloured facets." },
      { n: 6, kind: "image", image: "2023-03-10-Cpmv0UNoKww-06.webp", w: 640, h: 800, alt: "The portrait rug hung on a white wall in a hallway." },
      { n: 7, kind: "image", image: "2023-03-10-Cpmv0UNoKww-07.webp", w: 640, h: 800, alt: "The portrait rug hung on a round pillar, with two smaller rugs on the floor below." },
    ],
  },
  {
    id: "CpxGI67D-xW",
    type: "carousel",
    date: "2023-03-14",
    title: "Trippy eye rug",
    note: "60 × 120 cm runner in black and white ripples. Custom versions could be ordered by DM.",
    ratio: 0.8,
    still: false,
    slides: [
      { n: 1, kind: "image", image: "2023-03-14-CpxGI67D-xW-01.webp", w: 720, h: 900, alt: "A black and white ripple-pattern runner rug on a terrace floor." },
      { n: 2, kind: "image", image: "2023-03-14-CpxGI67D-xW-02.webp", w: 640, h: 800, alt: "The runner on cream tiles beside a chair." },
      { n: 3, kind: "image", image: "2023-03-14-CpxGI67D-xW-03.webp", w: 640, h: 800, alt: "The runner seen from above on cream tiles." },
      { n: 4, kind: "image", image: "2023-03-14-CpxGI67D-xW-04.webp", w: 640, h: 800, alt: "The runner stretched out along the floor." },
      { n: 5, kind: "image", image: "2023-03-14-CpxGI67D-xW-05.webp", w: 640, h: 800, alt: "The runner on the terrace in shade." },
      { n: 6, kind: "image", image: "2023-03-14-CpxGI67D-xW-06.webp", w: 640, h: 800, alt: "A hand lifts one corner to show the backing." },
    ],
  },
  {
    id: "CpxKD_HjoJS",
    type: "reel",
    date: "2023-03-14",
    title: "First drop",
    note: "A reel of the first rugs, laid out on the terrace.",
    ratio: 0.562,
    still: true,
    slides: [
      { n: 1, kind: "image", image: "2023-03-14-CpxKD_HjoJS-poster.webp", w: 562, h: 1000, alt: "Still from the reel: a black and white ripple rug, the pink smiley rug and two portrait rugs laid out on a terrace floor." },
    ],
  },
  {
    id: "CqTGpZ0jYg0",
    type: "reel",
    date: "2023-03-27",
    title: "Rug process",
    note: "A 74-second look at how a portrait rug is made: the design, the tufting gun, the finished piece. No sound.",
    ratio: 0.562,
    still: false,
    slides: [
      { n: 1, kind: "video", image: "2023-03-27-CqTGpZ0jYg0-poster.webp", w: 562, h: 1000, video: { file: "2023-03-27-CqTGpZ0jYg0.mp4", w: 432, h: 768, seconds: 74.2 }, alt: "Still from the video: a tufting gun working on a black, white and grey portrait rug." },
    ],
  },
  {
    id: "CqX-akbDB5m",
    type: "reel",
    date: "2023-03-29",
    title: "Cutting new rugs",
    note: "Cutting three new rugs, still on the frame.",
    ratio: 0.563,
    still: true,
    slides: [
      { n: 1, kind: "image", image: "2023-03-29-CqX-akbDB5m-poster.webp", w: 563, h: 1000, alt: "Still from the reel: three finished rugs on a wooden frame, a green one with a cartoon face, a grey portrait and a small fist emblem." },
    ],
  },
  {
    id: "CqabRKJjF79",
    type: "reel",
    date: "2023-03-30",
    title: "Clean vs shaved",
    note: "Why a good finish matters on a rug. This one was a custom order.",
    ratio: 0.562,
    still: true,
    slides: [
      { n: 1, kind: "image", image: "2023-03-30-CqabRKJjF79-poster.webp", w: 562, h: 1000, alt: "Still from the reel: a green rug shaped like a lighter, with a cartoon face, on terracotta tiles." },
    ],
  },
  {
    id: "Cqp7A31t8ZV",
    type: "carousel",
    date: "2023-04-05",
    title: "Greyscale portrait rug",
    note: "120 × 80 cm, in black, white and grey.",
    ratio: 0.8,
    still: false,
    slides: [
      { n: 1, kind: "image", image: "2023-04-05-Cqp7A31t8ZV-01.webp", w: 720, h: 900, alt: "A black, white and grey portrait rug on terracotta terrace tiles." },
      { n: 2, kind: "image", image: "2023-04-05-Cqp7A31t8ZV-02.webp", w: 640, h: 800, alt: "The portrait rug on cream tiles, seen from above." },
      { n: 3, kind: "image", image: "2023-04-05-Cqp7A31t8ZV-03.webp", w: 640, h: 800, alt: "The rug on the terrace with the shadow of the railing across it." },
      { n: 4, kind: "image", image: "2023-04-05-Cqp7A31t8ZV-04.webp", w: 640, h: 800, alt: "Close-up of the tufted pile in white, grey and black." },
      { n: 5, kind: "image", image: "2023-04-05-Cqp7A31t8ZV-05.webp", w: 640, h: 800, alt: "The whole rug lying flat on terracotta tiles." },
      { n: 6, kind: "image", image: "2023-04-05-Cqp7A31t8ZV-06.webp", w: 640, h: 800, alt: "A close look at the face, with the cap outlined in light grey." },
      { n: 7, kind: "video", image: "2023-04-05-Cqp7A31t8ZV-07.webp", w: 640, h: 800, video: { file: "2023-04-05-Cqp7A31t8ZV-07.mp4", w: 480, h: 600, seconds: 13.67 }, alt: "Video: close-ups of the finished rug’s face and pile in the sun." },
      { n: 8, kind: "image", image: "2023-04-05-Cqp7A31t8ZV-08.webp", w: 640, h: 800, alt: "A hand folds back a corner to show the grey backing." },
    ],
  },
  {
    id: "CsjWnkaJH1d",
    type: "reel",
    date: "2023-05-22",
    title: "Next release",
    note: "Getting the next release ready, one edge at a time.",
    ratio: 0.563,
    still: true,
    slides: [
      { n: 1, kind: "image", image: "2023-05-22-CsjWnkaJH1d-poster.webp", w: 563, h: 1000, alt: "Still from the reel: a hand trims the white edge of a purple sneaker-shaped rug on a wooden table." },
    ],
  },
  {
    id: "CstacGGtElT",
    type: "reel",
    date: "2023-05-26",
    title: "Complete process",
    note: "The complete process of a pink ghost rug.",
    ratio: 0.562,
    still: true,
    slides: [
      { n: 1, kind: "image", image: "2023-05-26-CstacGGtElT-poster.webp", w: 562, h: 1000, alt: "Still from the reel: a person tufts a pink cartoon-ghost rug stretched on a wall frame." },
    ],
  },
  {
    id: "CuHLxaNtFBe",
    type: "carousel",
    date: "2023-06-30",
    title: "Sneaker rugs",
    note: "60 × 40 cm, with a white pile border cut around the shape.",
    ratio: 0.821,
    still: false,
    slides: [
      { n: 1, kind: "image", image: "2023-06-30-CuHLxaNtFBe-01.webp", w: 739, h: 900, alt: "Two sneaker-shaped rugs, one purple and one red, white and black, on terrace tiles." },
      { n: 2, kind: "image", image: "2023-06-30-CuHLxaNtFBe-02.webp", w: 657, h: 800, alt: "The red, white and black high-top sneaker rug." },
      { n: 3, kind: "image", image: "2023-06-30-CuHLxaNtFBe-03.webp", w: 657, h: 800, alt: "Close-up of the sneaker rug’s white pile and red details." },
      { n: 4, kind: "image", image: "2023-06-30-CuHLxaNtFBe-04.webp", w: 657, h: 800, alt: "The purple low-top sneaker rug on the tiles." },
      { n: 5, kind: "image", image: "2023-06-30-CuHLxaNtFBe-05.webp", w: 657, h: 800, alt: "The purple sneaker rug seen from above." },
      { n: 6, kind: "video", image: "2023-06-30-CuHLxaNtFBe-06.webp", w: 657, h: 800, video: { file: "2023-06-30-CuHLxaNtFBe-06.mp4", w: 480, h: 586, seconds: 10.8 }, alt: "Video: the camera glides over both sneaker rugs on the terrace tiles." },
    ],
  },
  {
    id: "CuHMcN2tDiK",
    type: "reel",
    date: "2023-06-30",
    title: "Drop 3",
    note: "Three rugs in one reel, and the latest of the thirteen.",
    ratio: 0.562,
    still: true,
    slides: [
      { n: 1, kind: "image", image: "2023-06-30-CuHMcN2tDiK-poster.webp", w: 562, h: 1000, alt: "Still from the reel: a pink cartoon-ghost rug with a purple and a red, white and black sneaker rug on terracotta tiles." },
    ],
  },
]

/** Spanish copy per post id: title, note and one alt per slide, in slide order */
const ES: Record<string, { title: string; note: string; alts: string[] }> = {
  CpiPiE6I2on: {
    title: 'Alfombra smiley',
    note: '60 × 60 cm. Un smiley que se derrite en rosa, lila y menta. La primera de las trece publicaciones.',
    alts: [
      'Una alfombra de smiley derretido en rosa, lila y menta sobre el suelo de una terraza al sol.',
      'La alfombra smiley sobre baldosas color crema, vista desde arriba.',
      'Plano abierto: la pequeña alfombra smiley en la terraza, con una barandilla al fondo.',
      'Macro del pelo de la alfombra en rosa, lila, menta y negro.',
      'Una mano dobla una esquina para enseñar el reverso gris de la alfombra.',
    ],
  },
  CpiQD8Vow8m: {
    title: 'Alfombra recortada',
    note: '70 × 60 cm, recortada siguiendo la silueta de la figura, con su borde blanco y todo.',
    alts: [
      'Una alfombra retrato recortada con la silueta de un hombre con auriculares y micrófono, sobre las baldosas de una terraza.',
      'La alfombra retrato más de cerca, con su sombreado de tufting.',
      'La alfombra retrato sobre baldosas color crema, vista desde arriba.',
      'Plano abierto de la alfombra retrato en el suelo de la terraza.',
      'Una mano dobla una esquina para enseñar el reverso gris.',
    ],
  },
  Cpmv0UNoKww: {
    title: 'Alfombra retrato facetado',
    note: '90 × 140 cm, hecha de facetas planas y chillonas. Era una pieza de exposición y no estaba en venta.',
    alts: [
      'Una alfombra retrato multicolor, hecha de facetas, sobre un suelo de baldosas.',
      'La misma alfombra retrato vista justo desde arriba, sobre baldosas color crema.',
      'La alfombra retrato en contrapicado, junto a una silla.',
      'Detalle del pelo de la alfombra, rayado de sol y sombra.',
      'Vídeo: una mano cuelga la alfombra en una pared y luego la cámara recorre sus facetas de colores.',
      'La alfombra retrato colgada en la pared blanca de un pasillo.',
      'La alfombra retrato colgada en un pilar redondo, con dos alfombras más pequeñas en el suelo.',
    ],
  },
  'CpxGI67D-xW': {
    title: 'Alfombra ojo psicodélico',
    note: 'Alfombra de pasillo de 60 × 120 cm, en ondas blancas y negras. Las versiones a medida se podían encargar por DM.',
    alts: [
      'Una alfombra de pasillo con un patrón de ondas en blanco y negro, en el suelo de una terraza.',
      'La alfombra de pasillo sobre baldosas color crema, junto a una silla.',
      'La alfombra de pasillo vista desde arriba, sobre baldosas color crema.',
      'La alfombra de pasillo extendida a lo largo del suelo.',
      'La alfombra de pasillo en la terraza, a la sombra.',
      'Una mano levanta una esquina para enseñar el reverso.',
    ],
  },
  CpxKD_HjoJS: {
    title: 'Primer drop',
    note: 'Un reel con las primeras alfombras, extendidas en la terraza.',
    alts: ['Fotograma del reel: una alfombra de ondas en blanco y negro, la alfombra smiley rosa y dos alfombras retrato extendidas en el suelo de una terraza.'],
  },
  CqTGpZ0jYg0: {
    title: 'El proceso de una alfombra',
    note: '74 segundos para ver cómo se hace una alfombra retrato: el diseño, la pistola de tufting, la pieza terminada. Sin sonido.',
    alts: ['Fotograma del vídeo: una pistola de tufting trabajando en una alfombra retrato en negro, blanco y gris.'],
  },
  'CqX-akbDB5m': {
    title: 'Recortando alfombras nuevas',
    note: 'Recortando tres alfombras nuevas, todavía en el bastidor.',
    alts: ['Fotograma del reel: tres alfombras terminadas en un bastidor de madera: una verde con una cara de dibujos animados, un retrato gris y un pequeño emblema de un puño.'],
  },
  CqabRKJjF79: {
    title: 'Limpia vs. rasurada',
    note: 'Por qué importa un buen acabado en una alfombra. Esta fue un encargo a medida.',
    alts: ['Fotograma del reel: una alfombra verde con forma de mechero y una cara de dibujos animados, sobre baldosas de terracota.'],
  },
  Cqp7A31t8ZV: {
    title: 'Alfombra retrato en grises',
    note: '120 × 80 cm, en negro, blanco y gris.',
    alts: [
      'Una alfombra retrato en negro, blanco y gris sobre las baldosas de terracota de una terraza.',
      'La alfombra retrato sobre baldosas color crema, vista desde arriba.',
      'La alfombra en la terraza, cruzada por la sombra de la barandilla.',
      'Primer plano del pelo de la alfombra en blanco, gris y negro.',
      'La alfombra entera, plana sobre baldosas de terracota.',
      'La cara de cerca, con la gorra perfilada en gris claro.',
      'Vídeo: primeros planos de la cara y el pelo de la alfombra terminada, al sol.',
      'Una mano dobla una esquina para enseñar el reverso gris.',
    ],
  },
  CsjWnkaJH1d: {
    title: 'Próximo lanzamiento',
    note: 'Preparando el próximo lanzamiento, borde a borde.',
    alts: ['Fotograma del reel: una mano recorta el borde blanco de una alfombra morada con forma de zapatilla, sobre una mesa de madera.'],
  },
  CstacGGtElT: {
    title: 'El proceso completo',
    note: 'El proceso completo de una alfombra de fantasma rosa.',
    alts: ['Fotograma del reel: una persona hace con tufting una alfombra de un fantasma rosa de dibujos animados, tensada en un bastidor de pared.'],
  },
  CuHLxaNtFBe: {
    title: 'Alfombras zapatilla',
    note: '60 × 40 cm, con un borde de pelo blanco recortado alrededor de la forma.',
    alts: [
      'Dos alfombras con forma de zapatilla, una morada y otra roja, blanca y negra, sobre las baldosas de una terraza.',
      'La alfombra de la zapatilla de caña alta en rojo, blanco y negro.',
      'Primer plano del pelo blanco y los detalles rojos de la alfombra zapatilla.',
      'La alfombra de la zapatilla morada de caña baja sobre las baldosas.',
      'La alfombra de la zapatilla morada vista desde arriba.',
      'Vídeo: la cámara se desliza sobre las dos alfombras zapatilla en las baldosas de la terraza.',
    ],
  },
  CuHMcN2tDiK: {
    title: 'Drop 3',
    note: 'Tres alfombras en un solo reel, y la última de las trece publicaciones.',
    alts: ['Fotograma del reel: una alfombra de un fantasma rosa de dibujos animados junto a dos alfombras zapatilla, una morada y otra roja, blanca y negra, sobre baldosas de terracota.'],
  },
}

export const POSTS: Post[] = IS_ES
  ? POSTS_EN.map((post) => {
      const es = ES[post.id]
      if (!es) return post
      return { ...post, title: es.title, note: es.note, slides: post.slides.map((slide, i) => ({ ...slide, alt: es.alts[i] ?? slide.alt })) }
    })
  : POSTS_EN
