// The brand strip, laid out as one shelving unit with three bays: the logo family and type, the palette as paint chips
// (click to copy a hex), and the four values as shelf talkers. Every object stands on a plank; the planks are drawn per
// slot, so the rows keep their shelf when the unit wraps on a phone.

import type { CSSProperties, ReactNode } from 'react'
import { Reveal } from '../../components/primitives'
import { useCopy } from '../../lib/hooks/useCopy'
import { t } from '../../lib/lang'
import { BRAND, PALETTE, VALUES, cap, type Swatch, type ValueTag } from './data'

const tilt = (deg: number): CSSProperties => ({ ['--tilt' as string]: `${deg}deg` })

// an object stands on its plank; an optional label hangs on the plank's front edge
function Slot({ children, label, delay = 0, wide }: { children: ReactNode; label?: ReactNode; delay?: number; wide?: boolean }) {
  return (
    <li className="w-somia-slot" data-wide={wide ? 'true' : undefined}>
      <Reveal kind="drop" delay={delay} className="w-somia-obj">
        {children}
      </Reveal>
      {label && <p className="w-somia-tagline">{label}</p>}
    </li>
  )
}

function Bay({ id, bay, title, note, labelled, children }: { id: string; bay: string; title: string; note: ReactNode; labelled?: boolean; children: ReactNode }) {
  return (
    <div className="w-somia-bay" role="group" aria-labelledby={id} data-bay={bay} data-labelled={labelled ? 'true' : undefined}>
      <div className="w-somia-bay__head">
        <h4 id={id} className="w-somia-dymo">
          {title}
        </h4>
        <p className="w-somia-bay__note">{note}</p>
      </div>
      <ul className="w-somia-bay__row">{children}</ul>
    </div>
  )
}

function Chip({ swatch, deg }: { swatch: Swatch; deg: number }) {
  const { copied, copy } = useCopy(swatch.hex)
  return (
    <div className="w-somia-chipwrap" style={tilt(deg)}>
      <button
        type="button"
        className="w-somia-chip"
        style={{ ['--c' as string]: swatch.hex }}
        onClick={() => void copy()}
        data-cursor="Copy"
        data-copied={copied ? 'true' : undefined}
        aria-label={t(`Copy ${swatch.name}, ${swatch.hex}`, `Copiar ${swatch.name}, ${swatch.hex}`)}
      >
        <span className="w-somia-chip__swatch" aria-hidden="true">
          {swatch.id === 'peri' && <span className="w-somia-chip__new">NEW</span>}
          <span className="w-somia-chip__hole" />
        </span>
        <span className="w-somia-chip__name">{swatch.name}</span>
        <span className="w-somia-chip__hex">{copied ? t('Copied', 'Copiado') : swatch.hex}</span>
        <span className="w-somia-chip__role">{swatch.sampled ? t(`${swatch.role}, sampled from the photos`, `${swatch.role}, sacado de las fotos`) : swatch.role}</span>
      </button>
      <span className="pm-sr" role="status">
        {copied ? t(`${swatch.name} ${swatch.hex} copied`, `${swatch.name} ${swatch.hex} copiado`) : ''}
      </span>
    </div>
  )
}

// a swing tag on a cord: it hangs from the rail, and when touched (pointer over it, or a tap) it swings once around its cord
// and comes to rest at its own tilt. Pure delight: nothing is said only by the swing, so it needs no keyboard path.
function SwingTag({ value, deg }: { value: ValueTag; deg: number }) {
  return (
    <figure
      className="w-somia-swing"
      style={tilt(deg)}
      onPointerEnter={(event) => {
        event.currentTarget.dataset.swing = 'on'
      }}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) delete event.currentTarget.dataset.swing
      }}
    >
      <span className="w-somia-swing__cord" aria-hidden="true" />
      <div className="w-somia-swing__card">
        <span className="w-somia-swing__eyelet" aria-hidden="true" />
        <img src={cap(value.icon)} width={534} height={534} alt={value.alt} loading="lazy" decoding="async" />
        <figcaption>
          <span className="w-somia-swing__es" lang="es">
            {value.es}
          </span>
          {value.en && <span className="w-somia-swing__en">{value.en}</span>}
          <span className="w-somia-swing__note">{value.note}</span>
        </figcaption>
      </div>
    </figure>
  )
}

const CHIP_TILT = [-1.6, 1.2, -0.8, 1.8, -1.3, 0.9, -1.9, 1.4]
const VALUE_TILT = [2.4, -1.8, 1.4, -2.6]

