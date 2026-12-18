// The site speaks two languages: English (the original) and Spanish. One build, one URL; the language is decided ONCE, when this
// module is first imported (before any copy module is evaluated), and it is a constant for the life of the page. Switching language
// reloads the page with `?lang=es` / `?lang=en`, so every string can stay a plain module-level constant: no context, no re-render.
//
//   order:  ?lang=es|en in the URL (a link you send to someone)  >  the visitor's saved choice (localStorage 'pm-lang')
//           >  the browser's languages (Spanish, Catalan, Galician or Basque first -> Spanish)  >  English
//
// Writing copy: keep both languages side by side with t():
//   label: t('Open folder', 'Abrir carpeta')
// Words that are part of a piece of work (a poster, a book page, a client's own site, a brand name) are NOT translated: they are
// the work. Only Pau's voice (what he says about the work) and the interface are.
//
// Node (the PDF builder bundles copy.ts with esbuild): no window, so the language is English unless PM_LANG=es is set.

export type Lang = 'en' | 'es'

export const LANGS: readonly Lang[] = ['en', 'es']
export const LANG_NAME: Record<Lang, string> = { en: 'English', es: 'Español' }

const KEY = 'pm-lang'
const RESTORE_KEY = 'pm-lang-restore'

const isLang = (value: unknown): value is Lang => value === 'en' || value === 'es'

function fromBrowser(): Lang {
  const prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language]
  for (const pref of prefs) {
    const code = (pref || '').toLowerCase().split('-')[0]
    // Catalan, Galician and Basque speakers read Spanish; everyone else gets the English original
    if (code === 'es' || code === 'ca' || code === 'gl' || code === 'eu') return 'es'
    if (code === 'en') return 'en'
  }
  return 'en'
}

function resolve(): Lang {
  if (typeof window === 'undefined') {
    const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env?.PM_LANG
    return isLang(env) ? env : 'en'
  }
  try {
    const asked = new URLSearchParams(window.location.search).get('lang')?.toLowerCase()
    if (isLang(asked)) {
      window.localStorage.setItem(KEY, asked)
      return asked
    }
    const saved = window.localStorage.getItem(KEY)
    if (isLang(saved)) return saved
  } catch {
    /* storage blocked: fall through to the browser's languages */
  }
  try {
    return fromBrowser()
  } catch {
    return 'en'
  }
}

/** The language of this page load. Constant. */
export const LANG: Lang = resolve()
export const IS_ES: boolean = LANG === 'es'

/** BCP 47 tag for Intl formatters */
export const LOCALE: string = IS_ES ? 'es-ES' : 'en-GB'

/** Pick by language. Both versions live side by side, so a string can never exist in one language only. */
export function t<T>(en: T, es: T): T {
  return IS_ES ? es : en
}

if (typeof document !== 'undefined') {
  document.documentElement.lang = LANG
}

interface Restore {
  /** id of the sheet that was in the middle of the window */
  section: string
  /** how far down that sheet the top of the window was, as a fraction of the sheet's height */
  at: number
}

/**
 * Switch language: remember the choice and where the visitor was, then load the page again in the other language (same hash, so an
 * open folder stays open).
 */
export function setLang(next: Lang): void {
  if (next === LANG || typeof window === 'undefined') return
  try {
    window.localStorage.setItem(KEY, next)
    const section = document.documentElement.dataset.section
    const el = section ? document.getElementById(section) : null
    if (el && !document.documentElement.dataset.worldOpen) {
      const rect = el.getBoundingClientRect()
      const restore: Restore = { section: el.id, at: rect.height > 0 ? -rect.top / rect.height : 0 }
      window.sessionStorage.setItem(RESTORE_KEY, JSON.stringify(restore))
    }
  } catch {
    /* storage blocked: the ?lang= in the URL still carries the choice */
  }
  const url = new URL(window.location.href)
  url.searchParams.set('lang', next)
  window.location.assign(url.toString())
}

/** Call once after the first render: puts the page back where it was before a language switch. Returns true when it did. */
export function restoreAfterLangSwitch(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const raw = window.sessionStorage.getItem(RESTORE_KEY)
    if (!raw) return false
    window.sessionStorage.removeItem(RESTORE_KEY)
    const restore = JSON.parse(raw) as Restore
    const el = document.getElementById(restore.section)
    if (!el) return false
    const rect = el.getBoundingClientRect()
    window.scrollTo({ top: window.scrollY + rect.top + restore.at * rect.height, left: 0, behavior: 'instant' })
    return true
  } catch {
    return false
  }
}
