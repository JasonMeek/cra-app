import { useState } from 'react'
import { P1, P2, LEAD } from '../data/content.js'
import { Page, Progress, Note } from '../ui.jsx'
import { L, EURLEX } from '../law.jsx'

function Req({ k, x, checked, toggle, nb }) {
  return (
    <li className="rq">
      <label className="rqh">
        <input type="checkbox" checked={checked} onChange={() => toggle(k + x.id)} />
        <a className="rid" href={EURLEX + '#anx_I'} target="_blank" rel="noopener noreferrer" title="Open Annex I in the regulation (EUR-Lex, new tab)">{x.r}</a>
        <span className="t">{x.t}</span>
      </label>
      <blockquote><L>{x.law}</L></blockquote>
      <div className="rqg">
        <div><h4>{nb ? 'What to look for' : 'Implement'}</h4><ul>{x.impl.map((i, n) => <li key={n}><L>{i}</L></li>)}</ul></div>
        <div><h4>{nb ? 'Evidence to request' : 'Evidence for the technical file'}</h4><ul>{x.ev.map((i, n) => <li key={n}><L>{i}</L></li>)}</ul></div>
      </div>
      {x.rel && <p className="rel">Related: <L>{x.rel}</L></p>}
    </li>
  )
}

export default function Requirements({ role, s, toggle }) {
  const [q, setQ] = useState('')
  const [f, setF] = useState('all')
  const [copied, setCopied] = useState('')
  const nb = role === 'nb'
  const K1 = nb ? 'nb-p1' : 'p1', K2 = nb ? 'nb-p2' : 'p2' // assessor ticks are kept apart from manufacturer ticks
  const match = (k, x) => {
    const d = !!s.checks[k + x.id]
    if ((f === 'open' && d) || (f === 'done' && !d)) return false
    return !q || [x.r, x.t, x.law, ...x.impl, ...x.ev, x.rel].join(' ').toLowerCase().includes(q.toLowerCase())
  }
  const v1 = P1.filter((x) => match(K1, x)), v2 = P2.filter((x) => match(K2, x))
  const n1 = P1.filter((x) => s.checks[K1 + x.id]).length, n2 = P2.filter((x) => s.checks[K2 + x.id]).length
  const copy = async () => {
    const line = (k) => (x) => `- [${s.checks[k + x.id] ? 'x' : ' '}] ${x.r} ${x.t}`
    const md = `# CRA Annex I checklist\n\n## Part I: product properties\n${P1.map(line(K1)).join('\n')}\n\n## Part II: vulnerability handling\n${P2.map(line(K2)).join('\n')}\n`
    try { await navigator.clipboard.writeText(md); setCopied('Copied') } catch { setCopied('Copy blocked by the browser') }
    setTimeout(() => setCopied(''), 2000)
  }
  return (
    <Page
      title={nb ? 'Annex I: what you assess' : 'Annex I essential requirements'}
      lead={nb
        ? 'Under modules B and H you check the product against Part I and the manufacturer\'s processes against Part II. Tick each requirement as you review it.'
        : 'Part I applies to the product, on the basis of your risk assessment and where applicable; a requirement treated as not applicable needs a justification in the technical documentation, and any remaining risk must be addressed by other means (Art 13(3)–(4), recital 55). Part II applies in full for the whole support period.'}>
      <Note>Quoted text is verbatim from Annex I. The other notes are engineering interpretation, not legal text; harmonised standards cited in the Official Journal will give the authoritative technical detail (Art 27).</Note>
      <div className="ctl">
        <div className="field"><label htmlFor="rq">Filter</label><input id="rq" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. SBOM, encryption, update" /></div>
        <div className="field"><label htmlFor="rf">Show</label><select id="rf" value={f} onChange={(e) => setF(e.target.value)}><option value="all">All</option><option value="open">Not yet ticked</option><option value="done">Ticked</option></select></div>
        <div className="field"><span className="lbl">Checklist</span><button className="btn" onClick={copy}>{copied || 'Copy as Markdown'}</button></div>
      </div>
      <div className="two">
        <div><h3>Part I · Product properties</h3><Progress done={n1} total={P1.length} label="ticked" /></div>
        <div><h3>Part II · Vulnerability handling</h3><Progress done={n2} total={P2.length} label="ticked" /></div>
      </div>
      <h2 className="sec">Part I · Cybersecurity requirements relating to the properties of products with digital elements</h2>
      <ul className="rqs">
        {v1.length ? v1.map((x) => (
          <span key={x.id} style={{ display: 'contents' }}>
            {x.id === '2a' && <li className="leadin"><L>{'"' + LEAD + '"'}</L></li>}
            <Req k={K1} x={x} checked={!!s.checks[K1 + x.id]} toggle={toggle} nb={nb} />
          </span>
        )) : <li className="muted">No requirement matches.</li>}
      </ul>
      <h2 className="sec">Part II · Vulnerability handling requirements</h2>
      <p className="muted">"Manufacturers of products with digital elements shall:"</p>
      <ul className="rqs">
        {v2.length ? v2.map((x) => <Req key={x.id} k={K2} x={x} checked={!!s.checks[K2 + x.id]} toggle={toggle} nb={nb} />) : <li className="muted">No requirement matches.</li>}
      </ul>
    </Page>
  )
}
