// Walks the whole site in one language and writes what a visitor would read and see.
// Usage: node tools/lang-sweep.mjs <base url> <out dir> [--lang=es] [--w=1440] [--h=900] [--only=home,somia,...] [--shots=6]
//
// For the home page (six sheets) and every world (#/work/<slug>) it writes
//   <out>/<lang>-<w>/<page>-NN.png   screenshots while scrolling (at most --shots per page)
//   <out>/<lang>-<w>/<page>.txt      every text the page exposes: text nodes, alt, aria-label, title, placeholder
// and prints a JSON report: console errors, failed requests, horizontal overflow, clipped text (an element whose own text is wider
// than its box and cut by overflow), and, for --lang=es, lines that still look English (a heuristic: common English function words).
// Text that is part of a piece of work is expected to stay in its own language: read the list, do not trust it blindly.
import { chromium } from 'playwright-core'
import fs from 'node:fs'
import path from 'node:path'

const [base, out] = process.argv.slice(2)
const args = Object.fromEntries(
  process.argv.slice(4).map((a) => {
    const [k, v] = a.replace(/^--/, '').split('=')
    return [k, v ?? true]
  }),
)
if (!base || !out) {
  console.error('Usage: node tools/lang-sweep.mjs <base url> <out dir> [--lang=es] [--w=1440] [--h=900] [--only=home,somia] [--shots=6]')
  process.exit(2)
}
const lang = args.lang || 'es'
const W = Number(args.w || 1440)
const H = Number(args.h || 900)
const MAX_SHOTS = Number(args.shots || 6)
const SLUGS = ['contract', 'plana', 'fortyfour-lab', 'spelled-guilty', 'space-monkey', 'procreate', 'somia', 'concept-brand', 'concept-portfolio', 'illustration']
const only = args.only ? String(args.only).split(',') : null
const pages = ['home', ...SLUGS].filter((p) => !only || only.includes(p))

const CHROME = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
].find((p) => fs.existsSync(p))

const dir = path.join(out, `${lang}-${W}`)
fs.mkdirSync(dir, { recursive: true })

const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--autoplay-policy=no-user-gesture-required'] })
const context = await browser.newContext({ viewport: { width: W, height: H }, isMobile: W < 700, hasTouch: W < 700, deviceScaleFactor: 1, reducedMotion: 'reduce' })

/** runs in the page: everything it says, plus what is cut */
function collect() {
  const scope = document.querySelector('.pm-world') || document.getElementById('app-root') || document.body
  const lines = new Set()
  const add = (s) => {
    const v = (s || '').replace(/\s+/g, ' ').trim()
    if (v.length > 1) lines.add(v)
  }
  const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const parent = walker.currentNode.parentElement
    if (!parent || ['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(parent.tagName)) continue
    // a block's whole sentence, not its fragments
    const block = parent.closest('p, li, h1, h2, h3, h4, dt, dd, figcaption, button, a, label, span, div')
    add((block && block.children.length < 8 ? block.textContent : walker.currentNode.textContent) || '')
  }
  scope.querySelectorAll('[alt], [aria-label], [title], [placeholder]').forEach((el) => {
    for (const attr of ['alt', 'aria-label', 'title', 'placeholder']) if (el.hasAttribute(attr)) add(`[${attr}] ${el.getAttribute(attr)}`)
  })
  const clipped = []
  scope.querySelectorAll('*').forEach((el) => {
    if (!el.childNodes.length || el.children.length > 0) return
    const text = (el.textContent || '').trim()
    if (text.length < 3) return
    const cs = getComputedStyle(el)
    if (cs.visibility === 'hidden' || cs.display === 'none' || el.closest('.pm-sr, [aria-hidden="true"]')) return
    const rect = el.getBoundingClientRect()
    if (rect.width < 4 || rect.height < 4) return
    if (el.scrollWidth > el.clientWidth + 2 && cs.overflowX !== 'visible' && cs.display !== 'inline') clipped.push(`${text.slice(0, 60)} (${el.clientWidth}/${el.scrollWidth}px) .${String(el.className).slice(0, 40)}`)
  })
  const scroller = document.querySelector('.pm-world-scroll')
  const doc = document.documentElement
  return {
    lines: [...lines],
    clipped,
    overflowX: scroller ? scroller.scrollWidth - scroller.clientWidth : doc.scrollWidth - doc.clientWidth,
    height: scroller ? scroller.scrollHeight : doc.scrollHeight,
    view: scroller ? scroller.clientHeight : window.innerHeight,
  }
}

const ENGLISH = /\b(the|and|with|your|from|this|that|have|has|was|were|are|for|into|what|how|page|pages|open|close|next|previous|back|click|drag|press|show|hide|made|built|drawn|read|more|every|each|one|two|three|of|by|is|it|its|to|in|on|at|as|or|an)\b/gi
const looksEnglish = (line) => {
  const words = line.split(/\s+/).length
  const hits = (line.match(ENGLISH) || []).length
  const spanish = /[áéíóúñ¿¡]|\b(el|la|los|las|un|una|de|del|que|con|para|por|es|en|y|se|su|lo|al|como|más|mi|sin)\b/i.test(line)
  return words >= 2 && hits >= Math.max(1, Math.ceil(words / 5)) && !spanish
}

const report = { lang, viewport: [W, H], pages: {} }
for (const name of pages) {
  const page = await context.newPage()
  const errors = []
  const failed = []
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text().slice(0, 300)))
  page.on('pageerror', (e) => errors.push(String(e).slice(0, 300)))
  page.on('response', (r) => r.status() >= 400 && failed.push(`${r.status()} ${r.url().slice(0, 160)}`))
  const url = `${base.replace(/\/$/, '')}/?lang=${lang}${name === 'home' ? '' : `#/work/${name}`}`
  await page.goto(url, { waitUntil: 'load', timeout: 60000 })
  await page.waitForTimeout(name === 'home' ? 1800 : 3200)
  const all = new Set()
  const clipped = new Set()
  let overflowX = 0
  let first = await page.evaluate(collect)
  const steps = Math.max(1, Math.min(MAX_SHOTS, Math.ceil(first.height / first.view)))
  const stride = steps > 1 ? (first.height - first.view) / (steps - 1) : 0
  for (let i = 0; i < steps; i++) {
    const y = Math.round(i * stride)
    await page.evaluate((top) => {
      const scroller = document.querySelector('.pm-world-scroll')
      if (scroller) scroller.scrollTop = top
      else window.scrollTo(0, top)
    }, y)
    await page.waitForTimeout(700)
    const got = await page.evaluate(collect)
    got.lines.forEach((l) => all.add(l))
    got.clipped.forEach((l) => clipped.add(l))
    overflowX = Math.max(overflowX, got.overflowX)
    await page.screenshot({ path: path.join(dir, `${name}-${String(i + 1).padStart(2, '0')}.png`) })
  }
  const lines = [...all]
  fs.writeFileSync(path.join(dir, `${name}.txt`), lines.join('\n'), 'utf8')
  report.pages[name] = {
    lines: lines.length,
    errors,
    failed,
    overflowX,
    clipped: [...clipped].slice(0, 30),
    ...(lang === 'es' ? { english: lines.filter(looksEnglish).slice(0, 80) } : {}),
  }
  await page.close()
}
await browser.close()
fs.writeFileSync(path.join(dir, 'report.json'), JSON.stringify(report, null, 2), 'utf8')
console.log(JSON.stringify(report, null, 2))
