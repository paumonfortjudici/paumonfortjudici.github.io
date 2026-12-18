// Gotet world: every sentence in one place. Pau talks in the first person about what HE did: the brief, the art direction and
// the rules in the brand guide. The artwork itself was produced with AI-assisted tools under that direction (said once on the
// overview, once on the last tour stop and once in the facts slate), never "I drew". Gotet is invented: nobody hired me and nothing opened.
// Catalan appears only where it is the brand's own copy (catchphrases, poster titles, menu lines).
import { t } from '@/lib/lang'
import type { ColourId, GroupId, MascotId } from './data'

export interface Sample {
  text: string
  kind: 'display' | 'italic' | 'label'
}

export interface ItemCopy {
  lines: string[]
  palette: ColourId[]
  samples: Sample[]
  /** real-world size and how it sits on the board (guide 7.2) */
  real?: string
  board?: string
  scale?: string
}

const d = (text: string): Sample => ({ text, kind: 'display' })
const i = (text: string): Sample => ({ text, kind: 'italic' })
const l = (text: string): Sample => ({ text, kind: 'label' })

export const ITEMS: Record<string, ItemCopy> = {
  wordmark: {
    lines: [
      t('Gotet is a Catalan diminutive of got, a glass: a little glass. So the logo had to feel like one.', 'Gotet es un diminutivo catalán de got, vaso: un vasito. Así que el logo tenía que parecer uno.'),
      t('My rule for the letters: fat, round-ended tubes, each bouncing on its own baseline, with a hard blue shadow. The “o” is a stuffed olive, with a red pimento and a glint.', 'Mi regla para las letras: tubos gordos de puntas redondas, cada uno botando sobre su propia línea base, con una sombra dura azul. La “o” es una aceituna rellena, con su pimiento rojo y un brillo.'),
      t('It is never retyped, rotated, stretched or given a second shadow.', 'Nunca se reescribe, se gira, se estira ni se le añade una segunda sombra.'),
    ],
    palette: ['vermell', 'oliva', 'blau', 'rosat', 'tinta'],
    samples: [d('gotet'), l('VERMUTERIA DE BARRI')],
    real: t('Minimum 100 px or 22 mm wide', 'Mínimo 100 px o 22 mm de ancho'),
    board: t('1900 × 706 px at the top of the board', '1900 × 706 px, en lo alto del tablero'),
  },
  m01: {
    lines: [
      t('It is the only scene on the board, so it is the only place where I let big shapes carry a 4 px ink line.', 'Es la única escena del tablero, así que es el único sitio donde dejo que las formas grandes lleven una línea de tinta de 4 px.'),
      t('I chose blue and pink for the awning on purpose: alternating red and yellow stripes read as the Catalan flag, so I banned them everywhere.', 'Elegí azul y rosa para el toldo a propósito: las rayas rojas y amarillas alternas se leen como la senyera, así que las prohibí en todas partes.'),
      t('The window decal is blue, because pink on pink glass would vanish.', 'El vinilo del escaparate es azul, porque el rosa sobre un cristal rosa desaparecería.'),
    ],
    palette: ['mantega', 'blau', 'rosat', 'oliva', 'vermell', 'tinta'],
    samples: [i('Gotet petit. Diumenge gran.'), l('VERMUTERIA DE BARRI')],
    real: t('About 3400 × 1300 mm', 'Unos 3400 × 1300 mm'),
    board: '1035 × 392 px',
    scale: t('0.30 px per mm', '0,30 px por mm'),
  },
  m02: {
    lines: [
      t('Social posts are 4:5 and full-bleed, and I give each one a single thing to say. This one says good morning, with Gotet doing the greeting.', 'Los posts son 4:5 y a sangre, y a cada uno le doy una sola cosa que decir. Este da los buenos días, y el que saluda es Gotet.'),
      t('One wink per piece. I keep exclamation marks inside the characters’ sound words, so this tile stays calm.', 'Un guiño por pieza. Las exclamaciones solo van dentro de las onomatopeyas de los personajes, así que este post se queda tranquilo.'),
    ],
    palette: ['rosat', 'vermell', 'blau', 'tinta'],
    samples: [d('Bon dia, bon vermut.'), l('DIUMENGE, DE 12 A 18 H')],
    real: t('1080 × 1350 px post (4:5)', 'Post de 1080 × 1350 px (4:5)'),
    board: '329 × 392 px',
    scale: t('Screen, not print', 'Pantalla, no imprenta'),
  },
  m03: {
    lines: [
      t('Sound words are the only place I allow shouting, so “Crec!” is the loudest thing the brand ever does: yellow on red, with a hard ink shadow.', 'Las onomatopeyas son el único sitio donde permito gritar, así que “Crec!” es lo más ruidoso que hace la marca: amarillo sobre rojo, con una sombra dura de tinta.'),
      t('The price is big on purpose. Yellow on red only passes the contrast rules at large sizes.', 'El precio es grande a propósito. El amarillo sobre rojo solo cumple las reglas de contraste en tamaños grandes.'),
    ],
    palette: ['vermell', 'mantega', 'rosat', 'tinta'],
    samples: [d('CREC!'), i('Xips de la casa')],
    real: t('1080 × 1350 px post (4:5)', 'Post de 1080 × 1350 px (4:5)'),
    board: '329 × 392 px',
    scale: t('Screen, not print', 'Pantalla, no imprenta'),
  },
  m04: {
    lines: [
      t('On the green tile every word is Tinta. Pink on olive is only 2.09 : 1, so I banned it.', 'En el post verde todas las palabras van en Tinta. El rosa sobre oliva se queda en 2,09 : 1, así que lo prohibí.'),
      t('Sifó sprays into a glass: the splash is the product demo, with the price underneath in small caps.', 'Sifó dispara dentro de un vaso: el chorro es la demostración del producto, con el precio debajo en versalitas.'),
    ],
    palette: ['oliva', 'tinta', 'blau', 'rosat', 'mantega'],
    samples: [d('UN RAIG DE DIUMENGE'), i('A splash of Sunday.'), l('VERMUT AMB SIFÓ · 3,90 €')],
    real: t('1080 × 1350 px post (4:5)', 'Post de 1080 × 1350 px (4:5)'),
    board: '329 × 392 px',
    scale: t('Screen, not print', 'Pantalla, no imprenta'),
  },
  m05: {
    lines: [
      t('Three cups, three colours, and a rule that the lids never overlap. The yellow-on-red pattern is clipped to the cup, so the print stays inside the object.', 'Tres vasos, tres colores y una regla: las tapas nunca se pisan. El patrón amarillo sobre rojo está recortado al vaso, así que la impresión se queda dentro del objeto.'),
      t('The blue cup carries the reverse wordmark, the only one allowed on Blau. The yellow cup lets Oliva carry the print.', 'El vaso azul lleva el logotipo en negativo, el único permitido sobre Blau. En el amarillo, la impresión la lleva Oliva.'),
    ],
    palette: ['rosat', 'blau', 'vermell', 'mantega', 'tinta'],
    samples: [l('PER EMPORTAR')],
    real: t('85 mm across the top × 110 mm', '85 mm de boca × 110 mm'),
    board: t('196 × 253 px each', '196 × 253 px cada uno'),
    scale: t('2.3 px per mm', '2,3 px por mm'),
  },
  m06: {
    lines: [
      t('Six items, Catalan first and the English gloss second, in italics. Names are Fraunces 700 and prices are Fraunces 900 in red, because only big, heavy red passes contrast.', 'Seis productos, primero en catalán y después la traducción al inglés, en cursiva. Los nombres van en Fraunces 700 y los precios en Fraunces 900 rojo, porque solo un rojo grande y grueso pasa el contraste.'),
      t('The footer says “Gaudeix-ne amb seny”, enjoy it sensibly. It is an alcohol brand and I wanted the menu to say so.', 'El pie dice “Gaudeix-ne amb seny”: disfrútalo con cabeza. Es una marca de alcohol y quería que la carta lo dijera.'),
    ],
    palette: ['oliva', 'rosat', 'blau', 'mantega', 'vermell', 'tinta'],
    samples: [d('Vermut de la casa'), l('PER BEURE · TO DRINK')],
    real: 'A5, 148 × 210 mm',
    board: '414 × 588 px',
    scale: t('2.8 px per mm', '2,8 px por mm'),
  },
  m07: {
    lines: [
      t('A stamp card is the cheapest print job in a bar, so I gave it the cheekiest copy: eight olive stamps, and the ninth vermut is on the house.', 'Una tarjeta de sellos es el impreso más barato de un bar, así que le di el texto más pícaro: ocho sellos de aceituna, y al noveno vermut invita la casa.'),
      t('The first circle is already stamped, with an olive pressed at a slight angle, so you can see how it works.', 'El primer círculo ya está sellado, con una aceituna estampada un poco torcida, para que se vea cómo funciona.'),
    ],
    palette: ['mantega', 'blau', 'rosat', 'oliva'],
    samples: [l('TARGETA D’OLIVES'), d('9')],
    real: '85 × 55 mm',
    board: '238 × 154 px',
    scale: t('2.8 px per mm', '2,8 px por mm'),
  },
  m08: {
    lines: [
      t('Two matchbooks, two moods. One is blue with the reverse wordmark, the other is pink and says “Encén el diumenge”: light up Sunday.', 'Dos carteritas de cerillas, dos estados de ánimo. Una es azul con el logotipo en negativo; la otra es rosa y dice “Encén el diumenge”: enciende el domingo.'),
      t('I gave both the same dark striker strip with pink dots, so they read as a pair.', 'A las dos les puse la misma tira rascadora oscura con puntos rosas, para que se lean como pareja.'),
    ],
    palette: ['vermell', 'blau', 'rosat', 'tinta'],
    samples: [i('Encén el diumenge.'), l('VERMUTERIA DE BARRI · CARDEDEU')],
    real: t('50 × 36 mm closed', '50 × 36 mm cerrada'),
    board: t('140 × 101 px each', '140 × 101 px cada una'),
    scale: t('2.8 px per mm', '2,8 px por mm'),
  },
  m09: {
    lines: [
      t('House vermut, 75 cl, 15 % vol. The glass is dark Tinta with a pink shine strip, and the label is the one place where I put Gotet’s head right next to the wordmark.', 'Vermut de la casa, 75 cl, 15 % vol. El vidrio es Tinta oscuro con una franja de brillo rosa, y la etiqueta es el único sitio donde pongo la cabeza de Gotet justo al lado del logotipo.'),
      t('The small print says “Gaudeix-ne amb seny”. Cartoon characters on an alcohol label would need checking against the local advertising rules before anything was printed.', 'La letra pequeña dice “Gaudeix-ne amb seny”. Unos personajes de dibujos en una etiqueta de alcohol habría que revisarlos con la normativa local de publicidad antes de imprimir nada.'),
    ],
    palette: ['rosat', 'tinta', 'vermell', 'blau', 'mantega'],
    samples: [i('Receptari del barri'), l('VERMUT DE LA CASA')],
    real: t('75 mm across × 300 mm', '75 mm de diámetro × 300 mm'),
    board: '143 × 570 px',
    scale: t('1.9 px per mm', '1,9 px por mm'),
  },
  m10: {
    lines: [
      t('Three hang tags with a punched hole and a string loop, fanned so they overlap: crisps, the big bottle and the olives.', 'Tres etiquetas colgantes con su agujero y su lazo de cordel, en abanico para que se solapen: las patatas, la botella grande y las aceitunas.'),
      t('I write prices the Catalan way, 2,80 €, in Fraunces 900.', 'Los precios van como se escriben aquí, 2,80 €, en Fraunces 900.'),
    ],
    palette: ['oliva', 'mantega', 'rosat', 'blau', 'vermell'],
    samples: [d('2,80 €'), l('BOSSA 120 G')],
    real: '70 × 40 mm',
    board: t('196 × 112 px each', '196 × 112 px cada una'),
    scale: t('2.8 px per mm', '2,8 px por mm'),
  },
  m11: {
    lines: [
      t('The house siphon has no face: I only give faces to the four characters, never to objects. Its head is matte Tinta because brass would disappear on the yellow tile.', 'El sifón de la casa no tiene cara: solo les doy cara a los cuatro personajes, nunca a los objetos. El cabezal es Tinta mate porque el latón desaparecería sobre el fondo amarillo.'),
      t('The label borrows Sifó’s head and says “Un raig de diumenge”, a splash of Sunday.', 'La etiqueta toma prestada la cabeza de Sifó y dice “Un raig de diumenge”: un chorro de domingo.'),
    ],
    palette: ['mantega', 'blau', 'tinta', 'rosat', 'vermell'],
    samples: [i('Un raig de diumenge'), l('SIFÓ DE LA CASA')],
    real: t('120 mm across × 330 mm, 1 L', '120 mm de diámetro × 330 mm, 1 L'),
    board: '210 × 578 px',
    scale: t('1.75 px per mm', '1,75 px por mm'),
  },
  m12: {
    lines: [
      t('Four crown caps, one per character, each with its head on a pink centre disc and 21 scallops around the rim.', 'Cuatro chapas, una por personaje, cada una con su cabeza sobre un disco central rosa y 21 ondas en el borde.'),
      t('On a dark tile there is no shadow, only a 3 px pink rim light on the top left: I did not want a dark shadow that nobody could see.', 'Sobre un fondo oscuro no hay sombra, solo una luz de contorno rosa de 3 px arriba a la izquierda: no quería una sombra oscura que nadie iba a ver.'),
    ],
    palette: ['tinta', 'vermell', 'oliva', 'blau', 'mantega', 'rosat'],
    samples: [],
    real: t('26 mm across', '26 mm de diámetro'),
    board: t('70 px across each', '70 px de diámetro cada una'),
    scale: t('2.7 px per mm', '2,7 px por mm'),
  },
  m13: {
    lines: [
      t('The front is the reverse wordmark on blue. The back has the owners’ first names, Ona and Jan, which I made up, and an invented address and phone number. Nothing on this board is real.', 'El anverso es el logotipo en negativo sobre azul. El reverso lleva los nombres de los dueños, Ona y Jan, que me inventé, y una dirección y un teléfono también inventados. Nada de este tablero es real.'),
      t('Gotet sits in the corner of the back, so the card is friendly before it is useful.', 'Gotet se sienta en la esquina del reverso, así que la tarjeta es simpática antes que útil.'),
    ],
    palette: ['rosat', 'blau', 'mantega', 'tinta'],
    samples: [d('Ona & Jan'), l('ELS AMOS · THE OWNERS')],
    real: '85 × 55 mm',
    board: t('238 × 154 px each', '238 × 154 px cada una'),
    scale: t('2.8 px per mm', '2,8 px por mm'),
  },
  m14: {
    lines: [
      t('Two coasters overlap on a red tile. One is yellow with Gotet’s head and a ring of text, the other is blue with the pattern clipped to the disc.', 'Dos posavasos se solapan sobre un fondo rojo. Uno es amarillo, con la cabeza de Gotet y un anillo de texto; el otro es azul, con el patrón recortado al disco.'),
      t('I put the tagline on the ring, so a coaster does the advertising even when it is only holding a glass.', 'Puse el lema en el anillo, para que el posavasos haga publicidad incluso cuando solo aguanta un vaso.'),
    ],
    palette: ['vermell', 'mantega', 'blau', 'rosat', 'oliva'],
    samples: [l('GOTET PETIT · DIUMENGE GRAN')],
    real: t('95 mm across', '95 mm de diámetro'),
    board: t('230 px across each', '230 px de diámetro cada uno'),
    scale: t('2.4 px per mm', '2,4 px por mm'),
  },
  m15: {
    lines: [
      t('The glass from the logo, made real: red vermut over ice, a citrus wheel on the rim and an olive on a yellow stick.', 'El vaso del logo, hecho realidad: vermut rojo con hielo, una rodaja de cítrico en el borde y una aceituna en un palillo amarillo.'),
      t('I added a fill line that says “Fins aquí”, up to here, so the glass tells the bar how much to pour.', 'Añadí una línea de llenado que dice “Fins aquí”, hasta aquí, para que el propio vaso le diga al bar cuánto servir.'),
    ],
    palette: ['tinta', 'rosat', 'vermell', 'mantega'],
    samples: [l('FINS AQUÍ')],
    real: t('75 mm across × 90 mm, 20 cl', '75 mm de diámetro × 90 mm, 20 cl'),
    board: '255 × 306 px',
    scale: t('3.4 px per mm', '3,4 px por mm'),
  },
  m16: {
    lines: [
      t('The pattern at full strength: blue lines on pink at 0.8 scale, clipped to a folded napkin, with a second napkin peeking in from the corner.', 'El patrón a toda potencia: líneas azules sobre rosa a escala 0,8, recortado a una servilleta doblada, con una segunda servilleta asomando por la esquina.'),
      t('A pink plate carries the thank-you, “Gràcies per venir. Torna diumenge.”: thanks for coming, come back on Sunday. I like that the napkin says it, so the staff do not have to.', 'Una placa rosa lleva el agradecimiento, “Gràcies per venir. Torna diumenge.”: gracias por venir, vuelve el domingo. Me gusta que lo diga la servilleta, así no tiene que decirlo el personal.'),
    ],
    palette: ['mantega', 'rosat', 'blau'],
    samples: [i('Gràcies per venir. Torna diumenge.')],
    real: '165 × 165 mm',
    board: '313 × 313 px',
    scale: t('1.9 px per mm', '1,9 px por mm'),
  },
  m17: {
    lines: [
      t('Carry a little Sunday. Gotet stands inside the bag so the glass sits between the wordmark and the caption and touches neither.', '“Carry a little Sunday”: llévate un poco de domingo. Gotet va de pie dentro de la bolsa, de modo que el vaso queda entre el logotipo y la frase sin tocar ninguno de los dos.'),
      t('A mascot once hung off the edge of the bag in a test render, so I wrote the rule: print stays inside the object, with at least 12 px of margin.', 'En una prueba, una mascota se salió por el borde de la bolsa, así que escribí la regla: la impresión se queda dentro del objeto, con al menos 12 px de margen.'),
    ],
    palette: ['oliva', 'rosat', 'blau', 'vermell'],
    samples: [l('CARRY A LITTLE SUNDAY.')],
    real: t('Body 380 × 420 mm', 'Cuerpo de 380 × 420 mm'),
    board: t('237 × 244 px, plus handles', '237 × 244 px, más las asas'),
    scale: t('0.62 px per mm', '0,62 px por mm'),
  },
  m18: {
    lines: [
      t('A blue bib apron with the reverse wordmark on the chest and a yellow pocket that carries Oliva’s head in a dashed stitch ring.', 'Un delantal azul con peto, con el logotipo en negativo en el pecho y un bolsillo amarillo que lleva la cabeza de Oliva dentro de un anillo de pespunte discontinuo.'),
      t('The name tag reads “Ona, cap de sifó”: head of siphon. I keep the jokes small and inside the brand’s vocabulary.', 'La chapa con el nombre dice “Ona, cap de sifó”: jefa de sifón. Mantengo los chistes pequeños y dentro del vocabulario de la marca.'),
    ],
    palette: ['rosat', 'blau', 'mantega', 'oliva', 'tinta'],
    samples: [d('Ona'), l('CAP DE SIFÓ')],
    real: '700 × 900 mm',
    board: '280 × 360 px',
    scale: t('0.40 px per mm', '0,40 px por mm'),
  },
  m19: {
    lines: [
      t('“Vermut i vinils”: every Sunday at 12, with records, olives and a splash from the siphon. Free entry.', '“Vermut i vinils”: cada domingo a las 12, con discos, aceitunas y un chorro de sifón. Entrada libre.'),
      t('I put Xip, in pose B, dancing on the record, so the flyer has one clear picture and one clear line.', 'Puse a Xip, en la pose B, bailando sobre el disco, para que el flyer tenga una imagen clara y una frase clara.'),
    ],
    palette: ['mantega', 'vermell', 'tinta', 'rosat'],
    samples: [d('VERMUT I VINILS'), l('CADA DIUMENGE A LES 12 H')],
    real: 'A6, 105 × 148 mm',
    board: '273 × 385 px',
    scale: t('2.6 px per mm', '2,6 px por mm'),
  },
  m20: {
    lines: [
      t('Six die-cut stickers: four character heads and two sound words, “Xin-xin!” on a yellow starburst and “Psssh!” on a blue pill.', 'Seis pegatinas troqueladas: cuatro cabezas de personaje y dos onomatopeyas, “Xin-xin!” sobre una estrella amarilla y “Psssh!” sobre una píldora azul.'),
      t('Each has a 12 px pink die-cut halo outside its silhouette, and I left out the sheet and the shadow, as if you had just peeled them.', 'Cada una tiene un halo rosa de troquel de 12 px por fuera de su silueta, y dejé fuera la hoja y la sombra, como si las acabaras de despegar.'),
    ],
    palette: ['tinta', 'rosat', 'mantega', 'blau'],
    samples: [d('XIN-XIN!')],
    real: 'A6, 105 × 148 mm',
    board: '273 × 385 px',
    scale: t('2.6 px per mm', '2,6 px por mm'),
  },
  p1: {
    lines: [
      t('“Un raig de diumenge”: fizzy, celebratory, midday blue. I had Sifó spray an arc across the sun into Gotet’s jumping glass.', '“Un raig de diumenge”: burbujeante, festivo, azul de mediodía. Hice que Sifó lanzara un arco por delante del sol hasta el vaso de Gotet, que salta.'),
      t('It is the hero scene of the cast, the lightest and most graphic of the three, and it proves Sifó’s gag.', 'Es la escena estrella del reparto, la más ligera y gráfica de las tres, y demuestra el gag de Sifó.'),
    ],
    palette: ['blau', 'rosat', 'mantega', 'tinta', 'vermell'],
    samples: [d('UN RAIG'), i('A splash of Sunday.')],
    real: '1200 × 1700 px',
    board: t('840 × 1190 px in a 14 px pink frame', '840 × 1190 px en un marco rosa de 14 px'),
    scale: t('0.70', '0,70'),
  },
  p2: {
    lines: [
      t('“A les dotze, vermut”: noon on a Sunday as an olive-slice clock. The pimento is the clock face and the hands are banderillas, the cocktail sticks.', '“A les dotze, vermut”: el mediodía de un domingo convertido en un reloj de rodaja de aceituna. El pimiento es la esfera y las agujas son banderillas.'),
      t('I wanted one big shape that proves the olive and pimento system at poster scale. Xip peeks out from behind the clock.', 'Quería una forma grande que demostrara el sistema de aceituna y pimiento a escala de cartel. Xip asoma por detrás del reloj.'),
    ],
    palette: ['mantega', 'blau', 'tinta', 'oliva', 'vermell', 'rosat'],
    samples: [d('A LES DOTZE, VERMUT.'), i('Sundays, noon till six.')],
    real: '1200 × 1700 px',
    board: t('840 × 1190 px in a 14 px pink frame', '840 × 1190 px en un marco rosa de 14 px'),
    scale: t('0.70', '0,70'),
  },
  p3: {
    lines: [
      t('“Fem-ne un?”: shall we have one? The cast stands behind the counter and clinks, with bunting across the top.', '“Fem-ne un?”: ¿nos tomamos uno? El reparto está detrás de la barra y brinda, con banderines por arriba.'),
      t('It is the most human scene of the three: faces, gestures, props and type. I let the counter hide their legs, so they look like they are working the bar.', 'Es la escena más humana de las tres: caras, gestos, atrezo y tipografía. Dejé que la barra les tapara las piernas, para que parezca que están atendiendo.'),
    ],
    palette: ['vermell', 'rosat', 'mantega', 'tinta', 'blau'],
    samples: [d('FEM-NE UN?'), i('Shall we have one? The table’s ready.')],
    real: '1200 × 1700 px',
    board: t('840 × 1190 px in a 14 px pink frame', '840 × 1190 px en un marco rosa de 14 px'),
    scale: t('0.70', '0,70'),
  },
}

