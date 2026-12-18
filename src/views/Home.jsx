import { ROLES, P1, P2, MS, MORE } from '../data/content.js'
import { SECTIONS, ROLE_META, ROLE_DATES, ROLE_TIER } from '../data/roles.js'
import { Progress, D, fmt, daysUntil } from '../ui.jsx'
import { L } from '../law.jsx'

// One-line purpose of each section, phrased per role where it differs.
const DESC = {
  obligations: { _: 'Every duty that applies to you, as a checklist with article references.', oss: 'What applies if your software turns out to be commercial.', nb: 'Requirements to become and stay a notified body.', authority: 'Your tasks as market surveillance authority or CSIRT.' },
  scope: { _: 'Check a product is in scope and find its class and conformity route.' },
  requirements: { _: 'All Annex I essential requirements, verbatim, with implementation and evidence notes.', nb: 'The Annex I requirements you assess against, with the evidence manufacturers should supply.' },
  engineering: { _: 'Every provision outside Annex I that changes what you design, build, ship or operate.' },
  reporting: { _: '24-hour, 72-hour and final-report deadlines for exploited vulnerabilities and severe incidents.', steward: 'When you must notify, and the deadlines that apply.' },
  conformity: { _: 'Which assessment route your product class may use.' },
  documents: { _: 'Contents of the technical file, user information and declaration of conformity.', representative: 'What you must hold and produce for authorities.', nb: 'What manufacturers must put in front of you.' },
  modcheck: { _: 'Find out whether your change is a substantial modification.' },
  verify: { _: 'What to check on every product before it goes on sale.' },
  escalate: { _: 'What to do about non-conformity, vulnerabilities, failed manufacturers and authority requests.' },
  mandate: { _: 'What your mandate must, may and cannot cover.' },
  policy: { _: 'Build the cybersecurity policy Art 24 requires.' },
  osscheck: { _: 'Test whether your project is a commercial activity.' },
  buyer: { _: 'What to look for when buying, and what you are entitled to.' },
  procure: { _: 'Requirements to put in tenders and contracts.' },
  speakup: { _: 'Where to complain and how to report vulnerabilities.' },
  assess: { _: 'Module B and module H, step by step, and your operational duties.' },
  enforce: { _: 'Procedures from evaluation to Union safeguard, sweeps and formal non-compliance.' },
  csirt: { _: 'Receiving, disseminating and delaying notifications.' },
  penalties: { _: 'Your maximum fines and how they are set.', authority: 'Fine tiers you can apply and the factors to weigh.' },
  timeline: { _: 'Dates that matter for your role.' },
  glossary: { _: 'The definitions you need.' },
}

export default function Home({ role, s, sections }) {
  const meta = ROLE_META[role]
  const r = ROLES.find((x) => x.id === role)
  const obDone = r.ob.filter((_, i) => s.checks[role + i]).length
  const hasReq = sections.includes('requirements')
  const pre = role === 'nb' ? 'nb-' : ''
  const reqDone = [...P1.map((x) => pre + 'p1' + x.id), ...P2.map((x) => pre + 'p2' + x.id)].filter((k) => s.checks[k]).length
  const dates = [...MS, ...MORE].filter((m) => ROLE_DATES[role].includes(m.d)).sort((a, b) => D(a.d) - D(b.d))
  const next = dates.find((m) => daysUntil(m.d) > 0)
  const tier = ROLE_TIER[role]

  return (
    <section className="page">
      <div className="rolehero">
        <p className="kicker">Your view</p>
        <h1>{meta.short}</h1>
        <p className="lead"><L>{r.who}</L></p>
      </div>

      <div className="kpis">
        {next && <div><b>{daysUntil(next.d)}</b><span>days to {next.t.toLowerCase()} ({fmt(D(next.d))})</span></div>}
        <div><b>{obDone}/{r.ob.length}</b><span>{role === 'oss' || role === 'user' ? 'points reviewed' : 'obligations ticked'}</span></div>
        {hasReq && <div><b>{reqDone}/{P1.length + P2.length}</b><span><L>{role === 'nb' ? 'Annex I requirements reviewed' : 'Annex I requirements met'}</L></span></div>}
        <div><b className="sm">{tier === null ? 'No fines' : tier === 'enforcer' ? 'Enforcer' : tier === 0 ? '€15M / 2.5%' : '€10M / 2%'}</b><span>{tier === null ? <L>{r.tier}</L> : tier === 'enforcer' ? <L>{'you apply Art 64 fines'}</L> : 'maximum fine, whichever is higher'}</span></div>
      </div>

      <h2>Start here</h2>
      <div className="cards">
        {sections.filter((k) => k !== 'home').map((k) => (
          <a key={k} className="card" href={`#/${role}/${k}`}>
            <b>{SECTIONS[k].label}</b>
            <span>{DESC[k][role] || DESC[k]._}</span>
            {k === 'obligations' && <Progress done={obDone} total={r.ob.length} />}
          </a>
        ))}
      </div>

      <h2>Worth knowing</h2>
      <ul className="notes">{r.notes.map((n, i) => <li key={i}><L>{n}</L></li>)}</ul>
    </section>
  )
}
