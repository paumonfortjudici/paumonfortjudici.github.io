// Strings the Works section adds on top of src/lib/copy.ts (WORKS_SECTION, CATALOG.button, CONCEPT). English and Spanish (t()), sentence case,
// typographic apostrophes. Arrows are never typed: the faces have no arrow glyphs (SVG icons draw them).
// Merge candidates for src/lib/copy.ts: everything below is UI chrome, not a claim about Pau.

import { t } from '@/lib/lang'
import type { WorkMeta } from '@/lib/works'

export const WORKS_UI = {
  /** the tag of the slate that names Pau's part in each folder */
  roleTag: t('My role', 'Mi rol'),
  /** the sub on touch screens (WORKS_SECTION.sub tells visitors to press [ and ], which a phone does not have) */
  subTouch: t('Ten folders, ten different worlds. Filter the cabinet and open a file.', 'Diez carpetas, diez mundos distintos. Filtra el archivador y abre una ficha.'),
  /** the index card that explains the keys inside a folder */
  keys: {
    label: t('Keyboard shortcuts inside a folder', 'Atajos de teclado dentro de una carpeta'),
    title: t('In a folder', 'En una carpeta'),
    items: [
      { key: '[', label: t('Previous', 'Anterior') },
      { key: ']', label: t('Next', 'Siguiente') },
      { key: 'Esc', label: t('Close', 'Cerrar') },
    ],
  },
  /** the label holder on the drawer rail */
  holder: {
    all: t('All folders', 'Todas las carpetas'),
    files: t('Files', 'Fichas'),
  },
  /** the counter plate and drawer pull at the right end of the rail (wide screens only, decoration) */
  pull: {
    label: t('In this drawer', 'En este cajón'),
    count: (shown: number, total: number): string => `${String(shown).padStart(2, '0')} / ${total} ${t('folders', 'carpetas')}`,
  },
  /** the sticky note on the short drawers (Editorial, Web, Print): how many folders this drawer holds, and a tab that brings the rest back */
  note: {
    /** drawer = the filter's name ("Web"); the number is drawn inside a hand-drawn circle, so the sentence is split around it */
    before: t('Only ', 'Solo '),
    after: (total: number, drawer: string): string => t(` of ${total} folders live in ${drawer}.`, ` de ${total} carpetas están en ${drawer}.`),
    body: t('The rest are in the other drawers.', 'El resto está en los otros cajones.'),
    button: (total: number): string => t(`Show all ${total}`, `Ver las ${total}`),
    buttonLabel: (total: number): string => t(`Show all ${total} folders`, `Ver las ${total} carpetas`),
    plain: (shown: number, total: number, drawer: string): string =>
      t(
        `Only ${shown} of ${total} folders live in ${drawer}. The rest are in the other drawers.`,
        `Solo ${shown} de ${total} carpetas están en ${drawer}. El resto está en los otros cajones.`,
      ),
  },
  /** polite live region, read after a filter changes */
  status: (shown: number, total: number, filter: string, all: boolean): string =>
    all
      ? t(`Showing all ${total} folders.`, `Se muestran las ${total} carpetas.`)
      : t(`Showing ${shown} of ${total} folders: ${filter}.`, `Se muestran ${shown} de ${total} carpetas: ${filter}.`),
  /** accessible name of a folder card */
  cardLabel: (work: WorkMeta): string => {
    // "Early work" is not a year: only years with digits are read out
    const years = /[0-9]/.test(work.years) ? `, ${work.years}` : ''
    return `${work.title}. ${work.kind}${years}. ${t('Open folder', 'Abrir carpeta')}.`
  },
  /** accessible name of the empty folder */
  yoursLabel: t('Next folder: yours? Tell me what you’re making. Go to contact.', 'Siguiente carpeta: ¿la tuya? Cuéntame qué estás haciendo. Ir a contacto.'),
  /** the word between the two keycaps in the sub: “[ and ]” */
  and: t('and', 'y'),
  /** the name of the unfiltered drawer when the registry has no label for it */
  allLabel: t('All', 'Todo'),
} as const