// ---- groups ---------------------------------------------------------------------------------------------------------------------
export interface GroupCopy {
  title: string
  sub: string
  lines: string[]
}

export const GROUPS: Record<GroupId, GroupCopy> = {
  wordmark: {
    title: t('The wordmark', 'El logotipo'),
    sub: t('gotet, set as tube lettering', 'gotet, en letras de tubo'),
    lines: ITEMS.wordmark.lines,
  },
  cast: {
    title: t('The cast', 'El reparto'),
    sub: t('Four things from the vermut table, one colour each', 'Cuatro cosas de la mesa del vermut, un color para cada una'),
    lines: [
      t('Gotet the glass, Oliva the olive, Sifó the siphon and Xip the crisp. Each owns one colour, so the cast is the palette.', 'Gotet el vaso, Oliva la aceituna, Sifó el sifón y Xip la patata chip. Cada uno es dueño de un color, así que el reparto es la paleta.'),
      t('One pen for all four, in a 90s rubber-hose style: a thick even Tinta outline, flat colour with one lighter and one darker shape per body, white gloves, chunky sneakers, a flat ground ellipse and light from the top left. I treat that as the family code.', 'Un mismo trazo para los cuatro, en estilo rubber hose de los 90: un contorno Tinta grueso y uniforme, color plano con una forma más clara y otra más oscura por cuerpo, guantes blancos, zapatillas gordas, una elipse plana de suelo y luz desde arriba a la izquierda. Para mí ese es el código de familia.'),
      t('Faces live only on these four. Letters, packaging and the pattern never get one.', 'Las caras solo viven en estos cuatro. Las letras, el packaging y el patrón nunca llevan una.'),
    ],
  },
  pattern: {
    title: t('The pattern', 'El patrón'),
    sub: t('The menu as wallpaper', 'La carta como papel pintado'),
    lines: [
      t('Twelve things from the vermut table, set as simple line icons on a half-drop lattice. Two colours only, and never a face.', 'Doce cosas de la mesa del vermut, dibujadas como iconos de línea sencillos sobre una retícula a medio salto. Solo dos colores, y nunca una cara.'),
      t('It is big and bold on napkins and cups and very faint behind the wordmark. I never let a tile go below 0.3 scale, or the lines turn to mush.', 'Va grande y rotundo en servilletas y vasos, y muy tenue detrás del logotipo. Nunca dejo que un módulo baje de la escala 0,3, o las líneas se empastan.'),
      t('Try the colourways: the top of the board re-tints, and the wordmark swaps to the version that is allowed on that ground.', 'Prueba las combinaciones de color: la parte alta del tablero cambia de tinte y el logotipo pasa a la versión permitida sobre ese fondo.'),
    ],
  },
  shopfront: {
    title: t('Shopfront and social', 'Fachada y redes'),
    sub: t('Where the brand meets the street and the phone', 'Donde la marca se encuentra con la calle y con el móvil'),
    lines: [
      t('The shopfront is the one scene on the board, so it is the one place where big shapes get a 4 px ink line.', 'La fachada es la única escena del tablero, así que es el único sitio donde las formas grandes llevan una línea de tinta de 4 px.'),
      t('The three social tiles are 4:5 posts, and I give each one a single thing to say: one wink per piece, and exclamation marks only inside the characters’ sound words.', 'Las tres piezas para redes son posts 4:5, y a cada una le doy una sola cosa que decir: un guiño por pieza, y exclamaciones solo dentro de las onomatopeyas de los personajes.'),
    ],
  },
  takeaway: {
    title: t('Takeaway', 'Para llevar'),
    sub: t('Things that travel from the bar to the table', 'Cosas que viajan de la barra a la mesa'),
    lines: [
      t('Cups, coasters and the glass. I ask for objects as flat colour with one soft shadow and no outline: the line work belongs to the art printed on them.', 'Vasos para llevar, posavasos y el vaso de vermut. Pido los objetos en color plano, con una sombra suave y sin contorno: la línea es cosa del arte que llevan impreso.'),
      t('That print stays inside each object with at least 12 px of margin. A mascot once hung off the edge of a tote in a test render, which is why the rule exists.', 'Esa impresión se queda dentro de cada objeto con al menos 12 px de margen. En una prueba, una mascota se salió por el borde de una tote, y por eso existe la regla.'),
    ],
  },
  print: {
    title: t('Menu and print', 'Carta e impresos'),
    sub: t('Paper that is cheap to print and nice to keep', 'Papel barato de imprimir y bonito de guardar'),
    lines: [
      t('An A5 menu, a loyalty card, matchbooks, price tags, business cards, a napkin and a vinyl-night flyer.', 'Una carta A5, una tarjeta de fidelidad, cerillas, etiquetas de precio, tarjetas de visita, una servilleta y un flyer de la sesión de vinilos.'),
      t('Catalan first, English second in italics, prices written 3,50 €. I keep anything meant to be read on pink or yellow, in Tinta or Blau.', 'Primero en catalán, después en inglés y en cursiva, y los precios escritos 3,50 €. Todo lo que hay que leer va sobre rosa o amarillo, en Tinta o en Blau.'),
    ],
  },
  bottle: {
    title: t('Bottle and siphon', 'Botella y sifón'),
    sub: t('The house products', 'Los productos de la casa'),
    lines: [
      t('The vermut, the siphon and four crown caps. The siphon itself has no face, because faces belong to the four characters. The labels only borrow their heads.', 'El vermut, el sifón y cuatro chapas. El sifón en sí no tiene cara, porque las caras son de los cuatro personajes. Las etiquetas solo toman prestadas sus cabezas.'),
      t('It is an alcohol brand, so I kept the tone adult and wry, with no minors, and every label says “Gaudeix-ne amb seny”: enjoy it sensibly.', 'Es una marca de alcohol, así que mantuve un tono adulto e irónico, sin menores, y todas las etiquetas dicen “Gaudeix-ne amb seny”: disfrútalo con cabeza.'),
    ],
  },
  wearables: {
    title: t('Wearables', 'Merch'),
    sub: t('The cast leaves the bar', 'El reparto sale del bar'),
    lines: [
      t('A tote, an apron and a sticker set. I art-direct soft goods compressed so the sizes look plausible next to each other: 0.62 px per mm for the tote and 0.40 for the apron, against 2.8 for a menu.', 'Una tote, un delantal y un juego de pegatinas. Los textiles los dirijo comprimidos, para que los tamaños resulten creíbles unos junto a otros: 0,62 px por mm para la tote y 0,40 para el delantal, frente a 2,8 para una carta.'),
    ],
  },
  posters: {
    title: t('Posters', 'Carteles'),
    sub: t('Three moods: fizzy, sunny, warm', 'Tres estados de ánimo: burbujeante, soleado, cálido'),
    lines: [
      t('Each poster is 1200 × 1700 px, with one ground colour at about 55 to 60 percent, a faint pattern tone, grain, the wordmark and at least three characters.', 'Cada cartel mide 1200 × 1700 px, con un color de fondo que ocupa entre el 55 y el 60 %, un tono tenue de patrón, grano, el logotipo y al menos tres personajes.'),
      t('On the board they sit in a 14 px pink paper frame at 0.70 scale, so the blue poster does not melt into the blue panel.', 'En el tablero van en un marco de papel rosa de 14 px a escala 0,70, para que el cartel azul no se funda con el panel azul.'),
    ],
  },
}

