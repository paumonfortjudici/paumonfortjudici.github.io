// Every visible string of the shell, in one place (source: docs/COPY.md). Two languages, side by side: t(english, spanish), see docs/I18N.md.
// Typographic apostrophes and quotes in both.
// Facts allowed on the site: docs/ART_DIRECTION.md section 9 and the honesty rules of section 12. Do not add claims here.
//
// Conventions
//  - Labels that the design sets in capitals (tabs, chips, buttons) are stored as written in COPY.md; `.t-label` also uppercases them.
//  - Arrows are never part of a string: Fraunces, Karla and Courier Prime have no arrow glyphs, so draw them as SVG icons.
//  - Brand-new strings that are not in COPY.md (UI group at the bottom) are marked "added".

import { CATEGORIES, CATEGORY_LABEL, CONCEPT_LINE, categoryCounts, workBySlug, type Category } from './works'
import { LANG, t } from './lang'
import type { SectionId } from './router'

export { CONCEPT_LINE }

export const pad2 = (n: number): string => String(n).padStart(2, '0')

const linkOf = (slug: string): string => workBySlug(slug)?.links?.[0]?.href ?? ''

// ---- Meta / SEO ----------------------------------------------------------------------------------------------------
export const META = {
  title: t('Pau Monfort · Graphic designer, illustrator & front-end developer', 'Pau Monfort · Diseñador gráfico, ilustrador y desarrollador front-end'),
  description: t(
    'Portfolio of Pau Monfort Judici: branding, editorial design, illustration and web. Based in Barcelona, worked in Sydney. Open for freelance projects.',
    'Portfolio de Pau Monfort Judici: branding, diseño editorial, ilustración y web. Desde Barcelona, con experiencia en Sídney. Disponible para proyectos freelance.',
  ),
  lang: LANG,
} as const

// ---- Mast (header) -------------------------------------------------------------------------------------------------
export const MAST = {
  name: 'Pau Monfort',
  /** small asterisk / sunburst after the name instead of ®. No loaded face has this glyph: draw it as an SVG. */
  mark: '✳',
  notes: t(['Design is my first language.', 'I draw it, lay it out and build it.'], ['El diseño es mi primer idioma.', 'Lo dibujo, lo maqueto y lo construyo.']),
} as const

// ---- Nav -----------------------------------------------------------------------------------------------------------
export interface NavItem {
  id: SectionId
  label: string
}
export const NAV: readonly NavItem[] = [
  { id: 'cover', label: t('Cover', 'Portada') },
  { id: 'catalog', label: t('Catalog', 'Catálogo') },
  { id: 'about', label: t('About', 'Sobre mí') },
  { id: 'works', label: t('Works', 'Trabajos') },
  { id: 'process', label: t('Process', 'Proceso') },
  { id: 'contact', label: t('Contact', 'Contacto') },
]
/** the counter reads `01 /06` */
export const NAV_TOTAL = NAV.length
export const NAV_COUNTER = (index: number): string => `${pad2(index + 1)} /${pad2(NAV_TOTAL)}`

// ---- Sheet meta bar: `2019–2026 · Branding · Editorial · Illustration · <PAGE NAME> · 0N / 06` -------------------------
export interface MetaCategory {
  label: string
  /** the three labels are links that open Works filtered */
  category: Category
}
export const SHEET_META = {
  /** COPY.md prints `2019—2026`; a year range takes an en dash */
  years: '2019–2026',
  categories: [
    { label: 'Branding', category: 'branding' },
    { label: 'Editorial', category: 'editorial' },
    { label: t('Illustration', 'Ilustración'), category: 'illustration' },
  ] as readonly MetaCategory[],
  pages: {
    cover: t('Cover', 'Portada'),
    catalog: t('Catalog', 'Catálogo'),
    about: t('About', 'Sobre mí'),
    works: t('Works', 'Trabajos'),
    process: t('Process', 'Proceso'),
    contact: t('Contact', 'Contacto'),
  } as Record<SectionId, string>,
  counter: (n: number): string => `${pad2(n)} / ${pad2(NAV_TOTAL)}`,
} as const

