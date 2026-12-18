import { L } from './law.jsx'

export const refLab = (r) => (/^(Annex|[Rr]ecital|Art|Part|Chapter)/.test(r) ? r : 'Art ' + r)
// A reference label such as "13(8)" or "Annex II 8(f)", linked to the regulation on EUR-Lex.
export const Ref = ({ r }) => <span className="ref"><L>{refLab(r)}</L></span>

export const D = (s) => new Date(s + 'T00:00:00')
export const fmt = (d) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
export const fmtT = (d) => d.toLocaleString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
export const localISO = (d) => { const p = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}` }
export const today = () => { const t = new Date(); t.setHours(0, 0, 0, 0); return t }
export const daysUntil = (iso) => Math.round((D(iso) - today()) / 864e5)

export function Page({ title, lead, children }) {
  return (
    <section className="page">
      <h1><L>{title}</L></h1>
      {lead && <p className="lead"><L>{lead}</L></p>}
      {children}
    </section>
  )
}

export function Progress({ done, total, label }) {
  const pct = total ? (done / total) * 100 : 0
  return (
    <div className="prog" aria-label={label}>
      <div className="bar"><i style={{ width: pct + '%' }} /></div>
      <span>{done} of {total}{label ? ' ' + label : ''}</span>
    </div>
  )
}

// A checklist whose ticks persist under ids prefixed with `ns`.
export function Checklist({ ns, items, checks, toggle }) {
  const done = items.filter((_, i) => checks[ns + i]).length
  return (
    <>
      <div className="ckhead">
        <Progress done={done} total={items.length} label="done" />
        {done > 0 && <button className="btn ghost sm" onClick={() => items.forEach((_, i) => checks[ns + i] && toggle(ns + i))}>Clear ticks</button>}
      </div>
      <ul className="ck">
        {items.map((o, i) => (
          <li key={i}>
            <label>
              <input type="checkbox" checked={!!checks[ns + i]} onChange={() => toggle(ns + i)} />
              <span><span className="t"><L>{o[0]}</L></span><span className="d"><L>{o[1]}</L></span></span>
              {o[2] && <Ref r={o[2]} />}
            </label>
          </li>
        ))}
      </ul>
    </>
  )
}

export function RefList({ items }) {
  return (
    <div className="rl">
      {items.map((o, i) => (
        <div className="ri" key={i}>
          <div><b><L>{o[0]}</L></b>{o[2] && <Ref r={o[2]} />}</div>
          <p><L>{o[1]}</L></p>
        </div>
      ))}
    </div>
  )
}

export function Note({ children }) { return <p className="note"><L>{children}</L></p> }