// ---- mascots (guide 5.4 and 5.5) ----------------------------------------------------------------------------------------------
export interface MascotCopy {
  name: string
  role: string
  colour: string
  line: string
  personality: string
  catch: string
  catchGloss: string
  aria: string
  a: { name: string; expr: string }
  b: { name: string; expr: string }
  /** the two heads: expression codes shown under them */
  heads: [string, string]
}

export const MASCOT_COPY: Record<MascotId, MascotCopy> = {
  gotet: {
    name: 'Gotet',
    role: t('The little glass', 'El vasito'),
    colour: t('Red: the vermut', 'Rojo: el vermut'),
    line: t('Hero and namesake. In every group I put him in front or in the middle, nothing covers his face, and red gets the most breathing room.', 'Protagonista y el que da nombre a todo. En cada grupo lo pongo delante o en el centro, nada le tapa la cara, y el rojo es el color con más aire alrededor.'),
    personality: t('Gentle, shy and sunny. He blushes first and talks second, and he is always carrying something cold.', 'Tierno, tímido y luminoso. Primero se sonroja y luego habla, y siempre lleva algo frío encima.'),
    catch: 'Un gotet?',
    catchGloss: t('A little glass?', '¿Un vasito?'),
    aria: t('Gotet, the little glass. Say hello.', 'Gotet, el vasito. Salúdalo.'),
    a: { name: t('Hug the cube', 'Abrazo al hielo'), expr: 'Mmm' },
    b: { name: t('Jump!', '¡Salto!'), expr: 'Xin-xin' },
    heads: ['E4 Mmm', 'E2 Xin-xin'],
  },
  oliva: {
    name: 'Oliva',
    role: t('The olive in a barretina', 'La aceituna con barretina'),
    colour: t('Green: the olive', 'Verde: la aceituna'),
    line: t('The host. Her red cap, a barretina, is the olive’s own pimento, and her banderilla, a cocktail stick with a pennant, is a flag.', 'La anfitriona. Su gorro rojo, una barretina, es el propio pimiento de la aceituna, y su banderilla, con banderín, hace de bandera.'),
    personality: t('Warm and talkative. She cannot stop welcoming people in, and she remembers everybody’s order.', 'Cálida y habladora. No puede dejar de invitar a entrar a la gente, y se acuerda de lo que pide cada uno.'),
    catch: 'Passa, passa!',
    catchGloss: t('Come in, come in!', ''),
    aria: t('Oliva, the olive in a barretina. Say hello.', 'Oliva, la aceituna con barretina. Salúdala.'),
    a: { name: t('Wave and flag', 'Saludo con bandera'), expr: 'Hola' },
    b: { name: t('Tip the cap', 'Saludo con el gorro'), expr: 'Mmm' },
    heads: ['E1 Hola', 'E4 Mmm'],
  },
  sifo: {
    name: 'Sifó',
    role: t('The soda siphon', 'El sifón'),
    colour: t('Blue: the siphon glass', 'Azul: el vidrio del sifón'),
    line: t('The maître, and the tallest of the cast: I used his height to set the scale for the other three. He presses his own lever and sprays on cue.', 'El maître, y el más alto del reparto: usé su altura para fijar la escala de los otros tres. Aprieta su propia palanca y dispara cuando toca.'),
    personality: t('Dramatic, vain and bubbly. He wants an audience. He is the loudest and the kindest.', 'Teatral, presumido y burbujeante. Quiere público. Es el más ruidoso y el más bueno.'),
    catch: 'Psssh!',
    catchGloss: t('The sound of the siphon', 'El sonido del sifón'),
    aria: t('Sifó, the soda siphon. Say hello.', 'Sifó, el sifón. Salúdalo.'),
    a: { name: t('Press the lever', 'Aprieta la palanca'), expr: 'Hola' },
    b: { name: t('Pour and wink', 'Sirve y guiña'), expr: 'Psst' },
    heads: ['E1 Hola', 'E3 Psst'],
  },
  xip: {
    name: 'Xip',
    role: t('The crisp', 'La patata chip'),
    colour: t('Yellow: the butter', 'Amarillo: la mantequilla'),
    line: t('The joker, a ruffled crisp with a bite taken out of its top right edge. It is the bravest, because it is always the first to be bitten.', 'Pone las bromas: una patata ondulada con un mordisco arriba a la derecha. Es la más valiente, porque siempre es la primera a la que muerden.'),
    personality: t('Dry wit, one eyebrow, one wink. It never hurries and never panics.', 'Humor seco, una ceja, un guiño. Nunca tiene prisa y nunca se pone nerviosa.'),
    catch: 'Crec!',
    catchGloss: t('The crunch', 'El crujido'),
    aria: t('Xip, the crisp. Say hello.', 'Xip, la patata chip. Salúdala.'),
    a: { name: t('Shrug', 'Se encoge de hombros'), expr: 'Psst' },
    b: { name: t('Dance', 'Baila'), expr: 'Xin-xin' },
    heads: ['E3 Psst', 'E2 Xin-xin'],
  },
}

