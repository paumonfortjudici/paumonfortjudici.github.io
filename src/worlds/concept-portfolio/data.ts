// Data of the "Slide Deck" world: the five slides, the director's pins, the sound hotspots, the client facts.
// Source of truth for the artwork: public/works/concept-portfolio/art/portfolio.json (alt texts, palette, fonts, bio) and the
// director's guide (what is on each slide). Everything about Ona Ribas is FICTIONAL (name, studios, films, e-mail, phone).
// Positions of pins and hotspots are written in pixels of the 1080 x 1920 slide (measured by looking at each slide) and stored
// as percentages, so they follow the slide at every size.
// Two languages (docs/I18N.md): the words printed on the slides are the work and are quoted as they are (FOLEY PORTFOLIO, SNAP!, the
// film titles); the names of the slides, the alt texts, Pau's design notes and what is said about the client are translated.

import { asset } from '@/lib/asset'
import { t } from '@/lib/lang'

export type Field = 'teal' | 'butter' | 'deep'
export type PinSide = 'l' | 'r' | 't' | 'b'
export type SoundKind = 'snap' | 'crunch' | 'clop' | 'whistle' | 'steps' | 'wave'

export const SLIDE_W = 1080
export const SLIDE_H = 1920

/** pixels of the 1080 x 1920 slide -> percent of the frame */
const X = (px: number): number => Math.round((px / SLIDE_W) * 1000) / 10
const Y = (py: number): number => Math.round((py / SLIDE_H) * 1000) / 10

export interface Pin {
  id: string
  /** percent of the frame */
  x: number
  y: number
  /** where the note opens, so it never covers its own pin (small screens override it) */
  side: PinSide
  title: string
  text: string
}

export interface Hotspot {
  id: string
  kind: SoundKind
  /** box, percent of the frame */
  x: number
  y: number
  w: number
  h: number
  /** the onomatopoeia that pops up with the sound (works without sound too) */
  word: string
  /** accessible name */
  label: string
  /** which corner of the box carries the speaker badge (default top right), so it never covers text */
  corner?: 'tl' | 'tr' | 'bl' | 'br'
}

export interface Slide {
  n: number
  src: string
  /** the word on the caption slate */
  name: string
  /** short title for labels */
  title: string
  alt: string
  field: Field
  pins: Pin[]
  hotspots: Hotspot[]
}

const pin = (id: string, px: number, py: number, side: PinSide, title: string, text: string): Pin => ({ id, x: X(px), y: Y(py), side, title, text })
const hot = (id: string, kind: SoundKind, cx: number, cy: number, w: number, h: number, word: string, label: string, corner?: Hotspot['corner']): Hotspot => ({
  id,
  kind,
  x: X(cx - w / 2),
  y: Y(cy - h / 2),
  w: X(w),
  h: Y(h),
  word,
  label,
  corner,
})

const art = (file: string): string => asset(`/works/concept-portfolio/art/${file}`)

