// Everything the Space Monkey world states, in one place. Every fact below comes from public/works/space-monkey/manifest.json
// (file metadata of the two Photoshop exports), docs/ART_DIRECTION.md section 12.1 and Pau's own words ("my first project, at 13").
// Not stated on purpose: the room's duration, the rank of Tyler (sources disagree), who made the monkey patch (author unknown).
import { asset } from '@/lib/asset'
import { t } from '@/lib/lang'

export interface Swatch {
  hex: string
  name: string
}

export interface PosterData {
  id: 'tyler' | 'smith'
  /** "Poster 01 / 02" */
  n: 1 | 2
  title: string
  src: string
  thumb: string
  width: number
  height: number
  alt: string
  /** one line about what the poster shows (the back of the card) */
  caption: string
  /** name of the exported JPG on disk */
  file: string
  /** Photoshop document dates from the XMP metadata (local time, +01:00) */
  created: string
  saved: string
  /** the colours that are really in the poster (manifest palettes) */
  palette: Swatch[]
  note: string
}

export const POSTERS: readonly PosterData[] = [
  {
    id: 'tyler',
    n: 1,
    title: 'TYLER',
    src: asset('/works/space-monkey/tyler.webp'),
    thumb: asset('/works/space-monkey/tyler-thumb.webp'),
    width: 1005,
    height: 1500,
    alt: t(
      'Space Monkey escape-room poster "TYLER": a line-drawn astronaut floating in front of the Earth on a starfield, title in brushed-metal condensed capitals.',
      'Cartel del escape room Space Monkey, “TYLER”: un astronauta dibujado a línea flota delante de la Tierra sobre un campo de estrellas; el título, en mayúsculas condensadas de metal cepillado.',
    ),
    caption: t('An astronaut drifts in front of the Earth.', 'Un astronauta flota a la deriva delante de la Tierra.'),
    file: 'TYLER.jpg',
    created: t('DEC 2013', 'DIC 2013'),
    saved: t('DEC 2013', 'DIC 2013'),
    palette: [
      { hex: '#020308', name: t('Space black', 'Negro vacío') },
      { hex: '#0C152F', name: t('Midnight', 'Medianoche') },
      { hex: '#7F8388', name: t('Steel grey', 'Gris acero') },
      { hex: '#DEDEDE', name: t('Suit silver', 'Plata traje') },
      { hex: '#065D8C', name: t('Earth blue', 'Azul Tierra') },
      { hex: '#4C7DA2', name: t('Haze blue', 'Azul bruma') },
    ],
    note: t('My first project, at 13.', 'Mi primer proyecto, con 13 años.'),
  },
  {
    id: 'smith',
    n: 2,
    title: 'SMITH',
    src: asset('/works/space-monkey/smith.webp'),
    thumb: asset('/works/space-monkey/smith-thumb.webp'),
    width: 1017,
    height: 1500,
    alt: t(
      'Space Monkey escape-room poster "SMITH": a stern cartoon officer in a royal-blue uniform with yellow epaulettes in front of a space-shuttle launch hangar, title in chrome capitals.',
      'Cartel del escape room Space Monkey, “SMITH”: un oficial de dibujos animados, muy serio, con uniforme azul real y charreteras amarillas, delante del hangar de lanzamiento de una lanzadera espacial; el título, en mayúsculas cromadas.',
    ),
    caption: t('A stern officer, medals on, in the shuttle hangar.', 'Un oficial muy serio, con sus medallas, en el hangar de la lanzadera.'),
    file: 'SMITH 2.jpg',
    created: t('DEC 2013', 'DIC 2013'),
    saved: t('DEC 2013', 'DIC 2013'),
    palette: [
      { hex: '#1961D0', name: t('Royal blue', 'Azul real') },
      { hex: '#0D2655', name: t('Deep navy', 'Azul marino') },
      { hex: '#8B5E2F', name: 'Hangar' },
      { hex: '#C89231', name: t('Gold', 'Oro') },
      { hex: '#E1DE0A', name: t('Epaulette', 'Charretera') },
      { hex: '#E9F5FB', name: t('Pale sky', 'Cielo claro') },
    ],
    note: t('The second poster of the pair.', 'El segundo cartel de la pareja.'),
  },
]