export const CAST_RULES: { title: string; body: string }[] = [
  { title: t('One pen', 'Un solo trazo'), body: t('A thick, even Tinta outline round every shape, half that weight for detail lines inside. Round caps, round joins, never sketchy, never thin.', 'Un contorno Tinta grueso y uniforme alrededor de cada forma, y la mitad de ese grosor para las líneas de detalle interiores. Remates y uniones redondos, nunca abocetado, nunca fino.') },
  { title: t('Flat colour', 'Color plano'), body: t('No gradients, glows or bevels. Each body gets one lighter and one darker hard-edged shape, a flat ground ellipse and a few sparkles.', 'Sin degradados, resplandores ni biseles. Cada cuerpo lleva una forma más clara y otra más oscura de borde duro, una elipse plana de suelo y unos pocos destellos.') },
  { title: t('One light', 'Una sola luz'), body: t('It always comes from the top left: one lighter shape and a small white glint per body.', 'Viene siempre de arriba a la izquierda: una forma más clara y un pequeño brillo blanco por cuerpo.') },
  { title: t('Same eyes', 'Los mismos ojos'), body: t('Big white ovals with a thick outline, a big dark pupil and a glint, so faces read on blue and on red.', 'Óvalos blancos grandes de contorno grueso, con una pupila oscura grande y un brillo, para que las caras se lean sobre azul y sobre rojo.') },
  { title: t('Noodle limbs', 'Brazos de fideo'), body: t('Two arms and two legs of one thickness, white three-finger gloves, chunky sneakers with white soles. The 90s rubber-hose look.', 'Dos brazos y dos piernas de un mismo grosor, guantes blancos de tres dedos y zapatillas gordas de suela blanca. El aire rubber hose de los 90.') },
]

