// Turns references to the CRA ("Art 13(8)", "Annex VII 2(b)", "recitals 54–55", "Chapter IV")
// into links that open the official EUR-Lex text of Regulation (EU) 2024/2847 in a new tab,
// scrolled to that article paragraph, article, recital, annex or chapter.
//
// Anchors (checked against the live document): art_13, 013.008 (Art 13 paragraph 8), rct_55,
// anx_VII, cpt_IV.
//
// Why the ELI address and not .../TXT/HTML/?uri=OJ:L_202402847: that page builds its table of
// contents after the browser has jumped to the anchor, pushing the text thousands of pixels down,
// then re-scrolls with the jQuery selector $('#013.003'), which matches nothing for paragraph ids.
// Paragraph and recital links therefore landed far from their target (Art 13(3) showed Art 3).
// The ELI page carries the same text and anchors without that re-scroll; every anchor type was
// verified to land exactly on a fresh page load.

export const EURLEX = 'https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng'

// Highest numbered paragraph per article in the published text. Articles without numbered
// paragraphs (such as Art 3, whose definitions are points) link to the article itself.
const PARAS = { 2: 8, 4: 4, 5: 2, 7: 4, 8: 2, 9: 2, 12: 4, 13: 25, 14: 10, 15: 5, 16: 6, 17: 6, 18: 3, 19: 8, 20: 6, 22: 2, 23: 2, 24: 3, 26: 3, 27: 9, 28: 5, 30: 6, 31: 5, 32: 6, 33: 5, 35: 2, 36: 4, 37: 6, 38: 2, 39: 12, 41: 4, 42: 3, 43: 6, 44: 2, 45: 2, 46: 4, 47: 6, 49: 2, 51: 2, 52: 16, 54: 9, 55: 5, 56: 7, 57: 11, 58: 2, 59: 5, 60: 5, 61: 6, 62: 3, 63: 4, 64: 10, 69: 3, 70: 2, 71: 2 }
const ARTICLES = 71, RECITALS = 130
const ANNEXES = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']
const CHAPTERS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']

const pad = (n) => String(n).padStart(3, '0')
const artHref = (a, p) => (a < 1 || a > ARTICLES ? null : EURLEX + '#' + (p && PARAS[a] >= p ? `${pad(a)}.${pad(p)}` : 'art_' + a))
const rctHref = (n) => (n >= 1 && n <= RECITALS ? EURLEX + '#rct_' + n : null)
const anxHref = (r) => (ANNEXES.includes(r) ? EURLEX + '#anx_' + r : null)
const cptHref = (r) => (CHAPTERS.includes(r) ? EURLEX + '#cpt_' + r : null)

// References to other acts must not be linked into the CRA.
const OTHER_BEFORE = /(Directive\s+\S+|Regulation\s+\(?\S+\)?\s*\S*|NIS2|GDPR|AI Act|Cybersecurity Act|2019\/1020)\s*$/
const OTHER_AFTER = /^\s*(of|in)\s+(Regulation|Directive|that|the AI|NIS2)/

const START = /\b(Articles?|Arts?)\.?\s+(?=\d)|\b(Annex(?:es)?)\s+(?=[IVX])|\b([Rr]ecitals?)\s+(?=\d)|\b(Chapter)\s+(?=[IVX])/g
const SEP = /^(\s*,\s*|\s+and\s+|\s+or\s+)/
const ART_ITEM = /^(\d+)(?:\((\d+)\))?(?:\([a-z]+\)|\([ivx]+\))*(?:\s*[–-]\s*\(?\d+\)?(?:\([a-z]+\))*)?/
const PARA_ITEM = /^\((\d+)\)(?:\([a-z]+\))*(?:\s*[–-]\s*\(\d+\))?/
const RCT_ITEM = /^(\d+)(?:\s*[–-]\s*\d+)?/
const ANX_ITEM = /^([IVX]+)\b(?:\s+Part\s+[IVX]+(?:\s*\(\d+\)(?:\([a-z]\))?)?|\s+[IVX]+\b)?(?:\s*\d+(?:\.\d+)*(?:\s*[–-]\s*\d+(?:\.\d+)*)?(?:\([a-z0-9]+\))*)?/
const ANX_CONT = /^(Part\s+[IVX]+(?:\s*\(\d+\)(?:\([a-z]\))?)?(?:\s*\d+(?:\([a-z]\))?)?|\([a-z0-9]+\)(?:\([a-z]+\))*|\d+(?:\.\d+)*(?:\([a-z]\))?)/
const CPT_ITEM = /^([IVX]+)\b/