export const SLIDES: Slide[] = [
  {
    n: 1,
    src: art('slide-1.webp'),
    name: t('Cover', 'Portada'),
    title: t('Cover: Foley Portfolio', 'Portada: Foley Portfolio'),
    alt: t(
      'Teal cover: FOLEY PORTFOLIO in fat hand-lettered cream bubble letters with a tomato echo, above a giant furry boom microphone cut out like a sticker, with a yellow sunburst behind it and red SNAP! and CRUNCH! bursts. The tagline reads “The small noises that make a film feel real.”',
      'Portada en teal: FOLEY PORTFOLIO en letras gordas de burbuja color crema, rotuladas a mano, con un eco tomate; debajo, un micrófono de pértiga gigante y peludo recortado como una pegatina, con un sol amarillo detrás y estallidos rojos SNAP! y CRUNCH!. El lema, en inglés, dice: “The small noises that make a film feel real.”',
    ),
    field: 'teal',
    pins: [
      pin(
        '1-1', 1046, 300, 'l',
        t('A title with weight', 'Un título con peso'),
        t(
          'FOLEY PORTFOLIO is hand-lettered in fat, melted bubble capitals with a tomato echo behind them. It is the loudest thing on the slide on purpose, so the deck is a poster before it is a document.',
          'FOLEY PORTFOLIO está rotulado a mano en mayúsculas de burbuja, gordas y derretidas, con un eco tomate detrás. Es lo más ruidoso de la diapositiva a propósito: la presentación es un cartel antes que un documento.',
        ),
      ),
      pin(
        '1-2', 690, 985, 'l',
        t('A real object among the drawings', 'Un objeto real entre los dibujos'),
        t(
          'The windscreen is a 3D render: fur, straps and a rubber grip, cut out like a sticker with a cream edge and a hard shadow. Butter fur on teal is the strongest value contrast here, so it reads before any small text does.',
          'El antiviento es un render 3D: pelo, correas y una empuñadura de goma, recortado como una pegatina con borde crema y sombra dura. Pelo mantequilla sobre teal es el contraste de valor más fuerte que hay aquí, así que se lee antes que cualquier texto pequeño.',
        ),
      ),
      pin(
        '1-3', 410, 1440, 'r',
        t('Noise gets its own shape', 'El ruido tiene su propia forma'),
        t(
          'Sounds are bursts with hand lettering and a hard ink shadow, always in the same family of reds and yellows. Exclamation marks live only here, never in the body copy.',
          'Los sonidos son estallidos con lettering a mano y una sombra dura de tinta, siempre en la misma familia de rojos y amarillos. Los signos de exclamación solo viven aquí, nunca en el texto corrido.',
        ),
      ),
      pin(
        '1-4', 1010, 1180, 'l',
        t('A spotlight and a sound field', 'Un foco y un campo sonoro'),
        t(
          'Each slide gets one yellow burst, always the same yellow, acting as a spotlight. The deep-teal waveform behind the mic is room tone: quiet, so the fur can shout.',
          'Cada diapositiva lleva un solo sol amarillo, siempre el mismo amarillo, que hace de foco. La onda teal oscuro detrás del micro es el ambiente de sala: callada, para que el pelo pueda gritar.',
        ),
      ),
      pin(
        '1-5', 650, 1848, 't',
        t('Footprints from the first slide', 'Huellas desde la primera diapositiva'),
        t(
          'Boot prints appear on all five slides, stamped in uneven ink. Here they walk along the bottom edge and off the page: the first hint that this deck is a journey.',
          'Hay huellas de bota en las cinco diapositivas, estampadas con tinta irregular. Aquí caminan por el borde inferior y se salen de la página: la primera pista de que esta presentación es un viaje.',
        ),
      ),
    ],
    hotspots: [
      hot('1-snap', 'snap', 912, 770, 250, 200, 'SNAP!', t('Play the snap', 'Reproducir el chasquido')),
      hot('1-crunch', 'crunch', 232, 1535, 380, 240, 'CRUNCH!', t('Play the celery crunch', 'Reproducir el crujido del apio')),
    ],
  },
  {
    n: 2,
    src: art('slide-2.webp'),
    name: t('About', 'Sobre mí'),
    title: t('About: I’m Ona Ribas', 'Sobre mí: I’m Ona Ribas'),
    alt: t(
      'Butter slide headed I’M ONA RIBAS in blue hand-cut letters over a yellow sunburst, with a short bio and four 3D-rendered foley props tagged with the noise they fake. Ona, in a lilac sweater and red dungarees, kicks one knee up and claps two coconut halves.',
      'Diapositiva mantequilla con el título I’M ONA RIBAS en letras azules recortadas a mano sobre un sol amarillo, con una bio breve y cuatro objetos de foley en 3D, cada uno etiquetado con el ruido que imita. Ona, con jersey lila y peto rojo, levanta una rodilla y choca dos mitades de coco.',
    ),
    field: 'butter',
    pins: [
      pin(
        '2-1', 790, 196, 'b',
        t('The name crosses the sun', 'El nombre cruza el sol'),
        t(
          'I let the burst run behind the name on purpose. Blue lettering on yellow reads at once, and the rays make the name look lit from behind.',
          'Dejé que el sol pasara por detrás del nombre a propósito. El lettering azul sobre amarillo se lee al instante, y los rayos hacen que el nombre parezca iluminado desde atrás.',
        ),
      ),
      pin(
        '2-2', 660, 744, 'b',
        t('The joke is in her name', 'El chiste está en su nombre'),
        t(
          'Ona means wave in Catalan, so waves and waveforms keep coming back, here as a small ink curl. One small joke per slide, delivered flat: that is her kind of humour.',
          'Ona significa ola en catalán, así que las olas y las ondas de sonido vuelven una y otra vez; aquí, como un pequeño rizo de tinta. Un chiste pequeño por diapositiva, dicho sin pestañear: ese es su humor.',
        ),
      ),
      pin(
        '2-3', 548, 1380, 'r',
        t('Props tagged with what they fake', 'Objetos etiquetados con lo que imitan'),
        t(
          'Four real objects, each tagged with the noise it makes: celery is bones, cabbage is stabs. They are 3D renders cut out like stickers, stepping down from top right to bottom left.',
          'Cuatro objetos reales, cada uno etiquetado con el ruido que hace: el apio son huesos, la col son puñaladas. Son renders 3D recortados como pegatinas, que bajan en escalera de arriba a la derecha a abajo a la izquierda.',
        ),
      ),
      pin(
        '2-4', 725, 940, 'l',
        t('One Ona, drawn once', 'Una sola Ona, dibujada una vez'),
        t(
          'Her face, hair, hoop earring, hands and boots come from one model sheet, so she is the same Ona on every slide, in the same lilac sweater, tomato dungarees and odd socks. I fixed her face once and never redraw it.',
          'Su cara, su pelo, el aro, las manos y las botas salen de una sola hoja de modelo, así que es la misma Ona en todas las diapositivas, con el mismo jersey lila, el peto tomate y los calcetines desparejados. Fijé su cara una vez y no la vuelvo a dibujar.',
        ),
      ),
      pin(
        '2-5', 200, 1832, 't',
        t('A teal floor under a butter page', 'Un suelo teal bajo una página mantequilla'),
        t(
          'The deck alternates teal, butter and deep teal. On this butter slide a teal floor grounds her and carries the footprints in butter.',
          'La presentación alterna teal, mantequilla y teal oscuro. En esta diapositiva mantequilla, un suelo teal la asienta y lleva las huellas en mantequilla.',
        ),
      ),
    ],
    hotspots: [hot('2-clop', 'clop', 880, 1030, 330, 260, 'CLIP-CLOP!', t('Play the coconut clip-clop', 'Reproducir el clip-clop de los cocos'))],
  },
  {
    n: 3,
    src: art('slide-3.webp'),
    name: t('Work', 'Trabajo'),
    title: t('Selected projects', 'Proyectos seleccionados'),
    alt: t(
      'Deep-teal slide, SELECTED PROJECTS in scratchy cream lettering: Salt Season (2025), Kettle & Crow (2024) and The Understudy Moon (2023), each with a flat, loud comic panel of giant boots on a salt flat, a screaming kettle under a crow with umbrella wings, and a smiling paper moon.',
      'Diapositiva teal oscuro, SELECTED PROJECTS en lettering crema rayado: Salt Season (2025), Kettle & Crow (2024) y The Understudy Moon (2023), cada uno con una viñeta de cómic plana y chillona: unas botas gigantes en un salar, una tetera que grita bajo un cuervo con alas de paraguas y una luna de papel que sonríe.',
    ),
    field: 'deep',
    pins: [
      pin(
        '3-1', 252, 104, 'b',
        t('Same header, every slide', 'La misma cabecera en todas'),
        t(
          'Thirty small rules keep five slides one family. The first one: this header row sits on the same baseline, in the same size, on every slide.',
          'Treinta reglas pequeñas hacen de cinco diapositivas una sola familia. La primera: esta fila de cabecera está en la misma línea base, al mismo tamaño, en todas las diapositivas.',
        ),
      ),
      pin(
        '3-2', 1046, 430, 'l',
        t('A different hand for every title', 'Una mano distinta para cada título'),
        t(
          'PROJECTS is cut like torn paper and scratched with a dry marker, where the cover is melted bubble letters. Every title has its own hand, but all of them sit in the same margins with an echo behind.',
          'PROJECTS está cortado como papel rasgado y rayado con un rotulador seco, mientras que la portada son letras de burbuja derretidas. Cada título tiene su propia mano, pero todos respetan los mismos márgenes y llevan un eco detrás.',
        ),
      ),
      pin(
        '3-3', 815, 664, 'r',
        t('Years in sun yellow', 'Los años, en amarillo sol'),
        t(
          'Years are the loudest text after the title: Anybody at 140% width, sun yellow on deep teal. You can still read them when the slide is a thumbnail.',
          'Los años son el texto más ruidoso después del título: Anybody al 140 % de anchura, amarillo sol sobre teal oscuro. Se siguen leyendo cuando la diapositiva es una miniatura.',
        ),
      ),
      pin(
        '3-4', 604, 1108, 'r',
        t('A path between projects', 'Un camino entre proyectos'),
        t(
          'Text and picture swap sides block by block, and steel footprints walk from the first project to the second and on to the third, so the eye follows the trail.',
          'Texto e imagen cambian de lado bloque a bloque, y unas huellas color acero caminan del primer proyecto al segundo y de ahí al tercero, para que el ojo siga el rastro.',
        ),
      ),
      pin(
        '3-5', 1000, 1040, 'l',
        t('Each project is a tiny joke', 'Cada proyecto es un chiste diminuto'),
        t(
          'The panels are flat, loud screenprint-style pictures: a kettle screams under a crow whose wings are umbrellas. Each one sits on its own colour, so the three silhouettes never blur together.',
          'Las viñetas son imágenes planas y chillonas, al estilo de la serigrafía: una tetera grita bajo un cuervo con paraguas por alas. Cada una va sobre su propio color, así que las tres siluetas nunca se confunden.',
        ),
      ),
    ],
    hotspots: [hot('3-whistle', 'whistle', 810, 1196, 360, 330, 'WHEEE!', t('Play the kettle whistle', 'Reproducir el silbido de la tetera'))],
  },
  {
    n: 4,
    src: art('slide-4.webp'),
    name: t('Background', 'Trayectoria'),
    title: t('Experience and education', 'Experiencia y formación'),
    alt: t(
      'Butter slide headed EXPERIENCE & EDUCATION in loaded-brush lettering: a deep-teal wall of pinned waveforms, a film strip, tickets and a cassette, with Ona at a mixing desk in yellow headphones and a speaker with a sleeping cat. Below, a footprint trail links four timeline entries from film school in 2012 to Casa Grava Studio today.',
      'Diapositiva mantequilla con el título EXPERIENCE & EDUCATION en lettering de pincel cargado: una pared teal oscuro con ondas de sonido clavadas con chinchetas, una tira de película, entradas y un casete, y Ona en una mesa de mezclas con auriculares amarillos y un altavoz con un gato dormido encima. Debajo, un rastro de huellas une cuatro hitos de una línea de tiempo, de la escuela de cine en 2012 a Casa Grava Studio hoy.',
    ),
    field: 'butter',
    pins: [
      pin(
        '4-1', 905, 330, 'l',
        t('A title that shouts down the page', 'Un título que grita página abajo'),
        t(
          'The two lines are lettered with a loaded brush, every letter a different size, and the ampersand opens the second line on purpose. It is the only title that leans on the page like a poster.',
          'Las dos líneas están rotuladas con un pincel cargado, cada letra de un tamaño, y el ampersand abre la segunda línea a propósito. Es el único título que se apoya en la página como un cartel.',
        ),
      ),
      pin(
        '4-2', 290, 646, 'b',
        t('A wall of pinned memories', 'Una pared de recuerdos clavados'),
        t(
          'A waveform print, a film strip, ADMIT ONE and TAKE 12 tickets, a call sheet with SC 24 circled, a cassette. Every piece is an object you can name at a glance, cut out like a sticker.',
          'Una onda impresa, una tira de película, entradas ADMIT ONE y TAKE 12, una orden de rodaje con SC 24 rodeado, un casete. Cada pieza es un objeto que nombras de un vistazo, recortado como una pegatina.',
        ),
      ),
      pin(
        '4-3', 668, 684, 'l',
        t('Same Ona, new pose', 'La misma Ona, otra pose'),
        t(
          'Seated at her desk with the headphones on her head, not round her neck. Same face and costume, side-on this time, so she stays Ona in any position.',
          'Sentada en su mesa con los auriculares puestos, no al cuello. Misma cara y mismo vestuario, esta vez de perfil, para que siga siendo Ona en cualquier postura.',
        ),
      ),
      pin(
        '4-4', 800, 636, 'b',
        t('The burst changes job', 'El sol cambia de trabajo'),
        t(
          'Yellow on deep teal reads strongly, so here the burst can sit right behind her head like a studio lamp, and a few rays spill out over the panel edge.',
          'El amarillo sobre teal oscuro se lee con fuerza, así que aquí el sol puede ir justo detrás de su cabeza, como una lámpara de estudio, y algunos rayos se salen por el borde del panel.',
        ),
      ),
      pin(
        '4-5', 121, 1440, 'r',
        t('A career as a walk', 'Una carrera como un paseo'),
        t(
          'The timeline is a trail of footprints, toes up, four stops from film school to the studio. It climbs towards the desk scene, so the story ends where she sits now.',
          'La línea de tiempo es un rastro de huellas, con las puntas hacia arriba: cuatro paradas, de la escuela de cine al estudio. Sube hacia la escena de la mesa, así que la historia acaba donde ella está sentada ahora.',
        ),
      ),
    ],
    hotspots: [hot('4-steps', 'steps', 121, 1420, 120, 580, 'THUMP!', t('Play the footsteps', 'Reproducir los pasos'), 'tl')],
  },
  {
    n: 5,
    src: art('slide-5.webp'),
    name: t('Contact', 'Contacto'),
    title: t('Contact: Thanks for listening', 'Contacto: Thanks for listening'),
    alt: t(
      'Teal closing slide, THANKS FOR LISTENING in hand-lettered cream letters, with Ona walking off at sunrise, waving back, a boom pole in one hand and a duffel bag with a black cat on her back. A deep-teal card lists her email, website, phone and base in Girona, with a tag saying she is available from January 2027.',
      'Diapositiva final en teal, THANKS FOR LISTENING en letras crema rotuladas a mano, con Ona alejándose al amanecer, saludando hacia atrás, con una pértiga en una mano y, a la espalda, una bolsa de deporte con un gato negro. Una tarjeta teal oscuro recoge su correo, su web, su teléfono y su base en Girona, con una etiqueta que dice que está disponible desde enero de 2027.',
    ),
    field: 'teal',
    pins: [
      pin(
        '5-1', 1046, 440, 'l',
        t('Open and close on teal', 'Abrir y cerrar en teal'),
        t(
          'The closing title mirrors the cover: hand-lettered in butter on teal, with the same echo behind. Starting and ending on the same field is the first and last beat of the rhythm.',
          'El título final es el espejo de la portada: rotulado a mano en mantequilla sobre teal, con el mismo eco detrás. Empezar y acabar sobre el mismo fondo es el primer y el último golpe del ritmo.',
        ),
      ),
      pin(
        '5-2', 960, 1180, 'l',
        t('The burst becomes a sunrise', 'El sol se vuelve amanecer'),
        t(
          'The same yellow burst, cut in half by the ground line, turns into a sunrise. She walks off looking back and waving, which is how this deck says goodbye.',
          'El mismo sol amarillo, cortado por la mitad por la línea del suelo, se convierte en un amanecer. Ella se va mirando atrás y saludando: así dice adiós esta presentación.',
        ),
      ),
      pin(
        '5-3', 1000, 746, 'l',
        t('A gag that pays off', 'Un gag con remate'),
        t(
          'Foley people call a furry mic windscreen a dead cat. It is the big fur on slide 1 and the small one on her boom pole here; the live cat on the duffel is the joke.',
          'La gente del foley llama “dead cat” (gato muerto) al antiviento peludo de un micro. Es el pelo grande de la diapositiva 1 y el pequeño de su pértiga aquí; el gato vivo de la bolsa es el chiste.',
        ),
      ),
      pin(
        '5-4', 234, 1262, 't',
        t('The trail keeps walking', 'El rastro sigue caminando'),
        t(
          'On slide 4 the prints climb up to her desk. Here they run along the horizon, toes pointing right, the way she is walking. Same boots, same trail: the whole deck is one walk from cover to goodbye.',
          'En la diapositiva 4 las huellas suben hasta su mesa. Aquí van por el horizonte, con las puntas hacia la derecha, hacia donde ella camina. Las mismas botas, el mismo rastro: toda la presentación es un solo paseo, de la portada al adiós.',
        ),
      ),
      pin(
        '5-5', 880, 1432, 't',
        t('Contact comes second', 'El contacto va en segundo lugar'),
        t(
          'After the title, the card is the next thing you read: celery labels, then butter values set large on deep teal. The address and phone are invented on purpose.',
          'Después del título, la tarjeta es lo siguiente que lees: etiquetas en apio y, después, los datos en mantequilla, grandes, sobre teal oscuro. La dirección y el teléfono son inventados a propósito.',
        ),
      ),
    ],
    hotspots: [hot('5-wave', 'wave', 300, 905, 290, 170, 'BYE!', t('Play the goodbye wave', 'Reproducir el saludo de despedida'))],
  },
]