export const CAST_HEIGHTS = t('Heights, tallest first: Sifó 1, Oliva 0.81, Gotet 0.71, Xip 0.65. They always share one scale.', 'Alturas, de mayor a menor: Sifó 1, Oliva 0,81, Gotet 0,71, Xip 0,65. Siempre comparten una misma escala.')

// ---- wordmark panel -----------------------------------------------------------------------------------------------------------
export const WORDMARK_RULES: string[] = [
  t('Clear space is 94 units on every side: the width of one stem, 6.2 % of the wordmark.', 'El área de respeto es de 94 unidades por cada lado: el ancho de un asta, el 6,2 % del logotipo.'),
  t('Never full colour on blue: red and blue vibrate.', 'Nunca a todo color sobre azul: el rojo y el azul vibran.'),
  t('Mascots may cover at most a quarter of any letter, and never the pimento or the eye of the “e”.', 'Las mascotas pueden tapar como mucho una cuarta parte de cualquier letra, y nunca el pimiento ni el ojo de la “e”.'),
  t('No mascot ever sits inside a logo lockup. The system stays timeless.', 'Ninguna mascota se mete jamás dentro de una composición del logo. El sistema se mantiene atemporal.'),
]

// ---- pattern panel -------------------------------------------------------------------------------------------------------------
export const PATTERN_FACTS: { k: string; v: string }[] = [
  { k: t('Tile', 'Módulo'), v: t('600 × 600 units', '600 × 600 unidades') },
  { k: t('Stroke', 'Trazo'), v: t('5 units, round', '5 unidades, redondo') },
  { k: t('Lattice', 'Retícula'), v: t('Half-drop: 4 rows 150 apart', 'Medio salto: 4 filas cada 150') },
  { k: t('Per row', 'Por fila'), v: t('3 icons, 200 apart', '3 iconos, cada 200') },
  { k: t('On the board', 'En el tablero'), v: t('Top zone at scale 2', 'Zona superior a escala 2') },
  { k: t('Smallest scale', 'Escala mínima'), v: t('0.3', '0,3') },
]

