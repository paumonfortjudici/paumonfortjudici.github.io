// Every visible string of the Slide Deck world, in English and Spanish (docs/I18N.md). Warm, direct, first person where it is Pau talking.
// No arrow glyphs (the faces have none: icons are drawn), no em dashes, typographic apostrophes.
// Honesty: Ona Ribas is an invented client. Pau's part: the brief, the art direction, the system and the layout decisions.
// The artwork was produced with AI-assisted tools under that direction (docs/ART_DIRECTION.md 12.1).
// The words printed on the slides (FOLEY PORTFOLIO, SNAP!, the film titles) are the work: they stay as they were made.

import { pad2 } from '@/lib/copy'
import { t } from '@/lib/lang'
import { SLIDE_COUNT } from './data'

export const COPY = {
  /** the world's only heading (the Cover owns the h1), read by screen readers */
  heading: t('Ona Ribas: a foley portfolio, shown as a pitch', 'Ona Ribas: un portfolio de foley, presentado como un pitch'),
  intro: t(
    'A five-slide portfolio deck for Ona Ribas, an invented foley artist from Girona. Move along the lane to flip through it. Present shows it full screen, Design notes explains each choice I made, and Sound turns the props into instruments.',
    'Un portfolio de cinco diapositivas para Ona Ribas, una artista de foley inventada, de Girona. Muévete por el carril para pasarlas. Presentar lo muestra a pantalla completa, Notas de diseño explica cada decisión que tomé y Sonido convierte los objetos en instrumentos.',
  ),

  /** the rubber stamp over the slide in the middle */
  stamp: { text: t('Concept', 'Concepto'), sub: t('Invented client', 'Clienta inventada') },

  callsheet: {
    head: t('Call sheet', 'Citación'),
    day: t('Pitch day', 'Día de pitch'),
    rows: t<readonly (readonly [string, string])[]>(
      [
        ['Client', 'Ona Ribas, foley artist (invented)'],
        ['Deck', 'A five-slide portfolio, 9:16'],
        ['My part', 'The brief, the rules and the art direction'],
        ['Try', 'Present, Design notes, Sound'],
      ],
      [
        ['Clienta', 'Ona Ribas, artista de foley (inventada)'],
        ['Pieza', 'Un portfolio de cinco diapositivas, 9:16'],
        ['Mi parte', 'El encargo, las reglas y la dirección de arte'],
        ['Prueba', 'Presentar, Notas de diseño, Sonido'],
      ],
    ),
  },

  wrap: {
    head: t('That’s a wrap', '¡Y corten!'),
    day: t('Take 1', 'Toma 1'),
    rows: t<readonly (readonly [string, string])[]>(
      [
        ['Scene', 'Five of five, the last slide'],
        ['Client', 'Invented, like her phone number'],
        ['Next', 'Roll the credits: how this deck was made'],
      ],
      [
        ['Escena', 'Cinco de cinco, la última diapositiva'],
        ['Clienta', 'Inventada, como su teléfono'],
        ['Después', 'Los créditos: así se hizo esta presentación'],
      ],
    ),
  },

  bar: {
    label: t('Deck tools', 'Herramientas de la presentación'),
    stage: t('Presentation room', 'Sala de presentación'),
    present: t('Present', 'Presentar'),
    notes: t('Design notes', 'Notas de diseño'),
    notesShort: t('Notes', 'Notas'),
    notesLabel: (n: number): string => t(`Design notes, ${n} on this slide`, `Notas de diseño, ${n} en esta diapositiva`),
    sound: t('Sound', 'Sonido'),
    sheet: t('Sheet', 'Hoja'),
    about: t('About Ona', 'Sobre Ona'),
    on: 'ON',
    off: 'OFF',
  },

  lane: {
    label: t('Slides of the Ona Ribas deck', 'Diapositivas de la presentación de Ona Ribas'),
    roleDescription: t('carousel', 'carrusel'),
    slideRole: t('slide', 'diapositiva'),
    hint: t('Drag, scroll or use the arrow keys', 'Arrastra, desplázate o usa las flechas'),
    prev: t('Previous', 'Anterior'),
    next: t('Next', 'Siguiente'),
    goTo: (n: number, title: string): string => t(`Go to slide ${n}: ${title}`, `Ir a la diapositiva ${n}: ${title}`),
    slideLabel: (n: number, title: string): string => t(`Slide ${n} of ${SLIDE_COUNT}: ${title}`, `Diapositiva ${n} de ${SLIDE_COUNT}: ${title}`),
    /** the slate under a slide. It shares its row with the Loupe tab, so the Spanish says "Diapo" (five letters, like "Slide") */
    caption: (n: number): string => t(`Slide ${pad2(n)} / ${pad2(SLIDE_COUNT)}`, `Diapo ${pad2(n)} / ${pad2(SLIDE_COUNT)}`),
    announce: (n: number, title: string): string => t(`Slide ${n} of ${SLIDE_COUNT}: ${title}`, `Diapositiva ${n} de ${SLIDE_COUNT}: ${title}`),
    trailLabel: t('Slide trail', 'Recorrido de diapositivas'),
    trailStep: (n: number, title: string): string => t(`Slide ${n}: ${title}`, `Diapositiva ${n}: ${title}`),
  },

  loupe: {
    button: t('Loupe', 'Lupa'),
    on: t('Loupe on. The arrow keys move it, Enter or Escape puts it away.', 'Lupa activada. Las flechas la mueven; Intro o Escape la guardan.'),
    off: t('Loupe off.', 'Lupa guardada.'),
    laneHint: t('Press Enter to open the loupe on this slide.', 'Pulsa Intro para abrir la lupa sobre esta diapositiva.'),
    hint: t('Tiny print? Try the loupe', '¿Letra pequeña? Usa la lupa'),
  },

  notes: {
    pin: (k: number, total: number, title: string): string => t(`Design note ${k} of ${total}: ${title}`, `Nota de diseño ${k} de ${total}: ${title}`),
    kicker: (k: number, total: number): string => t(`Note ${pad2(k)} / ${pad2(total)}`, `Nota ${pad2(k)} / ${pad2(total)}`),
    signature: 'Pau',
    on: t('Design notes on.', 'Notas de diseño activadas.'),
    off: t('Design notes off.', 'Notas de diseño desactivadas.'),
  },

  sound: {
    on: t('Sound board on. Press a prop to hear it.', 'Mesa de sonidos encendida. Pulsa un objeto para oírlo.'),
    off: t('Sound board off.', 'Mesa de sonidos apagada.'),
    honest: t('Synthesised in your browser: no recordings', 'Sintetizado en tu navegador: sin grabaciones'),
    honestShort: t('Synthesised here: no recordings', 'Sintetizado aquí: sin grabaciones'),
    help: t(
      'Turns the props on the slides into instruments. Off until you switch it on. Synthesised in your browser: no recordings.',
      'Convierte los objetos de las diapositivas en instrumentos. Apagado hasta que lo enciendas. Sintetizado en tu navegador: sin grabaciones.',
    ),
    hint: t('Tap the props on the slide', 'Toca los objetos de la diapositiva'),
    unavailable: t('This browser cannot make sound.', 'Este navegador no puede emitir sonido.'),
    heard: (word: string): string => `${word}`,
  },

  sheet: {
    title: t('Contact sheet', 'Hoja de contactos'),
    sub: t('Five frames, one deck. Pick one and the lane goes there.', 'Cinco fotogramas, una presentación. Elige uno y el carril va hasta él.'),
    close: t('Back to the deck', 'Volver'),
    frame: (n: number, title: string): string => t(`Frame ${n}: ${title}`, `Fotograma ${n}: ${title}`),
  },

  present: {
    label: (n: number): string => t(`Presenting, slide ${n} of ${SLIDE_COUNT}`, `Presentando, diapositiva ${n} de ${SLIDE_COUNT}`),
    leave: t('Leave', 'Salir'),
    concept: t('Concept, invented client', 'Concepto, clienta inventada'),
    prev: t('Previous slide', 'Diapositiva anterior'),
    next: t('Next slide', 'Diapositiva siguiente'),
    keys: t('Arrows, space, Home, End', 'Flechas, espacio, Inicio, Fin'),
    notesKey: t('N for design notes', 'N para las notas de diseño'),
    swipe: t('Swipe to turn', 'Desliza para pasar'),
  },

  panel: {
    tab: t('About Ona', 'Sobre Ona'),
    close: t('Back to the deck', 'Volver'),
    invented: t('Invented client', 'Clienta inventada'),
    inventedLine: t(
      'Ona Ribas, her studios, films, e-mail and phone number are all made up.',
      'Ona Ribas, sus estudios, sus películas, su correo y su teléfono son todos inventados.',
    ),
    projectsTitle: t('Three projects, all invented', 'Tres proyectos, todos inventados'),
    availabilityTitle: t('Availability', 'Disponibilidad'),
    briefTitle: t('What she asked for', 'Lo que pidió'),
    briefTag: t('Invented brief', 'Encargo inventado'),
    brief: t(
      'Ona wanted something she could send to a director in one message: five slides, nothing that looks like a sound library, and room for a joke. She wanted to be shown as someone who turns celery into bones, with her footsteps in it somewhere. I kept the brief short so the deck could be short too.',
      'Ona quería algo que pudiera mandar a un director en un solo mensaje: cinco diapositivas, nada que parezca una librería de sonidos y sitio para una broma. Quería que se la viera como alguien que convierte el apio en huesos, con sus pasos por algún lado. Dejé el encargo corto para que la presentación también lo fuera.',
    ),
    paletteTitle: t('Palette', 'Paleta'),
    paletteHint: t('Click a colour to copy its code.', 'Haz clic en un color para copiar su código.'),
    copySwatch: (name: string, hex: string): string => t(`Copy ${name}, ${hex}`, `Copiar ${name}, ${hex}`),
    copied: t('Copied', 'Copiado'),
    copiedToast: (hex: string): string => t(`Copied ${hex}`, `${hex} copiado`),
    fontsTitle: t('Fonts', 'Tipografías'),
    fontsNote: t(
      'Only Anybody is loaded on this page. Syne and DM Sans are named here and live inside the slide images; the lettering is drawn, so it is not a font.',
      'En esta página solo se carga Anybody. Syne y DM Sans se nombran aquí y viven dentro de las imágenes de las diapositivas; el lettering está dibujado, así que no es una fuente.',
    ),
    sampleLabel: t('Live sample of Anybody', 'Muestra en vivo de Anybody'),
    widthLabel: t('Width axis', 'Anchura'),
    mixLabel: t('Mix the widths', 'Mezclar'),
    mixOn: t('Per letter', 'Por letra'),
    mixOff: t('Even', 'Uniforme'),
    mixHelp: t(
      'The big titles are hand-lettered, so each has its own shapes. This is the width axis of Anybody, the face of the years and the seal: every letter can take its own width.',
      'Los títulos grandes están rotulados a mano, así que cada uno tiene sus propias formas. Este es el eje de anchura de Anybody, la tipografía de los años y del sello: cada letra puede tener su propia anchura.',
    ),
    licence: 'SIL OFL 1.1',
  },

  credits: {
    title: t('How this deck was made', 'Así se hizo esta presentación'),
    /** the two lines of the stretched heading (each is fitted to the full width of its box) */
    titleLines: t<readonly string[]>(['HOW THIS DECK', 'WAS MADE'], ['ASÍ SE HIZO ESTA', 'PRESENTACIÓN']),
    p1: t(
      'Ona Ribas is not real. Her name, her studios, her films, her e-mail and her phone number are all made up (the address ends in .example and the phone is zeros).',
      'Ona Ribas no existe. Su nombre, sus estudios, sus películas, su correo y su teléfono son inventados (la dirección acaba en .example y el teléfono son ceros).',
    ),
    stripCaption: t('Five slides, one family: teal, butter, deep teal, butter, teal.', 'Cinco diapositivas, una familia: teal, mantequilla, teal oscuro, mantequilla, teal.'),
    p2: t(
      'What is real is the design. I wrote the brief, set the rules (grid, palette, type, the footprints and the sunbursts) and art-directed every slide. The pieces (the lettering, Ona, the props, the panels) were generated with AI-assisted tools under that direction, one at a time, then cut out and composed into the slides.',
      'Lo que sí es real es el diseño. Escribí el encargo, fijé las reglas (retícula, paleta, tipografía, las huellas y los soles) e hice la dirección de arte de cada diapositiva. Las piezas (el lettering, Ona, los objetos, las viñetas) se generaron con herramientas asistidas por IA bajo esa dirección, una a una, y después se recortaron y se compusieron en las diapositivas.',
    ),
  },
}