export const SLIDE_COUNT = SLIDES.length

/** the wide sheet (five slides side by side, 504 px each + 20 px gutters) used by the contact-sheet overview */
export const SHEET = {
  src: art('sheet.webp'),
  w: 2600,
  h: 896,
  slideW: 504,
  gutter: 20,
  alt: t(
    'All five portfolio slides side by side: a teal cover, a butter About page, a deep-teal Projects page, a butter Experience page and a teal Contact page, each with its own hand lettering, footprints and sunbursts.',
    'Las cinco diapositivas del portfolio, una al lado de otra: una portada teal, una página “sobre mí” mantequilla, una página de proyectos teal oscuro, una página de experiencia mantequilla y una página de contacto teal, cada una con su propio lettering a mano, sus huellas y sus soles.',
  ),
}

// ---- the client (invented) ---------------------------------------------------------------------------------------------
// The film titles are printed on slide 3: they stay as they are. What is said about them is translated.
export const CLIENT = {
  name: 'Ona Ribas',
  profession: t('Foley artist and sound designer', 'Artista de foley y diseñadora de sonido'),
  city: t('Girona, Catalonia', 'Girona, Cataluña'),
  since: 2016,
  bio: t(
    'Ona gives films their footsteps, rustling coats, slamming doors and sighs. For ten years she has worked in a studio full of gravel, celery and old shoes: first as a foley walker, then cutting foley for 22 films, and now performing it herself on features, series, shorts and games. She talks to directors in objects (“this scene is wet cardboard”) and keeps one very patient neighbour.',
    'Ona pone a las películas sus pasos, sus abrigos que crujen, sus portazos y sus suspiros. Lleva diez años trabajando en un estudio lleno de grava, apio y zapatos viejos: primero como foley walker, después montando el foley de 22 películas y ahora interpretándolo ella misma en largos, series, cortos y videojuegos. Habla con los directores en objetos (“esta escena es cartón mojado”) y conserva un vecino muy paciente.',
  ),
  availability: t('Available from January 2027', 'Disponible desde enero de 2027'),
  availabilityNote: t('Features, series, shorts and games.', 'Largos, series, cortos y videojuegos.'),
  projects: [
    {
      year: 2025,
      title: 'Salt Season',
      kind: t('Feature', 'Largometraje'),
      how: t('Footsteps, cloth', 'Pasos, telas'),
      line: t('Two hundred kilometres of desert footsteps, recorded in a kitchen with six kilos of salt.', 'Doscientos kilómetros de pasos por el desierto, grabados en una cocina con seis kilos de sal.'),
    },
    {
      year: 2024,
      title: 'Kettle & Crow',
      kind: t('Short film', 'Cortometraje'),
      how: t('Props, wings', 'Objetos, alas'),
      line: t('A kettle that screams, a crow that never lands, and one umbrella playing the wings.', 'Una tetera que grita, un cuervo que nunca se posa y un paraguas que hace de alas.'),
    },
    {
      year: 2023,
      title: 'The Understudy Moon',
      kind: t('Stop-motion series', 'Serie de stop-motion'),
      how: t('Paper, creaks', 'Papel, crujidos'),
      line: t('Eight episodes of paper wings, cardboard footsteps and a moon that creaks when it smiles.', 'Ocho episodios de alas de papel, pasos de cartón y una luna que cruje cuando sonríe.'),
    },
  ],
} as const