// ---- overview and chrome --------------------------------------------------------------------------------------------------------
export const OVERVIEW = {
  kicker: t('Concept project', 'Proyecto conceptual'),
  title: 'Gotet',
  sub: t('A neighbourhood vermuteria in Cardedeu that does not exist.', 'Una vermutería de barrio en Cardedeu que no existe.'),
  lines: [
    t('I invented this bar to show how I build a brand from nothing: a name, a pen, four characters and twenty things a bar could put its name on.', 'Me inventé este bar para enseñar cómo construyo una marca desde cero: un nombre, un trazo, cuatro personajes y veinte cosas en las que un bar podría poner su nombre.'),
    t('The brief, the art direction and every rule on this board are mine. Every piece was checked against those rules.', 'El encargo, la dirección de arte y todas las reglas de este tablero son mías. Cada pieza se revisó contra esas reglas.'),
  ],
  hint: t('Pick a tab on the left, tap any tile, say hi to a character or take the tour.', 'Elige una pestaña a la izquierda, toca cualquier pieza, saluda a un personaje o haz el recorrido.'),
  inventory: [
    { n: '1', what: t('Wordmark', 'Logotipo') },
    { n: '4', what: t('Characters', 'Personajes') },
    { n: '12', what: t('Pattern icons', 'Iconos del patrón') },
    { n: '20', what: 'Mockups' },
    { n: '3', what: t('Posters', 'Carteles') },
  ],
  tagline: t('Small glass. Big Sunday.', 'Gotet petit. Diumenge gran.'),
}

