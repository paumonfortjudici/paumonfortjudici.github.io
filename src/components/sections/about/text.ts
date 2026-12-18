// Strings the About section adds on top of src/lib/copy.ts (ABOUT). English and Spanish side by side (docs/I18N.md), sentence case, typographic quotes.
// Facts come from docs/ART_DIRECTION.md section 9 (the CV) and the honesty rules of section 12. Nothing here is invented:
// the CV lines are the CV's own words, with a capital letter at the start.

import { ABOUT } from '../../../lib/copy'
import { t } from '../../../lib/lang'

export const PORTRAIT = {
  /** the handwritten hint under the strip, by input kind */
  hint: {
    pointer: ABOUT.videoHint,
    touch: t('tap the portrait to bring him to life', 'toca el retrato para darle vida'),
    still: t('slide the strip to pick a frame', 'desliza la tira para elegir un fotograma'),
  },
  /** ART_DIRECTION 12.1: an AI-generated stylised likeness, never footage */
  caption: t('Animated portrait, made with AI video tools', 'Retrato animado, hecho con herramientas de vídeo con IA'),
  alt: t(
    'Stylised animated portrait of Pau: curly brown hair, tattooed forearms and a brown T-shirt, looking off to the right.',
    'Retrato animado y estilizado de Pau: pelo castaño rizado, antebrazos tatuados y camiseta marrón, mirando hacia la derecha.',
  ),
  scrub: t('Scrub the animated portrait', 'Mover el retrato animado fotograma a fotograma'),
  play: t('Play the animated portrait', 'Reproducir el retrato animado'),
  pause: t('Pause the animated portrait', 'Pausar el retrato animado'),
  slate: [t('Portrait', 'Retrato'), '24 fps'] as const,
  developing: t('Developing', 'Revelando'),
  /** the value text of the strip's range input: "Frame 12 of 144, 00:00:00:11" */
  frame: (n: number, total: number, timecode: string): string => t(`Frame ${n} of ${total}, ${timecode}`, `Fotograma ${n} de ${total}, ${timecode}`),
  year: '2026',
} as const

export const TIMELINE = {
  now: t('Now', 'Hoy'),
  nowAria: t('now', 'hoy'),
  /** visually hidden, between the two dates of a job: "Oct 2019 to Nov 2024" */
  to: t(' to ', ' a '),
  /** the ruler and the bars are drawn from real dates; this is the accessible name of the list */
  listLabel: t('Work experience, oldest first', 'Experiencia laboral, de la más antigua a la más reciente'),
  freelance: t('Freelance & own projects', 'Freelance y proyectos propios'),
  freelanceNote: t('Each folder opens its own world.', 'Cada carpeta abre su propio mundo.'),
  freelanceList: t('Freelance and own projects', 'Freelance y proyectos propios'),
  also: t('Also in the cabinet', 'También en el archivador'),
  alsoList: t('More projects, not placed on the timeline', 'Más proyectos, sin fecha en la línea de tiempo'),
  concept: t('Concept', 'Concepto'),
  /** added to the accessible name of a concept folder */
  conceptAria: t(' (concept project)', ' (proyecto conceptual)'),
  /** accessible name of a folder on the timeline: "Open folder 05: Space Monkey, Dec 2013. my first project, at 13" */
  open: (n: string, title: string): string => t(`Open folder ${n}: ${title}`, `Abrir la carpeta ${n}: ${title}`),
  /** handwritten on the film, pointing at the clip that starts while the one below it is still running; the years come from the CV dates */
  overlap: (from: number, to: number): string => t(`two roles at once, ${from} to ${to}`, `dos puestos a la vez, de ${from} a ${to}`),
  /** ART_DIRECTION 12.1: the escape room opened in May 2014 in Granollers (the posters themselves are Dec 2013; Pau, 2026-10-29) */
  escapeRoom: t('May 2014: the escape room opens in Granollers', 'Mayo de 2014: el escape room abre en Granollers'),
  seeIssue: 'Proyecto Contract',
  seeIssueAria: t(
    'Open the folder: Proyecto Contract, the magazine published by Casual Magazines',
    'Abrir la carpeta: Proyecto Contract, la revista que publica Casual Magazines',
  ),
} as const

/** The CV lines, one per job (ART_DIRECTION section 9). Casual Magazines stays exactly what the CV says. */
export const CV = {
  connecor: t(
    'Developed and presented design proposals, edited photographs for web banners and social media, designed, laid out and produced technical illustrations for brochures, banners and signage.',
    'Desarrollé y presenté propuestas de diseño, edité fotografías para banners web y redes sociales, y diseñé, maqueté y produje ilustraciones técnicas para folletos, banners y señalética.',
  ),
  casual: t(
    'Tracked communication strategies, ad campaigns and marketing actions; helped maintain brand identity guidelines for visual consistency.',
    'Seguimiento de estrategias de comunicación, campañas publicitarias y acciones de marketing; ayudé a mantener las pautas de identidad de marca para cuidar la coherencia visual.',
  ),
  fourmation: t(
    'Developed and maintained web applications with the dev team; HTML, CSS, JavaScript, responsive design and UX good practice.',
    'Desarrollé y mantuve aplicaciones web con el equipo de desarrollo; HTML, CSS, JavaScript, diseño responsive y buenas prácticas de UX.',
  ),
  /** from the registry blurb of the Plana folder */
  plana: t(
    'The brand identity, the brand manual and the website of my own web studio in Cardedeu.',
    'La identidad de marca, el manual de marca y la web de mi propio estudio web en Cardedeu.',
  ),
} as const

export const PROJECT_NOTES = {
  'space-monkey': t('my first project, at 13', 'mi primer proyecto, a los 13 años'),
  'fortyfour-lab': t('custom rugs and a hand-drawn devil', 'alfombras a medida y un diablo dibujado a mano'),
  plana: t('my own web studio', 'mi propio estudio web'),
  'spelled-guilty': t('a book I wrote and published', 'un libro que escribí y publiqué'),
} as const

export const CREDENTIALS = {
  education: t('Education', 'Formación'),
  certificates: t('Certificates', 'Certificados'),
  pdf: 'PDF',
  pdfAria: t('certificate, PDF, opens in a new tab', 'certificado, PDF, se abre en una pestaña nueva'),
  elsewhere: t('Elsewhere', 'En otros sitios'),
  /** accessible name of the three skill blocks */
  skills: t('What I do', 'Lo que hago'),
} as const

/** the ticket stubs: a small line above (the place) and the link text */
export const TICKETS: Record<string, { kicker: string; label: string }> = {
  IG: { kicker: 'Instagram', label: '@fortyfour.lab' },
  PD: { kicker: t('Website', 'Web'), label: 'planadigital.cat' },
  GH: { kicker: 'GitHub', label: 'paumonfortjudici' },
  SG: { kicker: t('On Amazon', 'En Amazon'), label: 'Spelled Guilty' },
}
