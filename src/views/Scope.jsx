import { SCOPE, CATS } from '../data/content.js'
import { Page, Note } from '../ui.jsx'
import { L } from '../law.jsx'

function Wizard({ s, set }) {
  const w = s.w
  const setW = (v) => set({ w: v })
  if (w.done) {
    const inn = w.done === 'in'
    return (
      <div className={'result ' + (inn ? 'in' : 'out')}>
        <h3>{inn ? 'In scope of the CRA' : 'Outside the CRA'}</h3>
        <p>{inn ? 'This is a product with digital elements made available on the EU market. Set its class below.' : <L>{w.why}</L>}</p>
        <button className="btn" onClick={() => setW({ step: 0, done: null })}>Start again</button>
      </div>
    )
  }
  const q = SCOPE[w.step]
  const yes = () => setW(w.step === SCOPE.length - 1 ? { step: SCOPE.length, done: 'in' } : { step: w.step + 1, done: null })
  return (
    <div className="wiz">
      <div className="steps">{SCOPE.map((_, i) => <i key={i} className={i <= w.step ? 'on' : ''} />)}</div>
      <p className="muted">Question {w.step + 1} of {SCOPE.length}</p>
      <h3>{q.q}</h3>
      <p className="muted"><L>{q.h}</L></p>
      <div className="row">
        {q.multi ? (
          <>
            {q.multi.map((m, i) => <button key={i} className="btn" onClick={() => setW({ step: w.step, done: 'out', why: 'Excluded: ' + m + '. The CRA does not apply; the sector rules for that product govern its cybersecurity (Art 2(2)–(7)).' })}>{m}</button>)}
            <button className="btn pri" onClick={yes}>{q.none}</button>
          </>
        ) : (
          <>
            <button className="btn pri" onClick={yes}>Yes</button>
            <button className="btn" onClick={() => setW({ step: w.step, done: 'out', why: q.no })}>No</button>
          </>
        )}
        {w.step > 0 && <button className="btn ghost" onClick={() => setW({ step: w.step - 1, done: null })}>Back</button>}
      </div>
    </div>
  )
}

export function routes(k, hs, foss) {
  if (k === 'd') return { A: 1, BC: 1, H: 1, E: 1 }
  if (k === 'c1') return { A: hs || foss, BC: 1, H: 1, E: 1 }
  if (k === 'c2') return { A: foss, BC: 1, H: 1, E: 1 }
  return { A: 0, BC: 1, H: 1, E: 1 }
}

export function ClassPicker({ s, set }) {
  const k = String(s.cat).split(':')[0]
  const ok = routes(k, s.hs, s.foss)
  const lvl = { d: 'Default category', c1: 'Important product, Class I', c2: 'Important product, Class II', cr: 'Critical product' }[k]
  const note = {
    d: 'Not listed in Annex III or IV, so self-assessment (module A) is allowed (Art 32(1)).',
    c1: s.hs ? 'Because you apply harmonised standards, common specifications or EUCC in full, you may self-assess (Art 32(2)).' : 'Without full use of harmonised standards, common specifications or an EU certificate, a notified body must be involved (Art 32(2)).',
    c2: 'A notified body or an EU certificate at "substantial" or higher is required (Art 32(3)).',
    cr: 'If a delegated act requires it, you must obtain an EU cybersecurity certificate at the set level; until then, Class II routes apply (Art 8(1), 32(4)).',
  }[k]
  const R = [['A', 'Module A · internal control (self-assessment)'], ['BC', 'Modules B + C · EU-type examination by a notified body'], ['H', 'Module H · full quality assurance by a notified body'], ['E', 'EU cybersecurity certification scheme' + (k === 'd' ? '' : ' (substantial or higher)')]]
  return (
    <div className="classpick">
      <div className="field">
        <label htmlFor="cat">Product category (by core functionality, <L>{'Art 7(1)'}</L>)</label>
        <select id="cat" value={s.cat} onChange={(e) => set({ cat: e.target.value })}>
          {Object.entries(CATS).map(([key, c]) => (
            <optgroup key={key} label={c.n}>{c.items.map((it, i) => <option key={i} value={key + ':' + i}>{it}</option>)}</optgroup>
          ))}
        </select>
      </div>
      {k === 'c1' && <label className="cb"><input type="checkbox" checked={s.hs} onChange={(e) => set({ hs: e.target.checked })} /> I apply harmonised standards, common specifications or an EU certification scheme (at least "substantial") in full</label>}
      {k !== 'cr' && <label className="cb"><input type="checkbox" checked={s.foss} onChange={(e) => set({ foss: e.target.checked })} /> It is free and open-source software and I publish its technical documentation</label>}
      <div className="box">
        <span className={'pill' + (k === 'd' ? '' : ' live')}>{lvl}</span>
        <p><L>{note + (s.foss && (k === 'c1' || k === 'c2') ? ' As open source with public technical documentation, you may use module A (Art 32(5)).' : '')}</L></p>
        <div className="route">{R.map(([id, t]) => <div key={id} className={ok[id] ? 'ok' : 'no'}>{t}</div>)}</div>
      </div>
    </div>
  )
}

export default function Scope({ role, s, set }) {
  return (
    <Page title="Scope and class" lead="Check whether a product is covered, then find its class and the conformity routes open to you.">
      <div className="two">
        <div><h2>Is it in scope?</h2><Wizard s={s} set={set} /></div>
        <div><h2>Which class is it in?</h2><ClassPicker s={s} set={set} /></div>
      </div>
      {role === 'component' && <Note>Integrating your Annex III component does not by itself make your customer's product important (Art 7(1)), but your component is classified by its own core functionality: security-related microprocessors, microcontrollers, ASICs, FPGAs, network interfaces and boot managers are all Class I.</Note>}
    </Page>
  )
}