export const UI_TEXT = {
  region: t('Gotet brand board', 'Tablero de marca de Gotet'),
  chipsLabel: t('Parts of the board', 'Partes del tablero'),
  tour: t('Sunday service', 'Servicio de domingo'),
  tourStart: t('Take the tour', 'Haz el recorrido'),
  tourNext: t('Next stop', 'Siguiente parada'),
  tourPrev: t('Back', 'Atrás'),
  tourSkip: t('Skip', 'Saltar'),
  tourLabel: t('Sunday service tour', 'Recorrido: servicio de domingo'),
  index: t('Index', 'Índice'),
  board: t('Board', 'Tablero'),
  kit: t('Brand kit', 'Kit de marca'),
  fit: t('Fit the whole board', 'Ver todo el tablero'),
  zoomIn: t('Zoom in', 'Acercar'),
  zoomOut: t('Zoom out', 'Alejar'),
  showOnBoard: t('Show on the board', 'Ver en el tablero'),
  keys: t('Arrows pan, plus and minus zoom, 0 fits', 'Las flechas mueven, más y menos acercan y alejan, 0 encaja'),
  back: t('Back to the group', 'Volver al grupo'),
  allBoard: t('The whole board', 'Todo el tablero'),
  copied: t('Copied', 'Copiado'),
  copy: t('Copy', 'Copiar'),
  close: t('Close', 'Cerrar'),
  details: t('Details', 'Detalles'),
  noteTitle: t('Art director’s note', 'Nota del director de arte'),
}

export const BAR_LABEL = {
  rule: t('The rule', 'La regla'),
  palette: t('Palette', 'Paleta'),
  type: t('Type', 'Tipografía'),
  size: t('Real size', 'Tamaño real'),
  pieces: t('On the board', 'En el tablero'),
  cast: t('Meet the cast', 'Conoce al reparto'),
  poses: t('Two poses', 'Dos poses'),
  faces: t('Faces', 'Caras'),
  pen: t('The family code', 'El código de familia'),
  variants: t('Variants', 'Versiones'),
  clear: t('Clear space', 'Área de respeto'),
  minimum: t('Smallest sizes', 'Tamaños mínimos'),
  icons: t('The twelve icons', 'Los doce iconos'),
  ways: t('Colourways', 'Combinaciones de color'),
  lattice: t('The lattice', 'La retícula'),
}

