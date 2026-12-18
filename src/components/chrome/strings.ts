// Strings that only the chrome uses (the shell's shared strings live in src/lib/copy.ts and are imported from there).
// Warm, specific, in two languages (docs/I18N.md). Arrows are never typed: the three faces have no arrow glyphs, the icons are drawn as SVG.

import { t } from '../../lib/lang'

export const CHROME = {
  /**
   * An "Open for projects" stamp at the right end of the Mast. Off: the Cover already has a round "Open for projects" stamp of its own,
   * and the same message twice on the first screen is one ornament too many (the notes take the room instead). `show: true` brings it back.
   */
  stamp: { show: false, text: t('Open for projects', 'Abierto a proyectos'), sub: '2026' },
  /** shown instead of the label when the OS asks for reduced motion (the button is then disabled: nothing to toggle) */
  motionOff: t('Motion is off in your system settings', 'La animación está desactivada en los ajustes de tu sistema'),
  /** the end titles in the footer: role, then name(s) */
  credits: [
    { role: t('Design, illustration, code', 'Diseño, ilustración, código'), name: 'Pau Monfort' },
    { role: t('Type', 'Tipografía'), name: 'Fraunces, Karla, Courier Prime' },
    {
      role: t('Starting point', 'Punto de partida'),
      name: t('Folder Tab Portfolio template on 21st.dev, rebuilt and redrawn', 'Plantilla Folder Tab Portfolio de 21st.dev, reconstruida y redibujada'),
    },
  ],
  /** the key hints in the footer */
  keys: {
    label: t('Keyboard shortcuts', 'Atajos de teclado'),
    close: t('closes a folder', 'cierra una carpeta'),
    hop: t('hop between folders', 'salta entre carpetas'),
    turn: t('turn pages', 'pasa páginas'),
    srArrows: t('Left and right arrow keys', 'Teclas de flecha izquierda y derecha'),
    srBrackets: t('Left and right square bracket keys', 'Teclas de corchete izquierdo y derecho'),
  },
  /** a margin note in the marker face above the last two tabs of the last frame (film slang for "we are done here") */
  wrap: t('that’s a wrap!', '¡y corten!'),
  /** accessible name of the sticky navigation */
  navLabel: t('Sections', 'Secciones'),
  /** the "PM" monogram tab in the rail: "Pau Monfort: back to the top" */
  homeLabel: t('back to the top', 'volver arriba'),
  /** read after a clock's time by screen readers */
  clock: { day: t(', daytime', ', de día'), night: t(', night', ', de noche') },
} as const