export interface Swatch {
  name: string
  hex: string
  role: string
  /** the CSS custom property that carries this colour on the world (--cp-<v>) */
  v: string
}

/** the deck's palette, with the role each colour plays (portfolio.json) */
export const PALETTE: Swatch[] = [
  { name: 'Teal', hex: '#007E9B', role: t('field of slides 1 and 5', 'fondo de las diapositivas 1 y 5'), v: 'teal' },
  { name: t('Butter', 'Mantequilla'), hex: '#FDEFAF', role: t('field of slides 2 and 4; type on teal and deep teal', 'fondo de las diapositivas 2 y 4; texto sobre teal y teal oscuro'), v: 'butter' },
  { name: t('Deep teal', 'Teal oscuro'), hex: '#1B6885', role: t('field of slide 3; type on butter; panels', 'fondo de la diapositiva 3; texto sobre mantequilla; paneles'), v: 'deep' },
  { name: t('Steel', 'Acero'), hex: '#63A0AC', role: t('secondary shapes, halftone on teal', 'formas secundarias, trama sobre teal'), v: 'steel' },
  { name: t('Ink', 'Tinta'), hex: '#101820', role: t('linework, hair, shoes, hard shadows', 'líneas, pelo, zapatos, sombras duras'), v: 'ink' },
  { name: t('Paper', 'Papel'), hex: '#F6F0DC', role: t('frames, collage, tickets, boot soles', 'marcos, collage, entradas, suelas de bota'), v: 'paper' },
  { name: t('Sun', 'Sol'), hex: '#F2C62F', role: t('sunbursts, headphones, numerals', 'soles, auriculares, cifras'), v: 'sun' },
  { name: t('Tomato', 'Tomate'), hex: '#E8553E', role: t('dungarees, sound bursts, years on butter', 'peto, estallidos de sonido, años sobre mantequilla'), v: 'tomato' },
  { name: t('Salmon', 'Salmón'), hex: '#F2A29A', role: t('blush, tape, halftone dots on butter', 'rubor, cinta, puntos de trama sobre mantequilla'), v: 'salmon' },
  { name: t('Lilac', 'Lila'), hex: '#B58AD6', role: t('sweater, moon sky', 'jersey, cielo de la luna'), v: 'lilac' },
  { name: t('Periwinkle', 'Lavanda'), hex: '#7A8CE8', role: t('hardware: mic clamps, umbrella, duffel', 'accesorios: pinzas del micro, paraguas, bolsa'), v: 'peri' },
  { name: t('Celery', 'Apio'), hex: '#9CCF9A', role: t('celery, cabbage, labels on deep teal', 'apio, col, etiquetas sobre teal oscuro'), v: 'celery' },
]