// Returns [{ t, href? }] pieces for a string.
export function parse(text) {
  const out = []
  let i = 0
  START.lastIndex = 0
  let m
  while ((m = START.exec(text))) {
    const kind = m[1] ? 'art' : m[2] ? 'anx' : m[3] ? 'rct' : 'cpt'
    const before = text.slice(0, m.index)
    let pos = m.index + m[0].length
    let rest = text.slice(pos)
    const first = (kind === 'art' ? ART_ITEM : kind === 'rct' ? RCT_ITEM : kind === 'anx' ? ANX_ITEM : CPT_ITEM).exec(rest)
    if (!first) continue
    if (kind === 'art' && (OTHER_BEFORE.test(before) || OTHER_AFTER.test(rest.slice(first[0].length)))) continue

    out.push({ t: text.slice(i, m.index) })
    let lastArt = null, lastAnx = null
    const link = (t, href) => out.push(href ? { t, href } : { t })
    // First item carries the keyword ("Art 13(8)") inside the link.
    const lead = m[0]
    if (kind === 'art') { lastArt = +first[1]; link(lead + first[0], artHref(lastArt, first[2] && +first[2])) }
    else if (kind === 'rct') link(lead + first[0], rctHref(+first[1]))
    else if (kind === 'anx') { lastAnx = first[1]; link(lead + first[0], anxHref(lastAnx)) }
    else link(lead + first[0], cptHref(first[1]))
    pos += first[0].length

    // Continuation items: "13(15), (16) and (19)", "recitals 30, 53", "Annex I 2(b), Part II 8".
    for (;;) {
      rest = text.slice(pos)
      const sep = SEP.exec(rest)
      if (!sep) break
      const after = rest.slice(sep[0].length)
      let it = null, href = null
      if (kind === 'art') {
        if ((it = PARA_ITEM.exec(after))) href = artHref(lastArt, +it[1])
        else if ((it = ART_ITEM.exec(after)) && !OTHER_AFTER.test(after.slice(it[0].length))) { lastArt = +it[1]; href = artHref(lastArt, it[2] && +it[2]) }
        else it = null
      } else if (kind === 'rct') {
        if ((it = RCT_ITEM.exec(after))) href = rctHref(+it[1])
      } else if (kind === 'anx') {
        if ((it = /^([IVX]+)\b/.exec(after)) && ANNEXES.includes(it[1])) { lastAnx = it[1]; href = anxHref(lastAnx) }
        else if ((it = ANX_CONT.exec(after))) href = anxHref(lastAnx)
      }
      if (!it || !href) break
      link(sep[0], null)
      link(it[0], href)
      pos += sep[0].length + it[0].length
    }
    i = pos
    START.lastIndex = pos
  }
  out.push({ t: text.slice(i) })
  return out.filter((p) => p.t)
}

// <L>{'text with Art 13(8) references'}</L>
export function L({ children }) {
  if (typeof children !== 'string') return children ?? null
  return parse(children).map((p, n) =>
    p.href
      ? <a key={n} className="lx" href={p.href} target="_blank" rel="noopener noreferrer" title={'Open ' + p.t.trim() + ' in the regulation (EUR-Lex, new tab)'}>{p.t}</a>
      : p.t,
  )
}