/** The monkey patch on SMITH's sleeve, as a fraction of the art (measured on smith-thumb.webp 600x885): centre and radius. */
export const SLEEVE_PATCH = { x: 0.708, y: 0.405, r: 0.062 }

export const PATCH_SRC = asset('/works/space-monkey/logo-monkey-patch.png')
export const PATCH_ALT = t(
  'Round badge: a tan-and-white cartoon monkey head with big eyes and an open smile, wearing a headset with microphone, inside a black helmet ring.',
  'Insignia redonda: una cabeza de mono de dibujos animados, en marrón claro y blanco, con ojos grandes y sonrisa abierta, que lleva auriculares con micrófono dentro del aro negro de un casco.',
)

// ---- the typed cover sheet and the mission log ---------------------------------------------------------------------------
export const LEAD = t(
  'Two character posters for an escape room in Granollers, made in Photoshop before the room opened.',
  'Dos carteles de personajes para un escape room de Granollers, hechos en Photoshop antes de que la sala abriera.',
)

export interface LogLine {
  k: string
  v: string
}

/** The one line of story is paraphrased from the room's own pages (booking listing + archived site). */
export const LOG: readonly LogLine[] = [
  {
    k: t('What', 'Qué'),
    v: t(
      'The artwork for the room: TYLER, an astronaut over the Earth, and SMITH, a uniformed officer in a shuttle hangar.',
      'El arte de la sala: TYLER, un astronauta sobre la Tierra, y SMITH, un oficial de uniforme en el hangar de una lanzadera.',
    ),
  },
  {
    k: t('Story', 'Historia'),
    v: t(
      'A crew flies the shuttle Icarus to the station Helios, where contact has been lost.',
      'Una tripulación vuela en la lanzadera Icarus hasta la estación Helios, con la que se ha perdido el contacto.',
    ),
  },
  { k: t('Where', 'Dónde'), v: t('Near Barcelona, in a room built for two to six players.', 'Cerca de Barcelona, en una sala pensada para entre dos y seis jugadores.') },
  { k: t('When', 'Cuándo'), v: t('Both posters are from December 2013. The room opened in May 2014.', 'Los dos carteles son de diciembre de 2013. La sala abrió en mayo de 2014.') },
  { k: t('Who', 'Quién'), v: t('Me, at 13. It was my first project.', 'Yo, con 13 años. Fue mi primer proyecto.') },
  {
    k: t('Now', 'Ahora'),
    v: t(
      'The room’s own website no longer exists, so there is nothing to link to. The posters stay.',
      'La web de la sala ya no existe, así que no hay nada que enlazar. Los carteles se quedan.',
    ),
  },
]

// ---- the mission tape (day-accurate: 1 Dec 2013 = 0, 31 May 2014 = 181) -------------------------------------------------------
export const TAPE_DAYS = 182

export interface TapeMark {
  /** day index counted from 1 December 2013 */
  day: number
  date: string
  text: string
  side: 'up' | 'down'
  strong?: boolean
}

/** only what Pau states: both posters are from December 2013, the room opened in May 2014 (no day of the month is claimed) */
export const TAPE_MARKS: readonly TapeMark[] = [
  { day: 15, date: t('DEC 2013', 'DIC 2013'), text: t('TYLER and SMITH are made', 'Se hacen TYLER y SMITH'), side: 'up' },
  { day: 165, date: 'MAY 2014', text: t('Space Monkey opens in Granollers', 'Space Monkey abre en Granollers'), side: 'up', strong: true },
]

/** month boundaries on the tape: label + first day index */
export const TAPE_MONTHS: readonly { label: string; day: number }[] = [
  { label: t('DEC 2013', 'DIC 2013'), day: 0 },
  { label: t('JAN 2014', 'ENE 2014'), day: 31 },
  { label: 'FEB 2014', day: 62 },
  { label: 'MAR 2014', day: 90 },
  { label: t('APR 2014', 'ABR 2014'), day: 121 },
  { label: 'MAY 2014', day: 151 },
]

/** from the posters (December) to opening day (May) */
export const TAPE_GAP_LABEL = t('about five months', 'unos cinco meses')