export const FONTS = [
  {
    name: t('Hand lettering', 'Lettering a mano'),
    role: t('Titles and sound bursts', 'Títulos y onomatopeyas'),
    detail: t(
      'Every slide has its own lettering, drawn by hand and never typed: bubble, torn paper, scratched marker, loaded brush.',
      'Cada diapositiva tiene su propio lettering, dibujado a mano y nunca tecleado: burbuja, papel rasgado, rotulador rayado, pincel cargado.',
    ),
    loaded: false,
  },
  {
    name: 'Anybody',
    role: t('Years, numerals and the seal', 'Años, cifras y el sello'),
    detail: t(
      'Variable font at weight 700, stretched to 140% width; a different width (50 to 150) is possible for every letter.',
      'Fuente variable en peso 700, estirada al 140 % de anchura; cada letra puede tener una anchura distinta (de 50 a 150).',
    ),
    loaded: true,
  },
  {
    name: 'Syne',
    role: t('Labels, subheads and project titles', 'Etiquetas, subtítulos, proyectos'),
    detail: t('Bold 700, caps or small caps, tracked wide.', 'Bold 700, en mayúsculas o versalitas, con mucho espaciado.'),
    loaded: false,
  },
  {
    name: 'DM Sans',
    role: t('Body copy', 'Texto corrido'),
    detail: t('Medium 500, with italic for asides.', 'Medium 500, con cursiva para los apartes.'),
    loaded: false,
  },
] as const

/** the lockup of the guide's own example, CRUNCH, with its per-letter widths (the live sample in the panel) */
export const SAMPLE = { word: 'CRUNCH', widths: [150, 90, 70, 100, 120, 90] }

/** the stage title painted on the wall: letters with their own widths, like the deck's lockups */
export const WALL_TITLE: { text: string; widths: number[] }[] = [
  { text: 'ONA RIBAS', widths: [140, 78, 140, 100, 112, 56, 150, 72, 140] },
  { text: 'FOLEY PORTFOLIO', widths: [150, 100, 60, 50, 140, 100, 145, 90, 60, 130, 70, 130, 55, 50, 140] },
]
