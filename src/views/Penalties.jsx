import { Page, Ref } from '../ui.jsx'
import { L } from '../law.jsx'
import { ROLE_TIER } from '../data/roles.js'

const TIERS = [
  [15e6, 0.025, 'Annex I essential requirements and manufacturer obligations (Arts 13, 14)'],
  [10e6, 0.02, 'Arts 18–23 (representatives, importers, distributors, traceability), declaration, CE marking, technical documentation, conformity procedures, SME documentation form, notified body requirements, and authority data access (Arts 28, 30, 31, 32, 33(5), 39, 41, 47, 49, 53)'],
  [5e6, 0.01, 'Incorrect, incomplete or misleading information to notified bodies or market surveillance authorities'],
]
const eur = (n) => '€' + (n >= 1e9 ? (n / 1e9).toFixed(2) + ' bn' : (n / 1e6).toFixed(n % 1e6 ? 1 : 0) + ' million')

export default function Penalties({ role, s, set }) {
  const own = ROLE_TIER[role]
  const enforcer = own === 'enforcer'
  const t = Math.max(0, +s.turn || 0)
  // Show the tiers that can apply to this role: their own tier and the information tier.
  const shown = TIERS.map((x, i) => ({ x, i })).filter(({ i }) => enforcer || i === own || i === 2)
  const vals = shown.map(({ x }) => Math.max(x[0], x[1] * t)), mx = Math.max(...vals)
  return (
    <Page title={enforcer ? 'Fines you can apply' : 'Your maximum fines'} lead="Under Art 64, each tier is the fixed cap or the share of total worldwide annual turnover of the preceding financial year, whichever is higher.">
      <div className="field narrow"><label htmlFor="turn">{enforcer ? 'Operator\'s worldwide annual turnover (EUR)' : 'Your worldwide annual turnover (EUR)'}</label><input id="turn" type="number" min="0" step="1000000" inputMode="numeric" value={s.turn} onChange={(e) => set({ turn: e.target.value })} /></div>
      <div className="fines">
        {shown.map(({ x, i }, n) => (
          <div className="frow" key={i}>
            <div><b>Up to {eur(x[0])} or {x[1] * 100}%</b> <Ref r={'64(' + (i + 2) + ')'} /><span className="muted"><L>{x[2]}</L></span></div>
            <div><div className={'fbar b' + (i + 1)} style={{ width: Math.max(18, (vals[n] / mx) * 100) + '%' }}>{eur(vals[n])}</div></div>
          </div>
        ))}
      </div>
      <div className="two">
        <div className="box"><h3>How fines are set</h3><p><L>{`Authorities weigh the nature, gravity and duration of the infringement, earlier fines for similar infringements, and the size and market share of the operator, with particular regard to SMEs and start-ups (Art 64(5)). Fines can come on top of withdrawal, recall or other measures (Art 64(9)). Cumulative fines across Member States must stay proportionate (recital 120).`}</L></p></div>
        <div className="box"><h3>Exemptions</h3><p><L>{(role === 'manufacturer' || role === 'component' || role === 'modifier' || enforcer ? 'Micro and small manufacturers cannot be fined for missing the 24-hour early warning (Art 64(10)(a)). ' : '') + 'Open-source stewards cannot be fined (Art 64(10)(b)). Each Member State decides whether public bodies can be fined (Art 64(7)).' + (enforcer ? ' Fines you apply must be communicated to other authorities through the ICSMS system (Art 64(6)).' : '')}</L></p></div>
      </div>
    </Page>
  )
}
