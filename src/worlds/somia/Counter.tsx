// The counter: the dark desk of the cabinet laid out as a shop counter. A till receipt says plainly what the job was (and what
// it was not), the facts slate and the ticket to the shop sit beside it, and the front of the counter carries the motto as a
// slow marquee, the way the live site closes its home page. The receipt is typed in the cabinet's own label face (Courier
// Prime): the one place where the shop and the filing cabinet meet.

import { useRef } from 'react'
import MotionToggle from '../../components/chrome/MotionToggle'
import { WorldFacts } from '../../components/primitives'
import { useInView } from '../../lib/hooks/useInView'
import { t } from '../../lib/lang'
import type { WorkMeta } from '../../lib/works'
import { useWorld } from '../WorldContext'
import { BRAND, MOTTO } from './data'

// the receipt prints itself, line by line in steps, the first time the counter comes into view (still under reduced motion)
function Receipt() {
  const { scrollRef } = useWorld()
  const ref = useRef<HTMLDivElement>(null)
  const printed = useInView(ref, { root: scrollRef, once: true, threshold: 0.3 })
  return (
    <div ref={ref} className="w-somia-receipt-wrap" data-printed={printed ? 'true' : 'false'}>
      <article className="w-somia-receipt" aria-label={t('Receipt: what I did for Somia', 'Tique: lo que hice para Somia')}>
        <p className="w-somia-receipt__shop" translate="no">
          SOMIA
        </p>
        <p className="w-somia-receipt__sub">
          {t('online store', 'tienda online')} &middot; <span translate="no">somia.store</span>
        </p>
        <hr />
        <dl className="w-somia-receipt__items">
          <div>
            <dt>1</dt>
            <dd>{t('Brand identity', 'Identidad de marca')}</dd>
          </div>
          <div>
            <dt>1</dt>
            <dd>Logo</dd>
          </div>
          <div>
            <dt>1</dt>
            <dd>{t('Web layout, as shown in the window', 'Maquetación web, la del escaparate')}</dd>
          </div>
        </dl>
        <hr />
        <dl className="w-somia-receipt__facts">
          <div>
            <dt>{t('Languages', 'Idiomas')}</dt>
            <dd>ES &middot; CA &middot; EN</dd>
          </div>
          <div>
            <dt>{t('Built on', 'Hecha con')}</dt>
            <dd>Shopify</dd>
          </div>
          <div>
            <dt>{t('Screens', 'Capturas')}</dt>
            <dd>{t('Oct 2026', 'oct. 2026')}</dd>
          </div>
        </dl>
        <hr />
        <p className="w-somia-receipt__fine">
          {t(
            'Brand identity, logo and web layout: my part. The photography, the models and the words in the pictures are Somia’s.',
            'Identidad de marca, logo y maquetación web: mi parte. La fotografía, las modelos y las palabras de las imágenes son de Somia.',
          )}
        </p>
        {/* where a till prints its barcode: bars only (nothing is encoded); the shop's seal is pressed large on the counter beside it */}
        <div className="w-somia-receipt__bars" aria-hidden="true" />
        <p className="w-somia-receipt__thanks">thank you &middot; gracias &middot; gr&agrave;cies</p>
      </article>
    </div>
  )
}

// the shop's own seal pressed large into the counter top, the ring stamp around the ribbon S (the real files: they are only 351 and 189 px, so it stays under that)
function Impression({ ghost = false }: { ghost?: boolean }) {
  return (
    <div className={ghost ? 'w-somia-impression w-somia-impression--ghost' : 'w-somia-impression'} aria-hidden="true">
      <img className="w-somia-impression__ring" src={BRAND.ring} width={351} height={352} alt="" loading="lazy" decoding="async" />
      <img className="w-somia-impression__s" src={BRAND.ribbon} width={189} height={206} alt="" loading="lazy" decoding="async" />
    </div>
  )
}

// the motto, over and over, on the front of the counter (decorative: the motto is already in the text above)
function Marquee() {
  const run = Array.from({ length: 6 }, (_, i) => (
    <span key={i} className="w-somia-marquee__item">
      <span lang="es">{MOTTO.es}</span>
      <img src={BRAND.ribbon} width={189} height={206} alt="" loading="lazy" decoding="async" />
    </span>
  ))
  return (
    <div className="w-somia-marquee" aria-hidden="true">
      <div className="w-somia-marquee__track pm-ambient">
        <div className="w-somia-marquee__run">{run}</div>
        <div className="w-somia-marquee__run">{run}</div>
      </div>
    </div>
  )
}

export function Counter({ work }: { work: WorkMeta }) {
  return (
    <section className="w-somia-counter" aria-labelledby="somia-counter-title">
      <h3 id="somia-counter-title" className="pm-sr">
        {t('The counter: what I did for Somia', 'El mostrador: lo que hice para Somia')}
      </h3>

      <div className="w-somia-bench">
        <div className="w-somia-till">
          <Receipt />
          <div className="w-somia-counter__stage">
            <div className="w-somia-counter__facts">
              <WorldFacts work={work} tone="paper">
                {t(
                  'Screens captured from somia.store in October 2026. The photography and the words in them belong to Somia and are shown only to explain the layout.',
                  'Pantallas capturadas de somia.store en octubre de 2026. La fotografía y las palabras que aparecen son de Somia y se muestran solo para explicar la maquetación.',
                )}
              </WorldFacts>
            </div>
            <Impression />
            <Impression ghost />
          </div>
        </div>
        {/* the site's own "Pause motion" tab, standing on the front panel: the header with the same switch is inert while a world is open,
            and this window has two loops of its own (the ring on the shelves, the motto below) besides the tour */}
        <div className="w-somia-bench__tab">
          <MotionToggle variant="foot" />
        </div>
      </div>
      <div className="w-somia-front-panel">
        <Marquee />
      </div>
    </section>
  )
}
