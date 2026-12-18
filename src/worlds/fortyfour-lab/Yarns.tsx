// The logo's five yarns, as a tufter's shade card: one tuft of each colour with its name and hex. Press one to copy its hex.
// Colours are exactly the ones read from the logo art (public/works/fortyfour-lab/logo/manifest.json, palette_exact).
import { useCopy } from '../../lib/hooks'
import { t } from '../../lib/lang'

interface Yarn {
  name: string
  hex: string
}

const YARNS: Yarn[] = [
  { name: t('Rug tan', 'Arena de alfombra'), hex: '#C9A269' },
  { name: t('Devil red', 'Rojo diablo'), hex: '#E8673F' },
  { name: t('Outline', 'Contorno'), hex: '#2D2D2D' },
  { name: t('Cream', 'Crema'), hex: '#FFE4AB' },
  { name: t('Horn yellow', 'Amarillo cuerno'), hex: '#EDB52B' },
]

function YarnRow({ yarn }: { yarn: Yarn }) {
  const { copied, copy } = useCopy(yarn.hex)
  return (
    <li>
      <button
        type="button"
        className="w-fortyfour-lab-yarn"
        data-copied={copied ? '' : undefined}
        data-cursor="Copy"
        aria-label={t(`Copy the hex code of ${yarn.name}, ${yarn.hex}`, `Copiar el código hex de ${yarn.name}, ${yarn.hex}`)}
        onClick={() => void copy()}
      >
        <span className="w-fortyfour-lab-yarn-tuft" aria-hidden="true" style={{ backgroundColor: yarn.hex }} />
        <span className="w-fortyfour-lab-yarn-name" aria-hidden="true">
          {yarn.name}
        </span>
        <span className="w-fortyfour-lab-yarn-hex t-label" aria-hidden="true">
          {copied ? t('Copied', 'Copiado') : yarn.hex}
        </span>
      </button>
      <span className="pm-sr" role="status">
        {copied ? t(`Copied ${yarn.hex}`, `Copiado ${yarn.hex}`) : ''}
      </span>
    </li>
  )
}

export default function Yarns() {
  return (
    <section className="w-fortyfour-lab-yarns" aria-label={t('The five yarns of the logo', 'Las cinco lanas del logo')}>
      <p className="w-fortyfour-lab-yarns-label t-label">{t('The logo’s five yarns', 'Las cinco lanas del logo')}</p>
      <ul className="w-fortyfour-lab-yarns-list">
        {YARNS.map((yarn) => (
          <YarnRow key={yarn.hex} yarn={yarn} />
        ))}
      </ul>
    </section>
  )
}