// ---- 01 Cover ------------------------------------------------------------------------------------------------------
export const COVER = {
  ghost: '#2026',
  strokeWord: 'PORTFOLIO',
  /** chip: scrolls to About */
  nameTag: t('Pau Monfort · Graphic designer', 'Pau Monfort · Diseñador gráfico'),
  /** the one heading with a styled accent word */
  title: t({ before: 'Brands, books & ', accent: 'characters' }, { before: 'Marcas, libros y ', accent: 'personajes' }),
  titleText: t('Brands, books & characters', 'Marcas, libros y personajes'),
  quickLinks: [
    { label: 'Branding', category: 'branding' },
    { label: 'Editorial', category: 'editorial' },
    { label: t('Illustration', 'Ilustración'), category: 'illustration' },
  ] as readonly MetaCategory[],
  blurb: t(
    'Graphic designer from Cardedeu, Barcelona. I design brands, books and characters, and I have edited magazines. Drawn by hand, laid out in Adobe, built for the web. Open a folder and step inside.',
    'Diseñador gráfico de Cardedeu, Barcelona. Diseño marcas, libros y personajes, y he editado revistas. Dibujado a mano, maquetado en Adobe, construido para la web. Abre una carpeta y entra.',
  ),
  /** text on the rotating stamp (the trailing dot is the separator before it loops) */
  stamp: t('OPEN FOR PROJECTS · 2026 ·', 'ABIERTO A PROYECTOS · 2026 ·'),
  /** handwritten margin note */
  note: t('pick a folder', 'elige una carpeta'),
  /** deck folder tab: `FOLDER 01` followed by an arrow icon */
  folderTab: (n: number): string => t(`FOLDER ${pad2(n)}`, `CARPETA ${pad2(n)}`),
} as const

// ---- 02 Catalog ----------------------------------------------------------------------------------------------------
export const CATALOG = {
  strokeWord: t('CATALOG', 'CATÁLOGO'),
  ghost: '(10)',
  sub: t(
    'Everything in the cabinet, indexed. Search by name, tool or kind of work, or just open a folder.',
    'Todo lo que hay en el archivador, indexado. Busca por nombre, herramienta o tipo de trabajo, o abre una carpeta sin más.',
  ),
  searchPlaceholder: t('Search the catalog: try “poster”, “magazine” or “logo”', 'Busca en el catálogo: prueba “cartel”, “libro” o “logo”'),
  /** added: accessible name of the search field */
  searchLabel: t('Search the catalog', 'Buscar en el catálogo'),
  empty: (query: string): string =>
    t(`Nothing filed under “${query}” yet. Try “logo”, “book” or “poster”.`, `Todavía no hay nada archivado como “${query}”. Prueba “logo”, “libro” o “cartel”.`),
  /** band tab: `FOLDER 01` followed by an arrow icon */
  bandTab: (n: number): string => t(`FOLDER ${pad2(n)}`, `CARPETA ${pad2(n)}`),
  /** band footer: `File 01 · 2022–2024` (Somia has no year: just `File 07`) */
  bandFooter: (n: number, years: string): string => {
    const file = t(`File ${pad2(n)}`, `Ficha ${pad2(n)}`)
    return years ? `${file} · ${years}` : file
  },
  /** the tab-shaped button */
  button: t('OPEN FOLDER', 'ABRIR CARPETA'),
  groups: ['Published work', 'First steps', 'Concept'] as const,
} as const

