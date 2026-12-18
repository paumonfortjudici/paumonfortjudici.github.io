// BRAND KIT drawer: the palette with its usage-ratio bar, the contrast notes (computed live from the hexes), the two typefaces and the
// logo family. A compact reference, no downloads.
import { useEffect, useRef } from 'react'
import { TabButton } from '../../components/primitives'
import { t } from '../../lib/lang'
import { Bar, Leader, Swatches } from './atoms'
import { BAR_LABEL, KIT, UI_TEXT } from './copy'
import { COLOUR, COLOURS, FONT_DISPLAY, FONT_UTILITY, LOGOS, MIN_SIZES, contrast, logoRatio, logoThumb, logoThumbSize, type ColourId } from './data'

interface KitProps {
  onClose: () => void
}

const short = (id: ColourId): string => id[0].toUpperCase() + id.slice(1)

const level = (ratio: number): 'ok' | 'large' | 'no' => (ratio >= 4.5 ? 'ok' : ratio >= 3 ? 'large' : 'no')

function ContrastTable() {
  const ids = COLOURS.map((c) => c.id)
  return (
    <table className="w-concept-brand-contrast">
      <caption>{t('WCAG contrast between every pair of colours', 'Contraste WCAG entre cada pareja de colores')}</caption>
      <thead>
        <tr>
          <td />
          {ids.map((id) => (
            <th key={id} scope="col">
              <span className="w-concept-brand-dot" style={{ background: COLOUR[id].hex }} aria-hidden="true" />
              <span>{short(id)}</span>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {ids.map((row) => (
          <tr key={row}>
            <th scope="row">
              <span className="w-concept-brand-dot" style={{ background: COLOUR[row].hex }} aria-hidden="true" />
              <span>{short(row)}</span>
            </th>
            {ids.map((col: ColourId) => {
              if (row === col) return <td key={col} data-level="same" aria-label={t('same colour', 'el mismo color')} />
              const r = contrast(row, col)
              const l = level(r)
              return (
                <td key={col} data-level={l}>
                  <span>{t(r.toFixed(1), r.toFixed(1).replace('.', ','))}</span>
                  <span className="w-concept-brand-sr">{l === 'ok' ? t(', passes for small text', ', vale para texto pequeño') : l === 'large' ? t(', large text only', ', solo texto grande') : t(', do not use for text', ', no usar para texto')}</span>
                </td>
              )
            })}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default function Kit({ onClose }: KitProps) {
  const closeRef = useRef<HTMLElement>(null)
  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true })
  }, [])
  return (
    <section className="w-concept-brand-kit" aria-label={KIT.title}>
      <div className="w-concept-brand-kit-top">
        <div>
          <h2 className="w-concept-brand-title">{KIT.title}</h2>
          <p className="w-concept-brand-sub">{KIT.sub}</p>
        </div>
        <TabButton ref={closeRef} size="sm" color="var(--cb-blau)" ink="var(--cb-rosat)" icon="cross" onClick={onClose}>
          {UI_TEXT.close}
        </TabButton>
      </div>
      <div className="w-concept-brand-kit-scroll" tabIndex={0} role="region" aria-label={t('Brand kit, scrollable', 'Kit de marca, con desplazamiento')}>
        <Bar>{BAR_LABEL.palette}</Bar>
        <Swatches ids={COLOURS.map((c) => c.id)} />
        <ul className="w-concept-brand-roles">
          {COLOURS.map((c) => (
            <li key={c.id}>
              <b>{c.name}.</b> {c.role}.
            </li>
          ))}
        </ul>
        <Bar>{KIT.ratioTitle}</Bar>
        <div className="w-concept-brand-ratio" role="img" aria-label={COLOURS.map((c) => `${c.name} ${c.ratio} ${t('percent', 'por ciento')}`).join(', ')}>
          {COLOURS.map((c) => (
            <span key={c.id} style={{ flexGrow: c.ratio, background: c.hex }} />
          ))}
        </div>
        <ul className="w-concept-brand-legend">
          {COLOURS.map((c) => (
            <li key={c.id}>
              <span className="w-concept-brand-dot" style={{ background: c.hex }} aria-hidden="true" />
              {short(c.id)} <b>{c.ratio}%</b>
            </li>
          ))}
        </ul>
        <p className="w-concept-brand-note">{KIT.ratioNote}</p>
        <Bar>{KIT.contrastTitle}</Bar>
        <ContrastTable />
        <ul className="w-concept-brand-key" aria-hidden="true">
          <li data-level="ok">{t('4.5 or more: small text', '4,5 o más: texto pequeño')}</li>
          <li data-level="large">{t('3 to 4.5: large text', 'De 3 a 4,5: texto grande')}</li>
          <li data-level="no">{t('under 3: never text', 'menos de 3: nunca texto')}</li>
        </ul>
        <ul className="w-concept-brand-list">
          <li>{KIT.contrastAllowed}</li>
          <li>{KIT.contrastLarge}</li>
          <li>{KIT.contrastNever}</li>
        </ul>
        <Bar>{KIT.typeTitle}</Bar>
        <div className="w-concept-brand-specimens">
          <div className="w-concept-brand-specimen">
            <p className="w-concept-brand-specimen-big" style={{ fontFamily: FONT_DISPLAY }}>
              Aa
            </p>
            <p className="w-concept-brand-specimen-name">Fraunces</p>
            <p className="w-concept-brand-specimen-line" style={{ fontFamily: FONT_DISPLAY }}>
              {t('Small glass. ', 'Gotet petit. ')}
              <em>{t('Big Sunday.', 'Diumenge gran.')}</em>
            </p>
            <p className="w-concept-brand-specimen-meta">{t('Soft 100, wonk 1, optical size 144. Weights 700 to 900, italic 600 to 700.', 'Soft 100, wonk 1, tamaño óptico 144. Pesos de 700 a 900, cursiva de 600 a 700.')}</p>
          </div>
          <div className="w-concept-brand-specimen" data-utility="true">
            <p className="w-concept-brand-specimen-big" style={{ fontFamily: FONT_UTILITY }}>
              Aa
            </p>
            <p className="w-concept-brand-specimen-name">Barlow Semi Condensed</p>
            <p className="w-concept-brand-specimen-line" style={{ fontFamily: FONT_UTILITY }}>
              VERMUTERIA DE BARRI
            </p>
            <p className="w-concept-brand-specimen-meta">{t('500 for body, 600 and 700 for info lines, 800 for spaced capitals.', '500 para texto, 600 y 700 para información, 800 para mayúsculas espaciadas.')}</p>
          </div>
        </div>
        <Leader rows={KIT.typeRoles.map((r) => ({ k: r.role, v: r.spec }))} />
        <p className="w-concept-brand-note">{KIT.typeRule}</p>
        <Bar>{KIT.logoTitle}</Bar>
        <ul className="w-concept-brand-family">
          {LOGOS.map((l) => (
            <li key={l.id}>
              <span className="w-concept-brand-family-tile" style={{ background: COLOUR[l.ground].hex }}>
                <img src={logoThumb(l)} width={logoThumbSize(l).w} height={logoThumbSize(l).h} alt={l.name} decoding="async" loading="lazy" style={{ aspectRatio: `${logoRatio(l)}` }} />
              </span>
              <b>{l.name}</b>
              <span>{l.useOn}</span>
            </li>
          ))}
        </ul>
        <Leader rows={MIN_SIZES.map((s) => ({ k: t(`${s.name}, smallest`, `${s.name}, mínimo`), v: s.mm ? `${s.px} · ${s.mm}` : s.px }))} />
      </div>
    </section>
  )
}
