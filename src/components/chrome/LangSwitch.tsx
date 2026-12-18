// The language tab: EN | ES, two cells on one little index tab, the cell of the language you are reading pressed in (cream).
// Real links (`?lang=es`), so they work without the handler and can be opened in a new tab; a plain click goes through setLang(),
// which also remembers the choice and where the visitor was, and keeps an open folder open. The page reloads: the language is a
// constant for the life of a page (src/lib/lang.ts).
// Lives in the index-tab rail (on a phone only the OTHER language shows: one small tab, "EN" while you read Spanish), in the footer
// and in the bar of an open world (variant 'rail' | 'foot' | 'world').

import type { MouseEvent } from 'react'
import { UI } from '../../lib/copy'
import { LANG, LANGS, setLang, type Lang } from '../../lib/lang'

const NAME: Record<Lang, string> = { en: UI.lang.english, es: UI.lang.spanish }

export interface LangSwitchProps {
  variant?: 'rail' | 'foot' | 'world'
  className?: string
}

export default function LangSwitch({ variant = 'rail', className }: LangSwitchProps) {
  const onClick = (event: MouseEvent<HTMLAnchorElement>, code: Lang) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    setLang(code)
  }
  return (
    <div className={className ? `pm-lang ${className}` : 'pm-lang'} data-variant={variant} role="group" aria-label={UI.lang.label}>
      {LANGS.map((code) => (
        <a
          key={code}
          className="pm-lang__opt"
          href={`?lang=${code}`}
          hrefLang={code}
          lang={code}
          aria-current={code === LANG ? 'true' : undefined}
          onClick={(event) => onClick(event, code)}
        >
          <span aria-hidden="true">{code.toUpperCase()}</span>
          <span className="pm-sr">{NAME[code]}</span>
        </a>
      ))}
    </div>
  )
}

export { LangSwitch }