// ---- 03 About ------------------------------------------------------------------------------------------------------
export interface Skill {
  title: string
  points: readonly string[]
}
export interface Job {
  years: string
  role: string
  place: string
}
export interface Badge {
  badge: string
  label: string
  href: string
}
export const ABOUT = {
  strokeWord: t('ABOUT ME', 'SOBRE MÍ'),
  ghost: '#PAU',
  portraitTab: 'PM · PAU MONFORT',
  greeting: t('Hi, I’m Pau!', '¡Hola, soy Pau!'),
  greetingSmall: 'Pau Monfort Judici',
  paragraph: t(
    'I’m a graphic designer from Cardedeu, near Barcelona. I started out drawing posters as a kid and never really stopped. Now I design brands, edit magazines, art-direct illustrated books and build the websites that go with them. In 2025–26 I worked in Sydney as a front-end developer, which taught me to treat design as something people actually click, scroll and live in.',
    'Soy diseñador gráfico de Cardedeu, cerca de Barcelona. Empecé dibujando carteles de niño y la verdad es que nunca paré. Ahora diseño marcas, edito revistas, dirijo el arte de libros ilustrados y construyo las webs que los acompañan. En 2025–26 trabajé en Sídney como desarrollador front-end, y allí aprendí a tratar el diseño como algo que la gente de verdad pulsa, recorre y habita.',
  ),
  /** handwritten hint next to the animated portrait */
  videoHint: t('move your pointer to bring him to life', 'mueve el puntero para darle vida'),
  /** ART_DIRECTION 12.1: the portrait video is an AI-generated stylised likeness, never footage */
  videoCaption: t('Animated portrait', 'Retrato animado'),
  columns: [
    {
      title: t('Graphic designer', 'Diseñador gráfico'),
      points: t(
        ['Brand identities, from logo to manual', 'Editorial direction, and layout of my own books', 'Art direction, photo editing, print-ready files'],
        ['Identidades de marca, del logo al manual', 'Dirección editorial y maquetación de mis propios libros', 'Dirección de arte, retoque de fotos, archivos listos para imprenta'],
      ),
    },
    {
      title: t('Illustrator', 'Ilustrador'),
      points: t(
        ['Hand-drawn characters and logos', 'Procreate, Illustrator and Nomad Sculpt', 'Posters since I was 13'],
        ['Personajes y logos dibujados a mano', 'Procreate, Illustrator y Nomad Sculpt', 'Carteles desde los 13 años'],
      ),
    },
    {
      title: t('Front-end developer', 'Desarrollador front-end'),
      points: t(
        ['HTML, CSS, JavaScript and React', 'Responsive, accessible interfaces', 'I build the sites I design'],
        ['HTML, CSS, JavaScript y React', 'Interfaces responsive y accesibles', 'Construyo las webs que diseño'],
      ),
    },
  ] as readonly Skill[],
  timeline: {
    label: t('Work experience', 'Experiencia'),
    items: [
      { years: '2019–2024', role: t('Web graphic designer', 'Diseñador gráfico web'), place: 'Connecor, Barcelona' },
      { years: '2022–2024', role: t('Editorial director', 'Director editorial'), place: 'Casual Magazines, Barcelona' },
      { years: '2025–2026', role: t('Front-end developer (junior)', 'Desarrollador front-end (junior)'), place: t('4mation Technologies, Sydney', '4mation Technologies, Sídney') },
      { years: t('2026–Now', '2026–Hoy'), role: t('Brand & web design', 'Diseño de marca y web'), place: 'Plana Digital, Cardedeu' },
    ] as readonly Job[],
  },
  /** certificate chips may link to /certificates/*.pdf */
  education: [
    t('BA Tourism · UAB (2022)', 'Grado en Turismo · UAB (2022)'),
    'Australian College of Business Intelligence (2026)',
    t('NSW Government certificate (2026)', 'Certificado del Gobierno de NSW (2026)'),
    'Generative AI & its Business Applications',
    'Software & Web Development',
    'Introduction to Cyber Security',
  ] as readonly string[],
  badges: [
    { badge: 'IG', label: '@fortyfour.lab', href: linkOf('fortyfour-lab') },
    { badge: 'PD', label: 'planadigital.cat', href: linkOf('plana') },
    { badge: 'GH', label: 'paumonfortjudici', href: 'https://github.com/paumonfortjudici' },
    { badge: 'SG', label: 'Spelled Guilty (Amazon)', href: linkOf('spelled-guilty') },
  ] as readonly Badge[],
} as const

// ---- 04 Works ------------------------------------------------------------------------------------------------------
export interface WorkFilter {
  id: Category | 'all'
  label: string
  count: number
}
export const WORKS_SECTION = {
  strokeWord: t('WORKS', 'TRABAJOS'),
  ghost: '(10)',
  /** COPY.md says "use the arrow keys": since the amendments plain arrows stay free for in-world carousels and [ ] hop */
  sub: t(
    'Ten folders, ten different worlds. Filter the cabinet, open a file, then use the [ and ] keys to hop between projects.',
    'Diez carpetas, diez mundos distintos. Filtra el archivador, abre una ficha y usa las teclas [ y ] para saltar de un proyecto a otro.',
  ),
  filterLabel: t('Filter the works', 'Filtrar los trabajos'),
  /** All · Editorial · Branding · Web · Illustration · Print, each with its count */
  filters: (): WorkFilter[] => {
    const counts = categoryCounts()
    return [
      { id: 'all', label: t('All', 'Todo'), count: counts.all },
      ...CATEGORIES.map((id) => ({ id, label: CATEGORY_LABEL[id], count: counts[id] })),
    ]
  },
  /** card tab: `EDITORIAL 01` */
  cardTab: (category: Category, n: number): string => `${CATEGORY_LABEL[category].toUpperCase()} ${pad2(n)}`,
  /** the dashed last folder; the call to action takes an arrow icon and links to #contact */
  lastCard: {
    title: t('Next folder: yours?', 'Siguiente carpeta: ¿la tuya?'),
    text: t('Tell me what you’re making.', 'Cuéntame qué tienes entre manos.'),
    cta: t('Contact', 'Contacto'),
  },
} as const

