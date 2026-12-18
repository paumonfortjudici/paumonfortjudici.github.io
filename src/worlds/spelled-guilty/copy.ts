// Visible strings of the Spelled Guilty world, English and Spanish side by side (docs/I18N.md). First person where Pau talks, sentence case, no spoilers
// (no hints, no solutions, no hidden messages, nobody is named innocent or guilty), no price, ISBN, date, ratings or Kindle.
// Credits (docs/ART_DIRECTION.md 12.1): written, art-directed and published by Pau; puzzles and layout come from a custom book engine.
// Pau decided on 2026-10-29 that this world says nothing about how the pictures or stories were made.
// Typography: "6 × 9 in" and "13 × 13" use no-break spaces; "line-up" carries an invisible word joiner (U+2060) after its hyphen
// so a sentence never breaks it across two lines.

import { t } from '@/lib/lang'
import type { Difficulty } from './data'

// The book is written in English: its title, the case titles and settings, the cover and the sample pages are the work and stay as
// printed in both languages. Only what Pau says about the book is translated.

const pad2 = (n: number): string => String(n).padStart(2, '0')

export const SG = {
  room: {
    lightsGroup: t('Room lights', 'Luces de la sala'),
    lightsOn: t('Lights on', 'Con luz'),
    lightsOff: t('Lights off', 'A oscuras'),
    aim: t('Aim the beam', 'Mueve el haz'),
    aimLabel: t('Aim the flashlight beam with the arrow keys', 'Apunta el haz de la linterna con las flechas del teclado'),
    aimNote: t('Arrow keys aim the beam. Enter sends it back to the book.', 'Las flechas mueven el haz. Intro lo devuelve al libro.'),
    hint: t('move the light', 'mueve la luz'),
  },
  poster: {
    exhibit: t('Exhibit A', 'Prueba A'),
    titleA: 'Spelled',
    titleB: 'Guilty',
    strip: t('Four suspects. One killer.', 'Cuatro sospechosos. Un asesino.'),
    blurb: t('A murder-mystery word search for adults: 80 original cases, four illustrated suspects each, art-directed and published by me.', 'Una sopa de letras de crímenes y misterio para adultos: 80 casos originales con cuatro sospechosos ilustrados cada uno. La dirección de arte y la publicación son mías.'),
    open: t('Open the case', 'Abre el caso'),
    facts: [
      { n: '80', l: t('cases', 'casos') },
      { n: '320', l: t('suspects', 'sospechosos') },
      { n: '214', l: t('pages', 'páginas') },
    ],
    turn: t('Turn the book', 'Gira el libro'),
    poses: { front: t('Front', 'Portada'), spine: t('Spine', 'Lomo'), back: t('Back', 'Contra') },
    /** aria-roledescription of the stage */
    stageRole: t('3D book', 'libro en 3D'),
    stage: t('The Spelled Guilty paperback in 3D. Drag to turn it, use the left and right arrow keys, or press Enter to open the case.', 'El libro Spelled Guilty, en rústica y en 3D. Arrástralo para girarlo, usa las flechas izquierda y derecha o pulsa Intro para abrir el caso.'),
    backAlt: t('Back cover of Spelled Guilty.', 'Contraportada de Spelled Guilty.'),
    frontAlt:
      t('Front cover of Spelled Guilty by Pau Monfort: a navy cover with the title in cream and red capitals, a taped word-search note and four illustrated suspects, A to D.', 'Portada de Spelled Guilty, de Pau Monfort: una cubierta azul marino con el título en mayúsculas de color crema y rojo, una nota con una sopa de letras pegada con cinta y cuatro sospechosos ilustrados, de la A a la D.'),
  },
  reader: {
    exhibit: t('Exhibit B', 'Prueba B'),
    title: t('The case file', 'El expediente'),
    sub: t('Sample pages from the book: how to solve a case, the scorecard and six cases, from easy to hard. Drag a corner, press the arrow keys or use the tabs.', 'Páginas de muestra del libro: cómo resolver un caso, el marcador y seis casos, de fácil a difícil. Arrastra una esquina, pulsa las flechas o usa las pestañas.'),
    bookLabel: t('Spelled Guilty, sample pages', 'Spelled Guilty, páginas de muestra'),
    pages: (left: number | string, right: number | string, total: number) =>
      t(`Sample pages ${left} and ${right} of ${total}`, `Páginas de muestra ${left} y ${right} de ${total}`),
    indexLabel: t('Find a case', 'Busca un caso'),
    indexTitle: t('Find a case', 'Busca un caso'),
    spread: (n: number, of: number) => t(`Spread ${n} of ${of}`, `Doble página ${n} de ${of}`),
    closed: t('Closed', 'Cerrado'),
    /** the index card while the book is shut */
    closedFront: t('Closed. Turn the cover.', 'Cerrado. Abre la portada.'),
    closedBack: t('The end of the sample.', 'Fin de la muestra.'),
    /** the two index tabs that are not cases, and one evocative word per sample case for its tab */
    tabHowTo: t('How to solve', 'Cómo resolver'),
    tabScorecard: t('Scorecard', 'Marcador'),
    tabPlace: {
      1: t('Lighthouse', 'Faro'),
      7: 'Hollywood',
      45: t('Airship', 'Dirigible'),
      59: t('Puppets', 'Títeres'),
      67: 'Casino',
      75: 'Cannes',
    } as Record<number, string>,
    caseLine: (caseNo: number, level: string) => t(`Case ${pad2(caseNo)} · ${level}`, `Caso ${pad2(caseNo)} · ${level}`),
    caseName: (caseNo: number, title: string, level: string) => t(`Case ${pad2(caseNo)}, ${title}, ${level}`, `Caso ${pad2(caseNo)}, ${title}, ${level}`),
    starsLabel: (level: string, n: number) => t(`${level}: ${n} of 3`, `${level}: ${n} de 3`),
    zoomCaption: (n: number, label: string) => t(`Page ${n} of 214 · ${label}`, `Página ${n} de 214 · ${label}`),
    zoom: t('Zoom in', 'Ampliar'),
    zoomLabel: t('Sample pages, enlarged', 'Páginas de muestra, ampliadas'),
    zoomPrev: t('Previous page', 'Página anterior'),
    zoomNext: t('Next page', 'Página siguiente'),
    zoomClose: t('Back to the table', 'Volver a la mesa'),
    zoomPrevShort: t('Prev', 'Ant.'),
    zoomNextShort: t('Next', 'Sig.'),
    zoomCloseShort: t('Close', 'Cerrar'),
    leftRight: t('Left: the case file. Right: the word search.', 'Izquierda: el expediente. Derecha: la sopa de letras.'),
    covers: { front: t('Front cover', 'Portada'), back: t('Back cover', 'Contraportada') },
    intro: { title: t('Title page and how to solve a case', 'Portadilla y cómo resolver un caso'), line: t('Four steps, one worked example and the three difficulty levels.', 'Cuatro pasos, un ejemplo resuelto y los tres niveles de dificultad.') },
    scorecard: { title: t('The detective’s scorecard', 'El marcador del detective'), line: t('Eighty titles, a line to name your suspect and a box to tick when solved.', 'Ochenta títulos, una línea para anotar a tu sospechoso y una casilla para marcar cuando lo resuelvas.') },
    difficulty: { easy: t('Easy', 'Fácil'), medium: t('Medium', 'Medio'), hard: t('Hard', 'Difícil') } as Record<Difficulty, string>,
    stars: { easy: 1, medium: 2, hard: 3 } as Record<Difficulty, number>,
  },
  board: {
    exhibit: t('Exhibit C', 'Prueba C'),
    title: t('The suspects', 'Los sospechosos'),
    sub: t('Sixteen of the 320 illustrated suspects, pinned in order of year from 1874 to 2026. Drag them around, or click a line-⁠up to pull its file.', 'Dieciséis de los 320 sospechosos ilustrados, clavados por orden de año, de 1874 a 2026. Muévelos a tu gusto o haz clic en una rueda de reconocimiento para sacar su expediente.'),
    subTouch: t('Sixteen of the 320 illustrated suspects, in order of year from 1874 to 2026. Swipe the line-⁠ups, tap one to pull its file.', 'Dieciséis de los 320 sospechosos ilustrados, por orden de año, de 1874 a 2026. Desliza las ruedas de reconocimiento y toca una para sacar su expediente.'),
    tidy: t('Tidy up', 'Ordenar'),
    tidyLabel: t('Put every suspect back where it was pinned', 'Devuelve cada sospechoso al sitio donde estaba clavado'),
    boardLabel: t('Evidence board', 'Tablón de pruebas'),
    suspectLabel: (letter: string, caseNo: number, title: string, year: number) =>
      t(`Suspect ${letter} of case ${pad2(caseNo)}, ${title}, ${year}`, `Sospechoso ${letter} del caso ${pad2(caseNo)}, ${title}, ${year}`),
    /** aria-roledescription of a suspect on the wall */
    suspectRole: t('draggable suspect', 'sospechoso arrastrable'),
    /** the sticky note pinned to the wall */
    note: t('drag them around', 'muévelos a tu gusto'),
    /** typed under a line-up: "Case 07 · 1955" */
    printCap: (caseNo: number, year: number) => t(`Case ${pad2(caseNo)} · ${year}`, `Caso ${pad2(caseNo)} · ${year}`),
    lineupLabel: (caseNo: number, title: string) => t(`Pull the file of case ${pad2(caseNo)}: ${title}`, `Saca el expediente del caso ${pad2(caseNo)}: ${title}`),
    cardEmpty: t('Click a line-⁠up to pull its file.', 'Haz clic en una rueda de reconocimiento para sacar su expediente.'),
    cardKicker: (caseNo: number, level: string) => t(`Case ${pad2(caseNo)} · ${level}`, `Caso ${pad2(caseNo)} · ${level}`),
    cardRead: t('Read it in the book', 'Léelo en el libro'),
    cardNotIn: t('Not in the sample pages.', 'No está en las páginas de muestra.'),
    keys: t('Keyboard: Tab to a suspect, press Space to pick it up, move it with the arrow keys (Shift for bigger steps), Space again to drop it.', 'Teclado: ve con Tab hasta un sospechoso, pulsa Espacio para cogerlo, muévelo con las flechas (con Mayús, a pasos más grandes) y pulsa Espacio otra vez para soltarlo.'),
    liveGrab: (name: string) => t(`Picked up ${name}. Arrow keys move it, Space drops it.`, `Cogido: ${name}. Las flechas lo mueven y Espacio lo suelta.`),
    liveDrop: (name: string) => t(`Dropped ${name}.`, `Soltado: ${name}.`),
    liveTidy: t('Every suspect is back where it was pinned.', 'Todos los sospechosos han vuelto al sitio donde estaban clavados.'),
    first: t('oldest', 'más antiguo'),
    last: t('newest', 'más reciente'),
    carouselLineups: t('The line-ups', 'Las ruedas de reconocimiento'),
    carouselSuspects: t('The suspects', 'Los sospechosos'),
  },
  type: {
    exhibit: t('Exhibit D', 'Prueba D'),
    title: t('Synopsis', 'Sinopsis'),
    sub: t('The whole book on one sheet, typed up the way a case file should be.', 'El libro entero en una hoja, mecanografiado como debe ir un expediente.'),
    skip: t('Type it all', 'Escribirlo todo'),
    sheetLabel: t('The synopsis, typed on a case-file sheet', 'La sinopsis, mecanografiada en una hoja de expediente'),
    note: t('The leftover letters never lie.', 'Las letras que sobran nunca mienten.'),
    lines: [
      { k: 'head', t: t('CASE FILE No. 001', 'EXPEDIENTE N.º 001') },
      { k: 'meta', t: t('SUBJECT   Spelled Guilty, Volume 1', 'ASUNTO    Spelled Guilty, volumen 1') },
      { k: 'meta', t: t('FORMAT    Paperback, 214 pages, 6 × 9 in, black and white inside', 'FORMATO   Rústica, 214 páginas, 6 × 9 pulgadas, interior en blanco y negro') },
      { k: 'gap', t: '' },
      { k: 'p', t: t('Eighty murders. Four suspects each. One killer per file.', 'Ochenta asesinatos. Cuatro sospechosos en cada uno. Un asesino por expediente.') },
      { k: 'gap', t: '' },
      {
        k: 'p',
        t: t('Every case is a two-page spread. On the left, a case file: a short story, four illustrated suspects (A to D) and a line about each. On the right, a 13 × 13 word search with a list of evidence to find.', 'Cada caso ocupa una doble página. A la izquierda, un expediente: un relato breve, cuatro sospechosos ilustrados (de la A a la D) y una línea sobre cada uno. A la derecha, una sopa de letras de 13 × 13 con una lista de pruebas que encontrar.'),
      },
      { k: 'gap', t: '' },
      { k: 'p', t: t('Find every word. The letters you did not use spell the decisive clue. Read it next to the story and only one suspect fits.', 'Encuentra todas las palabras. Las letras que no has usado forman la pista decisiva. Léela junto al relato y solo encaja un sospechoso.') },
      { k: 'gap', t: '' },
      {
        k: 'p',
        t: t('The files run from a Cornish lighthouse in 1923 to a Hollywood sound stage in 1955, an airship over the Atlantic in 1930 and the Cannes festival in 1987. Cases are set between 1874 and 2026, in easy, medium and hard.', 'Los expedientes van de un faro de Cornualles en 1923 a un plató de Hollywood en 1955, un dirigible sobre el Atlántico en 1930 y el festival de Cannes en 1987. Los casos transcurren entre 1874 y 2026, en nivel fácil, medio y difícil.'),
      },
      { k: 'gap', t: '' },
      { k: 'end', t: t('END OF FILE', 'FIN DEL EXPEDIENTE') },
    ] as { k: 'head' | 'meta' | 'p' | 'gap' | 'end'; t: string }[],
  },
  score: {
    title: t('The detective’s scorecard', 'El marcador del detective'),
    sub: t('All eighty files, one square each. Hover or tap a square to read its title. The circled ones are in the sample pages above.', 'Los ochenta expedientes, un cuadrado cada uno. Pasa el cursor o toca un cuadrado para leer su título. Los que llevan un círculo están en las páginas de muestra de arriba.'),
    groupLabel: t('The eighty cases of the book', 'Los ochenta casos del libro'),
    empty: t('Pick a square to read its file.', 'Elige un cuadrado para leer su expediente.'),
    kicker: (n: number, level: string) => t(`Case ${pad2(n)} · ${level}`, `Caso ${pad2(n)} · ${level}`),
    read: t('Read it in the book', 'Léelo en el libro'),
    keys: t('Arrow keys move between squares.', 'Las flechas te mueven entre cuadrados.'),
    legend: { easy: t('Easy 1–25', 'Fácil 1–25'), medium: t('Medium 26–55', 'Medio 26–55'), hard: t('Hard 56–80', 'Difícil 56–80') },
    cellLabel: (n: number, title: string, setting: string, level: string, sample: boolean) =>
      t(`Case ${n}, ${title}, ${setting}, ${level}${sample ? ', in the sample pages' : ''}`, `Caso ${n}, ${title}, ${setting}, ${level}${sample ? ', en las páginas de muestra' : ''}`),
  },
  steps: {
    exhibit: t('Exhibit E', 'Prueba E'),
    title: t('How a case works', 'Cómo funciona un caso'),
    sub: t('Three steps, eighty times. Pegged up to dry.', 'Tres pasos, ochenta veces. Colgados a secar.'),
    items: [
      {
        n: '1',
        title: t('Read the case', 'Lee el caso'),
        text: t('A short story and four illustrated suspects, A to D. Note every detail the story gives you.', 'Un relato breve y cuatro sospechosos ilustrados, de la A a la D. Apunta cada detalle que te dé el relato.'),
      },
      {
        n: '2',
        title: t('Find the words', 'Encuentra las palabras'),
        text: t('Hunt the evidence words in a 13 × 13 grid. Easy cases run across, down and diagonally down; hard ones use all eight directions.', 'Busca las palabras de las pruebas en una cuadrícula de 13 × 13. En los casos fáciles van en horizontal, en vertical y en diagonal hacia abajo; en los difíciles, en las ocho direcciones.'),
      },
      {
        n: '3',
        title: t('Name the killer', 'Señala al asesino'),
        text: t('The letters left over spell the decisive clue. Put it next to the story and only one suspect fits.', 'Las letras que sobran forman la pista decisiva. Ponla junto al relato y solo encaja un sospechoso.'),
      },
    ],
    casesRange: (range: string) => t(`Cases ${range}`, `Casos ${range}`),
    /** alt of the three step cards (the cards are pictures from the book: their titles stay in English) */
    cardAlt: [
      t(
        'Step one card: a case file page with a magnifying glass over one suspect, titled Read the Case.',
        'Tarjeta del paso uno: una página de expediente con una lupa sobre un sospechoso, titulada Read the Case.',
      ),
      t(
        'Step two card: a word-search grid with words circled, titled Find the Words.',
        'Tarjeta del paso dos: una cuadrícula de sopa de letras con palabras rodeadas, titulada Find the Words.',
      ),
      t(
        'Step three card: a pinned note where crossed-out words leave a few circled letters, titled Name the Killer.',
        'Tarjeta del paso tres: una nota clavada en la que las palabras tachadas dejan unas pocas letras rodeadas, titulada Name the Killer.',
      ),
    ],
    dirsTitle: t('Which way the words run', 'Hacia dónde van las palabras'),
    dirsLabel: t('The directions the words can run in, by level', 'Las direcciones en que pueden ir las palabras, por nivel'),
    dirs: [
      { level: 'easy', range: '1–25', text: t('Across, down and diagonally down.', 'En horizontal, en vertical y en diagonal hacia abajo.') },
      { level: 'medium', range: '26–55', text: t('Also backward, up and diagonally up.', 'También al revés, hacia arriba y en diagonal hacia arriba.') },
      { level: 'hard', range: '56–80', text: t('All eight directions, backward too.', 'Las ocho direcciones, también al revés.') },
    ] as { level: Difficulty; range: string; text: string }[],
  },
  credit: {
    exhibit: t('Exhibit F', 'Prueba F'),
    stamp: t('Case closed', 'Caso cerrado'),
    stampSub: t('Volume 1', 'Volumen 1'),
    /** the word the cursor shows over the stamp */
    stampCursor: t('Stamp', 'Sellar'),
    stampButton: t('Stamp the folder again', 'Vuelve a sellar la carpeta'),
    stampHint: t('press it', 'púlsalo'),
    title: t('Who made it', 'Quién lo hizo'),
    // the sentence is cut in three so the name can be set in bold; read together it is exactly the credit line Pau approved
    // (Spanish: the same three facts and the same two, in the same order; nothing added)
    leadIn: t('Written, art-directed and published by ', 'Texto, dirección de arte y publicación de '),
    name: 'Pau Monfort',
    rest: t('. Puzzles and layout built with a custom book engine.', '. Los puzles y la maquetación están hechos con un motor de libros propio.'),
    bookLead: t('How the puzzles are made:', 'Cómo se hacen los puzles:'),
    bookLine: t('All puzzles generated and verified by computer.', 'Todos los puzles se generan y se verifican por ordenador.'),
    note: t('The engine builds the puzzles. The directing is mine.', 'El motor construye los puzles. La dirección es mía.'),
    samplePages: t('The pages here are a selection of the 214. The hints and solutions stay in the book.', 'Las páginas que ves aquí son una selección de las 214. Las pistas y las soluciones se quedan en el libro.'),
  },
} as const