// ---- the tour (nine stops, one art director’s note each) ------------------------------------------------------------------------
export const TOUR: { title: string; note: string }[] = [
  {
    title: t('The name', 'El nombre'),
    note: t('Start with the wordmark. Gotet means a little glass, so the logo had to feel like one: fat round tubes, a hard blue shadow and an olive for the “o”. I wrote the rule that it is never retyped, rotated or re-shadowed.', 'Empieza por el logotipo. Gotet significa vasito, así que el logo tenía que parecer uno: tubos gordos y redondos, una sombra dura azul y una aceituna en la “o”. La regla la escribí yo: nunca se reescribe, se gira ni se le cambia la sombra.'),
  },
  {
    title: t('The cast', 'El reparto'),
    note: t('Four things from the vermut table, one colour each. Gotet is the glass and the hero, Oliva hosts, Sifó performs and Xip shrugs. Same pen, same eyes, same shoes, so they read as one family. Tap one: it hops.', 'Cuatro cosas de la mesa del vermut, un color para cada una. Gotet es el vaso y el protagonista, Oliva recibe, Sifó actúa y Xip se encoge de hombros. Mismo trazo, mismos ojos, mismas zapatillas, para que se lean como una familia. Toca uno: da un salto.'),
  },
  {
    title: t('The wallpaper', 'El papel pintado'),
    note: t('The menu as wallpaper: twelve little line icons on a half-drop lattice, two colours only and never a face. Try the colourways and the whole top of the board changes.', 'La carta como papel pintado: doce iconos de línea sobre una retícula a medio salto, solo dos colores y nunca una cara. Prueba las combinaciones de color y cambia toda la parte alta del tablero.'),
  },
  {
    title: t('The street and the phone', 'La calle y el móvil'),
    note: t('The shopfront is the only scene on the board, so it gets a 4 px ink line. The three social tiles get one wink each, and each one says exactly one thing.', 'La fachada es la única escena del tablero, así que lleva una línea de tinta de 4 px. Las tres piezas para redes llevan un guiño cada una, y cada una dice exactamente una cosa.'),
  },
  {
    title: t('To go', 'Para llevar'),
    note: t('Cups, coasters and the glass. The art stays inside every object with at least 12 px of margin, a rule I wrote after a mascot hung off the edge of a tote in a test render.', 'Vasos para llevar, posavasos y el vaso de vermut. El arte se queda dentro de cada objeto con al menos 12 px de margen, una regla que escribí después de que una mascota se saliera por el borde de una tote en una prueba.'),
  },
  {
    title: t('On paper', 'En papel'),
    note: t('Menu, loyalty card, matchbooks, price tags, business cards, napkin and flyer. Catalan first, English second in italics, and every price written 3,50 €.', 'Carta, tarjeta de fidelidad, cerillas, etiquetas de precio, tarjetas de visita, servilleta y flyer. Primero en catalán, después en inglés y en cursiva, y todos los precios escritos 3,50 €.'),
  },
  {
    title: t('The house products', 'Los productos de la casa'),
    note: t('The bottle, the siphon and four crown caps. The siphon has no face: only the four characters get faces. It is an alcohol brand, so every label says enjoy it sensibly.', 'La botella, el sifón y cuatro chapas. El sifón no tiene cara: solo los cuatro personajes la tienen. Es una marca de alcohol, así que todas las etiquetas piden disfrutarlo con cabeza.'),
  },
  {
    title: t('On the wall', 'En la pared'),
    note: t('Three posters, three moods: fizzy blue, sunny yellow, warm red. Each one has the wordmark, a faint pattern tone, grain and at least three characters.', 'Tres carteles, tres estados de ánimo: azul burbujeante, amarillo soleado, rojo cálido. Cada uno lleva el logotipo, un tono tenue de patrón, grano y al menos tres personajes.'),
  },
  {
    title: t('The whole board', 'Todo el tablero'),
    note: t('That is the system on one wall: one name, four characters, one pattern, twenty objects and three posters. I wrote the rules and art-directed every piece.', 'Ese es el sistema en una sola pared: un nombre, cuatro personajes, un patrón, veinte objetos y tres carteles. Yo escribí las reglas y dirigí el arte de cada pieza.'),
  },
]

// ---- brand kit -------------------------------------------------------------------------------------------------------------------
export const KIT = {
  title: t('Brand kit', 'Kit de marca'),
  sub: t('The reference page a printer would ask for, in one drawer.', 'La página de referencia que pediría una imprenta, en un solo cajón.'),
  ratioTitle: t('How much of the board each colour gets', 'Cuánto ocupa cada color'),
  ratioNote: t('Brand-wide target, share of the visible area. The top zone is 80 percent pink, the panel is 52 percent blue.', 'Objetivo para toda la marca, en porcentaje de superficie visible. La zona superior es un 80 % rosa; el panel, un 52 % azul.'),
  contrastTitle: t('Which colours may carry text', 'Qué colores llevan texto'),
  contrastAllowed: t('Allowed for small text: Tinta on Rosat, Mantega or Oliva. Blau on Rosat or Mantega. Rosat or Mantega on Blau.', 'Permitido para texto pequeño: Tinta sobre Rosat, Mantega u Oliva. Blau sobre Rosat o Mantega. Rosat o Mantega sobre Blau.'),
  contrastLarge: t('Large text only (24 px, or 19 px bold): Vermell on Rosat or Mantega, and Rosat or Mantega on Vermell.', 'Solo texto grande (24 px, o 19 px en negrita): Vermell sobre Rosat o Mantega, y Rosat o Mantega sobre Vermell.'),
  contrastNever: t('Never as text: Oliva anywhere, Rosat on Oliva, Mantega on Rosat, Blau on Tinta, Vermell on Blau or Oliva.', 'Nunca como texto: Oliva en ningún sitio, Rosat sobre Oliva, Mantega sobre Rosat, Blau sobre Tinta, Vermell sobre Blau u Oliva.'),
  typeTitle: t('Two typefaces', 'Dos tipografías'),
  typeRoles: [
    { role: t('Poster headline', 'Titular de cartel'), spec: t('Fraunces 900, 148 to 235 px, uppercase, hard ink shadow', 'Fraunces 900, de 148 a 235 px, mayúsculas, sombra dura de tinta') },
    { role: t('Subline', 'Subtítulo'), spec: t('Fraunces italic 600, 44 to 66 px, sentence case', 'Fraunces cursiva 600, de 44 a 66 px, solo mayúscula inicial') },
    { role: t('Menu name and price', 'Nombre y precio en la carta'), spec: t('Fraunces 700 and 900, 21 px at A5', 'Fraunces 700 y 900, 21 px en A5') },
    { role: t('Label and descriptor', 'Etiqueta y descriptor'), spec: t('Barlow Semi Condensed 800, uppercase, tracking 0.16 to 0.30 em', 'Barlow Semi Condensed 800, mayúsculas, tracking de 0,16 a 0,30 em') },
    { role: t('Body and info lines', 'Texto e información'), spec: t('Barlow Semi Condensed 500 to 700', 'Barlow Semi Condensed de 500 a 700') },
  ],
  typeRule: t('Catalan first, English second and italic. No faux bold, no faux italic, no tracking on Fraunces.', 'Primero en catalán, después en inglés y en cursiva. Sin negrita falsa, sin cursiva falsa, sin tracking en Fraunces.'),
  logoTitle: t('The logo family', 'La familia del logo'),
}

/** short values for the rows of a group list (the full sizes are in the piece's own panel) */
export const ROW_VAL: Record<string, string> = {
  m01: '3400 × 1300 mm',
  m02: t('4:5 post', 'Post 4:5'),
  m03: t('4:5 post', 'Post 4:5'),
  m04: t('4:5 post', 'Post 4:5'),
  m05: t('85 × 110 mm each', '85 × 110 mm c/u'),
  m09: '75 × 300 mm',
  m11: '120 × 330 mm',
  m12: t('26 mm each', '26 mm c/u'),
  m14: t('95 mm each', '95 mm c/u'),
  m15: '75 × 90 mm',
  m17: '380 × 420 mm',
  p1: '1200 × 1700 px',
  p2: '1200 × 1700 px',
  p3: '1200 × 1700 px',
}