// ---- 05 Process ----------------------------------------------------------------------------------------------------
export interface ProcessStep {
  n: number
  /** tab title (also the heading of the panel) */
  title: string
  body: string
  chips: readonly string[]
}
export const PROCESS = {
  strokeWord: t('PROCESS', 'PROCESO'),
  ghost: '(05)',
  sub: t('How an idea becomes something people can hold, click or hang on a wall.', 'Cómo una idea se convierte en algo que se puede tocar, pulsar o colgar en la pared.'),
  steps: [
    {
      n: 1,
      title: t('COLLECT', 'REUNIR'),
      body: t(
        'I start by listening and hoarding: the story behind the brand, who it speaks to, what is already on the shelf. Pinterest boards, screenshots, objects on my desk: a reference wall until a one-line promise appears.',
        'Empiezo escuchando y acumulando: la historia que hay detrás de la marca, a quién le habla, qué hay ya en el mercado. Tableros de Pinterest, capturas, objetos de mi mesa: un muro de referencias hasta que aparece una promesa que cabe en una frase.',
      ),
      chips: t(['Pinterest boards', 'Reference wall', 'One-line promise'], ['Tableros de Pinterest', 'Muro de referencias', 'Promesa en una frase']),
    },
    {
      n: 2,
      title: t('SKETCH', 'BOCETAR'),
      body: t(
        'Pencil first. Dozens of tiny thumbnails on paper, then redrawn in Procreate until a shape, a mascot or a lettering style starts to feel inevitable.',
        'Primero, el lápiz. Decenas de miniaturas en papel que luego redibujo en Procreate, hasta que una forma, una mascota o un estilo de lettering empieza a parecer inevitable.',
      ),
      chips: t(['Pencil & paper', 'Procreate', 'Thumbnails'], ['Lápiz y papel', 'Procreate', 'Miniaturas']),
    },
    {
      n: 3,
      title: t('MAKE', 'CREAR'),
      body: t(
        'The sketch gets built properly: vectors in Illustrator, layouts in InDesign, retouching in Photoshop, a quick sculpt in Nomad when a 3D reference helps, and AI tools to explore variations faster, always art-directed and finished by hand.',
        'El boceto se construye en serio: vectores en Illustrator, maquetación en InDesign, retoque en Photoshop, un modelado rápido en Nomad cuando ayuda tener una referencia 3D, y herramientas de IA para explorar variaciones más deprisa, siempre con dirección de arte y acabado a mano.',
      ),
      chips: t(['Illustrator', 'InDesign', 'Photoshop', 'Nomad Sculpt', 'AI-assisted exploration'], ['Illustrator', 'InDesign', 'Photoshop', 'Nomad Sculpt', 'Exploración con IA']),
    },
    {
      n: 4,
      title: t('DELIVER', 'ENTREGAR'),
      body: t(
        'Everything leaves tidy: brand manual, print-ready files, a responsive website built in React. A project is only done when the client can run it without me.',
        'Todo sale ordenado: manual de marca, archivos listos para imprenta, una web responsive hecha en React. Un proyecto solo está terminado cuando el cliente puede llevarlo sin mí.',
      ),
      chips: t(['Brand manual', 'Print-ready files', 'Responsive web'], ['Manual de marca', 'Archivos para imprenta', 'Web responsive']),
    },
  ] as readonly ProcessStep[],
  shelf: {
    label: t('On my desk', 'En mi mesa'),
    items: t(
      ['The whole Adobe suite', 'Pencil & paper', 'Procreate', 'Nomad Sculpt', 'AI tools', 'Pinterest', 'VS Code'],
      ['Toda la suite de Adobe', 'Lápiz y papel', 'Procreate', 'Nomad Sculpt', 'Herramientas de IA', 'Pinterest', 'VS Code'],
    ) as readonly string[],
  },
  /** tab / stamp buttons; arrows are icons */
  back: t('Back', 'Atrás'),
  next: t('NEXT STEP', 'SIGUIENTE PASO'),
} as const