export function Shelves() {
  return (
    <section className="w-somia-strip" aria-labelledby="somia-strip-title">
      <div className="w-somia-unit">
        <header className="w-somia-unit__board">
          <div className="w-somia-unit__title">
            <h3 id="somia-strip-title" className="w-somia-strip__title">
              <span className="pm-sr">{t('Brand strip: ', 'La marca: ')}</span>
              {t('the brand, shelf by shelf', 'la marca, estante a estante')}
            </h3>
          </div>
          <p className="w-somia-strip__lede">
            {t(
              'What the shop is dressed in: a wordmark, a ring stamp, a calm palette and four little line icons. Spanish originals are in italics.',
              'Con qué se viste la tienda: un logotipo, un sello circular, una paleta tranquila y cuatro pequeños iconos de línea. Las palabras de la tienda van en cursiva.',
            )}
          </p>
        </header>
        <Bay
          id="somia-bay-logo"
          bay="logo"
          title={t('Logo family and type', 'Logos y tipografía')}
          note={t('The shop serves its logo files as small PNGs, so I show them small.', 'La tienda sirve sus logos como PNG pequeños, así que los enseño pequeños.')}
          labelled
        >
          <Slot
            delay={0}
            label={
              <>
                <b>{t('Wordmark', 'Logotipo')}</b>
                <span>{t('high-contrast capitals, black or white', 'capitales de alto contraste, en negro o en blanco')}</span>
              </>
            }
          >
            <div className="w-somia-boxes" role="group" aria-label={t('The wordmark in white and in black', 'El logotipo en blanco y en negro')}>
              <div className="w-somia-box w-somia-box--black">
                <img src={BRAND.wordmarkWhite} width={281} height={101} alt={t('Somia wordmark, white version', 'Logotipo de Somia, versión blanca')} loading="lazy" decoding="async" />
              </div>
              <div className="w-somia-box w-somia-box--paper">
                <img src={BRAND.wordmarkDark} width={281} height={101} alt={t('Somia wordmark, black version', 'Logotipo de Somia, versión negra')} loading="lazy" decoding="async" />
              </div>
            </div>
          </Slot>

          <Slot
            delay={70}
            label={
              <>
                <b>{t('Ring stamp and ribbon S', 'Sello circular y S de cinta')}</b>
                <span>
                  <i lang="es">letra</i> {t('and', 'y')} <i lang="es">sello</i>
                </span>
              </>
            }
          >
            <div className="w-somia-seal" role="img" aria-label={t('The ring stamp turning slowly around the ribbon S', 'El sello circular girando despacio alrededor de la S de cinta')}>
              <img className="w-somia-ring pm-ambient" src={BRAND.ring} width={351} height={352} alt="" loading="lazy" decoding="async" />
              <img className="w-somia-ribbon" src={BRAND.ribbon} width={189} height={206} alt="" loading="lazy" decoding="async" />
            </div>
          </Slot>

          <Slot
            delay={140}
            label={
              <>
                <b>Favicon</b>
                <span>{t('the ribbon S, in black', 'la S de cinta, en negro')}</span>
              </>
            }
          >
            <div className="w-somia-fav">
              <span className="w-somia-fav__tile">
                <img src={BRAND.favicon} width={128} height={128} alt={t('Somia favicon: the ribbon S in black', 'Favicon de Somia: la S de cinta en negro')} loading="lazy" decoding="async" />
              </span>
              <span className="w-somia-fav__bar" aria-hidden="true">
                <span className="w-somia-fav__tab">
                  <img src={BRAND.favicon} width={128} height={128} alt="" loading="lazy" decoding="async" />
                  <span className="w-somia-fav__title">Somia | Moda y Ropa</span>
                  <span className="w-somia-fav__x">&times;</span>
                </span>
              </span>
            </div>
          </Slot>

          <Slot delay={210} wide>
            <div className="w-somia-type">
              <p className="w-somia-type__aa" aria-hidden="true">
                <span className="w-somia-type__head">Aa</span>
                <span className="w-somia-type__text">Aa</span>
              </p>
              <p className="w-somia-type__names">
                <b>{t('Headlines', 'Titulares')}</b>{' '}
                {t('PP Hatton Ultralight, lowercase. It is a paid face, so here I use Cormorant as its look-alike.', 'PP Hatton Ultralight, en minúsculas. Es una fuente de pago, así que aquí uso Cormorant, que se le parece.')}
                <br />
                <b>{t('Text', 'Texto')}</b> {t('Fira Sans Light and Regular.', 'Fira Sans Light y Regular.')}
              </p>
            </div>
          </Slot>
        </Bay>

        <Bay
          id="somia-bay-palette"
          bay="palette"
          title={t('Palette', 'Paleta')}
          note={t('Click a chip to copy its hex. Sage and concrete are not theme colours: I sampled them from the photography.', 'Haz clic en una muestra para copiar su hex. Salvia y hormigón no son colores del tema: los saqué de las fotografías.')}
        >
          {PALETTE.map((swatch, i) => (
            <Slot key={swatch.id} delay={i * 60}>
              <Chip swatch={swatch} deg={CHIP_TILT[i % CHIP_TILT.length]} />
            </Slot>
          ))}
        </Bay>

        <Bay
          id="somia-bay-values"
          bay="values"
          title={t('Values', 'Valores')}
          note={t(
            'The four icons under the home page, hung on tags. The line on each is my English reading of what the shop prints beneath it.',
            'Los cuatro iconos del final de la página de inicio, colgados en etiquetas. La frase de cada una es la que la tienda imprime debajo.',
          )}
        >
          {VALUES.map((value, i) => (
            <Slot key={value.id} delay={i * 80}>
              <SwingTag value={value} deg={VALUE_TILT[i % VALUE_TILT.length]} />
            </Slot>
          ))}
        </Bay>
      </div>
    </section>
  )
}