// ---- 06 Contact ----------------------------------------------------------------------------------------------------
export interface ContactLink {
  label: string
  value: string
  href: string
}
export const CONTACT = {
  strokeWord: t('CONTACT', 'CONTACTO'),
  /** outline lettering: the apostrophe is U+2019 on purpose (a straight one looks like a stray tick) */
  phrase: t('LET’S TALK :)', '¿HABLAMOS? :)'),
  paragraph: t(
    'Open to freelance projects and studio collaborations — brand identities and manuals, editorial and books, illustration and characters, web design and build. Tell me what you’re making.',
    'Abierto a proyectos freelance y a colaborar con estudios: identidades y manuales de marca, editorial y libros, ilustración y personajes, diseño y desarrollo web. Cuéntame qué tienes entre manos.',
  ),
  email: 'paumonfortjudici@gmail.com',
  emailSecond: 'pau@planadigital.cat',
  /** added: the two buttons next to the address (they read as tabs, not pills) */
  emailActions: { copy: t('Copy', 'Copiar'), copied: t('Copied', 'Copiado'), write: t('Write', 'Escribir') },
  toast: t('Email copied — talk soon!', 'Email copiado. ¡Hablamos pronto!'),
  /** the WhatsApp link is derived from the public WhatsApp number (the signature card itself has no link target) */
  links: [
    { label: 'WhatsApp', value: '+34 697 512 258', href: 'https://wa.me/34697512258' },
    { label: 'Plana Digital', value: 'planadigital.cat', href: linkOf('plana') },
    { label: 'Instagram', value: '@fortyfour.lab', href: linkOf('fortyfour-lab') },
    { label: 'GitHub', value: 'paumonfortjudici', href: 'https://github.com/paumonfortjudici' },
    { label: t('Book', 'Libro'), value: t('Spelled Guilty on Amazon', 'Spelled Guilty en Amazon'), href: linkOf('spelled-guilty') },
  ] as readonly ContactLink[],
  /** the Plana Digital e-mail signature card, recreated in HTML (docs: notes/plana-facts.md section 12-13) */
  businessCard: {
    name: 'Pau Monfort',
    role: t('DESIGN & BRAND', 'DISEÑO Y MARCA'),
    rows: [
      { label: 'TEL', value: '+34 697 512 258' },
      { label: 'MAIL', value: 'pau@planadigital.cat' },
      { label: 'WEB', value: 'planadigital.cat' },
    ] as readonly { label: string; value: string }[],
  },
} as const

// ---- Footer --------------------------------------------------------------------------------------------------------
export const FOOTER = {
  name: 'Pau Monfort',
  rights: '© 2026 Pau Monfort Judici',
  /** live clocks, Intl with explicit zones (Barcelona is Europe/Madrid in the IANA database) */
  clocks: [
    { label: 'Barcelona', timeZone: 'Europe/Madrid' },
    { label: t('Sydney', 'Sídney'), timeZone: 'Australia/Sydney' },
  ] as readonly { label: string; timeZone: string }[],
  /** followed by an up-arrow icon */
  back: t('Back to cover', 'Volver a la portada'),
} as const

// ---- Cursor labels (data-cursor="...") -----------------------------------------------------------------------------
export const CURSOR_LABELS = ['Open', 'Flip', 'Drag', 'Play', 'Visit', 'Copy', 'Close'] as const
export type CursorLabel = (typeof CURSOR_LABELS)[number]

// ---- Concept work ----------------------------------------------------------------------------------------------------
/** The line is CONCEPT_LINE from works.ts (ART_DIRECTION 12.1 wording, with commas). */
export const CONCEPT = { stamp: t('CONCEPT', 'CONCEPTO'), line: CONCEPT_LINE } as const

// ---- Shared UI strings (added: not in COPY.md, needed by the shell) -----------------------------------------------------
export const UI = {
  skipLink: t('Skip to content', 'Saltar al contenido'),
  /** the visible "Pause motion" control (ART_DIRECTION 12.2) */
  pauseMotion: t('Pause motion', 'Pausar animación'),
  resumeMotion: t('Resume motion', 'Reanudar animación'),
  /** the language switch (index-tab rail, footer and world shell): the two codes are the visible label */
  lang: {
    label: t('Language', 'Idioma'),
    /** accessible name of each option, said in its own language */
    english: 'English',
    spanish: 'Español',
  },
  world: {
    close: t('Close', 'Cerrar'),
    closeKey: 'Esc',
    prev: t('Previous project', 'Proyecto anterior'),
    next: t('Next project', 'Proyecto siguiente'),
    /** film-leader loader while a world chunk loads */
    developing: t('Developing…', 'Revelando…'),
    failed: t('This folder is stuck.', 'Esta carpeta se ha atascado.'),
    retry: t('Try again', 'Reintentar'),
  },
} as const
